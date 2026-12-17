/**
 * โมดูลจัดการสิทธิ์การเข้าใช้งาน (Session + Cookie + Expiry Guard)
 */
(function initAuthModule() {
  const CFG = window.BLYNK_CONFIG;

  function buildGetUrl(pin) {
    return `${CFG.SERVER_URL}/external/api/get?token=${encodeURIComponent(CFG.AUTH_TOKEN)}&${encodeURIComponent(pin)}`;
  }

  function buildUpdateUrl(pin, value) {
    return `${CFG.SERVER_URL}/external/api/update?token=${encodeURIComponent(CFG.AUTH_TOKEN)}&${encodeURIComponent(pin)}=${encodeURIComponent(value)}`;
  }

  function buildConnectedUrl() {
    return `${CFG.SERVER_URL}/external/api/isHardwareConnected?token=${encodeURIComponent(CFG.AUTH_TOKEN)}`;
  }

  function setCookie(name, value, expiresAtMs) {
    const expires = new Date(expiresAtMs).toUTCString();
    const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${secureFlag}`;
  }

  function getCookie(name) {
    const prefix = `${name}=`;
    const parts = document.cookie ? document.cookie.split(";") : [];
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        return decodeURIComponent(trimmed.slice(prefix.length));
      }
    }
    return null;
  }

  function deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
  }

  function createSession(username) {
    const now = Date.now();
    const expiresAt = now + CFG.SESSION_DURATION_MINUTES * 60 * 1000;
    const payload = {
      user: username,
      loginAt: now,
      expiresAt: expiresAt,
      sid: `${now.toString(36)}-${Math.random().toString(36).slice(2, 10)}`
    };

    const serialized = JSON.stringify(payload);
    sessionStorage.setItem(CFG.STORAGE_KEY, serialized);
    setCookie(CFG.COOKIE_NAME, serialized, expiresAt);
    return payload;
  }

  function clearSession() {
    sessionStorage.removeItem(CFG.STORAGE_KEY);
    deleteCookie(CFG.COOKIE_NAME);
  }

  function parsePayload(raw) {
    if (!raw) return null;
    try {
      const obj = JSON.parse(raw);
      if (!obj || typeof obj.expiresAt !== "number" || !obj.user) return null;
      return obj;
    } catch {
      return null;
    }
  }

  /**
   * ตรวจสอบว่า Session และ Cookie ยังใช้งานได้หรือไม่
   * หากหมดอายุหรือถูกลบจะคืนค่า valid: false เพื่อดีดกลับหน้าแรก
   */
  function validateSession() {
    const cookieData = parsePayload(getCookie(CFG.COOKIE_NAME));
    const storageData = parsePayload(sessionStorage.getItem(CFG.STORAGE_KEY));
    const isFileProtocol = window.location.protocol === "file:";

    // บน HTTP/HTTPS บังคับตรวจทั้ง Cookie และ SessionStorage
    if (!isFileProtocol) {
      if (!cookieData) {
        clearSession();
        return { valid: false, reason: storageData ? "expired" : "unauthorized" };
      }

      if (cookieData.expiresAt <= Date.now()) {
        clearSession();
        return { valid: false, reason: "expired" };
      }

      // กรณีเปิดแท็บใหม่และ Cookie ยังอยู่ ซิงก์ SessionStorage ให้ตรงกัน
      if (!storageData) {
        sessionStorage.setItem(CFG.STORAGE_KEY, JSON.stringify(cookieData));
      }
      return { valid: true, session: cookieData };
    }

    // Fallback กรณีเปิดผ่าน file:/// โดยตรงที่เบราว์เซอร์อาจไม่เก็บ cookie
    const active = cookieData || storageData;
    if (!active) {
      return { valid: false, reason: "unauthorized" };
    }
    if (active.expiresAt <= Date.now()) {
      clearSession();
      return { valid: false, reason: "expired" };
    }
    return { valid: true, session: active };
  }

  function redirectToLogin(reason = "") {
    clearSession();
    const query = reason ? `?reason=${encodeURIComponent(reason)}` : "";
    window.location.replace(`index.html${query}`);
  }

  function logout() {
    redirectToLogin("logout");
  }

  function requireAuth() {
    const result = validateSession();
    if (!result.valid) {
      redirectToLogin(result.reason);
      return null;
    }
    document.body.classList.remove("auth-checking");
    return result.session;
  }

  function startSessionWatcher(onTick, onExpire) {
    const timer = window.setInterval(() => {
      const check = validateSession();
      if (!check.valid) {
        window.clearInterval(timer);
        if (typeof onExpire === "function") {
          onExpire(check.reason);
        } else {
          redirectToLogin(check.reason);
        }
        return;
      }

      const remainingMs = Math.max(0, check.session.expiresAt - Date.now());
      if (typeof onTick === "function") {
        onTick(remainingMs, check.session);
      }
    }, 1000);

    return timer;
  }

  async function fetchBlynkValue(pin) {
    const res = await fetch(buildGetUrl(pin), { method: "GET", cache: "no-store" });
    const text = (await res.text()).trim();
    if (!res.ok) {
      throw new Error(text || `HTTP ${res.status}`);
    }
    return text;
  }

  async function updateBlynkValue(pin, value) {
    const res = await fetch(buildUpdateUrl(pin, value), { method: "GET", cache: "no-store" });
    const text = (await res.text()).trim();
    if (!res.ok) {
      throw new Error(text || `HTTP ${res.status}`);
    }
    return text;
  }

  async function fetchHardwareConnected() {
    const res = await fetch(buildConnectedUrl(), { method: "GET", cache: "no-store" });
    const text = (await res.text()).trim().toLowerCase();
    if (!res.ok) {
      throw new Error(text || `HTTP ${res.status}`);
    }
    return text === "true";
  }

  window.SmartFarmAuth = Object.freeze({
    createSession,
    clearSession,
    validateSession,
    requireAuth,
    redirectToLogin,
    logout,
    startSessionWatcher,
    fetchBlynkValue,
    updateBlynkValue,
    fetchHardwareConnected
  });
})();

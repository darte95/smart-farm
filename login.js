(function initLoginPage() {
  const CFG = window.BLYNK_CONFIG;
  const Auth = window.SmartFarmAuth;

  const loginCard = document.getElementById("loginCard");
  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const togglePasswordBtn = document.getElementById("togglePassword");
  const loginBtn = document.getElementById("loginBtn");
  const loginBtnText = document.getElementById("loginBtnText");
  const alertBanner = document.getElementById("alertBanner");
  const templateInfo = document.getElementById("templateInfo");
  const sessionPolicy = document.getElementById("sessionPolicy");

  templateInfo.textContent = `${CFG.TEMPLATE_NAME} (${CFG.TEMPLATE_ID})`;
  sessionPolicy.textContent = `Session ${CFG.SESSION_DURATION_MINUTES} นาที`;

  // ถ้ามี Session ที่ยังไม่หมดอายุอยู่แล้ว ให้เข้าไปหน้า Dashboard ทันที
  const existing = Auth.validateSession();
  if (existing.valid) {
    window.location.replace("dashboard.html");
    return;
  }

  // แสดงข้อความแจ้งเตือนจาก query string (เช่น หมดอายุ หรือออกจากระบบ)
  const params = new URLSearchParams(window.location.search);
  const reason = params.get("reason");
  if (reason === "expired") {
    showAlert("เซสชันและคุกกี้หมดอายุแล้ว กรุณาเข้าสู่ระบบใหม่อีกครั้ง", "warning");
  } else if (reason === "unauthorized") {
    showAlert("กรุณาเข้าสู่ระบบก่อนเข้าใช้งานหน้า Dashboard", "warning");
  } else if (reason === "logout") {
    showAlert("ออกจากระบบเรียบร้อยแล้ว", "success");
  }

  function showAlert(message, type = "error") {
    alertBanner.className = `alert-banner show ${type}`;
    alertBanner.textContent = message;
  }

  function hideAlert() {
    alertBanner.className = "alert-banner";
    alertBanner.textContent = "";
  }

  function triggerShake() {
    loginCard.classList.remove("shake");
    void loginCard.offsetWidth;
    loginCard.classList.add("shake");
  }

  function setLoading(isLoading) {
    loginBtn.disabled = isLoading;
    if (isLoading) {
      loginBtnText.innerHTML = `<span class="spinner" style="display:inline-block;vertical-align:middle;margin-right:8px;"></span>กำลังตรวจสอบข้อมูล...`;
    } else {
      loginBtnText.textContent = "เข้าสู่ระบบ";
    }
  }

  togglePasswordBtn.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordBtn.setAttribute("aria-label", isHidden ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน");
  });

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideAlert();

    const inputUser = usernameInput.value.trim();
    const inputPass = passwordInput.value;

    if (!inputUser || !inputPass) {
      showAlert("กรุณากรอกชื่อผู้ใช้และรหัสผ่านให้ครบถ้วน", "error");
      triggerShake();
      return;
    }

    setLoading(true);
    try {
      // ดึงค่า user (V4) และ password (V5) จาก Blynk Cloud API
      const [remoteUser, remotePass] = await Promise.all([
        Auth.fetchBlynkValue(CFG.PINS.USER),
        Auth.fetchBlynkValue(CFG.PINS.PASS)
      ]);

      const expectedUser = String(remoteUser ?? "").trim();
      const expectedPass = String(remotePass ?? "").trim();

      if (!expectedUser || !expectedPass) {
        Auth.clearSession();
        showAlert("ไม่พบข้อมูลบัญชีผู้ใช้บน Blynk (V4/V5 ว่างเปล่า)", "error");
        triggerShake();
        return;
      }

      if (inputUser === expectedUser && inputPass.trim() === expectedPass) {
        Auth.createSession(inputUser);
        showAlert("เข้าสู่ระบบสำเร็จ กำลังพาไปหน้า Dashboard...", "success");
        window.setTimeout(() => {
          window.location.replace("dashboard.html");
        }, 350);
      } else {
        Auth.clearSession();
        showAlert("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง", "error");
        passwordInput.value = "";
        passwordInput.focus();
        triggerShake();
      }
    } catch (error) {
      Auth.clearSession();
      showAlert(`เชื่อมต่อ Blynk ไม่สำเร็จ: ${error.message}`, "error");
      triggerShake();
    } finally {
      setLoading(false);
    }
  });
})();

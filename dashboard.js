(function initDashboard() {
  const CFG = window.BLYNK_CONFIG;
  const Auth = window.SmartFarmAuth;

  // ตรวจสอบ Session และ Cookie ทันที หากไม่ผ่านหรือหมดอายุจะดีดกลับ index.html
  const session = Auth.requireAuth();
  if (!session) return;

  const welcomeUser = document.getElementById("welcomeUser");
  const sessionTimer = document.getElementById("sessionTimer");
  const refreshBtn = document.getElementById("refreshBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const deviceDot = document.getElementById("deviceDot");
  const deviceStatusText = document.getElementById("deviceStatusText");
  const lastUpdated = document.getElementById("lastUpdated");
  const dashAlert = document.getElementById("dashAlert");
  const toastBox = document.getElementById("toastBox");

  // LED1 (V3)
  const cardLed1 = document.getElementById("cardLed1");
  const led1Text = document.getElementById("led1Text");
  const led1Pill = document.getElementById("led1Pill");
  const led1Badge = document.getElementById("led1Badge");
  const led1Raw = document.getElementById("led1Raw");
  const led1ToggleBtn = document.getElementById("led1ToggleBtn");

  // LED2 (V0) ปั๊มน้ำ
  const cardLed2 = document.getElementById("cardLed2");
  const led2Text = document.getElementById("led2Text");
  const led2Pill = document.getElementById("led2Pill");
  const led2Badge = document.getElementById("led2Badge");
  const led2Raw = document.getElementById("led2Raw");
  const led2ToggleBtn = document.getElementById("led2ToggleBtn");

  // Temp1 (V1) & Humidity (V2)
  const tempValue = document.getElementById("tempValue");
  const tempBar = document.getElementById("tempBar");
  const tempCondition = document.getElementById("tempCondition");
  const humidityValue = document.getElementById("humidityValue");
  const humidityBar = document.getElementById("humidityBar");
  const humidityCondition = document.getElementById("humidityCondition");

  welcomeUser.textContent = `ผู้ใช้งาน: ${session.user} • ${CFG.TEMPLATE_NAME} (${CFG.TEMPLATE_ID})`;

  // ซ่อนปุ่มสลับหากตั้งค่าให้แสดงสถานะอย่างเดียว
  if (!CFG.ENABLE_CONTROLS) {
    led1ToggleBtn.style.display = "none";
    led2ToggleBtn.style.display = "none";
  }

  let state = { led1: false, led2: false };
  let isFetching = false;

  function showToast(message, isError = false) {
    const el = document.createElement("div");
    el.className = `toast${isError ? " error" : ""}`;
    el.textContent = message;
    toastBox.appendChild(el);
    window.setTimeout(() => el.remove(), 3000);
  }

  function formatRemaining(ms) {
    const totalSec = Math.ceil(ms / 1000);
    const min = String(Math.floor(totalSec / 60)).padStart(2, "0");
    const sec = String(totalSec % 60).padStart(2, "0");
    return `${min}:${sec}`;
  }

  function parseBinaryState(raw) {
    const normalized = String(raw ?? "").trim().toLowerCase();
    return normalized === "1" || normalized === "true" || normalized === "on";
  }

  function describeTemp(t) {
    if (Number.isNaN(t)) return "สถานะ: รอข้อมูล";
    if (t < 20) return "สถานะ: อากาศเย็น";
    if (t <= 30) return "สถานะ: เหมาะสม";
    if (t <= 35) return "สถานะ: ค่อนข้างร้อน";
    return "สถานะ: ร้อนจัด ควรตรวจสอบ";
  }

  function describeHumidity(h) {
    if (Number.isNaN(h)) return "สถานะ: รอข้อมูล";
    if (h < 40) return "สถานะ: อากาศแห้ง";
    if (h <= 75) return "สถานะ: ความชื้นเหมาะสม";
    return "สถานะ: ความชื้นสูง";
  }

  function renderLed1(raw) {
    const isOn = parseBinaryState(raw);
    state.led1 = isOn;
    cardLed1.classList.toggle("is-on", isOn);
    led1Text.textContent = isOn ? "เปิดทำงาน" : "ปิดทำงาน";
    led1Pill.className = `status-pill${isOn ? " on" : ""}`;
    led1Badge.textContent = isOn ? "ON" : "OFF";
    led1Raw.textContent = `ค่าจากเซิร์ฟเวอร์: ${raw}`;
    led1ToggleBtn.textContent = isOn ? "ปิดไฟ" : "เปิดไฟ";
    led1ToggleBtn.classList.toggle("active-led", isOn);
  }

  function renderLed2(raw) {
    const isOn = parseBinaryState(raw);
    state.led2 = isOn;
    cardLed2.classList.toggle("is-pump-on", isOn);
    led2Text.textContent = isOn ? "ปั๊มกำลังทำงาน" : "ปั๊มหยุดทำงาน";
    led2Pill.className = `status-pill${isOn ? " pump-on" : ""}`;
    led2Badge.textContent = isOn ? "ON" : "OFF";
    led2Raw.textContent = `ค่าจากเซิร์ฟเวอร์: ${raw}`;
    led2ToggleBtn.textContent = isOn ? "ปิดปั๊มน้ำ" : "เปิดปั๊มน้ำ";
    led2ToggleBtn.classList.toggle("active-pump", isOn);
  }

  function renderTemp(raw) {
    const val = parseFloat(raw);
    if (Number.isNaN(val)) {
      tempValue.textContent = "--";
      tempBar.style.width = "0%";
      tempCondition.textContent = "สถานะ: ข้อมูลไม่ถูกต้อง";
      return;
    }
    const pct = Math.min(100, Math.max(0, (val / 50) * 100));
    tempValue.textContent = val.toFixed(1);
    tempBar.style.width = `${pct}%`;
    tempCondition.textContent = describeTemp(val);
  }

  function renderHumidity(raw) {
    const val = parseFloat(raw);
    if (Number.isNaN(val)) {
      humidityValue.textContent = "--";
      humidityBar.style.width = "0%";
      humidityCondition.textContent = "สถานะ: ข้อมูลไม่ถูกต้อง";
      return;
    }
    const pct = Math.min(100, Math.max(0, val));
    humidityValue.textContent = val.toFixed(1);
    humidityBar.style.width = `${pct}%`;
    humidityCondition.textContent = describeHumidity(val);
  }

  async function refreshData() {
    if (isFetching) return;
    isFetching = true;

    const authCheck = Auth.validateSession();
    if (!authCheck.valid) {
      Auth.redirectToLogin(authCheck.reason);
      return;
    }

    try {
      const results = await Promise.allSettled([
        Auth.fetchBlynkValue(CFG.PINS.LED1),
        Auth.fetchBlynkValue(CFG.PINS.LED2),
        Auth.fetchBlynkValue(CFG.PINS.TEMP1),
        Auth.fetchBlynkValue(CFG.PINS.HUMIDITY),
        Auth.fetchHardwareConnected()
      ]);

      const [rLed1, rLed2, rTemp, rHum, rConn] = results;
      let anyError = false;

      if (rLed1.status === "fulfilled") renderLed1(rLed1.value);
      else anyError = true;

      if (rLed2.status === "fulfilled") renderLed2(rLed2.value);
      else anyError = true;

      if (rTemp.status === "fulfilled") renderTemp(rTemp.value);
      else anyError = true;

      if (rHum.status === "fulfilled") renderHumidity(rHum.value);
      else anyError = true;

      if (rConn.status === "fulfilled") {
        const online = rConn.value;
        deviceDot.className = `live-dot ${online ? "online" : "offline"}`;
        deviceStatusText.textContent = online
          ? "อุปกรณ์ฮาร์ดแวร์ออนไลน์ (เชื่อมต่อ Blynk Cloud)"
          : "อุปกรณ์ฮาร์ดแวร์ออฟไลน์ (กำลังแสดงค่าล่าสุดบนเซิร์ฟเวอร์)";
      } else {
        deviceDot.className = "live-dot offline";
        deviceStatusText.textContent = "ไม่สามารถตรวจสอบสถานะการเชื่อมต่ออุปกรณ์ได้";
        anyError = true;
      }

      if (anyError) {
        dashAlert.className = "alert-banner show warning";
        dashAlert.textContent = "บาง Pin ไม่สามารถดึงข้อมูลได้ชั่วคราว กรุณาตรวจสอบ Token หรือการเชื่อมต่ออินเทอร์เน็ต";
      } else {
        dashAlert.className = "alert-banner";
        dashAlert.textContent = "";
      }

      const now = new Date();
      lastUpdated.textContent = `อัปเดตล่าสุด: ${now.toLocaleTimeString("th-TH")}`;
    } finally {
      isFetching = false;
    }
  }

  async function togglePin(pin, currentState, btn, label) {
    const nextValue = currentState ? 0 : 1;
    btn.disabled = true;
    try {
      await Auth.updateBlynkValue(pin, nextValue);
      await refreshData();
      showToast(`${nextValue === 1 ? "เปิด" : "ปิด"}${label}เรียบร้อยแล้ว`);
    } catch (error) {
      showToast(`ไม่สามารถสั่งงาน${label}ได้: ${error.message}`, true);
    } finally {
      btn.disabled = false;
    }
  }

  // ผูก Event ปุ่มต่างๆ
  led1ToggleBtn.addEventListener("click", () => {
    togglePin(CFG.PINS.LED1, state.led1, led1ToggleBtn, " LED1 ");
  });

  led2ToggleBtn.addEventListener("click", () => {
    togglePin(CFG.PINS.LED2, state.led2, led2ToggleBtn, "ปั๊มน้ำ ");
  });

  refreshBtn.addEventListener("click", async () => {
    refreshBtn.disabled = true;
    await refreshData();
    showToast("อัปเดตข้อมูลล่าสุดแล้ว");
    refreshBtn.disabled = false;
  });

  logoutBtn.addEventListener("click", () => {
    Auth.logout();
  });

  // นับถอยหลังอายุ Session/Cookie และดีดกลับหน้าแรกทันทีเมื่อหมดอายุ
  sessionTimer.textContent = formatRemaining(Math.max(0, session.expiresAt - Date.now()));
  Auth.startSessionWatcher(
    (remainingMs) => {
      sessionTimer.textContent = formatRemaining(remainingMs);
    },
    (reason) => {
      Auth.redirectToLogin(reason);
    }
  );

  // ดึงข้อมูลครั้งแรกและตั้งเวลาดึงอัตโนมัติ
  refreshData();
  window.setInterval(refreshData, CFG.POLL_INTERVAL_MS);
})();

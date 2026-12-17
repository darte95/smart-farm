/**
 * ไฟล์ตั้งค่ากลางสำหรับเชื่อมต่อ Blynk Cloud HTTP API
 * แยกออกจากไฟล์หลักเพื่อให้แก้ไขหรือเปลี่ยนอุปกรณ์ได้สะดวก
 */
window.BLYNK_CONFIG = Object.freeze({
  TEMPLATE_ID: "TMPL6gGjzIoGW",
  TEMPLATE_NAME: "IoT1",
  SERVER_URL: "https://sgp1.blynk.cloud",
  AUTH_TOKEN: "tCTFI_PBO3b-vxmnHYA1fCxvVAjIqTyD",

  PINS: Object.freeze({
    USER: "V4",      // ชื่อผู้ใช้สำหรับ Login
    PASS: "V5",      // รหัสผ่านสำหรับ Login
    LED1: "v3",      // LED1 สถานะเปิด-ปิด
    LED2: "v0",      // LED2 สถานะเปิด-ปิดปั๊มน้ำ
    TEMP1: "v1",     // Temp1 อุณหภูมิ (°C)
    HUMIDITY: "v2"   // Humidity ความชื้น (%)
  }),

  // ตั้งค่าการทำงานของหน้าเว็บ
  SESSION_DURATION_MINUTES: 30, // อายุ Session และ Cookie (นาที)
  POLL_INTERVAL_MS: 5000,       // ดึงข้อมูลจาก Blynk ทุก 5 วินาที
  ENABLE_CONTROLS: true,        // true = กดสลับเปิด-ปิด LED1/ปั๊มน้ำได้, false = แสดงสถานะอย่างเดียว

  // ชื่อ Cookie และ SessionStorage Key
  COOKIE_NAME: "smartfarm_iot_session",
  STORAGE_KEY: "smartfarm_iot_auth"
});

/**
 * สร้างฉากพื้นหลังธรรมชาติ Smart Farm ด้วย SVG
 * ประกอบด้วย: ท้องฟ้า เมฆ ดวงตะวัน ภูเขา บ้าน ต้นไม้ และลำธาร พร้อมแอนิเมชันนุ่มนวล
 */
(function initFarmScene() {
  const container = document.getElementById("farmScene");
  if (!container) return;

  container.innerHTML = `
    <!-- ดวงตะวันยามเช้า -->
    <svg class="sun-position" viewBox="0 0 180 180" aria-hidden="true">
      <defs>
        <radialGradient id="sunCoreGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffe799"/>
          <stop offset="65%" stop-color="#f5c64f"/>
          <stop offset="100%" stop-color="#e8a735"/>
        </radialGradient>
        <radialGradient id="sunHaloGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fce08d" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#fce08d" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle class="sun-halo" cx="90" cy="90" r="82" fill="url(#sunHaloGrad)"/>
      <g class="sun-rays" stroke="#ecc051" stroke-width="2.2" stroke-linecap="round" opacity="0.55">
        <line x1="90" y1="16" x2="90" y2="30"/>
        <line x1="90" y1="150" x2="90" y2="164"/>
        <line x1="16" y1="90" x2="30" y2="90"/>
        <line x1="150" y1="90" x2="164" y2="90"/>
        <line x1="38" y1="38" x2="48" y2="48"/>
        <line x1="132" y1="132" x2="142" y2="142"/>
        <line x1="142" y1="38" x2="132" y2="48"/>
        <line x1="48" y1="132" x2="38" y2="142"/>
      </g>
      <circle cx="90" cy="90" r="34" fill="url(#sunCoreGrad)"/>
    </svg>

    <!-- ฉากหลัก: เมฆ ภูเขา บ้าน ต้นไม้ ลำธาร -->
    <svg class="farm-scene-svg" viewBox="0 0 1440 430" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="mtnBack" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#bfd9d1" stop-opacity="0.68"/>
          <stop offset="100%" stop-color="#dceee3" stop-opacity="0.82"/>
        </linearGradient>
        <linearGradient id="mtnMid" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#8ec1a3" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="#c3e1cc" stop-opacity="0.9"/>
        </linearGradient>
        <linearGradient id="hillLeft" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#69b184" stop-opacity="0.78"/>
          <stop offset="100%" stop-color="#b4dcbe" stop-opacity="0.95"/>
        </linearGradient>
        <linearGradient id="hillRight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#78ba8d" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#cbe7cf" stop-opacity="0.96"/>
        </linearGradient>
        <linearGradient id="streamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#9ad7e8" stop-opacity="0.78"/>
          <stop offset="50%" stop-color="#6bc0da" stop-opacity="0.82"/>
          <stop offset="100%" stop-color="#48a3c4" stop-opacity="0.86"/>
        </linearGradient>
      </defs>

      <!-- ก้อนเมฆลอยช้าๆ -->
      <g class="cloud" fill="#ffffff" opacity="0.86">
        <path d="M180 96c0-14 12-25 27-25 4-16 19-28 38-28 19 0 35 12 39 29 14 2 24 12 24 24H180z"/>
      </g>
      <g class="cloud cloud-b" fill="#ffffff" opacity="0.76">
        <path d="M680 78c0-11 10-20 22-20 4-13 16-22 31-22 16 0 29 10 32 23 11 1 20 9 20 19H680z"/>
      </g>
      <g class="cloud cloud-c" fill="#ffffff" opacity="0.7">
        <path d="M1080 112c0-10 9-18 20-18 3-11 14-20 27-20 14 0 25 9 28 21 10 1 18 8 18 17H1080z"/>
      </g>

      <!-- นกบินไกลๆ -->
      <g class="bird-float" fill="none" stroke="#5b7f71" stroke-width="1.6" stroke-linecap="round" opacity="0.45">
        <path d="M430 115q8-8 16 0q8-8 16 0"/>
        <path d="M468 128q6-6 12 0q6-6 12 0"/>
      </g>

      <!-- ภูเขาชั้นไกล -->
      <path d="M0 315 Q160 175 340 248 T720 218 T1110 250 T1440 195 L1440 430 L0 430 Z" fill="url(#mtnBack)"/>

      <!-- ภูเขาชั้นกลาง -->
      <path d="M0 330 Q210 215 440 286 T890 255 T1260 282 L1440 248 L1440 430 L0 430 Z" fill="url(#mtnMid)"/>

      <!-- เนินหญ้าซ้าย (ที่ตั้งบ้านและต้นไม้) -->
      <path d="M0 308 Q240 262 540 332 T1060 368 L1060 430 L0 430 Z" fill="url(#hillLeft)"/>

      <!-- เนินหญ้าขวา -->
      <path d="M620 430 Q900 326 1180 316 Q1330 310 1440 296 L1440 430 Z" fill="url(#hillRight)"/>

      <!-- ลำธารคดเคี้ยวจากหุบเขา -->
      <path d="M770 288 C740 314 680 324 726 350 C786 382 890 388 864 430 L648 430 C692 396 664 374 636 352 C606 328 692 308 746 286 Z" fill="url(#streamGrad)"/>
      <path class="stream-ripple" d="M726 312 C698 326 672 338 696 354 C732 378 784 396 762 426" fill="none" stroke="#eefbff" stroke-width="2.6" stroke-linecap="round" opacity="0.72"/>
      <path class="stream-ripple slow" d="M750 324 C724 338 712 346 738 362 C776 386 818 398 810 426" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.58"/>

      <!-- แนวเส้นแปลงเกษตรเบาๆ บนเนินขวา -->
      <g fill="none" stroke="#539e6d" stroke-width="1.5" opacity="0.28">
        <path d="M1040 428 Q1210 356 1440 338"/>
        <path d="M1110 428 Q1250 374 1440 360"/>
        <path d="M1185 428 Q1305 390 1440 382"/>
      </g>

      <!-- บ้านสมาร์ทฟาร์ม (Smart Farmhouse) -->
      <g transform="translate(215, 250)">
        <!-- เงาใต้บ้าน -->
        <ellipse cx="64" cy="84" rx="70" ry="8" fill="#2d6646" opacity="0.18"/>
        <!-- ผนังบ้าน -->
        <rect x="16" y="34" width="96" height="48" rx="3" fill="#fdfcf7" stroke="#d5dfd6" stroke-width="1.2"/>
        <!-- หน้าบานไม้ด้านข้าง -->
        <rect x="86" y="48" width="18" height="34" rx="2" fill="#89a894"/>
        <!-- หน้าต่างแสงอุ่น -->
        <rect x="30" y="47" width="22" height="19" rx="2" fill="#f7e2a8" stroke="#6f8d7b" stroke-width="1.4"/>
        <line x1="41" y1="47" x2="41" y2="66" stroke="#6f8d7b" stroke-width="1.2"/>
        <line x1="30" y1="56.5" x2="52" y2="56.5" stroke="#6f8d7b" stroke-width="1.2"/>
        <rect x="60" y="47" width="16" height="19" rx="2" fill="#e8f3ee" stroke="#6f8d7b" stroke-width="1.4"/>
        <!-- หลังคาจั่วเขียวเข้ม -->
        <path d="M2 37 L64 2 L126 37 Z" fill="#285f42"/>
        <path d="M12 37 L64 8 L116 37 Z" fill="#327551"/>
        <!-- แผงโซลาร์เซลล์เล็กๆ บนหลังคา -->
        <polygon points="74,16 98,30 84,33 60,19" fill="#3b7fa1" stroke="#b9dce9" stroke-width="0.8"/>
        <!-- รั้วไม้หน้าบ้าน -->
        <g stroke="#d9d1c2" stroke-width="2.6" stroke-linecap="round">
          <line x1="-18" y1="74" x2="-18" y2="85"/>
          <line x1="-4" y1="74" x2="-4" y2="85"/>
          <line x1="120" y1="74" x2="120" y2="85"/>
          <line x1="134" y1="74" x2="134" y2="85"/>
          <line x1="148" y1="74" x2="148" y2="85"/>
          <line x1="-22" y1="78" x2="16" y2="78"/>
          <line x1="112" y1="78" x2="152" y2="78"/>
        </g>
      </g>

      <!-- ต้นไม้กลุ่มซ้าย -->
      <g class="tree-sway" transform="translate(86, 250)">
        <rect x="20" y="46" width="8" height="44" rx="3" fill="#6f5845"/>
        <circle cx="24" cy="36" r="24" fill="#3a8a59"/>
        <circle cx="8" cy="48" r="16" fill="#4aa16c"/>
        <circle cx="40" cy="46" r="17" fill="#2e7349"/>
      </g>
      <g class="tree-sway delay-1" transform="translate(148, 272)">
        <rect x="14" y="34" width="6" height="32" rx="2.5" fill="#7c634f"/>
        <polygon points="17,0 -4,40 38,40" fill="#2f7d4e"/>
        <polygon points="17,12 -1,46 35,46" fill="#449964"/>
      </g>
      <g class="tree-sway delay-2" transform="translate(382, 270)">
        <rect x="15" y="38" width="7" height="34" rx="3" fill="#6f5845"/>
        <circle cx="18" cy="28" r="20" fill="#449c66"/>
        <circle cx="31" cy="37" r="14" fill="#348252"/>
      </g>

      <!-- ต้นไม้กลุ่มขวา -->
      <g class="tree-sway delay-1" transform="translate(1090, 258)">
        <rect x="20" y="46" width="8" height="46" rx="3" fill="#6d5644"/>
        <circle cx="24" cy="34" r="25" fill="#3d915d"/>
        <circle cx="6" cy="47" r="16" fill="#52aa72"/>
        <circle cx="42" cy="46" r="18" fill="#2f764a"/>
      </g>
      <g class="tree-sway delay-2" transform="translate(1165, 244)">
        <rect x="16" y="44" width="7" height="44" rx="2.5" fill="#755c47"/>
        <polygon points="19,0 -4,52 42,52" fill="#2c7348"/>
        <polygon points="19,16 0,60 38,60" fill="#3f945f"/>
      </g>
      <g class="tree-sway" transform="translate(1285, 248)">
        <rect x="21" y="48" width="9" height="46" rx="3" fill="#6f5845"/>
        <circle cx="25" cy="36" r="27" fill="#348354"/>
        <circle cx="8" cy="50" r="18" fill="#4ea670"/>
        <circle cx="44" cy="48" r="17" fill="#2a6b44"/>
      </g>
    </svg>
  `;
})();

/**
 * ผูกแอนิเมชัน Ripple ให้กับปุ่มที่มีคลาส .btn-animated ทั้งหน้า
 */
document.addEventListener("click", (event) => {
  const button = event.target.closest(".btn-animated");
  if (!button || button.disabled) return;

  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement("span");

  ripple.className = "ripple";
  if (button.classList.contains("btn-outline") || button.classList.contains("btn-logout") || button.classList.contains("btn-toggle")) {
    if (!button.classList.contains("active-led") && !button.classList.contains("active-pump")) {
      ripple.classList.add("dark");
    }
  }

  ripple.style.width = `${size}px`;
  ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

  button.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
});

(() => {
  "use strict";

  const TELEGRAM_SVG = `
  <svg viewBox="0 0 48 48" width="100%" height="100%">
    <circle cx="24" cy="24" r="23" fill="#229ED9"/>
    <path d="M35 14.5 10.5 23.8c-1.4.55-1.4 1.35-.25 1.7l6.3 2 2.4 7.5c.3.85.5 1.2 1 1.2.55 0 .8-.25 1.1-.55l2.9-2.8 6 4.45c1.1.6 1.9.3 2.2-1l4-18.9c.4-1.7-.6-2.45-1.65-2.0Z" fill="#fff"/>
  </svg>`;

  const bubble = (text, bg) =>
    `<div class="sticker-bubble" style="background:${bg}">${text}</div>`;

  const STICKER_TYPES = [
    () => `<span class="sticker-emoji">🐱</span>`,
    () => `<span class="sticker-emoji">😻</span>`,
    () => `<span class="sticker-emoji">🐼</span>`,
    () => `<span class="sticker-emoji">🦆</span>`,
    () => `<span class="sticker-emoji">💙</span>`,
    () => `<span class="sticker-emoji">⭐</span>`,
    () => `<span class="sticker-emoji">🐾</span>`,
    () => `<div class="sticker-tg">${TELEGRAM_SVG}</div>`,
    () => bubble("Nice!", "#229ED9"),
    () => bubble("Cool!", "#111A32"),
    () => bubble("OK", "#111A32"),
  ];

  let stickerLayer = null;

  function buildBackground() {
    const loginScreen = document.getElementById("login-screen");
    if (!loginScreen) return;

    const blurLayer = document.createElement("div");
    blurLayer.id = "login-blur-bg";

    stickerLayer = document.createElement("div");
    stickerLayer.id = "sticker-bg-fixed";

    const count = 55;
    for (let i = 0; i < count; i++) {
      const wrap = document.createElement("div");
      wrap.className = "sticker-item";
      wrap.innerHTML = STICKER_TYPES[Math.floor(Math.random() * STICKER_TYPES.length)]();

      wrap.style.left = Math.random() * 100 + "%";
      wrap.style.top = Math.random() * 100 + "%";

      const scale = 0.6 + Math.random() * 0.7;
      wrap.style.setProperty("--s", scale);

      const floatDur = 4 + Math.random() * 5;
      const wiggleDur = 3 + Math.random() * 4;
      const delay = Math.random() * 4;
      const floatAnim = Math.random() > 0.5 ? "sticker-float-a" : "sticker-float-b";

      wrap.style.animation =
        `${floatAnim} ${floatDur}s ease-in-out ${delay}s infinite, ` +
        `sticker-wiggle ${wiggleDur}s ease-in-out ${delay}s infinite`;

      stickerLayer.appendChild(wrap);
    }

    loginScreen.prepend(stickerLayer);
    loginScreen.prepend(blurLayer);

    initMotionParallax();
  }

  // ===== حركة الستيكرز مع حركة الموبايل (ترجع لمكانها لو ثبت) =====
  function initMotionParallax() {
    let offsetX = 0, offsetY = 0;
    let velX = 0, velY = 0;

    const STIFFNESS = 0.06;   // قوة الرجوع للمنتصف (الزنبرك)
    const DAMPING = 0.88;     // تخميد الحركة (كل ما قل الرقم كل ما رجعت أسرع)
    const SENSITIVITY = 0.9;  // حساسية الاستجابة لحركة الموبايل
    const MAX_OFFSET = 28;    // أقصى مسافة تتحرك فيها الستيكرز (بالبكسل)

    function onMotion(event) {
      const acc = event.accelerationIncludingGravity || event.acceleration;
      if (!acc) return;
      const ax = acc.x || 0;
      const ay = acc.y || 0;
      velX += ax * SENSITIVITY;
      velY += -ay * SENSITIVITY;
    }

    function tick() {
      // قوة زنبرك تسحب العناصر للمنتصف (offset = 0)
      velX += -offsetX * STIFFNESS;
      velY += -offsetY * STIFFNESS;
      velX *= DAMPING;
      velY *= DAMPING;
      offsetX += velX;
      offsetY += velY;

      offsetX = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, offsetX));
      offsetY = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, offsetY));

      if (stickerLayer) {
        stickerLayer.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
      }
      requestAnimationFrame(tick);
    }

    function enableMotion() {
      window.addEventListener("devicemotion", onMotion);
      requestAnimationFrame(tick);
    }

    // iOS 13+ بيحتاج إذن صريح من المستخدم (لازم يتم بعد لمسة/ضغطة)
    const needsPermission =
      typeof DeviceMotionEvent !== "undefined" &&
      typeof DeviceMotionEvent.requestPermission === "function";

    if (needsPermission) {
      const requestOnce = () => {
        DeviceMotionEvent.requestPermission()
          .then((state) => {
            if (state === "granted") enableMotion();
          })
          .catch(() => {});
        document.removeEventListener("touchstart", requestOnce);
        document.removeEventListener("click", requestOnce);
      };
      document.addEventListener("touchstart", requestOnce, { once: true });
      document.addEventListener("click", requestOnce, { once: true });
    } else {
      // أندرويد ومعظم المتصفحات التانية مش محتاجة إذن
      enableMotion();
    }
  }

  document.addEventListener("DOMContentLoaded", buildBackground);
})();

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

  let items = [];

  function buildBackground() {
    const loginScreen = document.getElementById("login-screen");
    if (!loginScreen) return;

    const blurLayer = document.createElement("div");
    blurLayer.id = "login-blur-bg";

    const stickerLayer = document.createElement("div");
    stickerLayer.id = "sticker-bg-fixed";

    const count = 55;
    for (let i = 0; i < count; i++) {
      // الطبقة الخارجية: بتتحرك بالضغطة (touch-follow) عبر transform
      const wrap = document.createElement("div");
      wrap.className = "sticker-item";

      // الطبقة الداخلية: عندها حركة العوم والميل الدايمة (float/wiggle)
      const inner = document.createElement("div");
      inner.className = "sticker-anim";
      inner.innerHTML = STICKER_TYPES[Math.floor(Math.random() * STICKER_TYPES.length)]();

      const scale = 0.6 + Math.random() * 0.7;
      inner.style.setProperty("--s", scale);

      const floatDur = 4 + Math.random() * 5;
      const wiggleDur = 3 + Math.random() * 4;
      const delay = Math.random() * 4;
      const floatAnim = Math.random() > 0.5 ? "sticker-float-a" : "sticker-float-b";

      inner.style.animation =
        `${floatAnim} ${floatDur}s ease-in-out ${delay}s infinite, ` +
        `sticker-wiggle ${wiggleDur}s ease-in-out ${delay}s infinite`;

      wrap.appendChild(inner);
      stickerLayer.appendChild(wrap);

      items.push({
        el: wrap,
        rx: Math.random(), // موضع نسبي (0-1) بالنسبة لعرض الشاشة
        ry: Math.random(), // موضع نسبي (0-1) بالنسبة لارتفاع الشاشة
        bx: 0, by: 0,      // الموضع الأصلي بالبكسل (يتحسب حسب حجم الشاشة)
        ox: 0, oy: 0,      // الإزاحة الحالية بسبب الضغطة
        vx: 0, vy: 0,      // السرعة (للحركة الطبيعية/الزنبرك)
      });
    }

    loginScreen.prepend(stickerLayer);
    loginScreen.prepend(blurLayer);

    recalcBasePositions();
    window.addEventListener("resize", recalcBasePositions);
    window.addEventListener("orientationchange", recalcBasePositions);

    initTouchFollow();
  }

  function recalcBasePositions() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    items.forEach((it) => {
      it.bx = it.rx * w;
      it.by = it.ry * h;
    });
  }

  // ===== الستيكرز تتجمع عند نقطة الضغط وتتبع حركة الإصبع، وترجع لمكانها لما تسيب الشاشة =====
  function initTouchFollow() {
    let touchActive = false;
    let touchX = 0;
    let touchY = 0;

    const RADIUS = 240;      // نطاق تأثير الضغطة (بالبكسل) حوالين نقطة اللمس
    const ATTRACT = 0.1;     // قوة الجذب ناحية نقطة الضغط
    const STIFFNESS = 0.05;  // قوة الرجوع للمكان الأصلي (زنبرك) لما تسيب الشاشة
    const DAMPING = 0.82;    // تخميد الحركة عشان تبقى ناعمة مش مهتزة

    function setTouchPos(e) {
      const point = (e.touches && e.touches[0]) || e;
      touchX = point.clientX;
      touchY = point.clientY;
    }
    function onStart(e) {
      touchActive = true;
      setTouchPos(e);
    }
    function onMove(e) {
      if (touchActive) setTouchPos(e);
    }
    function onEnd() {
      touchActive = false;
    }

    document.addEventListener("touchstart", onStart, { passive: true });
    document.addEventListener("touchmove", onMove, { passive: true });
    document.addEventListener("touchend", onEnd, { passive: true });
    document.addEventListener("touchcancel", onEnd, { passive: true });

    // دعم الماوس كمان عشان تقدر تجرب التأثير من الكمبيوتر
    document.addEventListener("mousedown", onStart);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onEnd);

    function tick() {
      items.forEach((it) => {
        const curX = it.bx + it.ox;
        const curY = it.by + it.oy;

        if (touchActive) {
          const dx = touchX - curX;
          const dy = touchY - curY;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < RADIUS) {
            const pull = (1 - dist / RADIUS) * ATTRACT;
            it.vx += dx * pull;
            it.vy += dy * pull;
          }
        } else {
          it.vx += -it.ox * STIFFNESS;
          it.vy += -it.oy * STIFFNESS;
        }

        it.vx *= DAMPING;
        it.vy *= DAMPING;
        it.ox += it.vx;
        it.oy += it.vy;

        it.el.style.transform = `translate(${it.ox}px, ${it.oy}px)`;
      });
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", buildBackground);
})();

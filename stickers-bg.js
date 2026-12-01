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
      it.el.style.left = `${it.bx}px`;
      it.el.style.top = `${it.by}px`;
    });
  }

  // ===== كل الستيكرز تتجمع في مساحة واسعة حول الإصبع وتتبع حركته =====
  function initTouchFollow() {
    let pointerActive = false;
    let pointerX = 0;
    let pointerY = 0;

    const STIFFNESS = 0.28;
    const DAMPING = 0.70;
    const CLUSTER_RADIUS = 178;
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
    const SHAPES = ["circle", "star", "triangle", "square", "diamond", "hexagon"];
    let shapeIndex = -1;

    // يحسب نقطة على حدود شكل منتظم عند زاوية محددة.
    function polygonBoundaryRadius(theta, sides, rotation, radius) {
      const apothem = radius * Math.cos(Math.PI / sides);
      const sector = (Math.PI * 2) / sides;
      const normalAngle = rotation + Math.PI / sides;
      const delta = ((theta - normalAngle + sector / 2) % sector + sector) % sector - sector / 2;
      return apothem / Math.cos(delta);
    }

    // تقاطع شعاع خارج من المركز مع حدود النجمة ذات الرؤوس العشرة.
    function starBoundaryRadius(theta, radius) {
      const vertices = [];
      for (let i = 0; i < 10; i++) {
        const angle = -Math.PI / 2 + i * Math.PI / 5;
        const r = i % 2 === 0 ? radius : radius * 0.46;
        vertices.push({ x: Math.cos(angle) * r, y: Math.sin(angle) * r });
      }

      const dx = Math.cos(theta);
      const dy = Math.sin(theta);
      for (let i = 0; i < vertices.length; i++) {
        const a = vertices[i];
        const b = vertices[(i + 1) % vertices.length];
        const ex = b.x - a.x;
        const ey = b.y - a.y;
        const denominator = dx * ey - dy * ex;
        if (Math.abs(denominator) < 1e-8) continue;

        const t = (a.x * ey - a.y * ex) / denominator;
        const u = (a.x * dy - a.y * dx) / denominator;
        if (t >= 0 && u >= 0 && u <= 1) return t;
      }
      return radius;
    }

    function getShapeBoundary(shape, theta) {
      if (shape === "circle") return CLUSTER_RADIUS;
      if (shape === "star") return starBoundaryRadius(theta, CLUSTER_RADIUS);
      if (shape === "triangle") return polygonBoundaryRadius(theta, 3, -Math.PI / 2, CLUSTER_RADIUS);
      if (shape === "square") return polygonBoundaryRadius(theta, 4, -Math.PI / 2, CLUSTER_RADIUS);
      if (shape === "diamond") return polygonBoundaryRadius(theta, 4, -Math.PI / 4, CLUSTER_RADIUS);
      return polygonBoundaryRadius(theta, 6, -Math.PI / 2, CLUSTER_RADIUS);
    }

    // كل ضغطة تختار نمطًا مختلفًا، مع توزيع متوازن للستيكرز داخل حدوده.
    function arrangeCluster() {
      shapeIndex = (shapeIndex + 1) % SHAPES.length;
      const shape = SHAPES[shapeIndex];

      items.forEach((it, index) => {
        const angle = index * GOLDEN_ANGLE - Math.PI / 2;
        const fill = Math.sqrt((index + 0.5) / items.length);
        const distance = getShapeBoundary(shape, angle) * fill;
        it.clusterX = Math.cos(angle) * distance;
        it.clusterY = Math.sin(angle) * distance;
      });
    }

    arrangeCluster();

    function updatePointer(e) {
      const rect = document.getElementById("sticker-bg-fixed").getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    }

    function onStart(e) {
      if (e.isPrimary === false) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      pointerActive = true;
      arrangeCluster();
      updatePointer(e);
    }

    function onMove(e) {
      if (!pointerActive || e.isPrimary === false) return;
      updatePointer(e);
    }

    function onEnd() {
      pointerActive = false;
    }

    // الاستماع على window يضمن استمرار التتبع حتى لو الإصبع اتحرك خارج العنصر.
    window.addEventListener("pointerdown", onStart, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onEnd, { passive: true });
    window.addEventListener("pointercancel", onEnd, { passive: true });
    window.addEventListener("blur", onEnd);

    function tick() {
      items.forEach((it) => {
        const currentX = it.bx + it.ox;
        const currentY = it.by + it.oy;
        const targetX = pointerActive ? pointerX + it.clusterX : it.bx;
        const targetY = pointerActive ? pointerY + it.clusterY : it.by;

        it.vx += (targetX - currentX) * STIFFNESS;
        it.vy += (targetY - currentY) * STIFFNESS;
        it.vx *= DAMPING;
        it.vy *= DAMPING;
        it.ox += it.vx;
        it.oy += it.vy;

        it.el.style.transform = `translate3d(${it.ox}px, ${it.oy}px, 0)`;
      });
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", buildBackground);
})();

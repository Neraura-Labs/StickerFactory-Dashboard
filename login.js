(() => {
  "use strict";
  const form = document.getElementById("login-form");
  const error = document.getElementById("login-error");
  const button = form.querySelector('button[type="submit"]');
  const cfg = window.STICKER_FACTORY_CONFIG || {};
  const apiBase = String(cfg.API_BASE_URL || "").replace(/\/$/, "");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    error.textContent = "";
    button.disabled = true;
    button.textContent = "جارٍ التحقق…";
    const username = document.getElementById("login-username").value.trim();
    const passwordInput = document.getElementById("login-password");
    try {
      if (!apiBase) throw new Error("عنوان السيرفر غير مضبوط في config.js.");
      const response = await fetch(apiBase + "/v1/auth/owner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password: passwordInput.value })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.access_token) {
        throw new Error(data.detail || data.message || "اسم المستخدم أو كلمة المرور غير صحيحة.");
      }
      sessionStorage.setItem("sf_access", data.access_token);
      sessionStorage.setItem("sf_refresh", data.refresh_token || "");
      window.location.assign("./dashboard/");
    } catch (err) {
      error.textContent = err.message || "تعذر تسجيل الدخول. حاول مرة أخرى.";
      passwordInput.value = "";
      button.disabled = false;
      button.textContent = "دخول";
    }
  });

  if (sessionStorage.getItem("sf_access")) {
    window.location.replace("./dashboard/");
  }
})();

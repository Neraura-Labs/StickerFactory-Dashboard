(() => {
  "use strict";
  const cfg = window.STICKER_FACTORY_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const state = { accessToken: "", refreshToken: "", role: "", userId: "", features: {}, page: "overview", loading: false, userSearch: "", librarySearch: "", libraryTelegramId: "" };
  const titles = {
    overview: "نظرة عامة", users: "المستخدمون", credits: "شحن الرصيد", generations: "عمليات التوليد",
    reports: "البلاغات", publications: "مراجعة النشر", library: "إدارة المكتبات", plans: "الباقات", payments: "التحويلات اليدوية", providers: "مزودو التوليد", audit: "سجل النشاط", "bot-settings": "إعدادات البوت"
  };
  const apiBase = String(cfg.API_BASE_URL || "").replace(/\/$/, "");
  const extraBotMessageFields = [["audio_conversion_unavailable","تعذر تحويل الصوت"],["audio_saved_instructions","تعليمات استخدام التسجيل المحفوظ"],["audio_save_error","فشل حفظ التسجيل"],["sticker_unavailable","إنشاء الاستيكرات غير متاح"],["sticker_prompt","تعليمات وصف الاستيكر"],["animated_unavailable","الاستيكرات المتحركة غير متاحة"],["animated_prompt","تعليمات وصف الحركة"],["audio_delete_unavailable","إدارة التسجيلات غير متاحة"],["audio_delete_usage","طريقة حذف التسجيل"],["audio_delete_success","نجاح حذف التسجيل"],["audio_delete_missing","التسجيل غير موجود"],["voice_conversion_unavailable","تحويل الصوت غير متاح"],["voice_conversion_prompt","تعليمات تحويل الصوت"],["voice_conversion_invalid","بيانات تحويل الصوت غير صحيحة"],["speech_unavailable","إنشاء الصوت غير متاح"],["speech_prompt","تعليمات تحويل النص لصوت"],["sfx_unavailable","المؤثرات الصوتية غير متاحة"],["sfx_invalid_prefix","مقدمة خطأ إعداد المؤثر"],["template_usage","طريقة استخدام القالب"],["template_inputs_invalid","صيغة مدخلات القالب غير صحيحة"],["template_run_error_prefix","مقدمة خطأ تشغيل القالب"],["confirm_usage","طريقة تأكيد التحويل"],["confirm_unavailable","تأكيد التحويل غير متاح"],["topup_unavailable","الشحن غير متاح"],["support_prompt","تعليمات التواصل مع الدعم"],["support_missing","الدعم غير متاح"],["balance_unavailable","عرض الرصيد غير متاح"],["new_character_unavailable","إنشاء شخصية غير متاح"],["notifications_empty","لا توجد إشعارات"],["templates_unavailable","القوالب غير متاحة"],["templates_intro","مقدمة قائمة القوالب"],["library_page_empty","صفحة المكتبة فارغة"],["character_creation_unavailable","إنشاء الشخصيات غير متاح"],["character_start_error","فشل بدء إنشاء الشخصية"],["character_start_prompt","بداية إنشاء الشخصية"],["characters_empty","قائمة الشخصيات فارغة"],["callback_notifications_unavailable","الإشعارات غير متاحة"],["callback_publish_unavailable","النشر غير متاح"],["callback_publish_success","نجاح طلب النشر"],["callback_publish_error","فشل طلب النشر"],["callback_withdraw_success","نجاح سحب المشاركة"],["callback_withdraw_error","فشل سحب المشاركة"],["callback_library_unavailable","المكتبة غير متاحة"],["callback_library_saved","نجاح حفظ الاستيكر"],["callback_library_already_saved","الاستيكر محفوظ بالفعل"],["callback_library_save_error","فشل حفظ الاستيكر"],["callback_likes_unavailable","الإعجابات غير متاحة"],["callback_like_success","نجاح تسجيل الإعجاب"],["callback_like_error","فشل تسجيل الإعجاب"],["callback_topup_choose","اختيار باقة الشحن"],["callback_confirm_instructions","تأكيد تعليمات التحويل"],["callback_balance_loading","تحميل الرصيد"],["callback_support","التواصل مع الدعم"],["callback_topup_unavailable","الشحن غير متاح"],["callback_payment_method_choose","اختيار وسيلة التحويل"],["callback_topup_invalid","طلب الشحن غير صالح"],["callback_payment_method_disabled","وسيلة الدفع غير مفعلة"],["callback_payment_method_unavailable","وسيلة التحويل غير متاحة"],["callback_transfer_created","نجاح إنشاء طلب التحويل"],["callback_transfer_create_error","فشل إنشاء طلب التحويل"],["callback_character_loading","تحميل الشخصيات"],["callback_character_default_disabled","اختيار الشخصية غير مفعل"],["callback_character_unavailable","الشخصيات غير متاحة"],["callback_character_selected","نجاح اختيار الشخصية"],["callback_character_select_error","فشل اختيار الشخصية"],["callback_character_create","بدء إنشاء الشخصية"],["callback_character_create_unavailable","إنشاء الشخصية غير متاح"],["character_state_load_error","تعذر تحميل حالة إنشاء الشخصية"],["character_save_uncertain","نتيجة حفظ سابقة غير مؤكدة"],["character_cancel_error","فشل إلغاء إنشاء الشخصية"],["character_cancel_success","نجاح إلغاء إنشاء الشخصية"],["character_name_invalid","اسم الشخصية غير صالح"],["character_state_save_error","فشل حفظ خطوة إنشاء الشخصية"],["character_description_prompt","طلب وصف الشخصية"],["character_description_invalid","وصف الشخصية غير صالح"],["character_visual_prompt","طلب الوصف البصري للشخصية"],["character_visual_invalid","الوصف البصري غير صالح"],["character_save_start_error","فشل بدء حفظ الشخصية"],["character_save_uncertain_result","تعذر تأكيد حفظ الشخصية"],["character_saved","نجاح حفظ الشخصية"],["character_flow_restart","إعادة بدء تدفق إنشاء الشخصية"],["topup_schema_unavailable","خدمة الشحن غير متاحة"],["topup_empty","لا توجد باقات شحن"],["topup_choose","اختيار باقة الشحن"],["balance_success","رسالة عرض الرصيد"],["job_reference","رقم الطلب"],["callback_payment_method_prompt","تعليمات اختيار وسيلة التحويل"],["button_download_prefix","بادئة زر تحميل الاستيكر"],["button_save_prefix","بادئة زر حفظ الاستيكر"],["button_like_label","نص زر الإعجاب"],["button_publish_prefix","بادئة زر طلب النشر"],["button_withdraw_prefix","بادئة زر سحب المشاركة"],["button_page_previous","زر الصفحة السابقة"],["button_page_next","زر الصفحة التالية"],["button_explore_public","زر استكشاف المكتبة العامة"],["button_open_library","زر فتح المكتبة الشخصية"],["button_back","زر الرجوع"],["button_template_main","زر العودة من القوالب"],["button_character_new","زر إنشاء شخصية جديدة"],["button_character_current_prefix","بادئة الشخصية الحالية"],["button_character_use_prefix","بادئة اختيار الشخصية"],["button_notification_read_prefix","بادئة زر تعليم الإشعار كمقروء"],["button_notifications_refresh","زر تحديث الإشعارات"],["button_support_open","زر فتح الدعم"],["library_header","عنوان المكتبة الشخصية"],["library_owned_label","وصف الاستيكر المنشور"],["library_saved_label","وصف الاستيكر المحفوظ"],["library_visibility_private","حالة الاستيكر الخاص"],["library_visibility_pending","حالة انتظار المراجعة"],["library_visibility_public","حالة الاستيكر المنشور"],["library_visibility_rejected","حالة رفض النشر"],["library_visibility_withdrawn","حالة سحب المشاركة"],["library_moderation_note_prefix","بادئة ملاحظة المراجعة"],["library_pagination","رسالة أرقام صفحات المكتبة"],["public_library_header","عنوان المكتبة العامة"],["public_library_intro","وصف المكتبة العامة"],["characters_header","عنوان الشخصيات"],["character_default_marker","علامة الشخصية الافتراضية"],["character_regular_marker","علامة الشخصية العادية"],["characters_more","رسالة عدد الشخصيات الإضافية"],["notifications_header","عنوان الإشعارات"],["notifications_unread_marker","علامة الإشعار غير المقروء"],["notifications_read_marker","علامة الإشعار المقروء"],["notification_review_note_prefix","بادئة ملاحظة مراجعة الإشعار"],["topup_package_label","نمط عرض باقة الشحن"],["template_required_inputs_prompt","مقدمة تعليمات مدخلات القالب"],["transfer_submitted_header","عنوان تسجيل التحويل"],["transfer_receipt_instructions","تعليمات إرسال إيصال التحويل"],["transfer_support_missing","رسالة عدم توفر دعم التحويل"],["topup_request_header","عنوان طلب الشحن"],["topup_request_amount","سطر مبلغ طلب الشحن"],["topup_request_method","سطر وسيلة التحويل"],["topup_request_destination","سطر بيانات التحويل"],["topup_request_code","سطر كود الطلب"],["topup_request_id","سطر رقم الطلب"],["topup_request_confirm","تعليمات تأكيد طلب الشحن"],["topup_request_safety","تنبيه أمان طلب الشحن"],["character_default_selected_message","رسالة تأكيد الشخصية الافتراضية"],["character_start_conflict","رسالة تعارض إنشاء الشخصية"],["feature_disabled","رسالة إيقاف الخدمة من إعدادات البوت"],["command_disabled","رسالة إيقاف الأمر من إعدادات البوت"],["button_disabled","رسالة إيقاف الزر المخفي"],["sticker_untitled","اسم الاستيكر الافتراضي"],["sticker_generic","نوع الاستيكر الافتراضي"],["character_untitled","اسم الشخصية الافتراضي"],["character_generic","نوع الشخصية الافتراضي"],["template_generic","اسم القالب الافتراضي"],["notification_generic","اسم الإشعار الافتراضي"],["topup_package_generic","اسم باقة الشحن الافتراضي"],["callback_like_count_suffix","وصف عدد الإعجابات"],["callback_library_loading","تحميل المكتبة"],["callback_notifications_loading","تحميل الإشعارات"],["callback_public_loading","تحميل المكتبة العامة"],["callback_templates_loading","تحميل القوالب"],["template_run_error_suffix","تكملة رسالة فشل تشغيل القالب"],["template_value_placeholder","القيمة الافتراضية لمدخلات القالب"],["character_name_fallback","اسم الشخصية عند غياب الاسم"],["animated_invalid_duration","رسالة مدة الحركة غير الصحيحة"]];
  const botFeatureFields = [["generation","إنشاء الاستيكرات الثابتة"],["animated","الاستيكرات المتحركة"],["audio","إنشاء وإدارة الصوت"],["sfx","المؤثرات الصوتية"],["voice_conversion","تحويل الصوت"],["library","المكتبة الشخصية"],["public_library","المكتبة العامة"],["characters","الشخصيات"],["templates","القوالب الجاهزة"],["notifications","الإشعارات"],["support","الدعم"],["topup","الشحن"],["balance","عرض الرصيد"],["transfers","تأكيد التحويل"],["sharing","النشر والسحب من المكتبة العامة"]];
  const botButtonMessageLimits = {
    button_download_prefix: 16, button_save_prefix: 16, button_publish_prefix: 16,
    button_withdraw_prefix: 16, button_notification_read_prefix: 16,
    button_character_current_prefix: 46, button_character_use_prefix: 40,
    button_like_label: 54, button_page_previous: 64, button_page_next: 64,
    button_explore_public: 64, button_open_library: 64, button_back: 64,
    button_template_main: 64, button_character_new: 64,
    button_notifications_refresh: 64, button_support_open: 64, topup_package_label: 64
  };

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }
  function date(value) {
    if (!value) return "—";
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? "—" : parsed.toLocaleString("ar-EG");
  }
  function money(minor, currency) {
    const amount = Number(minor || 0) / 100;
    return new Intl.NumberFormat("ar-EG", { style: "currency", currency: currency || "USD", maximumFractionDigits: 2 }).format(amount);
  }
  function showToast(message, isError = false) {
    const toast = $("toast");
    toast.textContent = message;
    toast.className = "toast visible" + (isError ? " error" : "");
    window.setTimeout(() => { toast.className = "toast"; }, 3200);
  }
  function redirectToLogin() {
    window.location.replace("../");
  }
  function persistSession() {
    sessionStorage.setItem("sf_access", state.accessToken);
    sessionStorage.setItem("sf_refresh", state.refreshToken);
  }
  function restoreSession() {
    state.accessToken = sessionStorage.getItem("sf_access") || "";
    state.refreshToken = sessionStorage.getItem("sf_refresh") || "";
  }
  function clearSession() {
    state.accessToken = "";
    state.refreshToken = "";
    state.role = "";
    sessionStorage.removeItem("sf_access");
    sessionStorage.removeItem("sf_refresh");
  }
  async function signIn(username, password) {
    if (!apiBase) throw new Error("عنوان السيرفر غير مضبوط في config.js.");
    const response = await fetch(apiBase + "/v1/auth/owner/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.access_token) {
      throw new Error(data.detail || data.message || "اسم المستخدم أو كلمة المرور غير صحيحة.");
    }
    state.accessToken = data.access_token;
    state.refreshToken = data.refresh_token || "";
    persistSession();
    await verifyAdmin();
  }
  async function refreshSession() {
    if (!state.refreshToken || !apiBase) return false;
    const response = await fetch(apiBase + "/v1/auth/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: state.refreshToken })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.access_token) return false;
    state.accessToken = data.access_token;
    state.refreshToken = data.refresh_token || state.refreshToken;
    persistSession();
    return true;
  }
  async function api(path, options = {}, retried = false) {
    const response = await fetch(apiBase + path, {
      ...options,
      headers: {
        "Authorization": "Bearer " + state.accessToken,
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });
    if (response.status === 401 && !retried && await refreshSession()) return api(path, options, true);
    if (response.status === 401) {
      clearSession();
      redirectToLogin();
      throw new Error("انتهت الجلسة");
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.detail || data.message || "تعذر تحميل البيانات.");
    return data;
  }
  async function verifyAdmin() {
    const data = await api("/v1/admin/me");
    state.role = data.role || "admin";
    state.userId = data.user?.id || "";
    state.features = data.features || {};
    const rolePages = {
      owner: ["overview", "users", "credits", "generations", "reports", "publications", "library", "plans", "payments", "providers", "audit", "bot-settings"],
      admin: ["overview", "users", "credits", "generations", "reports", "publications", "library", "plans", "payments", "providers", "audit"],
      support: ["overview", "users", "generations"],
      moderator: ["overview", "reports", "publications"]
    };
    const allowed = rolePages[state.role] || [];
    document.querySelectorAll(".nav-link").forEach(button => {
      button.classList.toggle("hidden", !allowed.includes(button.dataset.page) || (button.dataset.page === "payments" && !state.features.manual_topups) || (button.dataset.page === "credits" && !state.features.credit_adjustments));
    });
    $("dashboard").classList.remove("hidden");
    const savedPage = sessionStorage.getItem("sf_admin_page") || "overview";
    await navigate(allowed.includes(savedPage) ? savedPage : "overview");
  }
  function setLoading() {
    $("content").innerHTML = '<div class="loading-state">جارٍ تحميل البيانات…</div>';
  }
  function statCard(label, value, hint, icon) {
    return '<article class="stat-card"><div class="stat-top"><span>' + escapeHtml(label) + '</span><b>' + icon + '</b></div><strong>' + Number(value || 0).toLocaleString("ar-EG") + '</strong><small>' + escapeHtml(hint) + '</small></article>';
  }
  function table(headers, rows, emptyText = "لا توجد بيانات لعرضها") {
    if (!rows.length) return '<div class="empty-state">' + escapeHtml(emptyText) + '</div>';
    return '<div class="table-wrap"><table><thead><tr>' + headers.map(x => '<th>' + escapeHtml(x) + '</th>').join("") + '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(cell => '<td>' + cell + '</td>').join("") + '</tr>').join("") + '</tbody></table></div>';
  }
  function status(value) {
    const key = String(value || "unknown").toLowerCase();
    const safe = ["active", "succeeded", "resolved", "enabled"].includes(key) ? "good" :
      ["failed", "suspended", "dismissed", "disabled"].includes(key) ? "bad" :
      ["processing", "queued", "open", "reviewing"].includes(key) ? "pending" : "neutral";
    return '<span class="status ' + safe + '">' + escapeHtml(value || "غير محدد") + '</span>';
  }
  async function renderOverview() {
    const [overview, jobs, reports] = await Promise.all([
      api("/v1/admin/overview"), api("/v1/admin/generations?limit=6"), api("/v1/admin/reports?limit=5")
    ]);
    const o = overview.overview || {};
    $("content").innerHTML =
      '<div class="welcome-row"><div><h2>أهلًا بيك في مركز التحكم</h2><p>متابعة تشغيل StickerFactory وإدارة بيانات المنصة من مكان واحد.</p></div><span class="live-label">بيانات مباشرة</span></div>' +
      '<div class="stats-grid">' +
      statCard("إجمالي المستخدمين", o.users, "الحسابات المسجلة", "♙") +
      statCard("الاستيكرات", o.stickers, "الأصول المحفوظة", "✦") +
      statCard("عمليات التوليد", o.generations, "كل الطلبات", "◷") +
      statCard("البلاغات", o.reports, "بلاغات المجتمع", "⚑") +
      statCard("مزودو التوليد", o.providers, "المزودون المسجلون", "⌘") +
      '</div><div class="two-column"><section class="panel"><div class="panel-heading"><h3>أحدث عمليات التوليد</h3><button class="text-button" data-go="generations">عرض الكل</button></div>' +
      table(["الطلب", "النوع", "الحالة", "التقدم", "التاريخ"], (jobs.items || []).map(x => [
        '<code>' + escapeHtml(String(x.id).slice(0, 8)) + '</code>', escapeHtml(x.generation_type),
        status(x.status), escapeHtml(x.progress) + "%", date(x.created_at)
      ])) +
      '</section><section class="panel"><div class="panel-heading"><h3>بلاغات تحتاج مراجعة</h3><button class="text-button" data-go="reports">عرض الكل</button></div>' +
      table(["السبب", "الحالة", "تاريخ البلاغ"], (reports.items || []).map(x => [
        escapeHtml(x.reason), status(x.status), date(x.created_at)
      ])) + '</section></div>';
  }
  async function renderUsers() {
    const data = await api("/v1/admin/users?limit=50");
    const items = data.items || [];
    $("content").innerHTML = '<section class="panel"><div class="panel-heading"><div><h2>المستخدمون</h2><p>الحسابات المسجلة وحالتها ورصيد كل حساب.</p></div><span class="count-chip">' + items.length + ' نتيجة</span></div>' +
      table(["المستخدم", "Telegram ID", "اسم المستخدم", "الحالة", "الرصيد", "تاريخ التسجيل", "إجراء"], items.map(x => [
        '<strong>' + escapeHtml(x.display_name || "بدون اسم") + '</strong><small class="subline">' + escapeHtml(String(x.id).slice(0, 12)) + '</small>',
        escapeHtml(x.telegram_id || "—"), escapeHtml(x.telegram_username ? "@" + x.telegram_username : "—"),
        status(x.account_status), Number(x.credit_balance || 0).toLocaleString("ar-EG"), date(x.created_at),
        state.features.user_status && x.id !== state.userId
          ? '<button data-user-status="' + escapeHtml(x.id) + '" data-current-status="' + escapeHtml(x.account_status || "active") + '">' + (x.account_status === "suspended" ? "تفعيل" : "إيقاف") + '</button>'
          : '<span class="muted">—</span>'
      ])) + '</section>';
  }
  async function renderCredits() {
    const search = String(state.userSearch || "").trim();
    const data = search
      ? await api("/v1/admin/users?limit=50&search=" + encodeURIComponent(search))
      : { items: [] };
    const items = data.items || [];
    $("content").innerHTML = '<section class="panel"><div class="panel-heading"><div><h2>شحن الرصيد</h2><p>ابحث برقم Telegram ID لعرض الحساب ورصيده الحالي ثم إضافة النقاط.</p></div><span class="count-chip">' + items.length + ' نتيجة</span></div>' +
      '<form class="user-search-form" id="credit-search-form"><label for="credit-telegram-search">رقم Telegram ID</label><input id="credit-telegram-search" name="search" type="text" inputmode="numeric" autocomplete="off" placeholder="اكتب Telegram ID للبحث" value="' + escapeHtml(search) + '"><button type="submit" class="secondary-button">بحث</button>' +
      (search ? '<button type="button" class="clear-user-search" data-clear-credit-search>مسح البحث</button>' : '') + '</form>' +
      table(["المستخدم", "Telegram ID", "اسم المستخدم", "الحالة", "الرصيد الحالي", "تاريخ التسجيل", "إجراء"], items.map(x => [
        '<strong>' + escapeHtml(x.display_name || "بدون اسم") + '</strong><small class="subline">' + escapeHtml(String(x.id).slice(0, 12)) + '</small>',
        escapeHtml(x.telegram_id || "—"), escapeHtml(x.telegram_username ? "@" + x.telegram_username : "—"),
        status(x.account_status), Number(x.credit_balance || 0).toLocaleString("ar-EG"), date(x.created_at),
        state.features.credit_adjustments
          ? '<button class="credit-action" data-credit-user="' + escapeHtml(x.id) + '" data-credit-name="' + escapeHtml(x.display_name || "المستخدم") + '" data-credit-telegram="' + escapeHtml(x.telegram_id || "") + '" data-credit-balance="' + Number(x.credit_balance || 0) + '">إضافة رصيد</button>'
          : '<span class="muted">إضافة الرصيد غير مفعلة</span>'
      ])) + (items.length ? '' : '<div class="empty-state">' + (search ? 'لا يوجد مستخدم بهذا الرقم.' : 'اكتب رقم Telegram ID للبحث عن مستخدم.') + '</div>') + '</section>';
  }
  async function renderGenerations() {
    const data = await api("/v1/admin/generations?limit=75");
    $("content").innerHTML = '<section class="panel"><div class="panel-heading"><div><h2>عمليات التوليد</h2><p>حالة المهام ومعلومات التنفيذ الأساسية. استعادة المهام متاحة للمالك أو المدير بعد نشر وفحص RPC قاعدة البيانات.</p></div></div>' +
      table(["المهمة", "المستخدم", "النوع", "الوصف", "الحالة", "التقدم", "الرصيد المستخدم", "التاريخ", "استعادة المهمة"], (data.items || []).map(x => {
        const recovery = state.features.generation_reconciliation && x.status === "processing"
          ? '<div class="action-buttons">' +
            '<button data-reconcile-job="' + escapeHtml(x.id) + '" data-reconcile-action="finalize_committed">اعتماد نتيجة محفوظة</button>' +
            '<button data-reconcile-job="' + escapeHtml(x.id) + '" data-reconcile-action="refund_and_fail">استرداد وإغلاق</button>' +
            '<button data-reconcile-job="' + escapeHtml(x.id) + '" data-reconcile-action="requeue">إعادة إدراج</button>' +
            '</div>'
          : (state.features.generation_reconciliation ? '<span class="muted">—</span>' : '<span class="muted">غير مفعلة حتى نشر RPC</span>');
        return [
          '<code>' + escapeHtml(String(x.id).slice(0, 8)) + '</code>',
          '<code>' + escapeHtml(String(x.user_id).slice(0, 8)) + '</code>',
          escapeHtml(x.generation_type), escapeHtml(x.prompt), status(x.status),
          escapeHtml(x.progress) + "%", Number(x.charged_credits || 0).toLocaleString("ar-EG"), date(x.created_at),
          recovery
        ];
      })) + '</section>';
  }
  async function renderPublications() {
    const data = await api("/v1/admin/publications?limit=75");
    $("content").innerHTML = '<section class="panel"><div class="panel-heading"><div><h2>طلبات نشر الاستيكرات</h2><p>الاستيكرات التي طلب أصحابها إضافتها للمكتبة العامة. الموافقة أو الرفض يُسجّل في سجل التدقيق.</p></div></div>' +
      table(["المعاينة", "الاستيكر", "المالك", "العنوان", "النوع", "تاريخ الطلب", "الإجراء"], (data.items || []).map(x => [
        x.preview_url ? (x.generation_type === "static" ? '<a href="' + escapeHtml(x.preview_url) + '" target="_blank" rel="noopener"><img src="' + escapeHtml(x.preview_url) + '" alt="معاينة الاستيكر" width="64" height="64" style="object-fit:contain;border-radius:8px"></a>' : '<a href="' + escapeHtml(x.preview_url) + '" target="_blank" rel="noopener">فتح الملف</a>') : '<span class="muted">لا توجد معاينة</span>',
        '<code>' + escapeHtml(String(x.id).slice(0, 8)) + '</code>',
        '<code>' + escapeHtml(String(x.owner_id).slice(0, 8)) + '</code>',
        escapeHtml(x.title || "بدون عنوان"),
        escapeHtml(x.generation_type || "—"),
        date(x.created_at),
        state.features.publication_review ? '<div class="action-buttons"><button data-publication-id="' + escapeHtml(x.id) + '" data-publication-decision="approve">موافقة</button><button data-publication-id="' + escapeHtml(x.id) + '" data-publication-decision="reject">رفض</button></div>' : '<span class="muted">قرارات النشر غير مفعلة حتى نشر RPC قاعدة البيانات</span>'
      ])) + '</section>';
  }

  async function renderLibrary() {
    const titleSearch = String(state.librarySearch || "").trim();
    const telegramId = String(state.libraryTelegramId || "").trim();
    const params = new URLSearchParams({ limit: "100" });
    if (titleSearch) params.set("query", titleSearch);
    if (telegramId) params.set("telegram_id", telegramId);
    const data = await api("/v1/admin/library?" + params.toString());
    const items = data.items || [];
    const preview = (x) => {
      if (!x.preview_url && !x.file_url) return '<span class="muted">—</span>';
      const url = escapeHtml(x.preview_url || x.file_url);
      if (x.generation_type === "video" || x.media_format === "webm") {
        return '<video src="' + url + '" controls muted playsinline style="width:76px;height:76px;object-fit:contain"></video>';
      }
      return '<a href="' + url + '" target="_blank" rel="noopener"><img src="' + url + '" alt="معاينة الاستيكر" width="76" height="76" style="object-fit:contain;border-radius:8px"></a>';
    };
    $("content").innerHTML =
      '<section class="panel"><div class="panel-heading"><div><h2>إضافة استيكر للمكتبة العامة</h2><p>ارفع ملفًا من جهازك، أو انشر استيكرًا موجودًا في مكتبة أحد المستخدمين.</p></div></div>' +
      '<form id="library-upload-form" class="library-upload-form">' +
      '<label for="library-file">ملف الاستيكر (PNG / WebP / GIF / WebM)</label>' +
      '<input id="library-file" name="file" type="file" accept=".png,.webp,.gif,.webm,image/png,image/webp,image/gif,video/webm" required>' +
      '<label for="library-title">اسم الاستيكر (اختياري)</label><input id="library-title" name="title" type="text" maxlength="80" placeholder="اكتب اسمًا للاستيكر">' +
      '<div id="library-upload-preview" class="library-upload-preview"><span class="muted">المعاينة هتظهر هنا قبل الرفع</span></div>' +
      '<small class="muted">الحد الأقصى 10 ميجابايت. الملفات المدعومة: PNG وWebP الثابتة، وGIF وWebM المتحركة.</small>' +
      '<button type="submit" class="secondary-button">رفع ونشر في المكتبة العامة</button></form></section>' +
      '<section class="panel"><div class="panel-heading"><div><h2>استيكرات المستخدمين والمكتبة العامة</h2><p>ابحث بعنوان الاستيكر أو برقم Telegram ID لصاحبه، ثم انشره أو اسحبه من المكتبة العامة.</p></div><span class="count-chip">' + items.length + ' استيكر</span></div>' +
      '<form id="library-search-form" class="user-search-form">' +
      '<label for="library-search">اسم الاستيكر</label><input id="library-search" name="query" type="search" placeholder="ابحث بالعنوان" value="' + escapeHtml(titleSearch) + '">' +
      '<label for="library-telegram-id">Telegram ID للمالك</label><input id="library-telegram-id" name="telegram_id" type="text" inputmode="numeric" placeholder="رقم المستخدم" value="' + escapeHtml(telegramId) + '">' +
      '<button type="submit" class="secondary-button">بحث</button><button type="button" class="clear-user-search" data-clear-library-search>مسح</button></form>' +
      table(["المعاينة", "الاستيكر", "المالك", "العنوان", "النوع", "الحالة", "تاريخ الإضافة", "الإجراء"], items.map(x => [
        preview(x), '<code>' + escapeHtml(String(x.id).slice(0, 8)) + '</code>',
        '<code>' + escapeHtml(String(x.owner_id || "—").slice(0, 12)) + '</code>',
        escapeHtml(x.title || "بدون عنوان"), escapeHtml((x.media_format || x.generation_type || "—").toUpperCase()),
        status(x.visibility), date(x.created_at),
        x.visibility === "public"
          ? '<button data-library-visibility="false" data-library-id="' + escapeHtml(x.id) + '">سحب من العامة</button>'
          : '<button data-library-visibility="true" data-library-id="' + escapeHtml(x.id) + '">نشر للعامة</button>'
      ])) + '</section>';
  }
  async function renderReports() {
    const data = await api("/v1/admin/reports?status=open%2Creviewing&limit=75");
    $("content").innerHTML = '<section class="panel"><div class="panel-heading"><div><h2>بلاغات المجتمع</h2><p>البلاغات المفتوحة وقيد المراجعة، مع تسجيل كل قرار إداري.</p></div></div>' +
      table(["رقم البلاغ", "صاحب البلاغ", "الاستيكر", "السبب", "التفاصيل", "الحالة", "التاريخ", "الإجراء"], (data.items || []).map(x => [
        '<code>' + escapeHtml(String(x.id).slice(0, 8)) + '</code>',
        '<code>' + escapeHtml(String(x.reporter_id).slice(0, 8)) + '</code>',
        '<code>' + escapeHtml(String(x.sticker_id).slice(0, 8)) + '</code>',
        escapeHtml(x.reason), escapeHtml(x.details || "—"), status(x.status), date(x.created_at),
        state.features.report_review ? '<div class="action-buttons"><button data-report-id="' + escapeHtml(x.id) + '" data-report-status="reviewing">مراجعة</button><button data-report-id="' + escapeHtml(x.id) + '" data-report-status="resolved">حل</button><button data-report-id="' + escapeHtml(x.id) + '" data-report-status="dismissed">رفض</button></div>' : '<span class="muted">المراجعة غير مفعلة</span>'
      ])) + '</section>';
  }

  async function renderPayments() {
    const [requests, packages] = await Promise.all([
      api("/v1/admin/manual-payments/requests?limit=100"),
      api("/v1/manual-payments/packages")
    ]);
    const methodNames = {
      instapay: "InstaPay", vodafone_cash: "Vodafone Cash",
      orange_cash: "Orange Cash", etisalat_cash: "Etisalat Cash", we_pay: "WE Pay"
    };
    const packageRows = (packages.items || []).map(item => [
      '<strong>' + escapeHtml(item.title) + '</strong><small class="subline">' + escapeHtml(item.code) + '</small>',
      money(item.amount_minor, "EGP"),
      Number(item.credits || 0).toLocaleString("ar-EG"),
      '<button data-edit-topup-package="' + escapeHtml(item.id) + '" data-package-code="' + escapeHtml(item.code) +
        '" data-package-title="' + escapeHtml(item.title) + '" data-package-amount="' + escapeHtml(item.amount_minor) +
        '" data-package-credits="' + escapeHtml(item.credits) + '">تعديل الباقة</button>'
    ]);
    const requestRows = (requests.items || []).map(item => [
      '<code>' + escapeHtml(String(item.id).slice(0, 8)) + '</code>',
      '<code>' + escapeHtml(String(item.user_id).slice(0, 12)) + '</code>',
      money(item.amount_minor, item.currency || "EGP"),
      escapeHtml(Number(item.credits_to_grant || 0).toLocaleString("ar-EG")),
      escapeHtml(methodNames[item.payment_method] || item.payment_method),
      '<strong>' + escapeHtml(item.reference_code || "—") + '</strong>',
      escapeHtml(item.transaction_reference || "—"),
      date(item.submitted_at),
      '<div class="action-buttons"><button data-topup-review="' + escapeHtml(item.id) + '" data-topup-decision="approve">تأكيد الاستلام</button><button data-topup-review="' + escapeHtml(item.id) + '" data-topup-decision="reject">رفض</button></div>'
    ]);
    $("content").innerHTML =
      '<section class="panel"><div class="panel-heading"><div><h2>طلبات التحويل المعلقة</h2><p>المستخدم يرسل الإيصال مباشرة للدعم في تيليجرام، ولا يتم حفظه في StickerFactory. راجع وصول المبلغ في حساب الاستقبال قبل اعتماد أي طلب.</p></div></div>' +
      table(["رقم الطلب", "المستخدم", "المبلغ", "الرصيد المضاف", "طريقة الدفع", "كود الطلب", "رقم العملية", "وقت الإرسال", "القرار"], requestRows, "لا توجد تحويلات بانتظار المراجعة.") +
      '</section><section class="panel" style="margin-top:16px"><div class="panel-heading"><div><h2>باقات شحن الرصيد</h2><p>كل باقة تحدد المبلغ بالجنيه وعدد الأرصدة المضافة؛ لا توجد معادلة تلقائية بين الجنيه والرصيد.</p></div><button class="secondary-button" data-new-topup-package>إضافة باقة</button></div>' +
      table(["الباقة", "السعر", "الأرصدة", "إجراء"], packageRows, "لا توجد باقات نشطة. أضف باقة لتفعيل استقبال طلبات الشحن.") +
      '</section>';
  }

  async function renderPlans() {
    const data = await api("/v1/admin/plans");
    $("content").innerHTML = '<section class="panel"><div class="panel-heading"><div><h2>الباقات</h2><p>الخطط والرصيد الشهري والإعدادات الحالية.</p></div></div>' +
      table(["الباقة", "الكود", "السعر", "الدورة", "الرصيد الشهري", "الحالة", "الترتيب", "إجراء"], (data.items || []).map(x => [
        '<strong>' + escapeHtml(x.name) + '</strong><small class="subline">' + escapeHtml(x.description || "") + '</small>',
        '<code>' + escapeHtml(x.code) + '</code>', money(x.price_minor, x.currency),
        escapeHtml(x.billing_period), Number(x.monthly_credits || 0).toLocaleString("ar-EG"),
        status(x.is_active ? "active" : "disabled"), escapeHtml(x.sort_order),
        state.features.plan_management ? '<button data-plan-id="' + escapeHtml(x.id) + '" data-plan-price="' + escapeHtml(x.price_minor) + '" data-plan-credits="' + escapeHtml(x.monthly_credits) + '" data-plan-order="' + escapeHtml(x.sort_order) + '" data-plan-active="' + String(!!x.is_active) + '">تعديل الباقة</button>' : '<span class="muted">التعديل غير مفعل</span>'
      ])) + '</section>';
  }
  async function renderProviders() {
    const data = await api("/v1/admin/providers");
    $("content").innerHTML = '<section class="panel"><div class="panel-heading"><div><h2>مزودو التوليد</h2><p>إعدادات التوجيه والحالة. أي مفاتيح حساسة تُحجب تلقائيًا.</p></div></div>' +
      table(["المزود", "النوع", "القدرات", "الأولوية", "الحالة", "الإعدادات غير الحساسة", "إجراء"], (data.items || []).map(x => [
        '<strong>' + escapeHtml(x.display_name) + '</strong><small class="subline">' + escapeHtml(x.code) + '</small>',
        escapeHtml(x.provider_type), escapeHtml((x.capabilities || []).join("، ")),
        escapeHtml(x.priority), status(x.is_enabled ? "enabled" : "disabled"),
        '<pre class="config-preview">' + escapeHtml(JSON.stringify(x.config || {}, null, 2)) + '</pre>',
        state.features.provider_management ? '<button data-provider-id="' + escapeHtml(x.id) + '" data-provider-enabled="' + String(!!x.is_enabled) + '" data-provider-priority="' + escapeHtml(x.priority) + '">' + (x.is_enabled ? "تعطيل" : "تفعيل") + '</button>' : '<span class="muted">إدارة المزود غير مفعلة</span>'
      ])) + '</section>';
  }
  async function renderAudit() {
    const data = await api("/v1/admin/audit-logs?limit=75");
    $("content").innerHTML = '<section class="panel"><div class="panel-heading"><div><h2>سجل النشاط</h2><p>سجل الأحداث الإدارية المسجلة في النظام.</p></div></div>' +
      table(["الفاعل", "الإجراء", "نوع العنصر", "معرّف العنصر", "التفاصيل", "التاريخ"], (data.items || []).map(x => [
        '<code>' + escapeHtml(String(x.actor_id || "system").slice(0, 12)) + '</code>',
        escapeHtml(x.action), escapeHtml(x.entity_type), escapeHtml(x.entity_id || "—"),
        '<pre class="config-preview">' + escapeHtml(JSON.stringify(x.details || {}, null, 2)) + '</pre>',
        date(x.created_at)
      ])) + '</section>';
  }
  async function renderBotSettings() {
    if (!state.features.bot_settings) throw new Error("إعدادات البوت متاحة لحساب المالك فقط.");
    const data = await api("/v1/admin/bot-settings");
    const historyData = await api("/v1/admin/bot-settings/history?limit=20");
    const settings = data.settings || {};
    const messages = settings.messages || {};
    const buttons = Array.isArray(settings.menu_buttons) ? settings.menu_buttons : [];
    const helpButtons = Array.isArray(settings.help_buttons) ? settings.help_buttons : [];
    const commands = Array.isArray(settings.commands) ? settings.commands : [];
    const interaction = settings.interaction || {};
    const features = settings.features || {};
    const revisionSummary = (item, index) => {
      const older = (historyData.items || [])[index + 1];
      if (!older) return "الإصدار الأساسي";
      const current = item.settings || {};
      const previous = older.settings || {};
      const changedMessages = Object.keys({ ...(previous.messages || {}), ...(current.messages || {}) })
        .filter(key => (previous.messages || {})[key] !== (current.messages || {})[key]).length;
      const changes = [];
      if (changedMessages) changes.push("تعديل " + changedMessages + " رسالة");
      if (JSON.stringify(current.menu_buttons || []) !== JSON.stringify(previous.menu_buttons || [])) changes.push("أزرار القائمة");
      if (JSON.stringify(current.help_buttons || []) !== JSON.stringify(previous.help_buttons || [])) changes.push("أزرار المساعدة");
      if (JSON.stringify(current.commands || []) !== JSON.stringify(previous.commands || [])) changes.push("أوامر Telegram");
      if (JSON.stringify(current.features || {}) !== JSON.stringify(previous.features || {})) changes.push("الخدمات");
      if (JSON.stringify(current.interaction || {}) !== JSON.stringify(previous.interaction || {})) changes.push("سلوك الرسائل");
      return changes.length ? changes.join(" · ") : "لا توجد تغييرات ظاهرة";
    };
    const messageField = (key, label, value, maxLength, hint) =>
      '<label class="bot-setting-field"><span>' + escapeHtml(label) + '</span>' +
      '<textarea data-bot-message="' + key + '" maxlength="' + maxLength + '" rows="' + (key === "help" ? 10 : 5) + '">' +
      escapeHtml(value || "") + '</textarea><small>' + escapeHtml(hint) + '</small></label>';
    const buttonRows = buttons.map(button =>
      '<div class="bot-menu-item" data-bot-button-id="' + escapeHtml(button.id) + '" data-bot-row="' + Number(button.row || 0) + '">' +
      '<label class="bot-menu-toggle"><input type="checkbox" data-bot-button-enabled ' + (button.enabled ? "checked" : "") + '><span>مفعّل</span></label>' +
      '<input type="text" data-bot-button-text maxlength="64" value="' + escapeHtml(button.text || "") + '" aria-label="اسم زر ' + escapeHtml(button.id) + '">' +
      '<label>الصف <input type="number" min="1" max="7" data-bot-button-row value="' + (Number(button.row || 0) + 1) + '"></label>' +
      '<label>الترتيب <input type="number" min="1" max="21" data-bot-button-order value="' + (Number(button.order || 0) + 1) + '"></label></div>'
    ).join("");
    const commandRows = commands.map(command =>
      '<div class="bot-menu-item bot-command-item" data-bot-command-id="' + escapeHtml(command.id) + '">' +
      '<label class="bot-menu-toggle"><input type="checkbox" data-bot-command-enabled ' + (command.enabled ? "checked" : "") + '><span>مفعّل</span></label>' +
      '<strong>/' + escapeHtml(command.id) + '</strong>' +
      '<input type="text" data-bot-command-description maxlength="256" value="' + escapeHtml(command.description || "") + '" aria-label="وصف الأمر ' + escapeHtml(command.id) + '">' +
      '</div>'
    ).join("");
    const helpButtonRows = helpButtons.map(button =>
      '<div class="bot-menu-item bot-help-menu-item" data-bot-help-button-id="' + escapeHtml(button.id) + '" data-bot-help-row="' + Number(button.row || 0) + '">' +
      '<label class="bot-menu-toggle"><input type="checkbox" data-bot-help-button-enabled ' + (button.enabled ? "checked" : "") + '><span>مفعّل</span></label>' +
      '<input type="text" data-bot-help-button-text maxlength="64" value="' + escapeHtml(button.text || "") + '" aria-label="اسم زر المساعدة ' + escapeHtml(button.id) + '">' +
      '<label>الصف <input type="number" min="1" max="7" data-bot-help-button-row value="' + (Number(button.row || 0) + 1) + '"></label>' +
      '<label>الترتيب <input type="number" min="1" max="21" data-bot-help-button-order value="' + (Number(button.order || 0) + 1) + '"></label></div>'
    ).join("");
    $("content").innerHTML =
      '<details class="panel bot-settings-panel bot-settings-section" open><summary class="bot-settings-section-heading"><span><strong>الرسائل الأساسية</strong><small>رسائل البداية والمساعدة والإنشاء وحالات الطلب الرئيسية</small></span><b>11 حقل</b></summary>' +
      '<div class="bot-settings-grid">' +
      messageField("welcome", "رسالة الترحيب /start", messages.welcome, 4096, "تظهر عند بدء المحادثة أو الرجوع للقائمة الرئيسية.") +
      messageField("help", "رسالة المساعدة /help", messages.help, 4096, "تظهر عند طلب المساعدة من المستخدم.") +
      messageField("fallback", "رسالة الطلب غير المفهوم", messages.fallback, 1000, "تظهر عندما لا يتعرف البوت على الأمر أو الرسالة.") +
      messageField("create_prompt", "تعليمات بدء إنشاء استيكر", messages.create_prompt, 4096, "تظهر عند الضغط على زر إنشاء استيكر.") +
      messageField("support_available", "رسالة الدعم عند توفره", messages.support_available, 1000, "تظهر عندما يكون رابط الدعم مضبوطًا.") +
      messageField("support_unavailable", "رسالة الدعم عند عدم توفره", messages.support_unavailable, 1000, "تظهر عندما لا يكون رابط الدعم مضبوطًا.") +
      messageField("confirm_instructions", "تعليمات تأكيد التحويل", messages.confirm_instructions, 1000, "تظهر عند اختيار تأكيد التحويل من القائمة.") +
      messageField("generation_started", "رسالة بدء التوليد", messages.generation_started, 1000, "تظهر عند قبول طلب توليد جديد.") +
      messageField("generation_duplicate", "رسالة الطلب المكرر", messages.generation_duplicate, 1000, "تظهر عندما يكون الطلب مسجلًا بالفعل.") +
      messageField("generation_waiting", "رسالة انتظار النتيجة", messages.generation_waiting, 1000, "تظهر بعد رقم الطلب أثناء انتظار النتيجة.") +
      messageField("loading", "رسالة التحميل", messages.loading, 1000, "رسالة عامة أثناء تحميل الأقسام.") +
      '</div></details>' +
      '<details class="panel bot-settings-panel bot-settings-section"><summary class="bot-settings-section-heading"><span><strong>رسائل الحالات والتفاعلات</strong><small>رسائل الأخطاء والتنبيهات وحالات المكتبات والخدمات والأزرار</small></span><b>رسائل إضافية</b></summary>' +
      '<div class="bot-settings-grid">' +
      messageField("service_unavailable", "رسالة الخدمة غير المتاحة", messages.service_unavailable, 1000, "رسالة عامة عند عدم توفر خدمة.") +
      messageField("templates_load_error", "خطأ تحميل القوالب", messages.templates_load_error, 1000, "تظهر عند فشل تحميل القوالب.") +
      messageField("topup_load_error", "خطأ تحميل باقات الشحن", messages.topup_load_error, 1000, "تظهر عند فشل تحميل باقات الشحن.") +
      messageField("audio_delete_error", "خطأ حذف التسجيل", messages.audio_delete_error, 1000, "تظهر عند فشل حذف تسجيل صوتي.") +
      messageField("balance_error", "خطأ عرض الرصيد", messages.balance_error, 1000, "تظهر عند تعذر جلب الرصيد.") +
      messageField("transfer_invalid", "رسالة بيانات التحويل غير الصحيحة", messages.transfer_invalid, 1000, "تظهر عندما يكون رقم الطلب أو مرجع التحويل غير صحيح.") +
      messageField("transfer_submit_error", "خطأ تسجيل التحويل", messages.transfer_submit_error, 1000, "تظهر عند فشل تسجيل بيانات التحويل.") +
      messageField("library_unavailable", "تعذر تشغيل المكتبة الشخصية", messages.library_unavailable, 1000, "رسالة حالة قابلة للتعديل لقسم المكتبة الشخصية.") +
      messageField("library_load_error", "خطأ تحميل المكتبة الشخصية", messages.library_load_error, 1000, "رسالة حالة قابلة للتعديل لقسم المكتبة الشخصية.") +
      messageField("public_library_unavailable", "تعذر تشغيل المكتبة العامة", messages.public_library_unavailable, 1000, "رسالة حالة قابلة للتعديل لقسم المكتبة العامة.") +
      messageField("public_library_load_error", "خطأ تحميل المكتبة العامة", messages.public_library_load_error, 1000, "رسالة حالة قابلة للتعديل لقسم المكتبة العامة.") +
      messageField("characters_unavailable", "تعذر تشغيل الشخصيات", messages.characters_unavailable, 1000, "رسالة حالة قابلة للتعديل لقسم الشخصيات.") +
      messageField("characters_load_error", "خطأ تحميل الشخصيات", messages.characters_load_error, 1000, "رسالة حالة قابلة للتعديل لقسم الشخصيات.") +
      messageField("notifications_unavailable", "تعذر تشغيل الإشعارات", messages.notifications_unavailable, 1000, "رسالة حالة قابلة للتعديل لقسم الإشعارات.") +
      messageField("notifications_load_error", "خطأ تحميل الإشعارات", messages.notifications_load_error, 1000, "رسالة حالة قابلة للتعديل لقسم الإشعارات.") +
      messageField("callback_create_ack", "تأكيد فتح الإنشاء", messages.callback_create_ack, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_help_ack", "تأكيد فتح المساعدة", messages.callback_help_ack, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_page_loading", "حالة تحميل الصفحة", messages.callback_page_loading, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_invalid_page", "خطأ رقم الصفحة", messages.callback_invalid_page, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_template_unavailable", "القوالب غير متاحة", messages.callback_template_unavailable, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_template_needs_inputs", "القالب يحتاج مدخلات", messages.callback_template_needs_inputs, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_template_started", "بدء تنفيذ القالب", messages.callback_template_started, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_template_failed", "فشل تنفيذ القالب", messages.callback_template_failed, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_notification_read", "تأكيد قراءة الإشعار", messages.callback_notification_read, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("callback_notification_read_error", "فشل تحديث الإشعار", messages.callback_notification_read_error, 1000, "رسالة تنبيه تظهر عند تنفيذ تفاعل داخل البوت.") +
      messageField("library_empty", "مكتبتي فارغة", messages.library_empty, 1000, "النص الذي يظهر عندما لا توجد عناصر في هذا القسم.") +
      messageField("public_library_empty", "المكتبة العامة فارغة", messages.public_library_empty, 1000, "النص الذي يظهر عندما لا توجد عناصر في هذا القسم.") +
      messageField("templates_empty", "لا توجد قوالب منشورة", messages.templates_empty, 1000, "النص الذي يظهر عندما لا توجد عناصر في هذا القسم.") +
      extraBotMessageFields.map(([key, label]) => messageField(key, label, messages[key], botButtonMessageLimits[key] || 1000, "نص قابل للتعديل من إعدادات البوت.")).join("") +
      '</div></details>' +
      '<details class="panel bot-settings-panel bot-settings-section"><summary class="bot-settings-section-heading"><span><strong>أزرار القائمة الرئيسية</strong><small>تعديل أسماء الأزرار وترتيبها وتفعيلها</small></span><b>' + buttons.length + ' زر</b></summary>' +
      '<div class="bot-menu-list">' + buttonRows + '</div></details>' +
      '<details class="panel bot-settings-panel bot-settings-section"><summary class="bot-settings-section-heading"><span><strong>أزرار قائمة المساعدة</strong><small>الشحن وتأكيد التحويل والرصيد والتواصل مع الدعم</small></span><b>' + helpButtons.length + ' زر</b></summary>' +
      '<div class="bot-menu-list">' + helpButtonRows + '</div></details>' +
      '<details class="panel bot-settings-panel bot-settings-section"><summary class="bot-settings-section-heading"><span><strong>أوامر Telegram وأوصافها</strong><small>إدارة الأوامر التي تظهر للمستخدم في قائمة Telegram</small></span><b>' + commands.length + ' أمر</b></summary>' +
      '<div class="bot-menu-list bot-command-list">' + commandRows + '</div></details>' +
      '<details class="panel bot-settings-panel bot-settings-section"><summary class="bot-settings-section-heading"><span><strong>تفعيل وتعطيل خدمات البوت</strong><small>إيقاف الخدمة يمنع استخدامها من الأوامر والأزرار</small></span><b>الخدمات</b></summary>' +
      '<div class="bot-menu-list bot-feature-list">' +
      botFeatureFields.map(([key, label]) => '<label class="bot-menu-toggle"><input type="checkbox" data-bot-feature="' + key + '" ' + (features[key] !== false ? "checked" : "") + '><span>' + escapeHtml(label) + '</span></label>').join("") +
      '</div></details>' +
      '<details class="panel bot-settings-panel bot-settings-section"><summary class="bot-settings-section-heading"><span><strong>سلوك الرسائل والتنقل</strong><small>اختيار طريقة عرض ردود البوت عند الرسائل والأزرار</small></span><b>3 خيارات</b></summary>' +
      '<div class="bot-menu-list bot-feature-list">' +
      '<label class="bot-menu-toggle"><input type="checkbox" data-bot-interaction="reply_to_user_messages" ' + (interaction.reply_to_user_messages !== false ? "checked" : "") + '><span>الرد على رسالة المستخدم بدل إرسال رسالة منفصلة</span></label>' +
      '<label class="bot-menu-toggle"><input type="checkbox" data-bot-interaction="edit_callback_message" ' + (interaction.edit_callback_message !== false ? "checked" : "") + '><span>تعديل رسالة القائمة عند الضغط على الأزرار بدل إرسال رسالة جديدة</span></label>' +
      '<label class="bot-menu-toggle"><input type="checkbox" data-bot-interaction="callback_back_button" ' + (interaction.callback_back_button !== false ? "checked" : "") + '><span>إظهار زر الرجوع في شاشات الأزرار</span></label>' +
      '</div></details>' +
      '<div class="bot-settings-actions"><button class="secondary-button" data-preview-bot-settings>معاينة التغييرات</button><button class="primary-button" data-save-bot-settings data-version="' + Number(data.version || 0) + '">حفظ ونشر الإعدادات</button>' +
      '<span class="muted">المعاينة محلية ولا تحفظ التغييرات. النشر يتم بعد الضغط على حفظ ونشر.</span></div><section class="panel bot-settings-preview" data-bot-settings-preview hidden></section>' +
      '<section class="panel bot-settings-history"><div class="panel-heading"><div><h2>سجل الإصدارات</h2><p>تقدر تراجع الإصدارات السابقة وتستعيد إعداداتها. الاستعادة تنشئ إصدارًا جديدًا ولا تمسح السجل.</p></div></div>' +
      ((historyData.items || []).length ? '<div class="bot-history-list">' + historyData.items.map((item, index) =>
        '<div class="bot-history-item"><div><strong>الإصدار ' + Number(item.version) + '</strong><small>' + escapeHtml(date(item.created_at)) + '</small><small>بواسطة: ' + (item.changed_by ? "المالك" : "غير محدد") + ' · ' + escapeHtml(revisionSummary(item, index)) + '</small></div>' +
        '<button class="secondary-button" data-restore-bot-settings="' + Number(item.version) + '" ' + (Number(item.version) === Number(data.version) ? 'disabled' : '') + '>استعادة هذا الإصدار</button></div>'
      ).join('') + '</div>' : '<p class="muted">لا توجد إصدارات سابقة حتى الآن.</p>') + '</section>';
  }

  async function navigate(page) {
    if (!titles[page] || state.loading) return;
    state.page = page;
    sessionStorage.setItem("sf_admin_page", page);
    $("content").classList.toggle("bot-settings-page", page === "bot-settings");
    state.loading = true;
    $("page-title").textContent = titles[page];
    document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.page === page));
    setLoading();
    try {
      const renderers = {
        overview: renderOverview, users: renderUsers, credits: renderCredits, generations: renderGenerations,
        reports: renderReports, publications: renderPublications, library: renderLibrary, plans: renderPlans, payments: renderPayments, providers: renderProviders, audit: renderAudit, "bot-settings": renderBotSettings
      };
      await renderers[page]();
    } catch (error) {
      $("content").innerHTML = '<div class="error-panel"><strong>تعذر تحميل القسم</strong><p>' + escapeHtml(error.message) + '</p><button id="retry-button" class="secondary-button">إعادة المحاولة</button></div>';
      $("retry-button")?.addEventListener("click", () => { state.loading = false; navigate(page); });
    } finally {
      state.loading = false;
    }
  }
  function closeLogoutConfirmation() {
    const modal = $("logout-confirmation");
    if (!modal) return;
    modal.classList.remove("is-visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("logout-modal-open");
    $("logout-button")?.focus();
  }

  function showLogoutConfirmation() {
    let modal = $("logout-confirmation");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "logout-confirmation";
      modal.className = "logout-confirmation";
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML = `
        <div class="logout-confirmation__backdrop" data-dismiss-logout></div>
        <section class="logout-confirmation__dialog" role="dialog" aria-modal="true" aria-labelledby="logout-confirmation-title" aria-describedby="logout-confirmation-description" tabindex="-1">
          <div class="logout-confirmation__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none"><path d="M10 17l5-5-5-5M15 12H3M12 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h2 id="logout-confirmation-title">هل تريد تسجيل الخروج فعلاً؟</h2>
          <p id="logout-confirmation-description">ستحتاج إلى تسجيل الدخول مرة أخرى للوصول إلى لوحة التحكم.</p>
          <div class="logout-confirmation__actions">
            <button type="button" class="logout-confirmation__cancel" data-dismiss-logout>لا، البقاء</button>
            <button type="button" class="logout-confirmation__confirm" id="confirm-logout-button">موافق، تسجيل الخروج</button>
          </div>
        </section>`;
      document.body.appendChild(modal);
      modal.querySelectorAll("[data-dismiss-logout]").forEach(button => {
        button.addEventListener("click", closeLogoutConfirmation);
      });
      $("confirm-logout-button").addEventListener("click", performLogout);
    }
    modal.classList.add("is-visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("logout-modal-open");
    window.requestAnimationFrame(() => modal.querySelector(".logout-confirmation__dialog")?.focus());
  }

  async function performLogout() {
    const confirmButton = $("confirm-logout-button");
    if (confirmButton) {
      confirmButton.disabled = true;
      confirmButton.textContent = "جارٍ تسجيل الخروج…";
    }
    try {
      if (state.accessToken && apiBase) await api("/v1/auth/logout", { method: "POST" });
    } catch (_) {}
    clearSession();
    redirectToLogin();
  }

  function closeSidebar() {
    $("dashboard").classList.remove("sidebar-open");
    document.body.classList.remove("sidebar-drawer-open");
    $("sidebar-toggle").setAttribute("aria-expanded", "false");
    $("sidebar-toggle").setAttribute("aria-label", "فتح القائمة الجانبية");
    $("admin-sidebar").setAttribute("aria-hidden", "true");
  }
  function toggleSidebar() {
    const isOpen = $("dashboard").classList.toggle("sidebar-open");
    document.body.classList.toggle("sidebar-drawer-open", isOpen);
    $("sidebar-toggle").setAttribute("aria-expanded", String(isOpen));
    $("sidebar-toggle").setAttribute("aria-label", isOpen ? "إغلاق القائمة الجانبية" : "فتح القائمة الجانبية");
    $("admin-sidebar").setAttribute("aria-hidden", String(!isOpen));
  }
  $("sidebar-toggle").addEventListener("click", toggleSidebar);
  $("sidebar-backdrop").addEventListener("click", closeSidebar);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSidebar();
  });
  $("main-nav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");
    if (button) {
      closeSidebar();
      navigate(button.dataset.page);
    }
  });
  $("content").addEventListener("click", async (event) => {

    const botSettingsPreview = event.target.closest("[data-preview-bot-settings]");
    if (botSettingsPreview) {
      const readMessage = (key) => $("content").querySelector('[data-bot-message="' + key + '"]')?.value || "";
      // Keep callback feedback and empty-state copy in the same local preview as bot messages.
      const messages = {
        welcome: readMessage("welcome"), help: readMessage("help"), fallback: readMessage("fallback"),
        create_prompt: readMessage("create_prompt"), support_available: readMessage("support_available"),
        support_unavailable: readMessage("support_unavailable"), confirm_instructions: readMessage("confirm_instructions"),
        generation_started: readMessage("generation_started"), generation_duplicate: readMessage("generation_duplicate"),
        generation_waiting: readMessage("generation_waiting"), loading: readMessage("loading"),
        service_unavailable: readMessage("service_unavailable"),
        templates_load_error: readMessage("templates_load_error"), topup_load_error: readMessage("topup_load_error"),
        audio_delete_error: readMessage("audio_delete_error"), balance_error: readMessage("balance_error"),
        transfer_invalid: readMessage("transfer_invalid"), transfer_submit_error: readMessage("transfer_submit_error"),
        library_unavailable: readMessage("library_unavailable"),
        library_load_error: readMessage("library_load_error"),
        public_library_unavailable: readMessage("public_library_unavailable"),
        public_library_load_error: readMessage("public_library_load_error"),
        characters_unavailable: readMessage("characters_unavailable"),
        characters_load_error: readMessage("characters_load_error"),
        notifications_unavailable: readMessage("notifications_unavailable"),
        notifications_load_error: readMessage("notifications_load_error"),
        callback_create_ack: readMessage("callback_create_ack"),
        callback_help_ack: readMessage("callback_help_ack"),
        callback_page_loading: readMessage("callback_page_loading"),
        callback_invalid_page: readMessage("callback_invalid_page"),
        callback_template_unavailable: readMessage("callback_template_unavailable"),
        callback_template_needs_inputs: readMessage("callback_template_needs_inputs"),
        callback_template_started: readMessage("callback_template_started"),
        callback_template_failed: readMessage("callback_template_failed"),
        callback_notification_read: readMessage("callback_notification_read"),
        callback_notification_read_error: readMessage("callback_notification_read_error"),
        library_empty: readMessage("library_empty"),
        public_library_empty: readMessage("public_library_empty"),
        templates_empty: readMessage("templates_empty"),
        ...Object.fromEntries(extraBotMessageFields.map(([key]) => [key, readMessage(key)]))
      };
      const buttons = Array.from($("content").querySelectorAll(".bot-menu-item[data-bot-button-id]")).map(item => ({
        text: item.querySelector("[data-bot-button-text]")?.value || "",
        row: Math.max(0, Number(item.querySelector("[data-bot-button-row]")?.value || 1) - 1),
        order: Math.max(0, Number(item.querySelector("[data-bot-button-order]")?.value || 1) - 1),
        enabled: !!item.querySelector("[data-bot-button-enabled]")?.checked
      })).filter(item => item.enabled).sort((a, b) => a.row - b.row || a.order - b.order);
      const helpPreviewButtons = Array.from($("content").querySelectorAll(".bot-help-menu-item")).map(item => ({
        text: item.querySelector("[data-bot-help-button-text]")?.value || "",
        row: Math.max(0, Number(item.querySelector("[data-bot-help-button-row]")?.value || 1) - 1),
        order: Math.max(0, Number(item.querySelector("[data-bot-help-button-order]")?.value || 1) - 1),
        enabled: !!item.querySelector("[data-bot-help-button-enabled]")?.checked
      })).filter(item => item.enabled).sort((a, b) => a.row - b.row || a.order - b.order);
      const commandPreview = Array.from($("content").querySelectorAll(".bot-command-item")).map(item => ({
        id: item.dataset.botCommandId,
        description: item.querySelector("[data-bot-command-description]")?.value || "",
        enabled: !!item.querySelector("[data-bot-command-enabled]")?.checked
      })).filter(item => item.enabled);
      const preview = $("content").querySelector("[data-bot-settings-preview]");
      preview.innerHTML =
        '<div class="panel-heading"><div><h2>معاينة قبل النشر</h2><p>عرض محلي للتغييرات الحالية؛ لم يتم حفظها أو إرسالها للمستخدمين.</p></div></div>' +
        '<div class="bot-preview-message"><strong>رسالة الترحيب</strong><p>' + escapeHtml(messages.welcome).replace(/\n/g, "<br>") + '</p></div>' +
        '<div class="bot-preview-message"><strong>رسالة المساعدة</strong><p>' + escapeHtml(messages.help).replace(/\n/g, "<br>") + '</p></div>' +
        '<div class="bot-preview-message"><strong>الرسالة الافتراضية</strong><p>' + escapeHtml(messages.fallback).replace(/\n/g, "<br>") + '</p></div>' +
        '<div class="bot-preview-message"><strong>تعليمات إنشاء استيكر</strong><p>' + escapeHtml(messages.create_prompt).replace(/\n/g, "<br>") + '</p></div>' +
        '<div class="bot-preview-message"><strong>رسالة الدعم المتاح</strong><p>' + escapeHtml(messages.support_available).replace(/\n/g, "<br>") + '</p></div>' +
        '<div class="bot-preview-message"><strong>رسالة الدعم غير المتاح</strong><p>' + escapeHtml(messages.support_unavailable).replace(/\n/g, "<br>") + '</p></div>' +
        '<div class="bot-preview-message"><strong>تعليمات تأكيد التحويل</strong><p>' + escapeHtml(messages.confirm_instructions).replace(/\n/g, "<br>") + '</p></div>' +
        '<div class="bot-preview-message"><strong>رسالة بدء التوليد</strong><p>' + escapeHtml(messages.generation_started) + '</p></div>' +
        '<div class="bot-preview-message"><strong>رسالة الطلب المكرر</strong><p>' + escapeHtml(messages.generation_duplicate) + '</p></div>' +
        '<div class="bot-preview-message"><strong>رسالة انتظار النتيجة</strong><p>' + escapeHtml(messages.generation_waiting) + '</p></div>' +
        '<div class="bot-preview-message"><strong>رسالة التحميل</strong><p>' + escapeHtml(messages.loading) + '</p></div>' +
        '<div class="bot-preview-message"><strong>رسالة الخدمة غير المتاحة</strong><p>' + escapeHtml(messages.service_unavailable) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ تحميل القوالب</strong><p>' + escapeHtml(messages.templates_load_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ تحميل باقات الشحن</strong><p>' + escapeHtml(messages.topup_load_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ حذف التسجيل</strong><p>' + escapeHtml(messages.audio_delete_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ عرض الرصيد</strong><p>' + escapeHtml(messages.balance_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>بيانات التحويل غير الصحيحة</strong><p>' + escapeHtml(messages.transfer_invalid) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ تسجيل التحويل</strong><p>' + escapeHtml(messages.transfer_submit_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>تعذر تشغيل المكتبة الشخصية</strong><p>' + escapeHtml(messages.library_unavailable) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ تحميل المكتبة الشخصية</strong><p>' + escapeHtml(messages.library_load_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>تعذر تشغيل المكتبة العامة</strong><p>' + escapeHtml(messages.public_library_unavailable) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ تحميل المكتبة العامة</strong><p>' + escapeHtml(messages.public_library_load_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>تعذر تشغيل الشخصيات</strong><p>' + escapeHtml(messages.characters_unavailable) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ تحميل الشخصيات</strong><p>' + escapeHtml(messages.characters_load_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>تعذر تشغيل الإشعارات</strong><p>' + escapeHtml(messages.notifications_unavailable) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ تحميل الإشعارات</strong><p>' + escapeHtml(messages.notifications_load_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>تأكيد فتح الإنشاء</strong><p>' + escapeHtml(messages.callback_create_ack) + '</p></div>' +
        '<div class="bot-preview-message"><strong>تأكيد فتح المساعدة</strong><p>' + escapeHtml(messages.callback_help_ack) + '</p></div>' +
        '<div class="bot-preview-message"><strong>حالة تحميل الصفحة</strong><p>' + escapeHtml(messages.callback_page_loading) + '</p></div>' +
        '<div class="bot-preview-message"><strong>خطأ رقم الصفحة</strong><p>' + escapeHtml(messages.callback_invalid_page) + '</p></div>' +
        '<div class="bot-preview-message"><strong>القوالب غير متاحة</strong><p>' + escapeHtml(messages.callback_template_unavailable) + '</p></div>' +
        '<div class="bot-preview-message"><strong>القالب يحتاج مدخلات</strong><p>' + escapeHtml(messages.callback_template_needs_inputs) + '</p></div>' +
        '<div class="bot-preview-message"><strong>بدء تنفيذ القالب</strong><p>' + escapeHtml(messages.callback_template_started) + '</p></div>' +
        '<div class="bot-preview-message"><strong>فشل تنفيذ القالب</strong><p>' + escapeHtml(messages.callback_template_failed) + '</p></div>' +
        '<div class="bot-preview-message"><strong>تأكيد قراءة الإشعار</strong><p>' + escapeHtml(messages.callback_notification_read) + '</p></div>' +
        '<div class="bot-preview-message"><strong>فشل تحديث الإشعار</strong><p>' + escapeHtml(messages.callback_notification_read_error) + '</p></div>' +
        '<div class="bot-preview-message"><strong>مكتبتي فارغة</strong><p>' + escapeHtml(messages.library_empty) + '</p></div>' +
        '<div class="bot-preview-message"><strong>المكتبة العامة فارغة</strong><p>' + escapeHtml(messages.public_library_empty) + '</p></div>' +
        '<div class="bot-preview-message"><strong>لا توجد قوالب منشورة</strong><p>' + escapeHtml(messages.templates_empty) + '</p></div>' +
        extraBotMessageFields.map(([key, label]) => '<div class="bot-preview-message"><strong>' + escapeHtml(label) + '</strong><p>' + escapeHtml(messages[key]).replace(/\n/g, "<br>") + '</p></div>').join("") +
        '<div class="bot-preview-buttons"><strong>أزرار القائمة الرئيسية</strong><div>' +
        buttons.map(item => '<span>' + escapeHtml(item.text) + '</span>').join("") + '</div></div>' +
        '<div class="bot-preview-buttons"><strong>أزرار قائمة المساعدة</strong><div>' +
        helpPreviewButtons.map(item => '<span>' + escapeHtml(item.text) + '</span>').join("") + '</div></div>' +
        '<div class="bot-preview-message"><strong>أوامر Telegram الظاهرة</strong><ul>' +
        commandPreview.map(item => '<li>/' + escapeHtml(item.id) + ' — ' + escapeHtml(item.description) + '</li>').join("") + '</ul></div>' +
        '<div class="bot-preview-message"><strong>سلوك الرسائل</strong><p>' +
        ($("content").querySelector('[data-bot-interaction="reply_to_user_messages"]')?.checked ? "الرد على رسالة المستخدم" : "إرسال رسالة منفصلة") + " · " +
        ($("content").querySelector('[data-bot-interaction="edit_callback_message"]')?.checked ? "تعديل رسالة القائمة" : "إرسال رسالة جديدة عند الضغط") + " · " +
        ($("content").querySelector('[data-bot-interaction="callback_back_button"]')?.checked ? "زر الرجوع ظاهر" : "زر الرجوع مخفي") + '</p></div>' +
        '<div class="bot-preview-message"><strong>الخدمات المفعّلة</strong><p>' +
        botFeatureFields.filter(([key]) => $("content").querySelector('[data-bot-feature="' + key + '"]')?.checked).map(([, label]) => escapeHtml(label)).join(" · ") + '</p></div>';
      preview.hidden = false;
      preview.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const restoreBotSettings = event.target.closest("[data-restore-bot-settings]");
    if (restoreBotSettings) {
      if (!state.features.bot_settings) {
        showToast("إعدادات البوت متاحة لحساب المالك فقط.", true);
        return;
      }
      const targetVersion = Number(restoreBotSettings.dataset.restoreBotSettings);
      if (!Number.isInteger(targetVersion) || targetVersion < 1) return;
      if (!window.confirm("استعادة إعدادات الإصدار " + targetVersion + "؟ سيتم إنشاء إصدار جديد بالإعدادات المستعادة.")) return;
      restoreBotSettings.disabled = true;
      try {
        const history = await api("/v1/admin/bot-settings/history?limit=50");
        const revision = (history.items || []).find(item => Number(item.version) === targetVersion);
        if (!revision) throw new Error("الإصدار المطلوب غير موجود في السجل.");
        const settings = revision.settings || {};
        const messages = settings.messages || {};
        const restoreMessage = (key) => typeof messages[key] === "string"
          ? messages[key]
          : (document.querySelector('[data-bot-message="' + key + '"]')?.value || "");
        const saved = await api("/v1/admin/bot-settings", {
          method: "PUT",
          body: JSON.stringify({
            expected_version: Number(document.querySelector("[data-save-bot-settings]")?.dataset.version || 0),
            welcome_text: restoreMessage("welcome"),
            help_text: restoreMessage("help"),
            fallback_text: restoreMessage("fallback"),
            create_prompt: restoreMessage("create_prompt"),
            support_available: restoreMessage("support_available"),
            support_unavailable: restoreMessage("support_unavailable"),
            confirm_instructions: restoreMessage("confirm_instructions"),
            generation_started: restoreMessage("generation_started"),
            generation_duplicate: restoreMessage("generation_duplicate"),
            generation_waiting: restoreMessage("generation_waiting"),
            loading: restoreMessage("loading"),
            service_unavailable: restoreMessage("service_unavailable"),
            templates_load_error: restoreMessage("templates_load_error"),
            topup_load_error: restoreMessage("topup_load_error"),
            audio_delete_error: restoreMessage("audio_delete_error"),
            balance_error: restoreMessage("balance_error"),
            transfer_invalid: restoreMessage("transfer_invalid"),
            transfer_submit_error: restoreMessage("transfer_submit_error"),
            library_unavailable: restoreMessage("library_unavailable"),
            library_load_error: restoreMessage("library_load_error"),
            public_library_unavailable: restoreMessage("public_library_unavailable"),
            public_library_load_error: restoreMessage("public_library_load_error"),
            characters_unavailable: restoreMessage("characters_unavailable"),
            characters_load_error: restoreMessage("characters_load_error"),
            notifications_unavailable: restoreMessage("notifications_unavailable"),
            notifications_load_error: restoreMessage("notifications_load_error"),
            callback_create_ack: restoreMessage("callback_create_ack"),
            callback_help_ack: restoreMessage("callback_help_ack"),
            callback_page_loading: restoreMessage("callback_page_loading"),
            callback_invalid_page: restoreMessage("callback_invalid_page"),
            callback_template_unavailable: restoreMessage("callback_template_unavailable"),
            callback_template_needs_inputs: restoreMessage("callback_template_needs_inputs"),
            callback_template_started: restoreMessage("callback_template_started"),
            callback_template_failed: restoreMessage("callback_template_failed"),
            callback_notification_read: restoreMessage("callback_notification_read"),
            callback_notification_read_error: restoreMessage("callback_notification_read_error"),
            library_empty: restoreMessage("library_empty"),
            public_library_empty: restoreMessage("public_library_empty"),
            templates_empty: restoreMessage("templates_empty"),
            custom_messages: Object.fromEntries(extraBotMessageFields.map(([key]) => [key, restoreMessage(key)])),
            reply_to_user_messages: settings.interaction?.reply_to_user_messages !== false,
            edit_callback_message: settings.interaction?.edit_callback_message !== false,
            callback_back_button: settings.interaction?.callback_back_button !== false,
            features: Object.fromEntries(botFeatureFields.map(([key]) => [key,
              typeof settings.features?.[key] === "boolean"
                ? settings.features[key]
                : document.querySelector('[data-bot-feature="' + key + '"]')?.checked !== false
            ])),
            menu_buttons: (Array.isArray(settings.menu_buttons) && settings.menu_buttons.length ? settings.menu_buttons : Array.from(document.querySelectorAll(".bot-menu-item[data-bot-button-id]")).map(item => ({
              id: item.dataset.botButtonId, row: Number(item.querySelector("[data-bot-button-row]")?.value || item.dataset.botRow || 0),
              order: Math.max(0, Number(item.querySelector("[data-bot-button-order]")?.value || 1) - 1),
              text: item.querySelector("[data-bot-button-text]")?.value || "",
              enabled: !!item.querySelector("[data-bot-button-enabled]")?.checked
            }))).map(item => ({
              id: item.id, row: Number(item.row || 0), order: Number(item.order || 0), text: item.text || "", enabled: !!item.enabled
            })),
            help_buttons: (Array.isArray(settings.help_buttons) && settings.help_buttons.length ? settings.help_buttons : Array.from(document.querySelectorAll(".bot-help-menu-item")).map(item => ({
              id: item.dataset.botHelpButtonId, row: Number(item.querySelector("[data-bot-help-button-row]")?.value || item.dataset.botHelpRow || 0),
              order: Math.max(0, Number(item.querySelector("[data-bot-help-button-order]")?.value || 1) - 1),
              text: item.querySelector("[data-bot-help-button-text]")?.value || "",
              enabled: !!item.querySelector("[data-bot-help-button-enabled]")?.checked
            }))).map(item => ({
              id: item.id, row: Number(item.row || 0), order: Number(item.order || 0), text: item.text || "", enabled: !!item.enabled
            })),
            commands: (Array.isArray(settings.commands) && settings.commands.length ? settings.commands : Array.from(document.querySelectorAll(".bot-command-item")).map(item => ({
              id: item.dataset.botCommandId,
              description: item.querySelector("[data-bot-command-description]")?.value || "",
              enabled: !!item.querySelector("[data-bot-command-enabled]")?.checked
            }))).map(item => ({
              id: item.id, description: item.description || "", enabled: !!item.enabled
            }))
          })
        });
        showToast("تمت استعادة الإعدادات في إصدار جديد رقم " + saved.version + ".");
        await navigate("bot-settings");
      } catch (error) {
        showToast(error.message, true);
        restoreBotSettings.disabled = false;
      }
      return;
    }

    const botSettingsSave = event.target.closest("[data-save-bot-settings]");
    if (botSettingsSave) {
      if (!state.features.bot_settings) {
        showToast("إعدادات البوت متاحة لحساب المالك فقط.", true);
        return;
      }
      const readMessage = (key) => $("content").querySelector('[data-bot-message="' + key + '"]')?.value || "";
      const menuButtons = Array.from($("content").querySelectorAll(".bot-menu-item[data-bot-button-id]")).map(item => ({
        id: item.dataset.botButtonId,
        row: Number(item.querySelector("[data-bot-button-row]")?.value || item.dataset.botRow || 0),
        order: Math.max(0, Number(item.querySelector("[data-bot-button-order]")?.value || 1) - 1),
        text: item.querySelector("[data-bot-button-text]")?.value || "",
        enabled: !!item.querySelector("[data-bot-button-enabled]")?.checked
      }));
      const payload = {
        expected_version: Number(botSettingsSave.dataset.version || 0),
        welcome_text: readMessage("welcome"),
        help_text: readMessage("help"),
        fallback_text: readMessage("fallback"),
        create_prompt: readMessage("create_prompt"),
        support_available: readMessage("support_available"),
        support_unavailable: readMessage("support_unavailable"),
        confirm_instructions: readMessage("confirm_instructions"),
        generation_started: readMessage("generation_started"),
        generation_duplicate: readMessage("generation_duplicate"),
        generation_waiting: readMessage("generation_waiting"),
        loading: readMessage("loading"),
        service_unavailable: readMessage("service_unavailable"),
        templates_load_error: readMessage("templates_load_error"),
        topup_load_error: readMessage("topup_load_error"),
        audio_delete_error: readMessage("audio_delete_error"),
        balance_error: readMessage("balance_error"),
        transfer_invalid: readMessage("transfer_invalid"),
        transfer_submit_error: readMessage("transfer_submit_error"),
        library_unavailable: readMessage("library_unavailable"),
        library_load_error: readMessage("library_load_error"),
        public_library_unavailable: readMessage("public_library_unavailable"),
        public_library_load_error: readMessage("public_library_load_error"),
        characters_unavailable: readMessage("characters_unavailable"),
        characters_load_error: readMessage("characters_load_error"),
        notifications_unavailable: readMessage("notifications_unavailable"),
        notifications_load_error: readMessage("notifications_load_error"),
        callback_create_ack: readMessage("callback_create_ack"),
        callback_help_ack: readMessage("callback_help_ack"),
        callback_page_loading: readMessage("callback_page_loading"),
        callback_invalid_page: readMessage("callback_invalid_page"),
        callback_template_unavailable: readMessage("callback_template_unavailable"),
        callback_template_needs_inputs: readMessage("callback_template_needs_inputs"),
        callback_template_started: readMessage("callback_template_started"),
        callback_template_failed: readMessage("callback_template_failed"),
        callback_notification_read: readMessage("callback_notification_read"),
        callback_notification_read_error: readMessage("callback_notification_read_error"),
        library_empty: readMessage("library_empty"),
        public_library_empty: readMessage("public_library_empty"),
        templates_empty: readMessage("templates_empty"),
        custom_messages: Object.fromEntries(extraBotMessageFields.map(([key]) => [key, readMessage(key)])),
        reply_to_user_messages: !!$("content").querySelector('[data-bot-interaction="reply_to_user_messages"]')?.checked,
        edit_callback_message: !!$("content").querySelector('[data-bot-interaction="edit_callback_message"]')?.checked,
        callback_back_button: !!$("content").querySelector('[data-bot-interaction="callback_back_button"]')?.checked,
        features: Object.fromEntries(botFeatureFields.map(([key]) => [key,
          !!$("content").querySelector('[data-bot-feature="' + key + '"]')?.checked
        ])),
        menu_buttons: menuButtons,
        help_buttons: Array.from($("content").querySelectorAll(".bot-help-menu-item")).map(item => ({
          id: item.dataset.botHelpButtonId,
          row: Number(item.querySelector("[data-bot-help-button-row]")?.value || item.dataset.botHelpRow || 0),
          order: Math.max(0, Number(item.querySelector("[data-bot-help-button-order]")?.value || 1) - 1),
          text: item.querySelector("[data-bot-help-button-text]")?.value || "",
          enabled: !!item.querySelector("[data-bot-help-button-enabled]")?.checked
        })),
        commands: Array.from($("content").querySelectorAll(".bot-command-item")).map(item => ({
          id: item.dataset.botCommandId,
          description: item.querySelector("[data-bot-command-description]")?.value || "",
          enabled: !!item.querySelector("[data-bot-command-enabled]")?.checked
        }))
      };
      if (!payload.welcome_text.trim() || !payload.help_text.trim() || !payload.fallback_text.trim() ||
          !payload.create_prompt.trim() || !payload.support_available.trim() ||
          !payload.support_unavailable.trim() || !payload.confirm_instructions.trim() ||
          !payload.generation_started.trim() || !payload.generation_duplicate.trim() ||
          !payload.generation_waiting.trim() || !payload.loading.trim() || !payload.service_unavailable.trim() ||
          !payload.templates_load_error.trim() || !payload.topup_load_error.trim() ||
          !payload.audio_delete_error.trim() || !payload.balance_error.trim() ||
          !payload.transfer_invalid.trim() || !payload.transfer_submit_error.trim() ||
          Object.values(payload.custom_messages).some(value => !String(value).trim()) ||
          menuButtons.some(item => !item.text.trim() || !Number.isInteger(item.row) || item.row < 0 || item.row > 6 || !Number.isInteger(item.order) || item.order < 0 || item.order > 20) || !menuButtons.some(item => item.enabled) ||
          payload.help_buttons.some(item => !item.text.trim() || !Number.isInteger(item.row) || item.row < 0 || item.row > 6 || !Number.isInteger(item.order) || item.order < 0 || item.order > 20) || !payload.help_buttons.some(item => item.enabled) ||
          payload.commands.some(item => !item.description.trim()) || !payload.commands.some(item => item.enabled)) {
        showToast("اكتب كل الرسائل وأسماء الأزرار، واترك زرًا واحدًا على الأقل مفعّلًا.", true);
        return;
      }
      botSettingsSave.disabled = true;
      try {
        const saved = await api("/v1/admin/bot-settings", {
          method: "PUT",
          body: JSON.stringify(payload)
        });
        showToast(saved.telegram_commands_synced === false
          ? "تم حفظ الإعدادات، لكن تيليجرام لم يؤكد تحديث قائمة الأوامر. ستتم المحاولة مجددًا عند تشغيل السيرفر."
          : "تم حفظ إعدادات البوت ونشرها. الإصدار " + saved.version + ".");
        await navigate("bot-settings");
      } catch (error) {
        showToast(error.message, true);
        botSettingsSave.disabled = false;
      }
      return;
    }

    const topupReview = event.target.closest("[data-topup-review]");
    if (topupReview) {
      const requestId = topupReview.dataset.topupReview;
      const decision = topupReview.dataset.topupDecision;
      if (!window.confirm(decision === "approve"
        ? "هل تحققت من وصول التحويل في حساب الاستقبال نفسه؟ سيتم إضافة الرصيد فور الموافقة."
        : "تأكيد رفض طلب التحويل؟")) return;
      const reason = decision === "reject" ? window.prompt("اكتب سبب رفض التحويل (مطلوب):") : null;
      if (decision === "reject" && (reason === null || !reason.trim())) return;
      topupReview.disabled = true;
      try {
        await api("/v1/admin/manual-payments/requests/" + encodeURIComponent(requestId) + "/review", {
          method: "POST",
          body: JSON.stringify({ decision, reason: reason ? reason.trim() : null })
        });
        showToast(decision === "approve" ? "تم اعتماد التحويل وإضافة الرصيد." : "تم رفض طلب التحويل.");
        await navigate("payments");
      } catch (error) {
        showToast(error.message, true);
        topupReview.disabled = false;
      }
      return;
    }
    const packageButton = event.target.closest("[data-new-topup-package], [data-edit-topup-package]");
    if (packageButton) {
      const isEdit = packageButton.hasAttribute("data-edit-topup-package");
      const packageId = isEdit ? packageButton.dataset.editTopupPackage : null;
      const code = window.prompt("كود الباقة (إنجليزي وأرقام وشرطة فقط):", packageButton.dataset.packageCode || "");
      if (code === null) return;
      const title = window.prompt("اسم الباقة:", packageButton.dataset.packageTitle || "");
      if (title === null) return;
      const amountText = window.prompt("السعر بالجنيه (مثال 50.00):", isEdit ? String(Number(packageButton.dataset.packageAmount) / 100) : "");
      if (amountText === null) return;
      const amount = Number(amountText);
      const creditsText = window.prompt("عدد الأرصدة التي سيحصل عليها المستخدم:", packageButton.dataset.packageCredits || "");
      if (creditsText === null) return;
      const credits = Number(creditsText);
      if (!/^[a-z0-9_-]{2,40}$/.test(code) || title.trim().length < 2 ||
          !Number.isFinite(amount) || amount < 1 || amount > 100000 ||
          !Number.isSafeInteger(credits) || credits < 1 || credits > 1000000) {
        showToast("راجع كود الباقة والاسم والسعر وعدد الأرصدة.", true);
        return;
      }
      if (!window.confirm("تأكيد حفظ الباقة وتفعيلها للمستخدمين؟")) return;
      packageButton.disabled = true;
      try {
        await api("/v1/admin/manual-payments/packages", {
          method: "PUT",
          body: JSON.stringify({
            package_id: packageId,
            code,
            title: title.trim(),
            amount_minor: Math.round(amount * 100),
            credits,
            is_active: true,
            sort_order: 0
          })
        });
        showToast("تم حفظ باقة الشحن.");
        await navigate("payments");
      } catch (error) {
        showToast(error.message, true);
        packageButton.disabled = false;
      }
      return;
    }
    const reconcileButton = event.target.closest("[data-reconcile-job]");
    if (reconcileButton) {
      const jobId = reconcileButton.dataset.reconcileJob;
      const action = reconcileButton.dataset.reconcileAction;
      if (!state.features.generation_reconciliation || !["finalize_committed", "refund_and_fail", "requeue"].includes(action)) {
        showToast("استعادة المهام غير مفعلة لهذا الحساب.", true);
        return;
      }
      const pendingKey = "sf_generation_reconcile_" + jobId;
      let payload = null;
      try { payload = JSON.parse(sessionStorage.getItem(pendingKey) || "null"); } catch (_) {}
      if (payload) {
        if (payload.action !== action) {
          showToast("هناك عملية استعادة سابقة غير محسومة لهذه المهمة. أعد المحاولة بنفس الإجراء أولًا.", true);
          return;
        }
        if (!window.confirm("هناك عملية استعادة سابقة لم نتحقق من نتيجتها. هل تريد إعادة إرسال نفس الطلب بنفس مفتاح التتبع؟")) return;
      } else {
        const reason = window.prompt("اكتب سبب استعادة المهمة (مطلوب):");
        if (reason === null || !reason.trim()) return;
        if (action === "refund_and_fail" &&
            !window.confirm("تأكيد أن محاولة المزود توقفت تمامًا، ولا توجد نتيجة محفوظة أو تكلفة استخدام مسجلة، قبل رد الرصيد وإغلاق المهمة؟")) return;
        if (action === "requeue" &&
            !window.confirm("تأكيد أن محاولة المزود القديمة توقفت ولن تكمل لاحقًا، ولا توجد نتيجة أو تكلفة مسجلة، قبل إعادة المهمة للطابور؟")) return;
        if (action === "finalize_committed" &&
            !window.confirm("تأكيد إنهاء المهمة اعتمادًا على النتيجة المحفوظة بالفعل؟")) return;
        payload = {
          action,
          reason: reason.trim(),
          idempotency_key: crypto.randomUUID(),
          confirmed_no_provider_work: action !== "finalize_committed"
        };
        sessionStorage.setItem(pendingKey, JSON.stringify(payload));
      }
      reconcileButton.disabled = true;
      try {
        const result = await api("/v1/admin/generations/" + encodeURIComponent(jobId) + "/reconcile", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        sessionStorage.removeItem(pendingKey);
        const labels = {
          finalize_committed: "تم اعتماد النتيجة وتسوية الرصيد.",
          refund_and_fail: "تم رد الرصيد وإغلاق المهمة.",
          requeue: "تمت إعادة المهمة للطابور مع الاحتفاظ بالحجز."
        };
        showToast(labels[result.action] || "تمت معالجة المهمة وتسجيل الإجراء.");
        await navigate("generations");
      } catch (error) {
        showToast(error.message + " — احتفظنا بنفس مفتاح العملية لإعادة المحاولة بأمان.", true);
        reconcileButton.disabled = false;
      }
      return;
    }
    const planButton = event.target.closest("[data-plan-id]");
    if (planButton) {
      const planId = planButton.dataset.planId;
      const priceText = window.prompt("السعر بوحدة العملة الصغرى (مثال: 19900 = 199.00):", planButton.dataset.planPrice);
      if (priceText === null) return;
      const priceMinor = Number(priceText.trim());
      const creditsText = window.prompt("عدد الأرصدة الشهرية:", planButton.dataset.planCredits);
      if (creditsText === null) return;
      const monthlyCredits = Number(creditsText.trim());
      const orderText = window.prompt("ترتيب ظهور الباقة:", planButton.dataset.planOrder);
      if (orderText === null) return;
      const sortOrder = Number(orderText.trim());
      if (![priceMinor, monthlyCredits, sortOrder].every(Number.isSafeInteger) ||
          priceMinor < 0 || priceMinor > 100000000 ||
          monthlyCredits < 0 || monthlyCredits > 10000000 ||
          sortOrder < 0 || sortOrder > 100000) {
        showToast("راجع السعر والأرصدة والترتيب؛ لازم تكون أرقامًا صحيحة داخل الحدود.", true);
        return;
      }
      const isActive = planButton.dataset.planActive !== "true";
      if (!window.confirm(isActive ? "تأكيد تفعيل الباقة بالقيم الجديدة؟" : "تأكيد تعطيل الباقة وحفظ القيم الجديدة؟")) return;
      planButton.disabled = true;
      try {
        await api("/v1/admin/plans/" + encodeURIComponent(planId), {
          method: "PATCH",
          body: JSON.stringify({
            price_minor: priceMinor,
            monthly_credits: monthlyCredits,
            is_active: isActive,
            sort_order: sortOrder
          })
        });
        showToast("تم تحديث الباقة وتسجيل الإجراء.");
        await navigate("plans");
      } catch (error) {
        showToast(error.message, true);
        planButton.disabled = false;
      }
      return;
    }
    const providerButton = event.target.closest("[data-provider-id]");
    if (providerButton) {
      const providerId = providerButton.dataset.providerId;
      const isEnabled = providerButton.dataset.providerEnabled !== "true";
      const currentPriority = providerButton.dataset.providerPriority || "100";
      const priorityText = window.prompt("أولوية المزود (الرقم الأقل له أولوية أعلى):", currentPriority);
      if (priorityText === null) return;
      const priority = Number(priorityText.trim());
      if (!Number.isSafeInteger(priority) || priority < 1 || priority > 10000) {
        showToast("الأولوية لازم تكون رقمًا صحيحًا من 1 إلى 10000.", true);
        return;
      }
      if (!window.confirm(isEnabled ? "تأكيد تفعيل مزود التوليد؟" : "تأكيد تعطيل مزود التوليد؟")) return;
      providerButton.disabled = true;
      try {
        await api("/v1/admin/providers/" + encodeURIComponent(providerId), {
          method: "PATCH",
          body: JSON.stringify({ is_enabled: isEnabled, priority })
        });
        showToast("تم تحديث حالة المزود وتسجيل الإجراء.");
        await navigate("providers");
      } catch (error) {
        showToast(error.message, true);
        providerButton.disabled = false;
      }
      return;
    }
    const statusButton = event.target.closest("[data-user-status]");
    if (statusButton) {
      const userId = statusButton.dataset.userStatus;
      const nextStatus = statusButton.dataset.currentStatus === "suspended" ? "active" : "suspended";
      if (!window.confirm(nextStatus === "suspended" ? "تأكيد إيقاف حساب المستخدم؟" : "تأكيد إعادة تفعيل الحساب؟")) return;
      const note = window.prompt("اكتب سبب الإجراء:");
      if (note === null || !note.trim()) return;
      statusButton.disabled = true;
      try {
        await api("/v1/admin/users/" + encodeURIComponent(userId) + "/status", {
          method: "PATCH",
          body: JSON.stringify({ status: nextStatus, note: note.trim() })
        });
        showToast(nextStatus === "suspended" ? "تم إيقاف الحساب وتسجيل الإجراء." : "تم تفعيل الحساب وتسجيل الإجراء.");
        await navigate("users");
      } catch (error) {
        showToast(error.message, true);
        statusButton.disabled = false;
      }
      return;
    }
    const creditButton = event.target.closest("[data-credit-user]");
    if (creditButton) {
      const userId = creditButton.dataset.creditUser;
      const pendingKey = "sf_credit_adjustment_" + userId;
      let payload = null;
      try { payload = JSON.parse(sessionStorage.getItem(pendingKey) || "null"); } catch (_) {}
      if (payload) {
        if (!window.confirm("في عملية تعديل رصيد سابقة لم يتم تأكيد نتيجتها. هل تريد إعادة إرسال نفس العملية بنفس رقم التتبع؟")) return;
      } else {
        const currentBalance = Number(creditButton.dataset.creditBalance || 0);
        const amountText = window.prompt("أدخل عدد النقاط المراد إضافتها للمستخدم " + (creditButton.dataset.creditName || "") + ":", "50");
        if (amountText === null) return;
        const amount = Number(amountText.trim());
        if (!Number.isSafeInteger(amount) || amount <= 0 || amount > 1000000) {
          showToast("عدد النقاط لازم يكون رقمًا صحيحًا موجبًا لا يتجاوز 1,000,000.", true);
          return;
        }
        const description = window.prompt("اكتب سبب إضافة الرصيد:");
        if (description === null || !description.trim()) return;
        const nextBalance = currentBalance + amount;
        const confirmText = "تأكيد إضافة " + amount.toLocaleString("ar-EG") + " نقطة؟\nالمستخدم: " + (creditButton.dataset.creditName || "") +
          "\nTelegram ID: " + (creditButton.dataset.creditTelegram || "—") +
          "\nالرصيد الحالي: " + currentBalance.toLocaleString("ar-EG") +
          "\nالرصيد بعد الإضافة: " + nextBalance.toLocaleString("ar-EG");
        if (!window.confirm(confirmText)) return;
        payload = { amount, description: description.trim(), idempotency_key: crypto.randomUUID() };
        sessionStorage.setItem(pendingKey, JSON.stringify(payload));
      }
      creditButton.disabled = true;
      try {
        const result = await api("/v1/admin/users/" + encodeURIComponent(userId) + "/credits", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        sessionStorage.removeItem(pendingKey);
        showToast("تمت إضافة النقاط. الرصيد الجديد: " + Number(result.balance).toLocaleString("ar-EG"));
        await navigate("credits");
      } catch (error) {
        showToast(error.message + " — احتفظنا برقم العملية لإعادة المحاولة بأمان.", true);
        creditButton.disabled = false;
      }
      return;
    }
    const action = event.target.closest("[data-report-status]");
    if (action) {
      const note = window.prompt("ملاحظة للمراجعة (اختياري):");
      if (note === null) return;
      action.disabled = true;
      try {
        await api("/v1/admin/reports/" + encodeURIComponent(action.dataset.reportId), {
          method: "PATCH",
          body: JSON.stringify({ status: action.dataset.reportStatus, note: note.trim() || null })
        });
        showToast("تم تحديث حالة البلاغ وتسجيل الإجراء.");
        await navigate("reports");
      } catch (error) {
        showToast(error.message, true);
        action.disabled = false;
      }
      return;
    }
    const publication = event.target.closest("[data-publication-decision]");
    if (publication) {
      const decision = publication.dataset.publicationDecision;
      const note = window.prompt(decision === "approve" ? "ملاحظة الموافقة (اختياري):" : "سبب الرفض:");
      if (note === null || (decision === "reject" && !note.trim())) return;
      if (!window.confirm(decision === "approve" ? "تأكيد نشر الاستيكر في المكتبة العامة؟" : "تأكيد رفض طلب النشر؟")) return;
      publication.disabled = true;
      try {
        await api("/v1/admin/publications/" + encodeURIComponent(publication.dataset.publicationId), {
          method: "PATCH",
          body: JSON.stringify({ decision, note: note.trim() || null })
        });
        showToast(decision === "approve" ? "تم نشر الاستيكر وتسجيل القرار." : "تم رفض طلب النشر وتسجيل القرار.");
        await navigate("publications");
      } catch (error) {
        showToast(error.message, true);
        publication.disabled = false;
      }
      return;
    }

    const libraryVisibility = event.target.closest("[data-library-visibility]");
    if (libraryVisibility) {
      const makePublic = libraryVisibility.dataset.libraryVisibility === "true";
      const promptText = makePublic ? "تأكيد نشر الاستيكر في المكتبة العامة؟" : "تأكيد سحب الاستيكر من المكتبة العامة؟";
      if (!window.confirm(promptText)) return;
      libraryVisibility.disabled = true;
      try {
        await api("/v1/admin/library/" + encodeURIComponent(libraryVisibility.dataset.libraryId), {
          method: "PATCH", body: JSON.stringify({ is_public: makePublic })
        });
        showToast(makePublic ? "تم نشر الاستيكر في المكتبة العامة." : "تم سحب الاستيكر من المكتبة العامة.");
        await navigate("library");
      } catch (error) {
        showToast(error.message, true);
        libraryVisibility.disabled = false;
      }
      return;
    }
    const clearLibrarySearch = event.target.closest("[data-clear-library-search]");
    if (clearLibrarySearch) {
      state.librarySearch = "";
      state.libraryTelegramId = "";
      navigate("library");
      return;
    }
    const clearSearch = event.target.closest("[data-clear-credit-search]");
    if (clearSearch) {
      state.userSearch = "";
      navigate("credits");
      return;
    }
    const button = event.target.closest("[data-go]");
    if (button) navigate(button.dataset.go);
  });
  document.addEventListener("change", event => {
    if (event.target.id !== "library-file") return;
    const file = event.target.files?.[0];
    const target = $("library-upload-preview");
    if (!target) return;
    if (!file) { target.innerHTML = '<span class="muted">المعاينة هتظهر هنا قبل الرفع</span>'; return; }
    const url = URL.createObjectURL(file);
    target.innerHTML = file.type === "video/webm"
      ? '<video src="' + url + '" controls muted playsinline></video>'
      : '<img src="' + url + '" alt="معاينة الملف المختار">';
  });
  document.addEventListener("submit", async event => {
    const uploadForm = event.target.closest("#library-upload-form");
    if (uploadForm) {
      event.preventDefault();
      const file = uploadForm.querySelector('[name="file"]')?.files?.[0];
      if (!file) { showToast("اختار ملف الاستيكر الأول.", true); return; }
      if (file.size > 10 * 1024 * 1024) { showToast("حجم الملف أكبر من 10 ميجابايت.", true); return; }
      const allowed = { "image/png": ".png", "image/webp": ".webp", "image/gif": ".gif", "video/webm": ".webm" };
      if (!allowed[file.type] || !file.name.toLowerCase().endsWith(allowed[file.type])) {
        showToast("نوع الملف أو امتداده غير مدعوم.", true); return;
      }
      const button = uploadForm.querySelector('button[type="submit"]');
      button.disabled = true;
      const title = uploadForm.querySelector('[name="title"]')?.value?.trim() || "";
      const url = "/v1/admin/library/upload?filename=" + encodeURIComponent(file.name) + "&title=" + encodeURIComponent(title);
      try {
        await api(url, { method: "POST", headers: { "Content-Type": file.type }, body: file });
        showToast("تم رفع الاستيكر ونشره في المكتبة العامة.");
        await navigate("library");
      } catch (error) {
        showToast(error.message, true);
        button.disabled = false;
      }
      return;
    }
    const librarySearchForm = event.target.closest("#library-search-form");
    if (librarySearchForm) {
      event.preventDefault();
      const query = librarySearchForm.querySelector('[name="query"]')?.value?.trim() || "";
      const telegramId = librarySearchForm.querySelector('[name="telegram_id"]')?.value?.trim() || "";
      if (telegramId && !/^[0-9]+$/.test(telegramId)) {
        showToast("اكتب Telegram ID صحيحًا بالأرقام فقط.", true); return;
      }
      state.librarySearch = query;
      state.libraryTelegramId = telegramId;
      navigate("library");
      return;
    }
    const form = event.target.closest("#credit-search-form");
    if (!form) return;
    event.preventDefault();
    const search = form.querySelector('[name="search"]')?.value?.trim() || "";
    if (!/^[0-9]+$/.test(search)) {
      showToast("اكتب رقم Telegram ID صحيحًا بالأرقام فقط.", true);
      return;
    }
    state.userSearch = search;
    navigate("credits");
  });
  $("refresh-button").addEventListener("click", () => navigate(state.page));
  $("logout-button").addEventListener("click", showLogoutConfirmation);
  document.addEventListener("keydown", event => {
    const modal = $("logout-confirmation");
    if (!modal?.classList.contains("is-visible")) return;
    if (event.key === "Escape") closeLogoutConfirmation();
    if (event.key === "Tab") {
      const focusable = [...modal.querySelectorAll("button:not(:disabled)")];
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  restoreSession();
  if (!state.accessToken) {
    redirectToLogin();
  } else {
    verifyAdmin().catch(() => {
      clearSession();
      redirectToLogin();
    });
  }
})();
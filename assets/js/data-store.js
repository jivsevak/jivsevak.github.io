
// ==========================================================================
// JIVSEVAK MASTER APP CONTROLLER (assets/js/app-controller.js)
// Handles 3-Language Switching, Responsive Menu, Dynamic UI & Secure Forms
// ==========================================================================

const JivsevakApp = (() => {
    let currentLang = localStorage.getItem("jv_lang") || JIVSEVAK_CONFIG.defaultLang || "gu";

    // Detect if current page is inside /pages/ subfolder
    const isSubPage = window.location.pathname.includes("/pages/");
    const pathPrefix = isSubPage ? "../" : "";

    function init() {
        setupMobileMenu();
        setupLanguageSwitcher();
        applyLanguage(currentLang);
        setupAllSecureForms();
    }

    // 1. Mobile Hamburger Toggle
    function setupMobileMenu() {
        const toggleBtn = document.getElementById("mobile-menu-btn");
        const navLinks = document.getElementById("nav-links-list");
        if (!toggleBtn || !navLinks) return;

        toggleBtn.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }

    // 2. 3-Language Switcher (GU | EN | HI)
    function setupLanguageSwitcher() {
        document.querySelectorAll(".lang-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const selectedLang = btn.getAttribute("data-lang");
                if (selectedLang && ["gu", "en", "hi"].includes(selectedLang)) {
                    currentLang = selectedLang;
                    localStorage.setItem("jv_lang", currentLang);
                    applyLanguage(currentLang);
                }
            });
        });
    }

    // 3. Apply Selected Language Across Static & Dynamic Elements
    function applyLanguage(lang) {
        document.documentElement.lang = lang;

        // Highlight active language button
        document.querySelectorAll(".lang-btn").forEach(btn => {
            btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
        });

        // Translate static elements with [data-i18n]
        const dict = JIVSEVAK_DATA.uiText[lang] || JIVSEVAK_DATA.uiText.gu;
        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        // Re-render dynamic sections in chosen language
        renderStats(lang);
        renderEventBanner(lang);
        renderModules(lang);
    }

    // 4. Render Live Stats
    function renderStats(lang) {
        const container = document.getElementById("stats-container");
        if (!container) return;

        container.innerHTML = JIVSEVAK_DATA.stats.map(stat => `
            <div class="stat-box">
                <h2>${JivsevakSecurity.sanitizeInput(stat.number)}</h2>
                <p>${JivsevakSecurity.sanitizeInput(stat.label[lang] || stat.label.gu)}</p>
            </div>
        `).join("");
    }

    // 5. Render Upcoming Zoom / AI Event Banner
    function renderEventBanner(lang) {
        const banner = document.getElementById("event-banner-container");
        if (!banner || !JIVSEVAK_DATA.upcomingEvent.active) return;

        const ev = JIVSEVAK_DATA.upcomingEvent;
        const dict = JIVSEVAK_DATA.uiText[lang] || JIVSEVAK_DATA.uiText.gu;
        const leadName = JIVSEVAK_CONFIG.publicLeadName[lang] || JIVSEVAK_CONFIG.publicLeadName.gu;

        banner.innerHTML = `
            <div class="event-banner">
                <div>
                    <span class="event-badge">${JivsevakSecurity.sanitizeInput(ev.badge[lang] || ev.badge.gu)}</span>
                    <h2 style="margin: 10px 0 6px; font-size: 1.3rem;">${JivsevakSecurity.sanitizeInput(ev.title[lang] || ev.title.gu)}</h2>
                    <p style="color: #cbd5e1; font-size: 0.92rem;">
                        📅 <strong>${JivsevakSecurity.sanitizeInput(ev.date[lang] || ev.date.gu)}</strong> | 
                        🎙️ <strong>${JivsevakSecurity.sanitizeInput(leadName)}</strong> | 
                        🎟️ ${JivsevakSecurity.sanitizeInput(ev.seats[lang] || ev.seats.gu)}
                    </p>
                </div>
                <a href="#register-section" class="btn btn-gold">${dict.btn_book_seat}</a>
            </div>
        `;
    }

    // 6. Render 6 Modular Cards on Home Page
    function renderModules(lang) {
        const grid = document.getElementById("modules-grid");
        if (!grid) return;

        const dict = JIVSEVAK_DATA.uiText[lang] || JIVSEVAK_DATA.uiText.gu;

        grid.innerHTML = JIVSEVAK_DATA.modules.map(mod => `
            <article class="module-card ${mod.themeClass}">
                <div>
                    <span class="module-tag">${JivsevakSecurity.sanitizeInput(mod.tag[lang] || mod.tag.gu)}</span>
                    <h3>${mod.icon} ${JivsevakSecurity.sanitizeInput(mod.title[lang] || mod.title.gu)}</h3>
                    <p>${JivsevakSecurity.sanitizeInput(mod.desc[lang] || mod.desc.gu)}</p>
                </div>
                <a href="${pathPrefix}${mod.pageFile}" class="btn btn-primary">${dict.btn_details}</a>
            </article>
        `).join("");
    }

    // 7. Secure Form Handler (Works on Home Page & All Sub-Pages)
    function setupAllSecureForms() {
        document.querySelectorAll(".jivsevak-secure-form").forEach(form => {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();

                const formId = form.getAttribute("id") || "jv_form";
                const statusBox = form.querySelector(".form-status");

                // Bot Check
                if (JivsevakSecurity.isBotSubmission("website_url_hp")) {
                    return;
                }

                // Rate Limit Check
                if (!JivsevakSecurity.canSubmitForm(formId)) {
                    statusBox.innerHTML = `<p style="color:#dc2626; font-weight:600; margin-top:8px;">⚠️ તમે હમણાં જ વિગત મોકલી છે. ૨ મિનિટ પછી પ્રયત્ન કરો / Please wait 2 minutes.</p>`;
                    return;
                }

                const nameInput = form.querySelector("[name='user_name']");
                const phoneInput = form.querySelector("[name='user_phone']");
                const cityInput = form.querySelector("[name='user_city']");
                const catInput = form.querySelector("[name='user_category']");
                const notesInput = form.querySelector("[name='user_notes']");

                const name = JivsevakSecurity.sanitizeInput(nameInput ? nameInput.value : "");
                const phone = JivsevakSecurity.sanitizeInput(phoneInput ? phoneInput.value : "");
                const city = JivsevakSecurity.sanitizeInput(cityInput ? cityInput.value : "");
                const category = JivsevakSecurity.sanitizeInput(catInput ? catInput.value : "General");
                const notes = JivsevakSecurity.sanitizeInput(notesInput ? notesInput.value : "");

                if (!JivsevakSecurity.isValidName(name)) {
                    statusBox.innerHTML = `<p style="color:#dc2626; font-weight:600; margin-top:8px;">❌ કૃપા કરીને સાચું નામ લખો / Please enter a valid name.</p>`;
                    return;
                }

                if (!JivsevakSecurity.isValidIndianPhone(phone)) {
                    statusBox.innerHTML = `<p style="color:#dc2626; font-weight:600; margin-top:8px;">❌ ૧૦ અંકનો સાચો મોબાઈલ નંબર નાખો / Enter valid 10-digit mobile number.</p>`;
                    return;
                }

                statusBox.innerHTML = `<p style="color:#2563eb; font-weight:600; margin-top:8px;">⏳ તમારી વિગત સુરક્ષિત રીતે સેવ થઈ રહી છે...</p>`;

                const payload = {
                    token: JIVSEVAK_CONFIG.apiToken,
                    timestamp: new Date().toISOString(),
                    language: currentLang,
                    page: window.location.pathname,
                    name,
                    phone,
                    city,
                    category,
                    notes
                };

                try {
                    if (JIVSEVAK_CONFIG.apiEndpoint && JIVSEVAK_CONFIG.apiEndpoint !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
                        await fetch(JIVSEVAK_CONFIG.apiEndpoint, {
                            method: "POST",
                            mode: "no-cors",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify(payload)
                        });
                    }
                    JivsevakSecurity.lockFormSubmission(formId);
                    form.reset();
                    const hoursText = JIVSEVAK_CONFIG.contactHours[currentLang] || JIVSEVAK_CONFIG.contactHours.gu;
                    statusBox.innerHTML = `
                        <div style="background:#dcfce7; color:#166534; padding:12px; border-radius:8px; margin-top:10px; font-size:0.92rem;">
                            ✅ <strong>આભાર / Thank You, ${name}!</strong><br>
                            તમારી વિગત સુરક્ષિત રીતે નોંધાઈ ગઈ છે. ટીમ જીવસેવક (${hoursText}) તમારો સંપર્ક કરશે.
                        </div>`;
                } catch (err) {
                    statusBox.innerHTML = `<p style="color:#dc2626; margin-top:8px;">⚠️ Network busy. Please message on Instagram (@jivsevak).</p>`;
                }
            });
        });
    }

    document.addEventListener("DOMContentLoaded", init);

    return { applyLanguage };
})();

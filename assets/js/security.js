/* JivSevak Security Utility - assets/js/security.js */

window.JivSecurity = {
  // 1. XSS (Cross-Site Scripting) થી બચવા માટે HTML એસ્કેપિંગ
  escapeHtml: function(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  // 2. ફક્ત સુરક્ષિત લિંક્સ (http/https/insta/fb/yt) જ ખોલવા દેવી
  safeUrl: function(raw) {
    if (!raw || raw === "-") return null;
    const s = String(raw).trim();
    if (/^https?:\/\//i.test(s)) return s;
    if (/^(www\.)?(facebook|fb|instagram|youtube|youtu\.be)\./i.test(s)) return "https://" + s;
    return "https://www.instagram.com/" + s.replace(/^@/, "").replace(/[^a-zA-Z0-9._]/g, "");
  },

  // 3. ફક્ત 10 આંકડાનો સાચો મોબાઇલ નંબર કાઢવો
  cleanPhone: function(raw) {
    return String(raw || "").replace(/\D/g, "").slice(-10);
  }
};

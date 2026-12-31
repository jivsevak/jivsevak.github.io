window.JivSecurity = {
  escapeHtml: function(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  },
  safeUrl: function(raw) {
    if (!raw || raw === "-") return null;
    const s = String(raw).trim();
    if (/^https?:\/\//i.test(s)) return s;
    if (/^(www\.)?(facebook|fb|instagram)\.com/i.test(s)) return "https://" + s;
    return "https://www.instagram.com/" + s.replace(/^@/, "").replace(/[^a-zA-Z0-9._]/g, "");
  },
  cleanPhone: function(raw) {
    return String(raw || "").replace(/\D/g, "").slice(-10);
  }
};

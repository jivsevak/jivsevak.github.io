/* JivSevak Global Configuration - assets/js/config.js */

const JIVSEVAK_CONFIG = {
  // Google Apps Script Web App Deploy URL (સાચી લાઈવ URL)
  API_URL: "https://script.google.com/macros/s/AKfycbyap0KhIDl3cpuKipo862YthBEeBLzNVG_EcBZrki4mk11gd1bEV8ieX8CYx1nzkVX0mQ/exec",

  // નવા વેબસાઇટ ફોર્મ્સ (AI, Franchise, Career, Cyber, Seva) માટે સિક્યુરિટી ટોકન
  ECOSYSTEM_TOKEN: "JIVSEVAK_SECURE_TOKEN_2026",

  // Brand & Contact Details
  BRAND_NAME: "JivSevak Parivar",
  WEBSITE_URL: "https://jivsevak.github.io/",
  INSTAGRAM_HANDLE: "@jivsevak",
  ADMIN_WHATSAPP: "917874637877",
  DEFAULT_BANNER: "assets/images/jivsevak-og-banner.png",
  DEFAULT_LOGO: "assets/images/jivsevak-logo.jpg",

  // Default Live Stats (API લોડ થાય ત્યાં સુધી બતાવવા માટે)
  DEFAULT_STATS: {
    insta_followers: "16.3K+",
    fb_followers: "23K+",
    yt_followers: "230+",
    family_count: "100K+",
    daily_thought: "લોકો કહે છે આ દેખાડો છે... પણ જો મારા દેખાડાથી કોઈ ભૂખ્યા બેજુબાનનું પેટ ભરાતું હોય, તો હું આ દેખાડો આખી જિંદગી કરીશ! 🙏"
  }
};

// બધી જ JS ફાઇલોમાં સરળતાથી વાપરવા માટે Global Export
window.JIVSEVAK_CONFIG = JIVSEVAK_CONFIG;
window.API_URL = JIVSEVAK_CONFIG.API_URL;

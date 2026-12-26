/* JivSevak Admin Panel - assets/js/admin.js */

const ADMIN_SESSION_KEY = "jivsevak_admin_logged_in";
let adminEntries = [];

function getApiUrl() {
  if (typeof JIVSEVAK_CONFIG !== "undefined" && JIVSEVAK_CONFIG.API_URL) {
    return JIVSEVAK_CONFIG.API_URL;
  }
  if (window.API_URL) return window.API_URL;
  return "";
}

function getAdminPassword() {
  if (typeof JIVSEVAK_CONFIG !== "undefined" && JIVSEVAK_CONFIG.ADMIN_PASSWORD) {
    return JIVSEVAK_CONFIG.ADMIN_PASSWORD;
  }
  return "Jivsevak@2026";
}

function showMsg(id, text, type = "success") {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = `adm-msg ${type}`;
  setTimeout(() => {
    el.className = "adm-msg";
  }, 4500);
}

// Login / Logout
function checkAuth() {
  const isLogged = sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
  const loginSection = document.getElementById("loginSection");
  const dashboardSection = document.getElementById("dashboardSection");
  const logoutBtn = document.getElementById("logoutBtn");

  if (isLogged) {
    loginSection?.classList.add("hidden");
    dashboardSection?.classList.remove("hidden");
    logoutBtn?.classList.remove("hidden");
    loadAdminDirectory();
    loadAdminSettings();
  } else {
    loginSection?.classList.remove("hidden");
    dashboardSection?.classList.add("hidden");
    logoutBtn?.classList.add("hidden");
  }
}

function handleLogin(e) {
  e.preventDefault();
  const input = document.getElementById("adminPassInput").value.trim();
  if (input === getAdminPassword()) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
    document.getElementById("adminPassInput").value = "";
    checkAuth();
  } else {
    showMsg("loginMsg", "ખોટો પાસવર્ડ! ફરી પ્રયાસ કરો.", "error");
  }
}

function handleLogout() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  checkAuth();
}

// Tabs
function switchTab(tabId) {
  document.querySelectorAll(".adm-tab-panel").forEach((p) => p.classList.add("hidden"));
  document.querySelectorAll(".adm-tab-btn").forEach((b) => b.classList.remove("active"));

  document.getElementById(tabId)?.classList.remove("hidden");
  document.querySelector(`[data-tab="${tabId}"]`)?.classList.add("active");
}

// Load All Directory Entries (Pending + Approved + Rejected)
async function loadAdminDirectory() {
  const tbody = document.getElementById("adminDirBody");
  const apiUrl = getApiUrl();
  if (!tbody) return;

  if (!apiUrl || !apiUrl.startsWith("http")) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#d97706;"><strong>config.js</strong> માં Google Apps Script API_URL હજુ સેટ નથી કરી.</td></tr>`;
    return;
  }

  tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">લોડ થઈ રહ્યું છે...</td></tr>`;

  try {
    const res = await fetch(`${apiUrl}?action=directory&status=all`);
    const json = await res.json();
    if (json.success && Array.isArray(json.data)) {
      adminEntries = json.data;
      renderAdminTable(adminEntries);
    } else {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">ડેટા લાવવામાં ભૂલ આવી.</td></tr>`;
    }
  } catch (err) {
    console.error(err);
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#dc2626;">API કનેક્શન એરર: URL ચકાસો.</td></tr>`;
  }
}

function renderAdminTable(list) {
  const tbody = document.getElementById("adminDirBody");
  if (!tbody) return;
  tbody.innerHTML = "";

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">હાલ કોઈ એન્ટ્રી નથી.</td></tr>`;
    return;
  }

  list.forEach((item) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${escapeHtml(item.id)}</strong></td>
      <td>${escapeHtml(item.category)}</td>
      <td>
        <strong>${escapeHtml(item.name)}</strong><br/>
        <small style="color:#64748b;">${escapeHtml(item.trustName || "")}</small>
      </td>
      <td>${escapeHtml(item.city)}<br/><small>👥 ${escapeHtml(item.followers || "-")}</small></td>
      <td><span class="status-badge status-${escapeHtml(item.status)}">${escapeHtml(item.status)}</span></td>
      <td style="white-space:nowrap;">
        ${item.status !== "Approved" ? `<button class="btn-adm-approve" onclick="updateStatus('${escapeHtml(item.id)}','Approved')">✔ Approve</button>` : ""}
        ${item.status !== "Rejected" ? `<button class="btn-adm-reject" onclick="updateStatus('${escapeHtml(item.id)}','Rejected')">✖ Reject</button>` : ""}
        <button class="btn-adm-delete" onclick="deleteEntry('${escapeHtml(item.id)}')">🗑</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

async function updateStatus(id, status) {
  const apiUrl = getApiUrl();
  if (!apiUrl) return;
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify({ action: "update_status", id, status })
    });
    const json = await res.json();
    if (json.success) {
      showMsg("dirMsg", `ID ${id} નું સ્ટેટસ '${status}' થઈ ગયું છે!`, "success");
      loadAdminDirectory();
    } else {
      showMsg("dirMsg", json.error || "અપડેટ નિષ્ફળ ગયું.", "error");
    }
  } catch (err) {
    showMsg("dirMsg", "નેટવર્ક એરર!", "error");
  }
}

async function deleteEntry(id) {
  if (!confirm(`શું તમે ખરેખર ID ${id} ને કાયમ માટે ડિલીટ કરવા માંગો છો?`)) return;
  const apiUrl = getApiUrl();
  if (!apiUrl) return;
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify({ action: "delete_directory", id })
    });
    const json = await res.json();
    if (json.success) {
      showMsg("dirMsg", `ID ${id} ડિલીટ થઈ ગઈ છે.`, "success");
      loadAdminDirectory();
    } else {
      showMsg("dirMsg", json.error || "ડિલીટ નિષ્ફળ ગયું.", "error");
    }
  } catch (err) {
    showMsg("dirMsg", "નેટવર્ક એરર!", "error");
  }
}

// Admin: Add New Entry Directly (Auto Approved)
async function handleAddEntry(e) {
  e.preventDefault();
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    showMsg("addMsg", "પહેલા config.js માં API_URL સેટ કરો.", "error");
    return;
  }

  const payload = {
    action: "add_directory",
    isAdmin: true,
    category: document.getElementById("admCat").value,
    name: document.getElementById("admName").value.trim(),
    city: document.getElementById("admCity").value.trim(),
    trustName: document.getElementById("admTrust").value.trim(),
    followers: document.getElementById("admFollowers").value.trim(),
    activity: document.getElementById("admActivity").value.trim(),
    photoUrl: document.getElementById("admPhoto").value.trim(),
    instagram: document.getElementById("admInsta").value.trim(),
    facebook: document.getElementById("admFb").value.trim(),
    youtube: document.getElementById("admYt").value.trim()
  };

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (json.success) {
      showMsg("addMsg", `✅ સફળતાપૂર્વક ઉમેરાઈ ગયું! JivSevak ID: ${json.id} (Approved)`, "success");
      document.getElementById("addEntryForm").reset();
      loadAdminDirectory();
    } else {
      showMsg("addMsg", json.error || "સેવ કરવામાં ભૂલ આવી.", "error");
    }
  } catch (err) {
    showMsg("addMsg", "નેટવર્ક એરર! ફરી પ્રયાસ કરો.", "error");
  }
}

// Admin: Load & Save Site Settings (Followers, Thought, Poster URL)
async function loadAdminSettings() {
  const apiUrl = getApiUrl();
  if (!apiUrl || !apiUrl.startsWith("http")) return;
  try {
    const res = await fetch(`${apiUrl}?action=settings`);
    const json = await res.json();
    if (json.success && json.data) {
      const s = json.data;
      if (s.insta_followers) document.getElementById("setInsta").value = s.insta_followers;
      if (s.fb_followers) document.getElementById("setFb").value = s.fb_followers;
      if (s.yt_followers) document.getElementById("setYt").value = s.yt_followers;
      if (s.daily_thought) document.getElementById("setThought").value = s.daily_thought;
      if (s.daily_poster_url) document.getElementById("setPoster").value = s.daily_poster_url;
      if (s.daily_reel_url) document.getElementById("setReel").value = s.daily_reel_url;
    }
  } catch (err) {
    console.warn("Settings load failed:", err);
  }
}

async function handleSaveSettings(e) {
  e.preventDefault();
  const apiUrl = getApiUrl();
  if (!apiUrl) {
    showMsg("setMsg", "પહેલા config.js માં API_URL સેટ કરો.", "error");
    return;
  }

  const settings = {
    insta_followers: document.getElementById("setInsta").value.trim(),
    fb_followers: document.getElementById("setFb").value.trim(),
    yt_followers: document.getElementById("setYt").value.trim(),
    daily_thought: document.getElementById("setThought").value.trim(),
    daily_poster_url: document.getElementById("setPoster").value.trim(),
    daily_reel_url: document.getElementById("setReel").value.trim()
  };

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      body: JSON.stringify({ action: "save_settings", settings })
    });
    const json = await res.json();
    if (json.success) {
      showMsg("setMsg", "✅ બધા સેટિંગ્સ અને ફોલોઅર્સ કાઉન્ટ અપડેટ થઈ ગયા!", "success");
    } else {
      showMsg("setMsg", json.error || "અપડેટ નિષ્ફળ ગયું.", "error");
    }
  } catch (err) {
    showMsg("setMsg", "નેટવર્ક એરર!", "error");
  }
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("loginForm")?.addEventListener("submit", handleLogin);
  document.getElementById("logoutBtn")?.addEventListener("click", handleLogout);
  document.getElementById("addEntryForm")?.addEventListener("submit", handleAddEntry);
  document.getElementById("settingsForm")?.addEventListener("submit", handleSaveSettings);

  document.querySelectorAll(".adm-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  checkAuth();
});


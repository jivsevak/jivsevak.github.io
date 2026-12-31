/* JivSevak Dynamic Directory - assets/js/directory.js */

const IS_PAGES_FOLDER = window.location.pathname.includes("/pages/");
const PATH_PREFIX = IS_PAGES_FOLDER ? "../" : "";
const DEFAULT_PHOTO = `${PATH_PREFIX}assets/images/jivsevak-og-banner.png`;
const DEFAULT_LOGO = `${PATH_PREFIX}assets/images/jivsevak-logo.jpg`;

let allEntries = [];

function getApiUrl() {
  if (typeof JIVSEVAK_CONFIG !== "undefined" && JIVSEVAK_CONFIG.API_URL) {
    return JIVSEVAK_CONFIG.API_URL;
  }
  if (window.JIVSEVAK_CONFIG && window.JIVSEVAK_CONFIG.API_URL) {
    return window.JIVSEVAK_CONFIG.API_URL;
  }
  if (window.API_URL) return window.API_URL;
  return "";
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(raw) {
  if (!raw || raw === "-") return null;
  const s = String(raw).trim();
  if (/^https?:\/\//i.test(s)) return s;
  if (/^(www\.)?(facebook|fb|instagram|youtube|youtu\.be)\./i.test(s)) return "https://" + s;
  return "https://www.instagram.com/" + s.replace(/^@/, "").replace(/[^a-zA-Z0-9._]/g, "");
}

function cleanPhone(raw) {
  return String(raw || "").replace(/\D/g, "").slice(-10);
}

function updateMenuBadges(visits, counts) {
  if (visits) {
    const vFmt = Number(visits).toLocaleString("en-IN");
    ["visitorCountText", "footerVisitorCount"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = vFmt;
    });
  }
  if (counts) {
    const map = {
      navCountTrusts: counts.totalTrusts,
      navCountVolunteers: counts.volunteers,
      navCountCreators: counts.creators,
      navCountVets: counts.vets
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el && val !== undefined) el.textContent = val;
    });
  }
}

// Live Data Google Apps Script માંથી લાવો
async function loadDirectory() {
  const stateBox = document.getElementById("dirState");
  const apiUrl = getApiUrl();

  if (stateBox) {
    stateBox.style.display = "block";
    stateBox.textContent = "લોડ થઈ રહ્યું છે...";
  }

  try {
    if (apiUrl && apiUrl.startsWith("http")) {
      const res = await fetch(`${apiUrl}?action=getSummary`);
      const json = await res.json();

      updateMenuBadges(json.visits, json.counts);

      if (Array.isArray(json.trusts)) {
        // Google Sheet ના ડેટાને પ્રોપર ફોર્મેટમાં મેપ કરો
        allEntries = json.trusts
          .filter((t) => cleanPhone(t.mobile) !== "7874637877")
          .map((t) => ({
            id: t.id || "-",
            category: t.category || "Animal Trust",
            name: t.name || "-",
            city: t.city || "Gujarat",
            area: t.area || "",
            mobile: cleanPhone(t.mobile),
            trustName: t.name || "-",
            followers: t.status || "Verified",
            activity: t.sevaType || "જીવદયા અને નિઃશુલ્ક સેવા કાર્ય.",
            photoUrl: DEFAULT_LOGO,
            instagram: safeUrl(t.socialId),
            facebook: (t.socialId && String(t.socialId).toLowerCase().includes("facebook")) ? safeUrl(t.socialId) : null,
            youtube: (t.socialId && String(t.socialId).toLowerCase().includes("youtube")) ? safeUrl(t.socialId) : null
          }));
      }
    }
  } catch (err) {
    console.warn("API load failed:", err);
  }

  populateCityFilter(allEntries);
  checkUrlCategory();
  applyFilters();
}

function populateCityFilter(data) {
  const citySelect = document.getElementById("cityFilter");
  if (!citySelect) return;

  const currentVal = citySelect.value;
  const cities = [...new Set(data.map((item) => (item.city || "").trim()).filter(Boolean))].sort();

  citySelect.innerHTML = `<option value="all">બધા શહેર (All Cities)</option>`;
  cities.forEach((city) => {
    const opt = document.createElement("option");
    opt.value = city;
    opt.textContent = city;
    citySelect.appendChild(opt);
  });

  if (cities.includes(currentVal)) {
    citySelect.value = currentVal;
  }
}

function checkUrlCategory() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get("category");
  const catSelect = document.getElementById("categoryFilter");
  if (cat && catSelect) {
    catSelect.value = cat;
  }
}

function applyFilters() {
  const search = (document.getElementById("searchInput")?.value || "").toLowerCase().trim();
  const category = document.getElementById("categoryFilter")?.value || "all";
  const city = document.getElementById("cityFilter")?.value || "all";

  const filtered = allEntries.filter((item) => {
    const matchCat = category === "all" || (item.category || "").toLowerCase() === category.toLowerCase();
    const matchCity = city === "all" || (item.city || "").toLowerCase() === city.toLowerCase();
    const matchSearch =
      !search ||
      (item.name || "").toLowerCase().includes(search) ||
      (item.city || "").toLowerCase().includes(search) ||
      (item.area || "").toLowerCase().includes(search) ||
      (item.activity || "").toLowerCase().includes(search) ||
      (item.id || "").toLowerCase().includes(search);

    return matchCat && matchCity && matchSearch;
  });

  renderDirectory(filtered);
}

function renderDirectory(list) {
  const grid = document.getElementById("directoryGrid") || document.getElementById("trustDirectoryGrid");
  const stateBox = document.getElementById("dirState");
  const countEl = document.getElementById("resultCount");

  if (countEl) {
    countEl.textContent = `કુલ પરિણામ: ${list.length}`;
  }

  if (!grid) return;
  grid.innerHTML = "";

  if (list.length === 0) {
    if (stateBox) {
      stateBox.style.display = "block";
      stateBox.textContent = "હજુ કોઈ ટ્રસ્ટ અથવા સેવા ક્રિએટર ઉમેરાયું નથી. નવું રજિસ્ટ્રેશન થતા જ અહીં લાઈવ દેખાશે.";
    }
    return;
  }

  if (stateBox) stateBox.style.display = "none";

  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "dir-card cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-200";
    card.onclick = () => openDetailModal(item.id);

    const photo = item.photoUrl && item.photoUrl.trim() ? item.photoUrl : DEFAULT_PHOTO;
    const instaUrl = safeUrl(item.instagram);

    card.innerHTML = `
      <div class="dir-card-img-wrap">
        <img src="${photo}" alt="${escapeHtml(item.name)}" onerror="this.src='${DEFAULT_PHOTO}'" loading="lazy" />
        <span class="badge-cat">${escapeHtml(item.category || "Seva")}</span>
        <span class="badge-verified">✔ ${escapeHtml(item.id)}</span>
      </div>
      <div class="dir-card-body">
        <h3 class="dir-card-title">${escapeHtml(item.name)}</h3>
        <div class="dir-card-meta">📍 ${escapeHtml(item.city || "Gujarat")} ${item.area ? `(${escapeHtml(item.area)})` : ""}</div>
        <p class="dir-card-activity">${escapeHtml(item.activity || "જીવદયા અને નિઃશુલ્ક સેવા કાર્ય.")}</p>
        <div class="dir-card-actions" onclick="event.stopPropagation()">
          <button type="button" class="btn-details" onclick="openDetailModal('${escapeHtml(item.id)}')">વધુ વિગત જુઓ</button>
          ${instaUrl ? `<a href="${instaUrl}" target="_blank" rel="noopener noreferrer" class="btn-social-sm btn-insta">Insta / FB</a>` : ""}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openDetailModal(id) {
  const item = allEntries.find((x) => x.id === id);
  if (!item) return;

  const modal = document.getElementById("detailModal") || document.getElementById("trustDetailModal");
  if (!modal) return;

  const photo = item.photoUrl && item.photoUrl.trim() ? item.photoUrl : DEFAULT_PHOTO;
  const modalImg = document.getElementById("modalImg");
  if (modalImg) modalImg.src = photo;

  const modalId = document.getElementById("modalId");
  if (modalId) modalId.textContent = `JivSevak ID: ${item.id}`;

  const modalTitle = document.getElementById("modalTitle");
  if (modalTitle) modalTitle.textContent = item.name || "";

  const waMsg = encodeURIComponent(`નમસ્તે ${item.name}, JivSevak વેબસાઇટ પરથી તમારો સંપર્ક મળ્યો છે. 🙏`);
  const instaUrl = safeUrl(item.instagram);

  const modalInfo = document.getElementById("modalInfo");
  if (modalInfo) {
    modalInfo.innerHTML = `
      <div><strong>કેટેગરી:</strong> ${escapeHtml(item.category || "-")}</div>
      <div><strong>શહેર / વિસ્તાર:</strong> ${escapeHtml(item.city || "-")} ${item.area ? `(${escapeHtml(item.area)})` : ""}</div>
      <div style="margin-top:8px;"><strong>સેવા / એક્ટિવિટી:</strong><br/>${escapeHtml(item.activity || "-")}</div>
      <div style="margin-top:12px; display:flex; gap:8px; flex-wrap:wrap;">
        ${instaUrl ? `<a href="${instaUrl}" target="_blank" rel="noopener noreferrer" class="btn-insta" style="padding:8px 14px; border-radius:8px; text-decoration:none; font-weight:bold;">📸 Instagram / FB પેજ ખોલો</a>` : ""}
        ${item.mobile ? `<a href="https://wa.me/91${item.mobile}?text=${waMsg}" target="_blank" rel="noopener noreferrer" style="background:#059669; color:#fff; padding:8px 14px; border-radius:8px; text-decoration:none; font-weight:bold;">💬 WhatsApp સંપર્ક</a>` : ""}
      </div>
      <button type="button" onclick="adminDeleteEntry('${escapeHtml(item.id)}', '${escapeHtml(item.name).replace(/'/g, "")}')" style="margin-top:12px; background:none; border:none; color:#94a3b8; font-size:12px; cursor:pointer;">
        🗑️ Admin Delete (PIN Required)
      </button>
    `;
  }

  modal.classList.add("open");
  modal.classList.remove("hidden");
}

function closeDetailModal() {
  const modal = document.getElementById("detailModal") || document.getElementById("trustDetailModal");
  if (modal) {
    modal.classList.remove("open");
    modal.classList.add("hidden");
  }
}

async function adminDeleteEntry(id, name) {
  const pin = prompt(`🔐 Admin PIN નાખો ("${name}" ડિલીટ કરવા):`);
  if (!pin) return;
  try {
    const res = await fetch(`${getApiUrl()}?action=deleteTrust&id=${encodeURIComponent(id)}&pin=${encodeURIComponent(pin.trim())}`);
    const data = await res.json();
    if (data.status === "deleted") {
      alert("✅ એન્ટ્રી સફળતાપૂર્વક ડિલીટ થઈ ગઈ!");
      closeDetailModal();
      loadDirectory();
    } else {
      alert("❌ ખોટો PIN!");
    }
  } catch (e) {
    alert("⚠️ નેટવર્ક એરર, ફરી પ્રયત્ન કરો.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("searchInput")?.addEventListener("input", applyFilters);
  document.getElementById("categoryFilter")?.addEventListener("change", applyFilters);
  document.getElementById("cityFilter")?.addEventListener("change", applyFilters);
  document.getElementById("modalCloseBtn")?.addEventListener("click", closeDetailModal);
  document.getElementById("detailModal")?.addEventListener("click", (e) => {
    if (e.target.id === "detailModal") closeDetailModal();
  });

  loadDirectory();
});

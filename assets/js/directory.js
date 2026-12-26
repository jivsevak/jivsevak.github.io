/* JivSevak Dynamic Directory - assets/js/directory.js */

const DEFAULT_PHOTO = "../assets/images/jivsevak-og-banner.png";

// જ્યાં સુધી Google Sheets API URL સેટ ન થાય ત્યાં સુધી દેખાતો ડેમો ડેટા
const DEMO_DIRECTORY = [
  {
    id: "JS-100001",
    category: "Gauseva",
    name: "શ્રી ગાંધીનગર ગૌશાળા ટ્રસ્ટ",
    city: "ગાંધીનગર",
    trustName: "ગાંધીનગર ગૌસેવા ટ્રસ્ટ",
    followers: "12.5K+",
    activity: "365 દિવસ ગાય માતા માટે ઘાસચારો, પાણી અને સારવાર સેવા.",
    photoUrl: DEFAULT_PHOTO,
    instagram: "https://instagram.com/jivsevak",
    facebook: "https://facebook.com",
    youtube: ""
  },
  {
    id: "JS-100002",
    category: "Dog Care",
    name: "કરૃણા ડોગ કેર સેન્ટર",
    city: "અમદાવાદ",
    trustName: "કરૃણા જીવદયા પરિવાર",
    followers: "8.2K+",
    activity: "રોજના 150+ શ્વાન માટે ખોરાક, રસીકરણ અને રેસ્ક્યુ સેવા.",
    photoUrl: DEFAULT_PHOTO,
    instagram: "https://instagram.com/jivsevak",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com"
  },
  {
    id: "JS-100003",
    category: "Jivsevak",
    name: "JivSevak Family (Main Team)",
    city: "ગાંધીનગર",
    trustName: "JivSevak Family",
    followers: "17K+",
    activity: "વાનર, ગાય, પક્ષી અને શ્વાન માટે દૈનિક નિઃશુલ્ક રોટલી, ચણ અને પાણી સેવા.",
    photoUrl: "../assets/images/jivsevak-logo.jpg",
    instagram: "https://instagram.com/jivsevak",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com/@skillswithdipak"
  }
];

let allEntries = [];

function getApiUrl() {
  // config.js માં જો API URL હોય તો તે વાપરશે
  if (typeof JIVSEVAK_CONFIG !== "undefined" && JIVSEVAK_CONFIG.API_URL) {
    return JIVSEVAK_CONFIG.API_URL;
  }
  if (window.API_URL) return window.API_URL;
  return "";
}

async function loadDirectory() {
  const grid = document.getElementById("directoryGrid");
  const stateBox = document.getElementById("dirState");
  const apiUrl = getApiUrl();

  if (stateBox) {
    stateBox.style.display = "block";
    stateBox.textContent = "લોડ થઈ રહ્યું છે...";
  }

  try {
    if (apiUrl && apiUrl.startsWith("http")) {
      const res = await fetch(`${apiUrl}?action=directory`);
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        allEntries = json.data;
      } else {
        allEntries = DEMO_DIRECTORY;
      }
    } else {
      allEntries = DEMO_DIRECTORY;
    }
  } catch (err) {
    console.warn("API load failed, showing demo data:", err);
    allEntries = DEMO_DIRECTORY;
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
      (item.trustName || "").toLowerCase().includes(search) ||
      (item.city || "").toLowerCase().includes(search) ||
      (item.activity || "").toLowerCase().includes(search) ||
      (item.id || "").toLowerCase().includes(search);

    return matchCat && matchCity && matchSearch;
  });

  renderDirectory(filtered);
}

function renderDirectory(list) {
  const grid = document.getElementById("directoryGrid");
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
      stateBox.textContent = "આ ફિલ્ટર માટે હાલ કોઈ એન્ટ્રી મળી નથી. બીજું શહેર અથવા કેટેગરી પસંદ કરો.";
    }
    return;
  }

  if (stateBox) stateBox.style.display = "none";

  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "dir-card";

    const photo = item.photoUrl && item.photoUrl.trim() ? item.photoUrl : DEFAULT_PHOTO;
    const socials = [];
    if (item.instagram) socials.push(`<a href="${item.instagram}" target="_blank" rel="noopener" class="btn-social-sm btn-insta">Insta</a>`);
    if (item.facebook) socials.push(`<a href="${item.facebook}" target="_blank" rel="noopener" class="btn-social-sm btn-fb">FB</a>`);
    if (item.youtube) socials.push(`<a href="${item.youtube}" target="_blank" rel="noopener" class="btn-social-sm btn-yt">YT</a>`);

    card.innerHTML = `
      <div class="dir-card-img-wrap">
        <img src="${photo}" alt="${escapeHtml(item.name)}" onerror="this.src='${DEFAULT_PHOTO}'" loading="lazy" />
        <span class="badge-cat">${escapeHtml(item.category || "Seva")}</span>
        <span class="badge-verified">✔ Verified</span>
      </div>
      <div class="dir-card-body">
        <h3 class="dir-card-title">${escapeHtml(item.name)}</h3>
        <div class="dir-card-meta">📍 ${escapeHtml(item.city || "Gujarat")} &nbsp;|&nbsp; 👥 ${escapeHtml(item.followers || "N/A")}</div>
        <p class="dir-card-activity">${escapeHtml(item.activity || "જીવદયા અને નિઃશુલ્ક સેવા કાર્ય.")}</p>
        <div class="dir-card-actions">
          <button type="button" class="btn-details" onclick="openDetailModal('${escapeHtml(item.id)}')">વધુ વિગત જુઓ</button>
          ${socials.join("")}
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openDetailModal(id) {
  const item = allEntries.find((x) => x.id === id);
  if (!item) return;

  const modal = document.getElementById("detailModal");
  if (!modal) return;

  const photo = item.photoUrl && item.photoUrl.trim() ? item.photoUrl : DEFAULT_PHOTO;
  document.getElementById("modalImg").src = photo;
  document.getElementById("modalId").textContent = `JivSevak ID: ${item.id}`;
  document.getElementById("modalTitle").textContent = item.name || "";

  document.getElementById("modalInfo").innerHTML = `
    <div><strong>કેટેગરી:</strong> ${escapeHtml(item.category || "-")}</div>
    <div><strong>ટ્રસ્ટ / સંસ્થાનું નામ:</strong> ${escapeHtml(item.trustName || "-")}</div>
    <div><strong>શહેર / વિસ્તાર:</strong> ${escapeHtml(item.city || "-")}</div>
    <div><strong>ફોલોઅર્સ:</strong> ${escapeHtml(item.followers || "-")}</div>
    <div style="margin-top:8px;"><strong>સેવા / એક્ટિવિટી:</strong><br/>${escapeHtml(item.activity || "-")}</div>
  `;

  const socialWrap = document.getElementById("modalSocials");
  socialWrap.innerHTML = "";
  if (item.instagram) {
    socialWrap.innerHTML += `<a href="${item.instagram}" target="_blank" rel="noopener" class="btn-insta">📸 Instagram</a>`;
  }
  if (item.facebook) {
    socialWrap.innerHTML += `<a href="${item.facebook}" target="_blank" rel="noopener" class="btn-fb">📘 Facebook</a>`;
  }
  if (item.youtube) {
    socialWrap.innerHTML += `<a href="${item.youtube}" target="_blank" rel="noopener" class="btn-yt">▶ YouTube</a>`;
  }

  modal.classList.add("open");
}

function closeDetailModal() {
  const modal = document.getElementById("detailModal");
  if (modal) modal.classList.remove("open");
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
  document.getElementById("searchInput")?.addEventListener("input", applyFilters);
  document.getElementById("categoryFilter")?.addEventListener("change", applyFilters);
  document.getElementById("cityFilter")?.addEventListener("change", applyFilters);
  document.getElementById("modalCloseBtn")?.addEventListener("click", closeDetailModal);
  document.getElementById("detailModal")?.addEventListener("click", (e) => {
    if (e.target.id === "detailModal") closeDetailModal();
  });

  loadDirectory();
});


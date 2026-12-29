// 30 Unique Color Themes (1 for each day of the month)
const themes30 = [
  { name: "Day 1: Forest Gold (JivSevak Classic)", bg: "linear-gradient(135deg, #0f392b, #1d5c44)", text: "#ffffff", accent: "#facc15" },
  { name: "Day 2: Midnight Rain (Deep Slate)", bg: "linear-gradient(135deg, #0f172a, #1e293b)", text: "#f8fafc", accent: "#38bdf8" },
  { name: "Day 3: Saffron Sunset (Warm Orange)", bg: "linear-gradient(135deg, #7c2d12, #c2410c)", text: "#fff7ed", accent: "#fde047" },
  { name: "Day 4: Royal Maroon & Gold", bg: "linear-gradient(135deg, #450a0a, #7f1d1d)", text: "#fef2f2", accent: "#fbbf24" },
  { name: "Day 5: Espresso Wood (Warm Dark)", bg: "linear-gradient(135deg, #271a14, #4a3228)", text: "#fdf8f6", accent: "#eab308" },
  { name: "Day 6: Ocean Teal", bg: "linear-gradient(135deg, #042f2e, #0f766e)", text: "#f0fdfa", accent: "#5eead4" },
  { name: "Day 7: Cosmic Indigo", bg: "linear-gradient(135deg, #1e1b4b, #312e81)", text: "#eef2ff", accent: "#a5b4fc" },
  { name: "Day 8: Earth Olive", bg: "linear-gradient(135deg, #1a2e05, #3f6212)", text: "#f7fee7", accent: "#bef264" },
  { name: "Day 9: Charcoal Amber", bg: "linear-gradient(135deg, #18181b, #27272a)", text: "#fafafa", accent: "#f59e0b" },
  { name: "Day 10: Deep Plum", bg: "linear-gradient(135deg, #3b0764, #581c87)", text: "#faf5ff", accent: "#e879f9" },
  { name: "Day 11: Sunrise Cream (Light)", bg: "linear-gradient(135deg, #fef3c7, #fde68a)", text: "#1c1917", accent: "#b45309" },
  { name: "Day 12: Mint Breeze (Light)", bg: "linear-gradient(135deg, #d1fae5, #a7f3d0)", text: "#064e3b", accent: "#047857" },
  { name: "Day 13: Night Sky Blue", bg: "linear-gradient(135deg, #0c4a6e, #0369a1)", text: "#f0f9ff", accent: "#bae6fd" },
  { name: "Day 14: Rose Velvet", bg: "linear-gradient(135deg, #4c0519, #881337)", text: "#fff1f2", accent: "#fda4af" },
  { name: "Day 15: Bronze Mist", bg: "linear-gradient(135deg, #451a03, #78350f)", text: "#fffbeb", accent: "#fcd34d" },
  { name: "Day 16: Emerald Shadow", bg: "linear-gradient(135deg, #022c22, #065f46)", text: "#ecfdf5", accent: "#34d399" },
  { name: "Day 17: Steel Storm", bg: "linear-gradient(135deg, #1f2937, #374151)", text: "#f9fafb", accent: "#fbbf24" },
  { name: "Day 18: Sacred Ochre", bg: "linear-gradient(135deg, #9a3412, #ea580c)", text: "#fff7ed", accent: "#fef08a" },
  { name: "Day 19: Twilight Violet", bg: "linear-gradient(135deg, #2e1065, #4c1d95)", text: "#f5f3ff", accent: "#c4b5fd" },
  { name: "Day 20: Pure Ivory (Light)", bg: "linear-gradient(135deg, #fafaf9, #e7e5e4)", text: "#1c1917", accent: "#134e3a" },
  { name: "Day 21: Dark Moss", bg: "linear-gradient(135deg, #14532d, #166534)", text: "#f0fdf4", accent: "#fde047" },
  { name: "Day 22: Burgundy Wine", bg: "linear-gradient(135deg, #4a044e, #701a75)", text: "#fdf4ff", accent: "#f0abfc" },
  { name: "Day 23: Warm Sand (Light)", bg: "linear-gradient(135deg, #f5f5f4, #d6d3d1)", text: "#292524", accent: "#9a3412" },
  { name: "Day 24: Deep Cyan", bg: "linear-gradient(135deg, #083344, #155e75)", text: "#ecfeff", accent: "#67e8f9" },
  { name: "Day 25: Copper Glow", bg: "linear-gradient(135deg, #431407, #9a3412)", text: "#ffedd5", accent: "#fdba74" },
  { name: "Day 26: Obsidian Black", bg: "linear-gradient(135deg, #09090b, #18181b)", text: "#ffffff", accent: "#d4af37" },
  { name: "Day 27: Soft Sky (Light)", bg: "linear-gradient(135deg, #e0f2fe, #bae6fd)", text: "#0c4a6e", accent: "#0284c7" },
  { name: "Day 28: Pine Dusk", bg: "linear-gradient(135deg, #064e3b, #115e59)", text: "#f0fdfa", accent: "#fde68a" },
  { name: "Day 29: Terracotta Earth", bg: "linear-gradient(135deg, #7f1d1d, #b45309)", text: "#fff7ed", accent: "#fef08a" },
  { name: "Day 30: Golden Horizon", bg: "linear-gradient(135deg, #1c1917, #713f12)", text: "#fefce8", accent: "#facc15" }
];

// DOM Elements
const sizeSelect = document.getElementById("sizeSelect");
const themeSelect = document.getElementById("themeSelect");
const borderSelect = document.getElementById("borderSelect");
const mainQuote = document.getElementById("mainQuote");
const subQuote = document.getElementById("subQuote");
const quoteColor = document.getElementById("quoteColor");
const fontSizeRange = document.getElementById("fontSizeRange");
const fontSizeVal = document.getElementById("fontSizeVal");
const overlayRange = document.getElementById("overlayRange");
const overlayVal = document.getElementById("overlayVal");

const showBgImage = document.getElementById("showBgImage");
const bgImageInput = document.getElementById("bgImageInput");
const bgImageLayer = document.getElementById("bgImageLayer");

const showCenterImage = document.getElementById("showCenterImage");
const centerImageInput = document.getElementById("centerImageInput");
const centerImageWrap = document.getElementById("centerImageWrap");
const centerImageLayer = document.getElementById("centerImageLayer");

const showLogo = document.getElementById("showLogo");
const logoInput = document.getElementById("logoInput");
const logoPreview = document.getElementById("logoPreview");

const showHeader = document.getElementById("showHeader");
const showFooter = document.getElementById("showFooter");
const posterHeader = document.getElementById("posterHeader");
const posterFooter = document.getElementById("posterFooter");

const posterCanvas = document.getElementById("posterCanvas");
const overlayLayer = document.getElementById("overlayLayer");
const quoteDisplay = document.getElementById("quoteDisplay");
const subQuoteDisplay = document.getElementById("subQuoteDisplay");

const downloadBtn = document.getElementById("downloadBtn");
const copyCaptionBtn = document.getElementById("copyCaptionBtn");
const shareBtn = document.getElementById("shareBtn");

// Populate 30 Themes Dropdown
themes30.forEach((t, idx) => {
  const opt = document.createElement("option");
  opt.value = idx;
  opt.textContent = t.name;
  themeSelect.appendChild(opt);
});

// Apply Theme
function applyTheme(index) {
  const t = themes30[index];
  posterCanvas.style.background = t.bg;
  posterCanvas.style.color = t.text;
  posterCanvas.style.setProperty("--accent-color", t.accent);
  posterCanvas.style.setProperty("--border-color", t.accent);
  quoteColor.value = t.text;
  quoteDisplay.style.color = t.text;
  updateOverlay();
}

function updateOverlay() {
  const opacity = overlayRange.value / 100;
  overlayVal.textContent = overlayRange.value;
  if (bgImageLayer.style.display === "block" && showBgImage.checked) {
    overlayLayer.style.background = `rgba(0, 0, 0, ${opacity})`;
  } else {
    overlayLayer.style.background = `rgba(0, 0, 0, 0)`;
  }
}

// Event Listeners
sizeSelect.addEventListener("change", () => {
  posterCanvas.classList.remove("size-square", "size-portrait", "size-story");
  posterCanvas.classList.add(sizeSelect.value);
});

themeSelect.addEventListener("change", (e) => applyTheme(e.target.value));

borderSelect.addEventListener("change", () => {
  posterCanvas.classList.remove(
    "border-none", "border-solid", "border-dotted",
    "border-dashed", "border-double", "border-corners"
  );
  posterCanvas.classList.add(borderSelect.value);
});

mainQuote.addEventListener("input", () => {
  quoteDisplay.textContent = mainQuote.value;
});

subQuote.addEventListener("input", () => {
  subQuoteDisplay.textContent = subQuote.value;
});

quoteColor.addEventListener("input", () => {
  quoteDisplay.style.color = quoteColor.value;
  subQuoteDisplay.style.color = quoteColor.value;
});

fontSizeRange.addEventListener("input", () => {
  fontSizeVal.textContent = fontSizeRange.value;
  quoteDisplay.style.fontSize = `${fontSizeRange.value}px`;
});

overlayRange.addEventListener("input", updateOverlay);

// Image Uploads & Toggles
bgImageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    bgImageLayer.src = reader.result;
    bgImageLayer.style.display = showBgImage.checked ? "block" : "none";
    updateOverlay();
  };
  reader.readAsDataURL(file);
});

showBgImage.addEventListener("change", () => {
  bgImageLayer.style.display = (showBgImage.checked && bgImageLayer.src) ? "block" : "none";
  updateOverlay();
});

centerImageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    centerImageLayer.src = reader.result;
    showCenterImage.checked = true;
    centerImageWrap.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});

showCenterImage.addEventListener("change", () => {
  if (showCenterImage.checked && centerImageLayer.src) {
    centerImageWrap.classList.remove("hidden");
  } else {
    centerImageWrap.classList.add("hidden");
  }
});

logoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    logoPreview.src = reader.result;
    logoPreview.style.display = showLogo.checked ? "block" : "none";
  };
  reader.readAsDataURL(file);
});

showLogo.addEventListener("change", () => {
  logoPreview.style.display = showLogo.checked ? "block" : "none";
});

showHeader.addEventListener("change", () => {
  posterHeader.classList.toggle("hidden", !showHeader.checked);
});

showFooter.addEventListener("change", () => {
  posterFooter.classList.toggle("hidden", !showFooter.checked);
});

// Download HD PNG (scale: 3 for crisp HD)
downloadBtn.addEventListener("click", async () => {
  downloadBtn.textContent = "બની રહ્યું છે...";
  try {
    const canvas = await html2canvas(posterCanvas, { scale: 3, useCORS: true });
    const link = document.createElement("a");
    link.download = `jivsevak-poster-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  } catch (err) {
    alert("ડાઉનલોડ કરવામાં સમસ્યા આવી. કૃપા કરીને ફરી પ્રયત્ન કરો.");
  } finally {
    downloadBtn.textContent = "⬇ HD ડાઉનલોડ (PNG)";
  }
});

// Copy Caption
copyCaptionBtn.addEventListener("click", () => {
  const caption = `${mainQuote.value}\n${subQuote.value}\n\n🌐 વેબસાઈટ: jivsevak.github.io\n📲 ફોલો કરો: @jivsevak\n\n#Jivsevak #JivsevakParivar #Jivdaya #AnimalLovers #Gandhinagar #Gujarat`;
  navigator.clipboard.writeText(caption).then(() => {
    copyCaptionBtn.textContent = "✅ કેપ્શન કોપી થઈ ગયું!";
    setTimeout(() => (copyCaptionBtn.textContent = "📋 કેપ્શન કોપી કરો"), 2000);
  });
});

// Direct Share (Mobile Web Share API)
shareBtn.addEventListener("click", async () => {
  const caption = `${mainQuote.value}\n${subQuote.value}\n\n🌐 jivsevak.github.io | @jivsevak`;
  if (navigator.share) {
    try {
      const canvas = await html2canvas(posterCanvas, { scale: 2, useCORS: true });
      canvas.toBlob(async (blob) => {
        const file = new File([blob], "jivsevak-poster.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: "JivSevak Poster", text: caption });
        } else {
          await navigator.share({ title: "JivSevak Poster", text: caption });
        }
      });
    } catch (e) {
      console.log(e);
    }
  } else {
    alert("પહેલા 'HD ડાઉનલોડ' કરીને Instagram / Facebook પર અપલોડ કરો.");
  }
});

// Init Default Theme
applyTheme(0);

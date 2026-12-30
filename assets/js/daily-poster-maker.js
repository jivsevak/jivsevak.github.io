const langContent = {
  gu: {
    brandName: "જીવસેવક પરિવાર",
    brandTag: "સેવા • શ્રદ્ધા • વિશ્વાસ",
    quote: "સ્વર્ગમાં ના મળે એ સુખ તારા ધામમાં છે.\nમુસીબત ગમે તે હોય સમાધાન તારા નામમાં છે.!",
    sub: '✨ "જે પણ નાની સેવા કરે, એ દરેક વ્યક્તિ જીવસેવક છે" ✨',
    footer: "જીવસેવા કરીએ • જીવ બચાવીએ"
  },
  hi: {
    brandName: "जीवसेवक परिवार",
    brandTag: "सेवा • श्रद्धा • विश्वास",
    quote: "स्वर्ग में न मिले वह सुख तेरे धाम में है।\nमुसीबत कैसी भी हो समाधान तेरे नाम में है।!",
    sub: '✨ "जो भी छोटी सेवा करे, वह हर व्यक्ति जीवसेवक है" ✨',
    footer: "जीवसेवा करें • जीव बचाएं"
  },
  en: {
    brandName: "JIVSEVAK PARIVAR",
    brandTag: "Seva • Shraddha • Vishwas",
    quote: "True peace resides in selfless devotion.\nEvery challenge finds its answer in faith.!",
    sub: '✨ "Whoever does even a small act of service is a JivSevak" ✨',
    footer: "Serve Lives • Save Lives"
  }
};

// 30 Themes with Auto-Synced Box, Text, Accent, and Border Colors
const themes30 = [
  { name: "Day 1: Forest Gold", bg: "linear-gradient(135deg,#0f392b,#1d5c44)", box: "#0f392b", text: "#ffffff", accent: "#facc15" },
  { name: "Day 2: Midnight Slate", bg: "linear-gradient(135deg,#0f172a,#1e293b)", box: "#0f172a", text: "#f8fafc", accent: "#38bdf8" },
  { name: "Day 3: Saffron Sunset", bg: "linear-gradient(135deg,#7c2d12,#c2410c)", box: "#7c2d12", text: "#fff7ed", accent: "#fde047" },
  { name: "Day 4: Royal Maroon", bg: "linear-gradient(135deg,#450a0a,#7f1d1d)", box: "#450a0a", text: "#fef2f2", accent: "#fbbf24" },
  { name: "Day 5: Espresso Wood", bg: "linear-gradient(135deg,#271a14,#4a3228)", box: "#271a14", text: "#fdf8f6", accent: "#eab308" },
  { name: "Day 6: Ocean Teal", bg: "linear-gradient(135deg,#042f2e,#0f766e)", box: "#042f2e", text: "#f0fdfa", accent: "#5eead4" },
  { name: "Day 7: Cosmic Indigo", bg: "linear-gradient(135deg,#1e1b4b,#312e81)", box: "#1e1b4b", text: "#eef2ff", accent: "#a5b4fc" },
  { name: "Day 8: Earth Olive", bg: "linear-gradient(135deg,#1a2e05,#3f6212)", box: "#1a2e05", text: "#f7fee7", accent: "#bef264" },
  { name: "Day 9: Charcoal Amber", bg: "linear-gradient(135deg,#18181b,#27272a)", box: "#18181b", text: "#fafafa", accent: "#f59e0b" },
  { name: "Day 10: Deep Plum", bg: "linear-gradient(135deg,#3b0764,#581c87)", box: "#3b0764", text: "#faf5ff", accent: "#e879f9" },
  { name: "Day 11: Sunrise Cream", bg: "linear-gradient(135deg,#fef3c7,#fde68a)", box: "#1c1917", text: "#fef3c7", accent: "#f59e0b" },
  { name: "Day 12: Mint Breeze", bg: "linear-gradient(135deg,#d1fae5,#a7f3d0)", box: "#064e3b", text: "#ecfdf5", accent: "#34d399" },
  { name: "Day 13: Night Sky Blue", bg: "linear-gradient(135deg,#0c4a6e,#0369a1)", box: "#0c4a6e", text: "#f0f9ff", accent: "#bae6fd" },
  { name: "Day 14: Rose Velvet", bg: "linear-gradient(135deg,#4c0519,#881337)", box: "#4c0519", text: "#fff1f2", accent: "#fda4af" },
  { name: "Day 15: Bronze Mist", bg: "linear-gradient(135deg,#451a03,#78350f)", box: "#451a03", text: "#fffbeb", accent: "#fcd34d" },
  { name: "Day 16: Emerald Shadow", bg: "linear-gradient(135deg,#022c22,#065f46)", box: "#022c22", text: "#ecfdf5", accent: "#34d399" },
  { name: "Day 17: Steel Storm", bg: "linear-gradient(135deg,#1f2937,#374151)", box: "#1f2937", text: "#f9fafb", accent: "#fbbf24" },
  { name: "Day 18: Sacred Ochre", bg: "linear-gradient(135deg,#9a3412,#ea580c)", box: "#9a3412", text: "#fff7ed", accent: "#fef08a" },
  { name: "Day 19: Twilight Violet", bg: "linear-gradient(135deg,#2e1065,#4c1d95)", box: "#2e1065", text: "#f5f3ff", accent: "#c4b5fd" },
  { name: "Day 20: Pure Ivory", bg: "linear-gradient(135deg,#fafaf9,#e7e5e4)", box: "#134e3a", text: "#fafaf9", accent: "#facc15" },
  { name: "Day 21: Dark Moss", bg: "linear-gradient(135deg,#14532d,#166534)", box: "#14532d", text: "#f0fdf4", accent: "#fde047" },
  { name: "Day 22: Burgundy Wine", bg: "linear-gradient(135deg,#4a044e,#701a75)", box: "#4a044e", text: "#fdf4ff", accent: "#f0abfc" },
  { name: "Day 23: Warm Sand", bg: "linear-gradient(135deg,#f5f5f4,#d6d3d1)", box: "#292524", text: "#f5f5f4", accent: "#fb923c" },
  { name: "Day 24: Deep Cyan", bg: "linear-gradient(135deg,#083344,#155e75)", box: "#083344", text: "#ecfeff", accent: "#67e8f9" },
  { name: "Day 25: Copper Glow", bg: "linear-gradient(135deg,#431407,#9a3412)", box: "#431407", text: "#ffedd5", accent: "#fdba74" },
  { name: "Day 26: Obsidian Black", bg: "linear-gradient(135deg,#09090b,#18181b)", box: "#09090b", text: "#ffffff", accent: "#d4af37" },
  { name: "Day 27: Soft Sky", bg: "linear-gradient(135deg,#e0f2fe,#bae6fd)", box: "#0c4a6e", text: "#e0f2fe", accent: "#38bdf8" },
  { name: "Day 28: Pine Dusk", bg: "linear-gradient(135deg,#064e3b,#115e59)", box: "#064e3b", text: "#f0fdfa", accent: "#fde68a" },
  { name: "Day 29: Terracotta Earth", bg: "linear-gradient(135deg,#7f1d1d,#b45309)", box: "#7f1d1d", text: "#fff7ed", accent: "#fef08a" },
  { name: "Day 30: Golden Horizon", bg: "linear-gradient(135deg,#1c1917,#713f12)", box: "#1c1917", text: "#fefce8", accent: "#facc15" }
];

const $ = (id) => document.getElementById(id);

const posterCanvas = $("posterCanvas");
const bgImageLayer = $("bgImageLayer");
const overlayLayer = $("overlayLayer");
const quoteBox = $("quoteBox");
const quoteDisplay = $("quoteDisplay");
const subQuoteDisplay = $("subQuoteDisplay");
const dateDisplay = $("dateDisplay");
const handleWrap = $("handleWrap");
const centerImageWrap = $("centerImageWrap");

// Populate 30 Themes
themes30.forEach((t, i) => {
  const opt = document.createElement("option");
  opt.value = i;
  opt.textContent = t.name;
  $("themeSelect").appendChild(opt);
});

// Set today's date
const formattedDate = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
$("dateInput").value = formattedDate;
dateDisplay.textContent = formattedDate;

// Drag & Drop (Mouse + Touch)
function makeDraggable(el) {
  let isDragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;

  function onStart(e) {
    isDragging = true;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const canvasRect = posterCanvas.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();

    el.style.right = "auto";
    el.style.bottom = "auto";
    if (el === quoteBox) {
      el.style.transform = `scale(${$("boxScaleRange").value / 100})`;
    } else {
      el.style.transform = "none";
    }
    origLeft = elRect.left - canvasRect.left;
    origTop = elRect.top - canvasRect.top;
    el.style.left = `${origLeft}px`;
    el.style.top = `${origTop}px`;
    startX = clientX;
    startY = clientY;
  }

  function onMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    el.style.left = `${origLeft + (clientX - startX)}px`;
    el.style.top = `${origTop + (clientY - startY)}px`;
  }

  function onEnd() { isDragging = false; }

  el.addEventListener("mousedown", onStart);
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onEnd);

  el.addEventListener("touchstart", onStart, { passive: false });
  window.addEventListener("touchmove", onMove, { passive: false });
  window.addEventListener("touchend", onEnd);
}

makeDraggable(quoteBox);
makeDraggable(handleWrap);
makeDraggable(centerImageWrap);

// Scale Box (Text As-It-Is Zoom)
$("boxScaleRange").addEventListener("input", (e) => {
  const scale = e.target.value / 100;
  $("boxScaleVal").textContent = e.target.value;
  if (quoteBox.style.transform.includes("translateX(-50%)")) {
    quoteBox.style.transform = `translateX(-50%) scale(${scale})`;
  } else {
    quoteBox.style.transform = `scale(${scale})`;
  }
});

// Reset Positions
$("resetPosBtn").addEventListener("click", () => {
  const scale = $("boxScaleRange").value / 100;
  quoteBox.style.cssText = `top: 56%; left: 50%; transform: translateX(-50%) scale(${scale}); width: ${$("boxWidthRange").value}%; text-align: center;`;
  handleWrap.style.cssText = "bottom: 11%; left: 50%; transform: translateX(-50%); top: auto; right: auto;";
  centerImageWrap.style.cssText = "top: 38%; left: 50%; transform: translate(-50%, -50%);";
  updateTextBg();
});

// Stretch-Free Background Zoom & Pan
function updateBgStyle() {
  const z = $("bgZoom").value;
  const x = $("bgPosX").value;
  const y = $("bgPosY").value;
  $("bgZoomVal").textContent = z;
  $("bgPosXVal").textContent = x;
  $("bgPosYVal").textContent = y;
  bgImageLayer.style.backgroundSize = z === "100" ? "cover" : `${z}%`;
  bgImageLayer.style.backgroundPosition = `${x}% ${y}%`;
}

$("bgZoom").addEventListener("input", updateBgStyle);
$("bgPosX").addEventListener("input", updateBgStyle);
$("bgPosY").addEventListener("input", updateBgStyle);

// Hex to RGBA helper
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function updateTextBg() {
  const alpha = $("textBgOpacity").value / 100;
  $("textBgOpacityVal").textContent = $("textBgOpacity").value;
  const rgba = hexToRgba($("textBgColor").value, alpha);
  posterCanvas.style.setProperty("--badge-bg", rgba);

  if (!$("showTextBg").checked) {
    quoteBox.style.background = "transparent";
    quoteBox.style.border = "none";
    quoteBox.style.boxShadow = "none";
  } else {
    quoteBox.style.background = rgba;
    quoteBox.style.border = "1.5px solid var(--accent-color)";
    quoteBox.style.boxShadow = "0 8px 28px rgba(0, 0, 0, 0.55)";
  }
}

$("boxWidthRange").addEventListener("input", (e) => {
  $("boxWidthVal").textContent = e.target.value;
  quoteBox.style.width = `${e.target.value}%`;
});

$("fontSizeRange").addEventListener("input", (e) => {
  $("fontSizeVal").textContent = e.target.value;
  quoteDisplay.style.fontSize = `${e.target.value}px`;
});

$("subFontSizeRange").addEventListener("input", (e) => {
  $("subFontSizeVal").textContent = e.target.value;
  subQuoteDisplay.style.fontSize = `${e.target.value}px`;
});

function updateOverlay() {
  $("overlayVal").textContent = $("overlayRange").value;
  overlayLayer.style.background = $("showBgImage").checked ? `rgba(0, 0, 0, ${$("overlayRange").value / 100})` : "rgba(0, 0, 0, 0)";
}

// Auto-Sync Theme Colors
function applyTheme(index) {
  const t = themes30[index];
  posterCanvas.style.background = t.bg;
  posterCanvas.style.color = t.text;
  posterCanvas.style.setProperty("--accent-color", t.accent);
  posterCanvas.style.setProperty("--border-color", t.accent);
  $("borderColorInput").value = t.accent;
  $("quoteColor").value = t.text;
  $("subQuoteColor").value = t.accent;
  $("textBgColor").value = t.box;
  quoteDisplay.style.color = t.text;
  subQuoteDisplay.style.color = t.accent;
  updateTextBg();
}

// Border Color Manual Override
$("borderColorInput").addEventListener("input", (e) => {
  posterCanvas.style.setProperty("--border-color", e.target.value);
});

// Language Switch
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const c = langContent[btn.dataset.lang];
    $("brandNameDisplay").textContent = c.brandName;
    $("brandTagDisplay").textContent = c.brandTag;
    $("footerTagDisplay").textContent = c.footer;
    $("mainQuote").value = c.quote;
    quoteDisplay.textContent = c.quote;
    $("subQuote").value = c.sub;
    subQuoteDisplay.textContent = c.sub;
  });
});

// Text Align
document.querySelectorAll(".align-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".align-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    quoteBox.style.textAlign = btn.dataset.align;
  });
});

// Events
$("sizeSelect").addEventListener("change", (e) => {
  posterCanvas.className = `poster-canvas ${e.target.value} ${$("borderSelect").value}`;
});
$("themeSelect").addEventListener("change", (e) => applyTheme(e.target.value));
$("borderSelect").addEventListener("change", (e) => {
  posterCanvas.className = `poster-canvas ${$("sizeSelect").value} ${e.target.value}`;
});
$("mainQuote").addEventListener("input", (e) => (quoteDisplay.textContent = e.target.value));
$("subQuote").addEventListener("input", (e) => (subQuoteDisplay.textContent = e.target.value));
$("dateInput").addEventListener("input", (e) => (dateDisplay.textContent = e.target.value));
$("quoteColor").addEventListener("input", (e) => (quoteDisplay.style.color = e.target.value));
$("subQuoteColor").addEventListener("input", (e) => (subQuoteDisplay.style.color = e.target.value));
$("overlayRange").addEventListener("input", updateOverlay);
$("showTextBg").addEventListener("change", updateTextBg);
$("textBgColor").addEventListener("input", updateTextBg);
$("textBgOpacity").addEventListener("input", updateTextBg);

// Background Image Upload
$("bgImageInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    bgImageLayer.style.backgroundImage = `url('${reader.result}')`;
    bgImageLayer.classList.toggle("hidden", !$("showBgImage").checked);
    updateOverlay();
  };
  reader.readAsDataURL(file);
});
$("showBgImage").addEventListener("change", () => {
  bgImageLayer.classList.toggle("hidden", !$("showBgImage").checked);
  updateOverlay();
});

// Center Small Image Upload
$("centerImageInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    $("centerImageLayer").src = reader.result;
    $("showCenterImage").checked = true;
    centerImageWrap.classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});
$("showCenterImage").addEventListener("change", () => {
  centerImageWrap.classList.toggle("hidden", !$("showCenterImage").checked || !$("centerImageLayer").src);
});
$("centerImgSize").addEventListener("input", (e) => {
  const sz = `${e.target.value}px`;
  $("centerImgSizeVal").textContent = e.target.value;
  centerImageWrap.style.width = sz;
  centerImageWrap.style.height = sz;
});

// Logo Upload
$("logoInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    $("logoPreview").src = reader.result;
    $("logoPreview").style.display = $("showLogo").checked ? "block" : "none";
  };
  reader.readAsDataURL(file);
});
$("showLogo").addEventListener("change", () => ($("logoPreview").style.display = $("showLogo").checked ? "block" : "none"));

$("showHeader").addEventListener("change", () => $("posterHeader").classList.toggle("hidden", !$("showHeader").checked));
$("showFooter").addEventListener("change", () => $("posterFooter").classList.toggle("hidden", !$("showFooter").checked));
$("showDate").addEventListener("change", () => dateDisplay.classList.toggle("hidden", !$("showDate").checked));
$("showHandle").addEventListener("change", () => handleWrap.classList.toggle("hidden", !$("showHandle").checked));

// HD Download (Stretch-Free)
$("downloadBtn").addEventListener("click", async () => {
  $("downloadBtn").textContent = "બની રહ્યું છે...";
  try {
    const canvas = await html2canvas(posterCanvas, {
      scale: 3,
      useCORS: true,
      backgroundColor: null
    });
    const link = document.createElement("a");
    link.download = `jivsevak-poster-${Date.now()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  } catch (err) {
    alert("ડાઉનલોડમાં સમસ્યા આવી. ફરી પ્રયત્ન કરો.");
  } finally {
    $("downloadBtn").textContent = "⬇ HD ડાઉનલોડ (PNG)";
  }
});

// Copy Caption
$("copyCaptionBtn").addEventListener("click", () => {
  const caption = `${$("mainQuote").value}\n${$("subQuote").value}\n\n📅 ${$("dateInput").value}\n🌐 jivsevak.github.io\n📲 @jivsevak\n\n#Jivsevak #JivsevakParivar #Jivdaya #Gandhinagar #Gujarat`;
  navigator.clipboard.writeText(caption).then(() => {
    $("copyCaptionBtn").textContent = "✅ કોપી થઈ ગયું!";
    setTimeout(() => ($("copyCaptionBtn").textContent = "📋 કેપ્શન કોપી કરો"), 2000);
  });
});

// Share
$("shareBtn").addEventListener("click", async () => {
  const caption = `${$("mainQuote").value}\n${$("subQuote").value}\n\n🌐 jivsevak.github.io | @jivsevak`;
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
    } catch (e) { console.log(e); }
  } else {
    alert("પહેલા 'HD ડાઉનલોડ' કરી Instagram / Facebook પર અપલોડ કરો.");
  }
});

applyTheme(0);
updateOverlay();
updateBgStyle();

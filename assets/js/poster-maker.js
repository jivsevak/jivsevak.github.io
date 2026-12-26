
/* JivSevak Live HD Poster Maker - assets/js/poster-maker.js */

const JIVSEVAK_SLOGANS = [
  "લોકો કહે છે આ દેખાડો છે...\nપણ જો મારા દેખાડાથી કોઈ ભૂખ્યા\nબેજુબાનનું પેટ ભરાતું હોય,\nતો હું આ દેખાડો આખી જિંદગી કરીશ! 🙏",
  "ખાધેલું ક્યારેય સાથે નહીં આવે...\nપણ ખવડાવેલું 'સાત' જન્મ\nસુધી સાથ નહીં છોડે. 🐾❤️",
  "થાળીમાં જમવાનું તો ઘણાને મળે છે,\nપણ કોઈ ભૂખ્યા જીવની થાળી\nભરવાનું નસીબ સૌને નથી મળતું. 🙏✨",
  "નાનો દાણો • મોટું પુણ્ય\nઆજે એક રોટલી અને પાણીનું કુંડું\nબેજુબાન જીવ માટે જરૂર મૂકો. 🕊️💧",
  "ગાય માતાની સેવા એટલે\nસાક્ષાત 33 કરોડ દેવતાઓની સેવા.\nજય ગૌમાતા! 🐄🙏"
];

const DEFAULT_BGS = [
  { name: "ગ્રીન જીવસેવા", colors: ["#1b4332", "#2d6a4f", "#081c15"] },
  { name: "કેસરી ભક્તિ", colors: ["#9d0208", "#e85d04", "#370617"] },
  { name: "રોયલ બ્લુ", colors: ["#03045e", "#0077b6", "#023e8a"] },
  { name: "ગોલ્ડન ડાર્ક", colors: ["#1f1c18", "#3c2f2f", "#0f0c08"] }
];

const canvas = document.getElementById("posterCanvas");
const ctx = canvas.getContext("2d");

let uploadedImg = null;
let logoImg = new Image();
logoImg.crossOrigin = "anonymous";
logoImg.src = "../assets/images/jivsevak-logo.jpg";
logoImg.onload = () => renderPoster();

const state = {
  size: "1080x1080",
  bgIndex: 0,
  overlay: 0.55,
  slogan: JIVSEVAK_SLOGANS[0],
  fontSize: 54,
  textColor: "#ffffff",
  isBold: true,
  position: "middle", // top, middle, bottom
  showDate: true,
  showFooter: true,
  customFooter: ""
};

// Initialize UI
function initPosterMaker() {
  // Load slogans into dropdown
  const sloganSelect = document.getElementById("sloganPreset");
  if (sloganSelect) {
    JIVSEVAK_SLOGANS.forEach((s, i) => {
      const opt = document.createElement("option");
      opt.value = i;
      opt.textContent = s.split("\n")[0].slice(0, 32) + "...";
      sloganSelect.appendChild(opt);
    });
    sloganSelect.addEventListener("change", (e) => {
      state.slogan = JIVSEVAK_SLOGANS[e.target.value];
      document.getElementById("sloganInput").value = state.slogan;
      renderPoster();
    });
  }

  // Load default BG buttons
  const bgContainer = document.getElementById("bgPresets");
  if (bgContainer) {
    DEFAULT_BGS.forEach((bg, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bg-chip";
      btn.style.background = `linear-gradient(135deg, ${bg.colors[0]}, ${bg.colors[1]})`;
      btn.title = bg.name;
      btn.onclick = () => {
        uploadedImg = null;
        state.bgIndex = idx;
        renderPoster();
      };
      bgContainer.appendChild(btn);
    });
  }

  // Bind inputs
  document.getElementById("sloganInput").value = state.slogan;
  document.getElementById("sloganInput").addEventListener("input", (e) => {
    state.slogan = e.target.value;
    renderPoster();
  });

  document.getElementById("sizeSelect").addEventListener("change", (e) => {
    state.size = e.target.value;
    const [w, h] = state.size.split("x").map(Number);
    canvas.width = w;
    canvas.height = h;
    renderPoster();
  });

  document.getElementById("bgUpload").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        uploadedImg = img;
        renderPoster();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("overlayRange").addEventListener("input", (e) => {
    state.overlay = parseFloat(e.target.value);
    renderPoster();
  });

  document.getElementById("fontSizeRange").addEventListener("input", (e) => {
    state.fontSize = parseInt(e.target.value, 10);
    renderPoster();
  });

  document.getElementById("textColor").addEventListener("input", (e) => {
    state.textColor = e.target.value;
    renderPoster();
  });

  document.getElementById("boldToggle").addEventListener("change", (e) => {
    state.isBold = e.target.checked;
    renderPoster();
  });

  document.getElementById("positionSelect").addEventListener("change", (e) => {
    state.position = e.target.value;
    renderPoster();
  });

  document.getElementById("dateToggle").addEventListener("change", (e) => {
    state.showDate = e.target.checked;
    renderPoster();
  });

  document.getElementById("customFooter").addEventListener("input", (e) => {
    state.customFooter = e.target.value.trim();
    renderPoster();
  });

  document.getElementById("downloadBtn").addEventListener("click", downloadPoster);
  document.getElementById("shareBtn").addEventListener("click", sharePoster);

  renderPoster();
}

function getTodayGujaratiDate() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function drawCoverImage(img, w, h) {
  const imgRatio = img.width / img.height;
  const canvasRatio = w / h;
  let drawW, drawH, offsetX, offsetY;

  if (imgRatio > canvasRatio) {
    drawH = h;
    drawW = h * imgRatio;
    offsetX = (w - drawW) / 2;
    offsetY = 0;
  } else {
    drawW = w;
    drawH = w / imgRatio;
    offsetX = 0;
    offsetY = (h - drawH) / 2;
  }
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

function wrapText(text, maxWidth) {
  const paragraphs = text.split("\n");
  const lines = [];
  paragraphs.forEach((p) => {
    const words = p.split(" ");
    let line = "";
    for (let i = 0; i < words.length; i++) {
      const testLine = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = testLine;
      }
    }
    lines.push(line);
  });
  return lines;
}

function renderPoster() {
  const w = canvas.width;
  const h = canvas.height;

  // 1. Background
  if (uploadedImg) {
    drawCoverImage(uploadedImg, w, h);
  } else {
    const colors = DEFAULT_BGS[state.bgIndex].colors;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.5, colors[1]);
    grad.addColorStop(1, colors[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  // 2. Dark Overlay for readability
  ctx.fillStyle = `rgba(0, 0, 0, ${state.overlay})`;
  ctx.fillRect(0, 0, w, h);

  // 3. Subtle Gold/Green Border
  const pad = Math.round(w * 0.035);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  ctx.lineWidth = 4;
  ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

  // 4. Top Header: Logo + Brand + Date
  const logoSize = Math.round(w * 0.11);
  const topY = pad + 24;

  if (logoImg.complete && logoImg.naturalWidth > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(pad + 24 + logoSize / 2, topY + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(logoImg, pad + 24, topY, logoSize, logoSize);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(pad + 24 + logoSize / 2, topY + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
    ctx.strokeStyle = "#f4a261";
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = `bold ${Math.round(w * 0.038)}px 'Noto Sans Gujarati', sans-serif`;
  ctx.fillText("JIVSEVAK FAMILY", pad + 44 + logoSize, topY + logoSize * 0.45);

  ctx.fillStyle = "#f4a261";
  ctx.font = `600 ${Math.round(w * 0.024)}px 'Noto Sans Gujarati', sans-serif`;
  ctx.fillText("🙏 365 દિવસ નિઃશુલ્ક જીવસેવા", pad + 44 + logoSize, topY + logoSize * 0.8);

  if (state.showDate) {
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = `bold ${Math.round(w * 0.025)}px sans-serif`;
    ctx.fillText(getTodayGujaratiDate(), w - pad - 24, topY + logoSize * 0.55);
  }

  // 5. Center Slogan Text
  const weight = state.isBold ? "bold" : "normal";
  ctx.font = `${weight} ${state.fontSize}px 'Noto Sans Gujarati', sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const maxTextWidth = w - pad * 2 - 90;
  const lines = wrapText(state.slogan, maxTextWidth);
  const lineHeight = state.fontSize * 1.48;
  const totalTextHeight = lines.length * lineHeight;

  let startY;
  if (state.position === "top") {
    startY = topY + logoSize + 90 + lineHeight / 2;
  } else if (state.position === "bottom") {
    startY = h - pad - 150 - totalTextHeight + lineHeight / 2;
  } else {
    startY = h / 2 - totalTextHeight / 2 + lineHeight / 2;
  }

  ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = state.textColor;

  lines.forEach((line, idx) => {
    ctx.fillText(line, w / 2, startY + idx * lineHeight);
  });

  // Reset shadow
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  // 6. Footer Branding Strip
  const footerH = Math.round(h * 0.068);
  ctx.fillStyle = "rgba(27, 67, 50, 0.92)";
  ctx.fillRect(pad, h - pad - footerH, w - pad * 2, footerH);

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold ${Math.round(w * 0.025)}px 'Noto Sans Gujarati', sans-serif`;

  const footerText = state.customFooter
    ? `🌐 jivsevak.github.io  |  @jivsevak  |  ${state.customFooter}`
    : `🌐 jivsevak.github.io   •   Instagram / FB: @jivsevak`;
  ctx.fillText(footerText, w / 2, h - pad - footerH / 2);
}

function downloadPoster() {
  const link = document.createElement("a");
  link.download = `jivsevak-poster-${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png", 1.0);
  link.click();
}

async function sharePoster() {
  try {
    const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
    const file = new File([blob], "jivsevak-poster.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: "JivSevak Daily Poster",
        text: "🙏 જીવસેવક પરિવાર સાથે જોડાઓ: https://jivsevak.github.io/ | @jivsevak",
        files: [file]
      });
    } else {
      downloadPoster();
      alert("પોસ્ટર ડાઉનલોડ થઈ ગયું છે! હવે તેને Instagram, Facebook કે WhatsApp પર શેર કરો.");
    }
  } catch (err) {
    console.log("Share cancelled:", err);
  }
}

document.addEventListener("DOMContentLoaded", initPosterMaker);

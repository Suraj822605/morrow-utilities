const tools = [
  { id: "image-resizer", name: "Image Resizer", description: "Resize a picture in a few clicks.", category: "Images", icon: "↗", tone: "lilac", type: "image" },
  { id: "image-compressor", name: "Image Compressor", description: "Shrink an image without leaving your browser.", category: "Images", icon: "◉", tone: "peach", type: "image-compress" },
  { id: "image-inspector", name: "Image Inspector", description: "Check image dimensions and file details.", category: "Images", icon: "⌕", tone: "blue", type: "image-info" },
  { id: "image-converter", name: "Image Converter", description: "Export an image as PNG, JPG or WebP.", category: "Images", icon: "⇄", tone: "lilac", type: "image-action", action: "convert" },
  { id: "image-cropper", name: "Image Cropper", description: "Crop an image by entering its pixel bounds.", category: "Images", icon: "▣", tone: "peach", type: "image-action", action: "crop" },
  { id: "image-rotate", name: "Rotate & Flip", description: "Turn an image or mirror it across an axis.", category: "Images", icon: "⟳", tone: "blue", type: "image-action", action: "rotate" },
  { id: "image-grayscale", name: "Grayscale Filter", description: "Create a monochrome version of an image.", category: "Images", icon: "◐", tone: "blue", type: "image-action", action: "grayscale" },
  { id: "image-sepia", name: "Sepia Effect", description: "Give an image a warm, vintage tone.", category: "Images", icon: "◒", tone: "yellow", type: "image-action", action: "sepia" },
  { id: "image-blur", name: "Blur Image", description: "Apply a soft blur before downloading.", category: "Images", icon: "◌", tone: "lilac", type: "image-action", action: "blur" },
  { id: "image-watermark", name: "Add Watermark", description: "Place a text mark over an image.", category: "Images", icon: "T", tone: "green", type: "image-action", action: "watermark" },
  { id: "image-palette", name: "Color Palette", description: "Sample the dominant colors in an image.", category: "Images", icon: "◉", tone: "peach", type: "image-action", action: "palette" },
  { id: "image-base64", name: "Image to Base64", description: "Create a data URI from a local image.", category: "Images", icon: "01", tone: "yellow", type: "image-action", action: "base64" },
  { id: "pdf-merge", name: "Merge PDFs", description: "Combine PDF files into one document.", category: "PDF", icon: "＋", tone: "peach", type: "pdf", action: "merge" },
  { id: "pdf-extract", name: "Extract PDF Pages", description: "Save selected pages as a new PDF.", category: "PDF", icon: "▣", tone: "blue", type: "pdf", action: "extract" },
  { id: "pdf-rotate", name: "Rotate PDF Pages", description: "Rotate all pages or a selected range.", category: "PDF", icon: "⟳", tone: "lilac", type: "pdf", action: "rotate" },
  { id: "pdf-watermark", name: "Watermark PDF", description: "Add a light text watermark to every page.", category: "PDF", icon: "T", tone: "green", type: "pdf", action: "watermark" },
  { id: "pdf-info", name: "PDF Inspector", description: "View page count, dimensions and document details.", category: "PDF", icon: "⌕", tone: "yellow", type: "pdf", action: "info" },
  { id: "images-to-pdf", name: "Images to PDF", description: "Bundle PNG and JPEG images into a PDF.", category: "PDF", icon: "▤", tone: "lilac", type: "pdf", action: "images" },
  { id: "text-analyzer", name: "Text Analyzer", description: "Words, characters, lines and reading time.", category: "Text", icon: "¶", tone: "peach", type: "text" },
  { id: "case-converter", name: "Case Converter", description: "Switch between common text cases.", category: "Text", icon: "Aa", tone: "yellow", type: "case" },
  { id: "json-formatter", name: "JSON Formatter", description: "Format, check and tidy up JSON.", category: "Developer", icon: "{ }", tone: "blue", type: "json" },
  { id: "base64", name: "Base64 Converter", description: "Encode or decode text locally.", category: "Developer", icon: "01", tone: "lilac", type: "base64" },
  { id: "password-generator", name: "Password Generator", description: "Make a strong password on this device.", category: "Developer", icon: "✳", tone: "green", type: "password" },
  { id: "csv-preview", name: "CSV Previewer", description: "Open a CSV and get a quick table preview.", category: "Data", icon: "▦", tone: "green", type: "csv" },
  { id: "unit-converter", name: "Unit Converter", description: "Quickly convert length, weight and temperature.", category: "Everyday", icon: "⇄", tone: "yellow", type: "units" },
  { id: "color-picker", name: "Color Picker", description: "Pick a color and copy its HEX value.", category: "Everyday", icon: "◒", tone: "peach", type: "color" }
];

const categoryNames = ["All tools", "Images", "PDF", "Text", "Developer", "Data", "Everyday"];
const grid = document.getElementById("toolGrid");
const searchInput = document.getElementById("toolSearch");
const pills = document.getElementById("categoryPills");
const dialog = document.getElementById("toolDialog");
const dialogBody = document.getElementById("dialogBody");
const toast = document.getElementById("toast");
const fileInput = document.getElementById("fileInput");
let activeCategory = "All tools";
let activeView = "home";
let toastTimer;
let imageObjectUrl = null;
let pdfPreviewUrl = null;
let showAllRecent = false;

function getStored(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}
function setStored(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { showToast("Couldn't save this preference on your device."); }
}
let favorites = getStored("morrow-favorites", []);
let recentFiles = getStored("morrow-recent", []);

function renderPills() {
  pills.innerHTML = categoryNames.map((name) =>
    `<button class="pill ${activeCategory === name ? "selected" : ""}" data-pill="${name}">${name}</button>`
  ).join("");
}
function toolMatches(tool) {
  const search = searchInput.value.trim().toLowerCase();
  const matchesSearch = !search || `${tool.name} ${tool.description} ${tool.category}`.toLowerCase().includes(search);
  const matchesCategory = activeCategory === "All tools" || tool.category === activeCategory;
  const matchesView = activeView === "favorites" ? favorites.includes(tool.id) : true;
  return matchesSearch && matchesCategory && matchesView;
}
function renderTools() {
  const visible = tools.filter(toolMatches);
  grid.innerHTML = visible.map((tool) => `
    <article class="tool-card" data-tool="${tool.id}" tabindex="0" role="button" aria-label="Open ${tool.name}">
      <div class="tool-card-top"><span class="tool-icon icon-${tool.tone}">${tool.icon}</span>
        <button class="favorite ${favorites.includes(tool.id) ? "is-favorite" : ""}" data-favorite="${tool.id}" aria-label="${favorites.includes(tool.id) ? "Remove from" : "Add to"} favorites" aria-pressed="${favorites.includes(tool.id)}">${favorites.includes(tool.id) ? "★" : "☆"}</button></div>
      <h3>${tool.name}</h3><p>${tool.description}</p><div class="tool-card-bottom"><span>${tool.category}</span><span class="tool-open">Open tool ↗</span></div>
    </article>`).join("");
  document.querySelector("#emptyState h3").textContent = activeView === "favorites" ? "No pinned tools yet" : "No tools found";
  document.querySelector("#emptyState p").textContent = activeView === "favorites"
    ? "Pin a tool with the star and it will be waiting here."
    : "Try a different search or pick another collection.";
  document.getElementById("emptyState").hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
}
function renderRecent() {
  const container = document.getElementById("recentList");
  if (!recentFiles.length) {
    container.innerHTML = '<div class="recent-empty">Files you open will show up here. They stay on this device.</div>';
    return;
  }
  container.innerHTML = recentFiles.slice(0, showAllRecent ? recentFiles.length : 3).map((file) => `
    <div class="recent-item"><span class="recent-file-icon">${file.icon || "▤"}</span><div class="recent-item-name"><strong title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</strong><span>${escapeHtml(file.size)} · opened just now</span></div><span class="recent-item-tool">${escapeHtml(file.tool || "Local file")}</span></div>`).join("");
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
function setView(view, category) {
  activeView = view || "home";
  activeCategory = category || "All tools";
  document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
  const nav = view === "favorites"
    ? document.querySelector('[data-view="favorites"]')
    : view === "recent"
      ? document.querySelector('[data-view="recent"]')
      : category
        ? document.querySelector(`[data-category="${category}"]`)
        : document.querySelector('[data-view="home"]');
  if (nav) nav.classList.add("active");
  document.getElementById("breadcrumbCurrent").textContent = view === "favorites" ? "Your favorites" : view === "recent" ? "Recent files" : category || "Overview";
  document.getElementById("toolSectionTitle").textContent = view === "favorites" ? "Your pinned tools" : category ? `${category} tools` : "A good place to start";
  searchInput.value = "";
  renderPills();
  renderTools();
  const destination = view === "recent" ? document.querySelector(".recent-card") : document.getElementById("toolsSection");
  destination.scrollIntoView({ behavior: "smooth", block: "start" });
  if (window.innerWidth <= 820) document.getElementById("sidebar").classList.remove("open");
}
function toggleFavorite(id) {
  favorites = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
  setStored("morrow-favorites", favorites);
  renderTools();
  if (activeView === "favorites" && !favorites.length) setView("home");
}
function formatBytes(bytes) {
  if (!Number.isFinite(bytes)) return "Unknown size";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function guessTool(file) {
  const name = file.name.toLowerCase();
  if (file.type.startsWith("image/")) return tools.find((tool) => tool.id === "image-resizer");
  if (name.endsWith(".pdf") || file.type === "application/pdf") return tools.find((tool) => tool.id === "pdf-info");
  if (name.endsWith(".json")) return tools.find((tool) => tool.id === "json-formatter");
  if (name.endsWith(".csv")) return tools.find((tool) => tool.id === "csv-preview");
  if (/\.(txt|md|log)$/i.test(name) || file.type.startsWith("text/")) return tools.find((tool) => tool.id === "text-analyzer");
  return null;
}
function handleFiles(files) {
  const file = files && files[0];
  if (!file) return;
  const suggestion = guessTool(file);
  const notice = document.getElementById("fileNotice");
  notice.hidden = false;
  notice.innerHTML = `<span class="recent-file-icon">▤</span><strong>${escapeHtml(file.name)}</strong><span>${formatBytes(file.size)}</span>${suggestion ? `<button id="openSuggestedTool">Open with ${suggestion.name} ↗</button>` : '<span>Ready to open locally</span>'}`;
  if (suggestion) document.getElementById("openSuggestedTool").addEventListener("click", () => openTool(suggestion, file));
  const entry = { name: file.name, size: formatBytes(file.size), tool: suggestion ? suggestion.name : "Local file", icon: file.type.startsWith("image/") ? "▧" : file.name.toLowerCase().endsWith(".json") ? "{ }" : "▤" };
  recentFiles = [entry, ...recentFiles.filter((item) => item.name !== file.name)].slice(0, 12);
  setStored("morrow-recent", recentFiles);
  renderRecent();
}

function field(label, inner, id) {
  return `<div class="field-group"><label class="field-label" ${id ? `for="${id}"` : ""}>${label}</label>${inner}</div>`;
}
function showDialog(tool) {
  document.getElementById("dialogIcon").textContent = tool.icon;
  document.getElementById("dialogIcon").className = `dialog-icon icon-${tool.tone}`;
  document.getElementById("dialogCategory").textContent = tool.category;
  document.getElementById("dialogTitle").textContent = tool.name;
  if (!dialog.open) dialog.showModal();
  dialogBody.scrollTop = 0;
}
function openTool(tool, file) {
  if (!tool) return;
  showDialog(tool);
  const intro = `<p class="tool-intro">${escapeHtml(tool.description)} Your content stays in this browser.</p>`;
  if (tool.type === "text") {
    dialogBody.innerHTML = intro + `<label class="field-label" for="textInput">Your text</label><textarea class="tool-textarea" id="textInput" placeholder="Type or paste some text here..."></textarea><div class="counter-row" id="textStats"></div>`;
    const area = document.getElementById("textInput");
    const update = () => {
      const text = area.value;
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
      const values = [["Words", words], ["Characters", text.length], ["Lines", lines], ["Read time", `${Math.max(1, Math.ceil(words / 220))} min`]];
      document.getElementById("textStats").innerHTML = values.map(([label, value]) => `<div class="counter-stat"><strong>${value}</strong><span>${label}</span></div>`).join("");
    };
    area.addEventListener("input", update);
    if (file) readTextFile(file, (text) => { area.value = text; update(); });
    update();
  } else if (tool.type === "json") {
    dialogBody.innerHTML = intro + `<label class="field-label" for="jsonInput">JSON input</label><textarea class="tool-textarea" id="jsonInput" placeholder='{"hello":"world"}'></textarea><div class="tool-actions"><button class="action-button primary" id="formatJson">Format JSON</button><button class="action-button" id="minifyJson">Minify</button><button class="action-button" id="copyJson">Copy result</button></div><pre class="output-box" id="jsonOutput" aria-live="polite"></pre>`;
    if (file) readTextFile(file, (text) => { document.getElementById("jsonInput").value = text; });
    const run = (spaces) => {
      const output = document.getElementById("jsonOutput");
      try { output.classList.remove("error"); output.textContent = JSON.stringify(JSON.parse(document.getElementById("jsonInput").value), null, spaces); }
      catch (error) { output.classList.add("error"); output.textContent = `Invalid JSON: ${error.message}`; }
    };
    document.getElementById("formatJson").addEventListener("click", () => run(2));
    document.getElementById("minifyJson").addEventListener("click", () => run(0));
    document.getElementById("copyJson").addEventListener("click", () => copyText(document.getElementById("jsonOutput").textContent));
  } else if (tool.type === "password") {
    dialogBody.innerHTML = intro + `<div class="field-group"><label class="field-label" for="passLength">Password length</label><div class="range-line"><input id="passLength" type="range" min="8" max="64" value="18"><span class="range-value" id="passLengthValue">18</span></div></div><div class="check-row"><label><input type="checkbox" id="passUpper" checked> Uppercase</label><label><input type="checkbox" id="passLower" checked> Lowercase</label><label><input type="checkbox" id="passNumbers" checked> Numbers</label><label><input type="checkbox" id="passSymbols"> Symbols</label></div><div class="tool-actions"><button class="action-button primary" id="generatePass">Generate password</button><button class="action-button" id="copyPass">Copy</button></div><div class="output-box" id="passOutput"></div>`;
    const slider = document.getElementById("passLength");
    slider.addEventListener("input", () => { document.getElementById("passLengthValue").textContent = slider.value; });
    const generate = () => {
      let chars = "";
      if (document.getElementById("passUpper").checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (document.getElementById("passLower").checked) chars += "abcdefghijklmnopqrstuvwxyz";
      if (document.getElementById("passNumbers").checked) chars += "0123456789";
      if (document.getElementById("passSymbols").checked) chars += "!@#$%^&*()-_=+[]{}?";
      const output = document.getElementById("passOutput");
      if (!chars) { output.classList.add("error"); output.textContent = "Choose at least one character set."; return; }
      output.classList.remove("error");
      const random = new Uint32Array(1);
      const limit = Math.floor(0x100000000 / chars.length) * chars.length;
      let password = "";
      for (let i = 0; i < Number(slider.value); i++) {
        do { crypto.getRandomValues(random); } while (random[0] >= limit);
        password += chars[random[0] % chars.length];
      }
      output.textContent = password;
    };
    document.getElementById("generatePass").addEventListener("click", generate);
    document.getElementById("copyPass").addEventListener("click", () => copyText(document.getElementById("passOutput").textContent));
    generate();
  } else if (tool.type === "units") {
    dialogBody.innerHTML = intro + field("Convert", `<div class="field-row"><input class="field" id="unitValue" type="number" value="1" step="any" aria-label="Value"><select class="field-select" id="unitFrom" aria-label="From unit"></select></div>`, "unitValue") + field("To", `<select class="field-select" id="unitTo"></select>`) + `<div class="output-box" id="unitOutput"></div>`;
    const units = {
      length: { meter: 1, kilometer: 1000, centimeter: .01, foot: .3048, inch: .0254, mile: 1609.344 },
      mass: { kilogram: 1, gram: .001, pound: .45359237, ounce: .0283495 },
      temperature: { celsius: "c", fahrenheit: "f", kelvin: "k" }
    };
    const options = Object.keys(units.length).map((x) => [x, "length"]).concat(Object.keys(units.mass).map((x) => [x, "mass"]), Object.keys(units.temperature).map((x) => [x, "temperature"]));
    const from = document.getElementById("unitFrom"), to = document.getElementById("unitTo");
    const optionHtml = options.map(([name, group]) => `<option value="${name}" data-group="${group}">${name[0].toUpperCase() + name.slice(1)}</option>`).join("");
    from.innerHTML = optionHtml; to.innerHTML = optionHtml;
    to.value = "foot";
    const update = () => {
      const a = from.value, b = to.value, value = Number(document.getElementById("unitValue").value);
      const groupA = options.find(([name]) => name === a)[1], groupB = options.find(([name]) => name === b)[1];
      const output = document.getElementById("unitOutput");
      if (!Number.isFinite(value)) { output.textContent = "Enter a number to convert."; return; }
      if (groupA !== groupB) { output.classList.add("error"); output.textContent = "Pick units from the same measurement group."; return; }
      output.classList.remove("error");
      let result;
      if (groupA === "temperature") {
        const c = a === "celsius" ? value : a === "fahrenheit" ? (value - 32) * 5 / 9 : value - 273.15;
        result = b === "celsius" ? c : b === "fahrenheit" ? c * 9 / 5 + 32 : c + 273.15;
      } else result = value * units[groupA][a] / units[groupB][b];
      output.textContent = `${value} ${a} = ${Number(result.toPrecision(8))} ${b}`;
    };
    [from, to, document.getElementById("unitValue")].forEach((input) => input.addEventListener("input", update));
    update();
  } else if (tool.type === "base64") {
    dialogBody.innerHTML = intro + `<label class="field-label" for="baseInput">Text to convert</label><textarea class="tool-textarea" id="baseInput" placeholder="Enter text or Base64..."></textarea><div class="tool-actions"><button class="action-button primary" id="encodeBase">Encode</button><button class="action-button" id="decodeBase">Decode</button><button class="action-button" id="copyBase">Copy result</button></div><pre class="output-box" id="baseOutput"></pre>`;
    const result = document.getElementById("baseOutput");
    document.getElementById("encodeBase").addEventListener("click", () => { result.classList.remove("error"); result.textContent = btoa(unescape(encodeURIComponent(document.getElementById("baseInput").value))); });
    document.getElementById("decodeBase").addEventListener("click", () => { try { result.classList.remove("error"); result.textContent = decodeURIComponent(escape(atob(document.getElementById("baseInput").value.trim()))); } catch { result.classList.add("error"); result.textContent = "This doesn't look like valid Base64 text."; } });
    document.getElementById("copyBase").addEventListener("click", () => copyText(result.textContent));
    if (file) readTextFile(file, (text) => { document.getElementById("baseInput").value = text; });
  } else if (tool.type === "case") {
    dialogBody.innerHTML = intro + `<label class="field-label" for="caseInput">Your text</label><textarea class="tool-textarea" id="caseInput" placeholder="Type or paste text..."></textarea><div class="tool-actions"><button class="action-button" data-case="upper">UPPERCASE</button><button class="action-button" data-case="lower">lowercase</button><button class="action-button" data-case="title">Title Case</button><button class="action-button" data-case="sentence">Sentence case</button><button class="action-button primary" id="copyCase">Copy</button></div>`;
    document.querySelectorAll("[data-case]").forEach((button) => button.addEventListener("click", () => {
      const area = document.getElementById("caseInput");
      const mode = button.dataset.case;
      area.value = mode === "upper" ? area.value.toUpperCase() : mode === "lower" ? area.value.toLowerCase() : mode === "title" ? area.value.toLowerCase().replace(/\b\w/g, (letter) => letter.toUpperCase()) : area.value.toLowerCase().replace(/(^\s*\w|[.!?]\s+\w)/g, (letter) => letter.toUpperCase());
    }));
    document.getElementById("copyCase").addEventListener("click", () => copyText(document.getElementById("caseInput").value));
    if (file) readTextFile(file, (text) => { document.getElementById("caseInput").value = text; });
  } else if (tool.type === "csv") {
    dialogBody.innerHTML = intro + `<label class="drop-small" for="csvFile"><span>↥</span>Choose a CSV file to preview<input id="csvFile" type="file" accept=".csv,text/csv" hidden></label><div id="csvTable"></div>`;
    document.getElementById("csvFile").addEventListener("change", (event) => {
      const csvFile = event.target.files[0];
      if (csvFile) readTextFile(csvFile, renderCsv);
    });
    if (file) readTextFile(file, renderCsv);
  } else if (tool.type === "image" || tool.type === "image-compress" || tool.type === "image-info" || tool.type === "image-action") {
    dialogBody.innerHTML = intro + `<label class="drop-small" for="imageFile"><span>▧</span>Choose an image from this device<input id="imageFile" type="file" accept="image/*" hidden></label><div id="imageEditor"></div>`;
    const imageInput = document.getElementById("imageFile");
    imageInput.addEventListener("change", () => { if (imageInput.files[0]) loadImage(imageInput.files[0], tool.type, tool.action); });
    if (file && file.type.startsWith("image/")) loadImage(file, tool.type, tool.action);
  } else if (tool.type === "color") {
    dialogBody.innerHTML = intro + `<div class="field-row"><div class="field-group"><label class="field-label" for="colorInput">Choose a color</label><input class="field" style="height:64px;padding:5px" type="color" id="colorInput" value="#7866dc"></div><div class="field-group"><label class="field-label" for="colorHex">HEX value</label><input class="field" id="colorHex" value="#7866dc" spellcheck="false"><div class="tool-actions"><button class="action-button primary" id="copyColor">Copy HEX</button></div></div></div><div id="colorSwatch" style="height:75px;border-radius:8px;background:#7866dc"></div>`;
    const picker = document.getElementById("colorInput"), hex = document.getElementById("colorHex"), swatch = document.getElementById("colorSwatch");
    picker.addEventListener("input", () => { hex.value = picker.value; swatch.style.background = picker.value; });
    hex.addEventListener("input", () => { if (/^#[0-9a-f]{6}$/i.test(hex.value)) { picker.value = hex.value; swatch.style.background = hex.value; } });
    document.getElementById("copyColor").addEventListener("click", () => copyText(hex.value));
  } else if (tool.type === "pdf") {
    openPdfTool(tool, file);
  }
}

function openPdfTool(tool, initialFile) {
  const action = tool.action;
  if (!window.PDFLib) {
    dialogBody.innerHTML = `<p class="tool-intro">${escapeHtml(tool.description)}</p><div class="output-box error">The PDF library could not load. Check your connection and reload the page to use PDF tools.</div>`;
    return;
  }

  const imagesOnly = action === "images";
  const multiple = action === "merge" || imagesOnly;
  const accept = imagesOnly ? "image/png,image/jpeg,.png,.jpg,.jpeg" : "application/pdf,.pdf";
  const selectLabel = imagesOnly ? "Choose PNG or JPEG images" : multiple ? "Choose PDF files" : "Choose a PDF file";
  const actionLabel = {
    merge: "Merge and download PDF",
    extract: "Extract pages",
    rotate: "Rotate and download",
    watermark: "Add watermark and download",
    info: "Inspect PDF",
    images: "Create PDF"
  }[action];
  const controls = action === "extract"
    ? `<div class="field-group"><label class="field-label" for="pdfPageRange">Pages to extract</label><input class="field" id="pdfPageRange" value="1" placeholder="Example: 1-3, 5"></div>`
    : action === "rotate"
      ? `<div class="field-row"><div class="field-group"><label class="field-label" for="pdfPageRange">Pages to rotate</label><input class="field" id="pdfPageRange" value="all" placeholder="all or 1-3, 5"></div><div class="field-group"><label class="field-label" for="pdfRotation">Rotation</label><select class="field-select" id="pdfRotation"><option value="90">90° clockwise</option><option value="180">180°</option><option value="270">90° counter-clockwise</option></select></div></div>`
      : action === "watermark"
        ? `<div class="field-group"><label class="field-label" for="pdfWatermarkText">Watermark text</label><input class="field" id="pdfWatermarkText" maxlength="80" placeholder="Confidential"></div><div class="field-group"><label class="field-label" for="pdfWatermarkOpacity">Opacity <span id="pdfOpacityValue">18%</span></label><input id="pdfWatermarkOpacity" type="range" min="5" max="60" value="18" style="width:100%;accent-color:#7868d7"></div>`
        : "";
  dialogBody.innerHTML = `<p class="tool-intro">${escapeHtml(tool.description)} Files are processed locally in your browser.</p>
    <label class="drop-small" for="pdfFileInput"><span>↥</span>${selectLabel}<input id="pdfFileInput" type="file" accept="${accept}" ${multiple ? "multiple" : ""} hidden></label>
    <div class="output-box" id="pdfFileSummary"></div>${controls}
    <div class="tool-actions"><button class="action-button primary" id="runPdfTool">${actionLabel}</button></div>
    <div class="output-box" id="pdfOutput" aria-live="polite"></div>
    <section class="pdf-preview" id="pdfPreview" aria-label="PDF result preview" hidden></section>`;

  let files = initialFile ? [initialFile] : [];
  const fileInput = document.getElementById("pdfFileInput");
  const fileSummary = document.getElementById("pdfFileSummary");
  const result = document.getElementById("pdfOutput");
  const showFiles = () => {
    fileSummary.textContent = files.length
      ? files.map((item) => `${item.name} · ${formatBytes(item.size)}`).join("\n")
      : "No files selected yet.";
  };
  const setError = (message) => {
    result.classList.add("error");
    result.textContent = message;
  };
  const setStatus = (message) => {
    result.classList.remove("error");
    result.textContent = message;
  };
  const preview = document.getElementById("pdfPreview");
  const clearPreview = () => {
    if (pdfPreviewUrl) {
      URL.revokeObjectURL(pdfPreviewUrl);
      pdfPreviewUrl = null;
    }
    preview.hidden = true;
    preview.replaceChildren();
  };
  const loadDocument = async (pdfFile) => window.PDFLib.PDFDocument.load(await pdfFile.arrayBuffer());
  const showPdfPreview = (bytes, filename) => {
    clearPreview();
    pdfPreviewUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    preview.hidden = false;

    const heading = document.createElement("strong");
    heading.className = "pdf-preview-title";
    heading.textContent = `Preview: ${filename}`;

    const frame = document.createElement("iframe");
    frame.className = "pdf-preview-frame";
    frame.title = `Preview of ${filename}`;
    frame.src = pdfPreviewUrl;

    const download = document.createElement("a");
    download.className = "action-button primary pdf-preview-download";
    download.href = pdfPreviewUrl;
    download.download = filename;
    download.textContent = "Download PDF";

    const actions = document.createElement("div");
    actions.className = "tool-actions";
    actions.append(download);
    preview.append(heading, frame, actions);
    setStatus("Preview ready. Review the PDF, then download it if it looks right.");
  };
  const run = async () => {
    clearPreview();
    result.textContent = "";
    if (!files.length) { setError("Choose a file to continue."); return; }
    if (files.length > 20) { setError("Choose 20 files or fewer at a time."); return; }
    if (files.some((item) => item.size > 100 * 1024 * 1024)) { setError("Each file must be 100 MB or smaller."); return; }
    setStatus("Processing locally…");
    try {
      if (action === "images") {
        const pdfDocument = await window.PDFLib.PDFDocument.create();
        for (const imageFile of files) {
          if (imageFile.type !== "image/png" && imageFile.type !== "image/jpeg") {
            throw new Error(`${imageFile.name} is not a PNG or JPEG image.`);
          }
          const bytes = await imageFile.arrayBuffer();
          const image = imageFile.type === "image/png"
            ? await pdfDocument.embedPng(bytes)
            : await pdfDocument.embedJpg(bytes);
          const page = pdfDocument.addPage([image.width, image.height]);
          page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
        }
        showPdfPreview(await pdfDocument.save(), "images.pdf");
        result.textContent = `${files.length} image(s) added to the PDF. Preview it below before downloading.`;
        return;
      }

      if (files.some((item) => item.type && item.type !== "application/pdf" && !item.name.toLowerCase().endsWith(".pdf"))) {
        throw new Error("Choose PDF files only.");
      }
      if (action === "merge") {
        if (files.length < 2) { setError("Choose at least two PDF files to merge."); return; }
        const merged = await window.PDFLib.PDFDocument.create();
        for (const pdfFile of files) {
          const source = await loadDocument(pdfFile);
          const pages = await merged.copyPages(source, Array.from({ length: source.getPageCount() }, (_, index) => index));
          pages.forEach((page) => merged.addPage(page));
        }
        showPdfPreview(await merged.save(), "merged.pdf");
        result.textContent = `Merged ${files.length} PDF files. Preview it below before downloading.`;
        return;
      }

      const pdfDocument = await loadDocument(files[0]);
      if (action === "info") {
        const pages = pdfDocument.getPages();
        const firstPageSize = pages[0] ? pages[0].getSize() : null;
        const metadata = [
          ["Pages", pdfDocument.getPageCount()],
          ["Title", pdfDocument.getTitle() || "Not set"],
          ["Author", pdfDocument.getAuthor() || "Not set"],
          ["Subject", pdfDocument.getSubject() || "Not set"],
          ["First page", firstPageSize ? `${Math.round(firstPageSize.width)} × ${Math.round(firstPageSize.height)} pt` : "No pages"]
        ];
        result.innerHTML = metadata.map(([label, value]) => `<div><strong>${label}:</strong> ${escapeHtml(value)}</div>`).join("");
        return;
      }

      let pageIndices = null;
      if (action === "extract" || action === "rotate") {
        pageIndices = parsePdfPageRange(document.getElementById("pdfPageRange").value, pdfDocument.getPageCount());
        if (!pageIndices) { setError(`Enter valid page numbers from 1 to ${pdfDocument.getPageCount()}, such as 1-3, 5.`); return; }
      }

      if (action === "extract") {
        const extracted = await window.PDFLib.PDFDocument.create();
        const pages = await extracted.copyPages(pdfDocument, pageIndices);
        pages.forEach((page) => extracted.addPage(page));
        showPdfPreview(await extracted.save(), "extracted-pages.pdf");
        result.textContent = `Extracted ${pageIndices.length} page(s). Preview it below before downloading.`;
      } else if (action === "rotate") {
        const turn = Number(document.getElementById("pdfRotation").value);
        for (const index of pageIndices) {
          const page = pdfDocument.getPages()[index];
          const angle = (page.getRotation().angle + turn) % 360;
          page.setRotation(window.PDFLib.degrees(angle));
        }
        showPdfPreview(await pdfDocument.save(), "rotated.pdf");
        result.textContent = `Rotated ${pageIndices.length} page(s). Preview it below before downloading.`;
      } else if (action === "watermark") {
        const text = document.getElementById("pdfWatermarkText").value.trim();
        if (!text) { setError("Enter watermark text first."); return; }
        const font = await pdfDocument.embedFont(window.PDFLib.StandardFonts.Helvetica);
        const opacity = Number(document.getElementById("pdfWatermarkOpacity").value) / 100;
        for (const page of pdfDocument.getPages()) {
          const { width, height } = page.getSize();
          const size = Math.max(18, Math.min(42, width / 14));
          page.drawText(text, {
            x: width * 0.15,
            y: height * 0.48,
            size,
            font,
            color: window.PDFLib.rgb(0.55, 0.55, 0.55),
            opacity,
            rotate: window.PDFLib.degrees(-32)
          });
        }
        showPdfPreview(await pdfDocument.save(), "watermarked.pdf");
        result.textContent = "Added the watermark to every page. Preview it below before downloading.";
      }
    } catch (error) {
      setError(`Couldn't process this file: ${error instanceof Error ? error.message : "Unexpected PDF error."}`);
    }
  };

  fileInput.addEventListener("change", () => {
    clearPreview();
    files = Array.from(fileInput.files || []);
    showFiles();
    result.textContent = "";
    if (action === "info" && files.length) run();
  });
  document.getElementById("runPdfTool").addEventListener("click", run);
  const opacity = document.getElementById("pdfWatermarkOpacity");
  if (opacity) opacity.addEventListener("input", () => {
    document.getElementById("pdfOpacityValue").textContent = `${opacity.value}%`;
  });
  showFiles();
  if (action === "info" && initialFile) run();
}

function parsePdfPageRange(value, pageCount) {
  const input = value.trim().toLowerCase();
  if (input === "all") return Array.from({ length: pageCount }, (_, index) => index);
  if (!input || !pageCount) return null;
  const pages = new Set();
  for (const part of input.split(",")) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) return null;
    const start = Number(match[1]);
    const end = match[2] ? Number(match[2]) : start;
    if (start < 1 || end < start || end > pageCount) return null;
    for (let page = start; page <= end; page++) pages.add(page - 1);
  }
  return pages.size ? [...pages].sort((a, b) => a - b) : null;
}

function readTextFile(file, callback) {
  const reader = new FileReader();
  reader.onload = () => callback(String(reader.result || ""));
  reader.onerror = () => showToast(`Couldn't read ${file.name}.`);
  reader.readAsText(file);
}
function renderCsv(text) {
  const rows = text.split(/\r?\n/).filter((line) => line.length).slice(0, 51).map((line) => line.split(","));
  if (!rows.length) { document.getElementById("csvTable").innerHTML = '<div class="output-box">This CSV file is empty.</div>'; return; }
  const table = `<div style="max-width:100%;overflow:auto;margin-top:12px"><table style="border-collapse:collapse;font-size:9px"><tbody>${rows.map((row, i) => `<tr>${row.map((cell) => `<${i === 0 ? "th" : "td"} style="max-width:190px;padding:7px 9px;border:1px solid #eee;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;${i === 0 ? "background:#f7f6fb" : ""}">${escapeHtml(cell.trim())}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`).join("")}</tbody></table></div><p class="tool-intro">${Math.max(rows.length - 1, 0)} data row(s) shown${text.split(/\r?\n/).filter((line) => line.length).length > 51 ? " (first 50 only)" : ""}.</p>`;
  document.getElementById("csvTable").innerHTML = table;
}
function loadImage(file, type, action) {
  const area = document.getElementById("imageEditor");
  if (!file.type.startsWith("image/")) { area.innerHTML = '<div class="output-box error">Please choose a valid image file.</div>'; return; }
  if (imageObjectUrl) URL.revokeObjectURL(imageObjectUrl);
  imageObjectUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    const details = `<p class="tool-intro">${image.naturalWidth} × ${image.naturalHeight}px · ${formatBytes(file.size)} · ${escapeHtml(file.type || "image")}</p><img class="image-preview" src="${imageObjectUrl}" alt="Selected image preview">`;
    if (type === "image-info") { area.innerHTML = details; return; }
    if (type === "image-action" && action === "base64") {
      area.innerHTML = details + `<label class="field-label" for="imageDataUri">Image data URI</label><textarea class="tool-textarea" id="imageDataUri" readonly></textarea><button class="action-button primary" id="copyImageData">Copy data URI</button>`;
      const reader = new FileReader();
      reader.onload = () => { document.getElementById("imageDataUri").value = String(reader.result || ""); };
      reader.onerror = () => showToast(`Couldn't read ${file.name}.`);
      reader.readAsDataURL(file);
      document.getElementById("copyImageData").addEventListener("click", () => copyText(document.getElementById("imageDataUri").value));
      return;
    }
    if (type === "image-action" && action === "palette") {
      area.innerHTML = details + `<div class="tool-actions"><button class="action-button primary" id="extractPalette">Find dominant colors</button></div><div class="palette-output" id="paletteOutput"></div>`;
      document.getElementById("extractPalette").addEventListener("click", () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, 100 / Math.max(image.naturalWidth, image.naturalHeight));
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) { showToast("Color sampling isn't available in this browser."); return; }
        try {
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
          const bins = new Map();
          for (let i = 0; i < pixels.length; i += 16) {
            if (pixels[i + 3] < 128) continue;
            const key = `${pixels[i] >> 5},${pixels[i + 1] >> 5},${pixels[i + 2] >> 5}`;
            const bin = bins.get(key) || { r: 0, g: 0, b: 0, count: 0 };
            bin.r += pixels[i]; bin.g += pixels[i + 1]; bin.b += pixels[i + 2]; bin.count++;
            bins.set(key, bin);
          }
          const colors = [...bins.values()].sort((a, b) => b.count - a.count).slice(0, 6);
          if (!colors.length) { showToast("No visible colors could be sampled."); return; }
          document.getElementById("paletteOutput").innerHTML = colors.map((color) => {
            const hex = `#${[color.r, color.g, color.b].map((value) => Math.round(value / color.count).toString(16).padStart(2, "0")).join("")}`;
            return `<button class="palette-swatch" data-color="${hex}" title="Copy ${hex}"><span style="background:${hex}"></span>${hex}</button>`;
          }).join("");
          document.querySelectorAll(".palette-swatch").forEach((button) => button.addEventListener("click", () => copyText(button.dataset.color)));
        } catch {
          showToast("Couldn't sample this image's pixels.");
        }
      });
      return;
    }
    const isCompress = type === "image-compress";
    const controls = isCompress
      ? `<div class="field-group"><label class="field-label" for="imageQuality">Quality <span id="qualityLabel">80%</span></label><input id="imageQuality" type="range" min="20" max="100" value="80" style="width:100%;accent-color:#7868d7"></div>`
      : type === "image"
        ? `<div class="field-row">${field("Width (px)", `<input class="field" id="imageWidth" type="number" min="1" max="12000" value="${image.naturalWidth}">`)}${field("Height (px)", `<input class="field" id="imageHeight" type="number" min="1" max="12000" value="${image.naturalHeight}">`)}</div><label class="check-row"><label><input type="checkbox" id="keepRatio" checked> Keep aspect ratio</label></label>`
        : action === "convert"
        ? `<div class="field-row">${field("Output format", `<select class="field-select" id="outputFormat"><option value="image/png">PNG</option><option value="image/jpeg">JPEG</option><option value="image/webp">WebP</option></select>`)}${field("Quality", `<input class="field" id="convertQuality" type="range" min="10" max="100" value="90">`)}</div>`
          : action === "crop"
            ? `<div class="field-row">${field("Left (px)", `<input class="field" id="cropX" type="number" min="0" value="0">`)}${field("Top (px)", `<input class="field" id="cropY" type="number" min="0" value="0">`)}${field("Width (px)", `<input class="field" id="cropWidth" type="number" min="1" max="${image.naturalWidth}" value="${image.naturalWidth}">`)}${field("Height (px)", `<input class="field" id="cropHeight" type="number" min="1" max="${image.naturalHeight}" value="${image.naturalHeight}">`)}</div>`
            : action === "rotate"
              ? `<div class="field-group"><label class="field-label" for="rotateDegrees">Rotation</label><select class="field-select" id="rotateDegrees"><option value="90">90° clockwise</option><option value="180">180°</option><option value="270">90° counter-clockwise</option></select></div><div class="check-row"><label><input type="checkbox" id="flipHorizontal"> Flip horizontally</label><label><input type="checkbox" id="flipVertical"> Flip vertically</label></div>`
              : action === "watermark"
                ? `<div class="field-row">${field("Watermark text", `<input class="field" id="watermarkText" maxlength="80" value="Morrow">`)}${field("Text color", `<input class="field" id="watermarkColor" type="color" value="#ffffff" style="padding:4px">`)}</div><div class="field-group"><label class="field-label" for="watermarkPosition">Position</label><select class="field-select" id="watermarkPosition"><option value="bottom-right">Bottom right</option><option value="bottom-left">Bottom left</option><option value="center">Center</option></select></div>`
                : action === "blur"
                  ? `<div class="field-group"><label class="field-label" for="blurAmount">Blur strength <span id="blurLabel">3 px</span></label><input id="blurAmount" type="range" min="1" max="16" value="3" style="width:100%;accent-color:#7868d7"></div>`
                  : `<p class="tool-intro">This effect is ready to apply to your image.</p>`;
    const buttonLabel = isCompress ? "Compress & download" : type === "image" ? "Resize & download" : action === "convert" ? "Convert & download" : action === "crop" ? "Crop & download" : action === "rotate" ? "Apply & download" : action === "watermark" ? "Add watermark & download" : "Apply effect & download";
    area.innerHTML = details + controls + `<div class="tool-actions"><button class="action-button primary" id="saveImage">${buttonLabel}</button></div>`;
    const width = document.getElementById("imageWidth"), height = document.getElementById("imageHeight"), ratio = image.naturalWidth / image.naturalHeight;
    if (width && height) width.addEventListener("input", () => { if (document.getElementById("keepRatio").checked && Number(width.value)) height.value = Math.max(1, Math.round(Number(width.value) / ratio)); });
    if (height && width) height.addEventListener("input", () => { if (document.getElementById("keepRatio").checked && Number(height.value)) width.value = Math.max(1, Math.round(Number(height.value) * ratio)); });
    const quality = document.getElementById("imageQuality");
    if (quality) quality.addEventListener("input", () => { document.getElementById("qualityLabel").textContent = `${quality.value}%`; });
    const blurAmount = document.getElementById("blurAmount");
    if (blurAmount) blurAmount.addEventListener("input", () => { document.getElementById("blurLabel").textContent = `${blurAmount.value} px`; });
    document.getElementById("saveImage").addEventListener("click", () => {
      const canvas = document.createElement("canvas");
      const cropX = Number(document.getElementById("cropX")?.value || 0);
      const cropY = Number(document.getElementById("cropY")?.value || 0);
      const cropWidth = Number(document.getElementById("cropWidth")?.value || image.naturalWidth);
      const cropHeight = Number(document.getElementById("cropHeight")?.value || image.naturalHeight);
      const degrees = Number(document.getElementById("rotateDegrees")?.value || 0);
      const swapDimensions = action === "rotate" && degrees % 180 !== 0;
      if (action === "crop" && (cropX < 0 || cropY < 0 || cropWidth < 1 || cropHeight < 1 || cropX + cropWidth > image.naturalWidth || cropY + cropHeight > image.naturalHeight)) {
        showToast("Crop bounds must fit inside the original image.");
        return;
      }
      canvas.width = isCompress ? image.naturalWidth : type === "image" ? Number(width.value) : action === "crop" ? cropWidth : swapDimensions ? image.naturalHeight : image.naturalWidth;
      canvas.height = isCompress ? image.naturalHeight : type === "image" ? Number(height.value) : action === "crop" ? cropHeight : swapDimensions ? image.naturalWidth : image.naturalHeight;
      if (!canvas.width || !canvas.height || canvas.width > 12000 || canvas.height > 12000) { showToast("Choose dimensions between 1 and 12,000 pixels."); return; }
      const context = canvas.getContext("2d");
      if (!context) { showToast("Image editing isn't available in this browser."); return; }
      if (action === "crop") {
        context.drawImage(image, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);
      } else if (action === "rotate") {
        context.translate(canvas.width / 2, canvas.height / 2);
        context.rotate(degrees * Math.PI / 180);
        context.scale(document.getElementById("flipHorizontal").checked ? -1 : 1, document.getElementById("flipVertical").checked ? -1 : 1);
        context.drawImage(image, -image.naturalWidth / 2, -image.naturalHeight / 2);
      } else {
        if (action === "grayscale") context.filter = "grayscale(100%)";
        if (action === "sepia") context.filter = "sepia(100%)";
        if (action === "blur") context.filter = `blur(${blurAmount.value}px)`;
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
      }
      if (action === "watermark") {
        const text = document.getElementById("watermarkText").value.trim();
        if (text) {
          const fontSize = Math.max(16, Math.round(canvas.width / 24));
          context.font = `600 ${fontSize}px sans-serif`;
          context.textBaseline = "bottom";
          context.fillStyle = document.getElementById("watermarkColor").value;
          context.shadowColor = "#0008";
          context.shadowBlur = 4;
          const position = document.getElementById("watermarkPosition").value;
          const x = position === "bottom-left" ? fontSize : position === "center" ? canvas.width / 2 : canvas.width - fontSize;
          context.textAlign = position === "bottom-left" ? "left" : position === "center" ? "center" : "right";
          context.fillText(text, x, position === "center" ? canvas.height / 2 : canvas.height - fontSize);
        }
      }
      const selectedFormat = document.getElementById("outputFormat")?.value;
      const outputType = selectedFormat || (file.type === "image/png" && !isCompress ? "image/png" : isCompress ? "image/webp" : "image/jpeg");
      const qualityValue = quality ? Number(quality.value) / 100 : Number(document.getElementById("convertQuality")?.value || 90) / 100;
      canvas.toBlob((blob) => {
        if (!blob) { showToast("Couldn't create the image. Try another format."); return; }
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        const ext = blob.type === "image/png" ? "png" : blob.type === "image/webp" ? "webp" : "jpg";
        const suffix = isCompress ? "compressed" : type === "image" ? "resized" : action || "edited";
        link.download = `${file.name.replace(/\.[^.]+$/, "")}-${suffix}.${ext}`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
        showToast("Your image is ready to download.");
      }, outputType, qualityValue);
    });
  };
  image.onerror = () => { area.innerHTML = "<div class=\"output-box error\">This image couldn't be opened. Try a different file.</div>"; };
  image.src = imageObjectUrl;
}
async function copyText(value) {
  if (!value) { showToast("There's nothing to copy yet."); return; }
  try {
    await navigator.clipboard.writeText(value);
    showToast("Copied to clipboard.");
  } catch {
    showToast("Clipboard access was blocked by the browser.");
  }
}

document.addEventListener("click", (event) => {
  const card = event.target.closest("[data-tool]");
  const favorite = event.target.closest("[data-favorite]");
  const pill = event.target.closest("[data-pill]");
  const nav = event.target.closest("[data-view], [data-category]");
  if (favorite) { event.stopPropagation(); toggleFavorite(favorite.dataset.favorite); return; }
  if (card) { openTool(tools.find((tool) => tool.id === card.dataset.tool)); return; }
  if (pill) { activeCategory = pill.dataset.pill; renderPills(); renderTools(); return; }
  if (nav) { setView(nav.dataset.view || "home", nav.dataset.category); }
});
grid.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".tool-card")) {
    event.preventDefault();
    openTool(tools.find((tool) => tool.id === event.target.dataset.tool));
  }
});
searchInput.addEventListener("input", () => { activeView = "home"; renderTools(); });
document.getElementById("clearFilters").addEventListener("click", () => { setView("home"); searchInput.value = ""; renderTools(); });
document.getElementById("browseButton").addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", () => handleFiles(fileInput.files));
const dropPanel = document.getElementById("dropPanel");
["dragenter", "dragover"].forEach((name) => dropPanel.addEventListener(name, (event) => { event.preventDefault(); dropPanel.classList.add("drag-over"); }));
["dragleave", "drop"].forEach((name) => dropPanel.addEventListener(name, (event) => { event.preventDefault(); dropPanel.classList.remove("drag-over"); }));
dropPanel.addEventListener("drop", (event) => handleFiles(event.dataTransfer.files));
document.getElementById("searchShortcut").addEventListener("click", () => { searchInput.focus(); document.getElementById("toolsSection").scrollIntoView({ behavior: "smooth", block: "start" }); });
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); searchInput.focus(); document.getElementById("toolsSection").scrollIntoView({ behavior: "smooth", block: "start" }); }
  if (event.key === "Escape" && dialog.open) dialog.close();
});
document.getElementById("viewToggle").addEventListener("click", (event) => {
  grid.classList.toggle("compact");
  event.currentTarget.textContent = grid.classList.contains("compact") ? "▤" : "▦";
});
document.getElementById("mobileMenu").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("closeDialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => {
  if (imageObjectUrl) { URL.revokeObjectURL(imageObjectUrl); imageObjectUrl = null; }
  if (pdfPreviewUrl) { URL.revokeObjectURL(pdfPreviewUrl); pdfPreviewUrl = null; }
});
document.getElementById("seeRecent").addEventListener("click", () => {
  if (!recentFiles.length) { showToast("Your recent files will appear here."); return; }
  showAllRecent = !showAllRecent;
  document.getElementById("seeRecent").innerHTML = showAllRecent ? "Show less <span>↑</span>" : "See all <span>→</span>";
  renderRecent();
});
document.getElementById("aboutButton").addEventListener("click", () => showToast("Morrow is a small toolbox for everyday tasks. Files stay on your device."));

renderPills();
renderTools();
renderRecent();

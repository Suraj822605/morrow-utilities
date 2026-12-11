(function () {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const input = (id, label, value, type, min, max, step) => `
    <div class="field-group"><label class="field-label" for="design-${id}">${label}</label>
    <input class="field" id="design-${id}" type="${type || "text"}" value="${escapeHtml(value)}"
      ${min !== undefined ? `min="${min}"` : ""} ${max !== undefined ? `max="${max}"` : ""}
      ${step !== undefined ? `step="${step}"` : ""}></div>`;
  const colorInput = (id, label, value) => input(id, label, value, "color");
  const select = (id, label, options) => `
    <div class="field-group"><label class="field-label" for="design-${id}">${label}</label>
    <select class="field-select" id="design-${id}">${options.map(([value, name]) =>
      `<option value="${escapeHtml(value)}">${escapeHtml(name)}</option>`).join("")}</select></div>`;
  const textarea = (id, label, value, placeholder) => `
    <div class="field-group"><label class="field-label" for="design-${id}">${label}</label>
    <textarea class="tool-textarea" id="design-${id}" placeholder="${escapeHtml(placeholder || "")}">${escapeHtml(value || "")}</textarea></div>`;
  const fileInput = (accept, multiple) => `
    <label class="drop-small" for="design-file"><span>↥</span>Choose ${multiple ? "images" : "a local file"}
    <input id="design-file" type="file" accept="${accept}" ${multiple ? "multiple" : ""} hidden></label>`;
  const row = (...parts) => `<div class="field-row">${parts.join("")}</div>`;
  const svgActions = new Set(["svg-viewer", "svg-optimizer", "svg-to-png", "svg-inspector"]);
  const imageActions = new Set(["color-blindness-simulator", "color-extractor", "palette-from-image", "favicon-generator", "sprite-sheet-generator"]);
  const number = (id, label, value, min, max, step) => input(id, label, value, "number", min, max, step);

  function controlsFor(action) {
    switch (action) {
      case "palette-generator":
        return row(colorInput("color", "Base color", "#6757c8"), select("harmony", "Palette style", [
          ["complementary", "Complementary"], ["analogous", "Analogous"], ["triadic", "Triadic"], ["shades", "Shades and tints"]
        ])) + number("count", "Number of colors", 5, 3, 9, 1);
      case "gradient-generator":
        return row(colorInput("color1", "First color", "#7367d8"), colorInput("color2", "Second color", "#67c7b1")) +
          row(select("gradient", "Gradient type", [["linear", "Linear"], ["radial", "Radial"], ["conic", "Conic"]]), number("angle", "Angle (degrees)", 135, 0, 360, 1));
      case "css-shadow":
        return row(number("x", "Horizontal offset (px)", 0, -100, 100, 1), number("y", "Vertical offset (px)", 12, -100, 100, 1)) +
          row(number("blur", "Blur (px)", 28, 0, 200, 1), number("spread", "Spread (px)", 0, -100, 100, 1)) + colorInput("color", "Shadow color", "#263044");
      case "border-radius":
        return row(number("top-left", "Top left (px)", 16, 0, 500, 1), number("top-right", "Top right (px)", 16, 0, 500, 1)) +
          row(number("bottom-right", "Bottom right (px)", 16, 0, 500, 1), number("bottom-left", "Bottom left (px)", 16, 0, 500, 1));
      case "contrast-checker":
        return row(colorInput("foreground", "Text color", "#172033"), colorInput("background", "Background color", "#ffffff")) +
          textarea("sample", "Preview text", "The quick brown fox jumps over the lazy dog.", "Enter sample text");
      case "type-scale":
        return row(number("base", "Base size (px)", 16, 6, 96, 1), input("ratio", "Scale ratio", "1.25", "number", 1.01, 2, 0.01)) +
          row(number("steps-down", "Steps below base", 2, 0, 6, 1), number("steps-up", "Steps above base", 4, 0, 8, 1));
      case "font-pairing":
        return row(select("heading-font", "Heading font", [["Georgia", "Georgia"], ["Arial", "Arial"], ["Trebuchet MS", "Trebuchet MS"], ["Verdana", "Verdana"], ["Times New Roman", "Times New Roman"], ["Courier New", "Courier New"]]),
          select("body-font", "Body font", [["Arial", "Arial"], ["Georgia", "Georgia"], ["Verdana", "Verdana"], ["Trebuchet MS", "Trebuchet MS"], ["Times New Roman", "Times New Roman"], ["Courier New", "Courier New"]]));
      case "font-preview":
        return fileInput(".woff,.woff2,.ttf,.otf,font/woff,font/woff2,font/ttf,font/otf", false) +
          textarea("specimen", "Specimen text", "Sphinx of black quartz, judge my vow. 0123456789", "Type your specimen");
      case "svg-viewer":
      case "svg-optimizer":
      case "svg-to-png":
      case "svg-inspector":
        return fileInput(".svg,image/svg+xml", false) +
          textarea("svg", "SVG markup", '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" rx="14" fill="#7666d6"/><circle cx="60" cy="40" r="20" fill="#fff"/></svg>', "Paste SVG markup") +
          (action === "svg-to-png" ? row(number("width", "Output width (px)", 512, 1, 4096, 1), number("height", "Output height (px)", 512, 1, 4096, 1)) : "");
      case "spacing-calculator":
        return row(number("base", "Base spacing (px)", 8, 1, 128, 1), number("root", "Root font size (px)", 16, 1, 64, 1)) +
          number("steps", "Scale steps", 8, 3, 16, 1);
      case "text-shadow-generator":
        return row(number("x", "Horizontal offset (px)", 2, -40, 40, 1), number("y", "Vertical offset (px)", 3, -40, 40, 1)) +
          row(number("blur", "Blur (px)", 0, 0, 40, 1), colorInput("color", "Shadow color", "#5244a4")) +
          number("layers", "Shadow layers", 1, 1, 12, 1) +
          input("sample", "Preview text", "Make it stand out", "text");
      case "glassmorphism-generator":
        return row(colorInput("color", "Card tint", "#ffffff"), number("opacity", "Tint opacity (%)", 24, 5, 90, 1)) +
          row(number("blur", "Backdrop blur (px)", 16, 0, 40, 1), number("radius", "Corner radius (px)", 18, 0, 80, 1));
      case "neumorphism-generator":
        return row(colorInput("color", "Surface color", "#e7eaf0"), number("distance", "Shadow distance (px)", 10, 2, 40, 1)) +
          row(number("blur", "Shadow blur (px)", 24, 4, 80, 1), number("radius", "Corner radius (px)", 18, 0, 80, 1)) +
          select("mode", "Surface style", [["raised", "Raised"], ["pressed", "Pressed"]]);
      case "neo-brutalism-generator":
        return row(colorInput("color", "Surface color", "#f7d94c"), colorInput("border-color", "Border color", "#172033")) +
          row(number("border", "Border width (px)", 3, 1, 12, 1), number("shadow", "Hard shadow (px)", 6, 0, 24, 1));
      case "css-button-generator":
        return row(colorInput("background", "Button color", "#6252cc"), colorInput("foreground", "Text color", "#ffffff")) +
          row(number("radius", "Corner radius (px)", 10, 0, 50, 1), number("padding", "Padding (px)", 14, 4, 40, 1)) +
          select("style", "Button style", [["solid", "Solid"], ["outline", "Outline"], ["soft", "Soft"], ["brutal", "Neo-brutal"]]);
      case "css-blob-generator":
        return row(number("r1", "Top-left (%)", 62, 20, 90, 1), number("r2", "Top-right (%)", 38, 20, 90, 1)) +
          row(number("r3", "Bottom-right (%)", 65, 20, 90, 1), number("r4", "Bottom-left (%)", 35, 20, 90, 1)) +
          colorInput("color", "Blob color", "#8170d5");
      case "css-noise-generator":
        return row(number("opacity", "Noise opacity (%)", 14, 1, 50, 1), number("size", "Texture size (px)", 180, 32, 800, 1));
      case "clamp-generator":
      case "responsive-font-calculator":
        return row(number("min-size", "Minimum size (px)", 16, 1, 512, 1), number("max-size", "Maximum size (px)", 48, 1, 1024, 1)) +
          row(number("min-viewport", "Minimum viewport (px)", 360, 200, 3000, 1), number("max-viewport", "Maximum viewport (px)", 1440, 201, 5000, 1));
      case "color-blindness-simulator":
        return fileInput("image/*", false) + select("vision", "Vision type", [
          ["normal", "Normal vision"], ["protanopia", "Protanopia"], ["deuteranopia", "Deuteranopia"], ["tritanopia", "Tritanopia"], ["achromatopsia", "Achromatopsia"]
        ]);
      case "background-generator":
        return row(colorInput("color1", "Color one", "#7d6bd5"), colorInput("color2", "Color two", "#a9e3d3")) +
          select("style", "Background style", [["gradient", "Gradient"], ["radial", "Radial glow"], ["mesh", "Mesh"], ["pattern", "Pattern"]]) +
          row(number("width", "Wallpaper width (px)", 1200, 64, 4096, 1), number("height", "Wallpaper height (px)", 800, 64, 4096, 1));
      case "mesh-gradient-generator":
        return row(colorInput("color1", "Color one", "#7a62dc"), colorInput("color2", "Color two", "#77d2b1")) +
          row(colorInput("color3", "Color three", "#f5b27e"), colorInput("color4", "Color four", "#f6d88c"));
      case "pattern-generator":
      case "css-pattern-generator":
        return row(select("pattern", "Pattern", [["dots", "Dots"], ["grid", "Grid"], ["stripes", "Stripes"], ["checks", "Checks"], ["waves", "Waves"]]),
          colorInput("color", "Pattern color", "#6656c7")) +
          row(colorInput("background", "Background color", "#ffffff"), number("size", "Pattern size (px)", 24, 4, 160, 1));
      case "noise-texture-generator":
        return row(number("width", "Width (px)", 512, 16, 2048, 1), number("height", "Height (px)", 512, 16, 2048, 1)) +
          number("strength", "Grain strength (%)", 18, 1, 100, 1);
      case "px-rem-converter":
        return row(number("value", "Value", 16, -100000, 100000, 0.1), number("root", "Root font size (px)", 16, 1, 256, 0.1)) +
          select("unit", "Input unit", [["px", "px"], ["rem", "rem"], ["em", "em"]]);
      case "viewport-calculator":
        return row(number("value", "Viewport unit value", 50, -1000, 1000, 0.1), number("width", "Viewport width (px)", 1440, 1, 10000, 1)) +
          number("height", "Viewport height (px)", 900, 1, 10000, 1) +
          select("unit", "Unit", [["vw", "vw"], ["vh", "vh"], ["vmin", "vmin"], ["vmax", "vmax"]]);
      case "grid-calculator":
        return row(number("value", "Measurement (px)", 37, 0, 100000, 0.1), number("grid", "Grid increment (px)", 8, 1, 1000, 1));
      case "golden-ratio":
        return row(number("value", "Dimension (px)", 800, 1, 100000, 1), number("steps", "Type scale steps", 5, 1, 10, 1));
      case "color-extractor":
      case "palette-from-image":
        return fileInput("image/*", false) + number("count", "Palette colors", 6, 2, 12, 1);
      case "favicon-generator":
        return fileInput("image/*", false) + colorInput("background", "Icon background", "#ffffff") +
          number("size", "Icon size (px)", 128, 16, 512, 1);
      case "text-favicon":
        return row(input("text", "Letter, initials or emoji", "M", "text"), colorInput("background", "Background", "#6757c8")) +
          row(colorInput("foreground", "Text color", "#ffffff"), number("size", "Icon size (px)", 128, 16, 512, 1)) +
          number("radius", "Corner radius (%)", 22, 0, 50, 1);
      case "sprite-sheet-generator":
        return fileInput("image/*", true) + number("columns", "Columns (0 = automatic)", 0, 0, 32, 1) +
          number("tile", "Tile size (px)", 96, 8, 1024, 1);
      case "placeholder-image":
        return row(number("width", "Width (px)", 640, 1, 4096, 1), number("height", "Height (px)", 360, 1, 4096, 1)) +
          row(colorInput("background", "Background", "#e7e9f2"), colorInput("foreground", "Text color", "#51566a")) +
          row(input("label", "Label", "640 × 360", "text"), select("format", "Format", [["png", "PNG"], ["jpeg", "JPG"], ["webp", "WebP"], ["svg", "SVG"]]));
      case "css-formatter":
        return textarea("code", "CSS to format", ".card{color:#172033;background:#fff;padding:16px;border-radius:12px}", "Paste CSS");
      case "css-playground":
        return textarea("code", "CSS", ".demo-card { background: #e8e5fb; color: #24213b; padding: 20px; border-radius: 14px; }", "Try CSS here");
      case "code-to-image":
        return row(select("language", "Code style", [["dark", "Midnight"], ["light", "Paper"], ["purple", "Violet"]]),
          input("title", "Header title", "snippet.js", "text")) +
          textarea("code", "Code", "const design = 'made locally';\nconsole.log(design);", "Paste code");
      case "lorem-ipsum":
        return row(number("count", "Amount", 3, 1, 30, 1), select("unit", "Generate", [["paragraphs", "Paragraphs"], ["sentences", "Sentences"], ["words", "Words"]])) +
          select("start", "Start text", [["standard", "Lorem ipsum"], ["random", "Random words"]]);
      case "aspect-ratio":
        return row(number("width", "Width", 1920, 1, 100000, 1), number("height", "Height", 1080, 1, 100000, 1)) +
          number("target-width", "Scale to width (px)", 1280, 1, 100000, 1);
      case "dpi-calculator":
        return row(number("width", "Width (pixels)", 2400, 1, 100000, 1), number("height", "Height (pixels)", 3000, 1, 100000, 1)) +
          number("dpi", "Resolution (DPI)", 300, 1, 9600, 1);
      default:
        return "";
    }
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    return [0, 2, 4].map((index) => parseInt(clean.slice(index, index + 2), 16));
  }
  function rgbToHex([r, g, b]) {
    return `#${[r, g, b].map((part) => Math.round(Math.max(0, Math.min(255, part))).toString(16).padStart(2, "0")).join("")}`;
  }
  function rgbToHsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), delta = max - min;
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (delta) {
      s = delta / (1 - Math.abs(2 * l - 1));
      if (max === r) h = ((g - b) / delta) % 6;
      else if (max === g) h = (b - r) / delta + 2;
      else h = (r - g) / delta + 4;
      h *= 60;
    }
    return [(h + 360) % 360, s, l];
  }
  function hslToHex(h, s, l) {
    const chroma = (1 - Math.abs(2 * l - 1)) * s;
    const x = chroma * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - chroma / 2;
    const sectors = h < 60 ? [chroma, x, 0] : h < 120 ? [x, chroma, 0] : h < 180 ? [0, chroma, x] :
      h < 240 ? [0, x, chroma] : h < 300 ? [x, 0, chroma] : [chroma, 0, x];
    return rgbToHex(sectors.map((part) => (part + m) * 255));
  }
  function luminance(hex) {
    const channels = hexToRgb(hex).map((value) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }
  function contrastRatio(first, second) {
    const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
    return (values[0] + 0.05) / (values[1] + 0.05);
  }
  function makePattern(name, color, background, size) {
    const line = `${color} 1px, transparent 1px`;
    if (name === "dots") return `radial-gradient(${color} 1.2px, transparent 1.2px) 0 0 / ${size}px ${size}px`;
    if (name === "grid") return `linear-gradient(to right, ${line}) 0 0 / ${size}px ${size}px, linear-gradient(to bottom, ${line}) 0 0 / ${size}px ${size}px`;
    if (name === "stripes") return `repeating-linear-gradient(45deg, ${color} 0 ${Math.max(1, size / 10)}px, transparent ${Math.max(1, size / 10)}px ${size}px)`;
    if (name === "checks") return `conic-gradient(${color} 25%, ${background} 0 50%, ${color} 0 75%, ${background} 0) 0 0 / ${size}px ${size}px`;
    return `repeating-radial-gradient(ellipse at 50% 100%, transparent 0 ${size / 3}px, ${color} ${size / 3 + 1}px ${size / 3 + 2}px, transparent ${size / 3 + 3}px ${size}px)`;
  }

  function parseSafeSvg(source) {
    if (source.length > 10 * 1024 * 1024) throw new Error("SVG files must be 10 MB or smaller.");
    const documentNode = new DOMParser().parseFromString(source, "image/svg+xml");
    const root = documentNode.documentElement;
    if (root.localName !== "svg" || documentNode.querySelector("parsererror")) throw new Error("Enter valid SVG markup.");
    const removed = documentNode.querySelectorAll("script,foreignObject,iframe,object,embed,metadata");
    const removedCount = removed.length;
    removed.forEach((node) => node.remove());
    documentNode.querySelectorAll("*").forEach((node) => {
      [...node.attributes].forEach((attribute) => {
        const name = attribute.name.toLowerCase();
        const value = attribute.value.trim();
        if (name.startsWith("on") || ((name === "href" || name.endsWith(":href")) && value && !value.startsWith("#"))) {
          node.removeAttribute(attribute.name);
        } else if (name === "style" && /url\s*\(|@import|expression\s*\(/i.test(value)) {
          node.removeAttribute(attribute.name);
        }
      });
    });
    documentNode.querySelectorAll("style").forEach((node) => {
      if (/@import|url\s*\(|expression\s*\(/i.test(node.textContent)) node.remove();
    });
    return { svg: new XMLSerializer().serializeToString(root), removed: removedCount, root };
  }

  function blobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  window.openDesignTool = function (tool, initialFile) {
    const action = tool.action;
    const dialogBody = document.getElementById("dialogBody");
    dialogBody.innerHTML = `<p class="tool-intro">${escapeHtml(tool.description)} Your content stays in this browser.</p>${controlsFor(action)}
      <div class="design-preview" id="design-preview" aria-live="polite"></div>
      <div class="tool-actions"><button class="action-button primary" id="design-copy">Copy output</button><button class="action-button" id="design-download">Download</button></div>
      <pre class="output-box" id="design-output" aria-live="polite"></pre>`;
    const preview = document.getElementById("design-preview");
    const output = document.getElementById("design-output");
    const copyButton = document.getElementById("design-copy");
    const downloadButton = document.getElementById("design-download");
    const state = { images: [], objectUrls: [], previewUrl: "", fontName: "", fontFace: null, blob: null, renderSequence: 0, extension: "css", mime: "text/css" };
    const value = (name) => {
      const element = document.getElementById(`design-${name}`);
      return element ? element.value : "";
    };
    const numeric = (name, fallback) => {
      const element = document.getElementById(`design-${name}`);
      if (!element) return fallback;
      const parsed = Number(element.value);
      if (!element.value.trim() || !Number.isFinite(parsed) || !element.checkValidity()) {
        const label = element.closest(".field-group").querySelector(".field-label").textContent;
        throw new Error(`${label} must be within its allowed range.`);
      }
      return parsed;
    };
    const setOutput = (text, extension, mime) => {
      output.classList.remove("error");
      output.textContent = text;
      state.extension = extension || "css";
      state.mime = mime || "text/css";
      state.blob = null;
    };
    const setError = (error) => {
      output.classList.add("error");
      output.textContent = error instanceof Error ? error.message : String(error);
      state.blob = null;
    };
    const previewText = (text, styles) => {
      preview.replaceChildren();
      preview.style.cssText = "";
      preview.textContent = text;
      Object.assign(preview.style, styles || {});
    };
    const previewImage = (source, alt) => {
      preview.replaceChildren();
      preview.style.cssText = "";
      const image = new Image();
      image.alt = alt || "Local preview";
      image.src = source;
      preview.append(image);
    };
    const getSvg = () => parseSafeSvg(value("svg"));
    const loadImages = async (files) => {
      if (files.length > 100) throw new Error("Choose 100 images or fewer at a time.");
      if (files.some((file) => file.size > 50 * 1024 * 1024)) throw new Error("Each image must be 50 MB or smaller.");
      state.objectUrls.forEach((url) => URL.revokeObjectURL(url));
      state.objectUrls = [];
      state.images = await Promise.all(files.map((file) => new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        state.objectUrls.push(url);
        const image = new Image();
        image.onload = () => image.naturalWidth * image.naturalHeight > 100000000
          ? reject(new Error(`${file.name} is too large to process in this browser.`))
          : resolve({ image, file });
        image.onerror = () => reject(new Error(`${file.name} could not be opened as an image.`));
        image.src = url;
      })));
    };
    const renderPalette = (colors, prefix) => {
      preview.replaceChildren();
      preview.style.cssText = "";
      const swatches = document.createElement("div");
      swatches.className = "design-swatches";
      colors.forEach((color, index) => {
        const swatch = document.createElement("span");
        swatch.style.backgroundColor = color;
        if (luminance(color) < 0.35) swatch.style.color = "#fff";
        swatch.textContent = color.toUpperCase();
        swatches.append(swatch);
      });
      preview.append(swatches);
      setOutput(colors.map((color, index) => `${prefix || "--color"}-${index + 1}: ${color};`).join("\n"));
    };
    const renderSvg = () => {
      const sequence = state.renderSequence;
      const safe = getSvg();
      const elements = safe.root.querySelectorAll("*").length + 1;
      if (state.previewUrl) {
        URL.revokeObjectURL(state.previewUrl);
        state.objectUrls = state.objectUrls.filter((url) => url !== state.previewUrl);
      }
      const blob = new Blob([safe.svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);
      state.previewUrl = url;
      state.objectUrls.push(url);
      previewImage(url, "Sanitized SVG preview");
      if (action === "svg-inspector") {
        const viewBox = safe.root.getAttribute("viewBox") || "not specified";
        setOutput(`Dimensions: ${safe.root.getAttribute("width") || "auto"} × ${safe.root.getAttribute("height") || "auto"}\nviewBox: ${viewBox}\nElements: ${elements}\nUnsafe elements removed: ${safe.removed}`, "txt", "text/plain");
      } else if (action === "svg-optimizer") {
        safe.root.querySelectorAll("*").forEach((node) => {
          [...node.attributes].forEach((attribute) => {
            if (/^(inkscape|sodipodi):/i.test(attribute.name)) node.removeAttribute(attribute.name);
          });
        });
        const optimized = new XMLSerializer().serializeToString(safe.root)
          .replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim();
        setOutput(optimized, "svg", "image/svg+xml");
      } else if (action === "svg-to-png") {
        setOutput("Rendering SVG to PNG…", "png", "image/png");
        const image = new Image();
        image.onload = () => {
          if (sequence !== state.renderSequence) return;
          try {
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, numeric("width", 512));
            canvas.height = Math.max(1, numeric("height", 512));
            if (canvas.width > 4096 || canvas.height > 4096) throw new Error("Image dimensions must be 4096 px or smaller.");
            const context = canvas.getContext("2d");
            if (!context) throw new Error("Canvas rendering is unavailable in this browser.");
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            canvas.toBlob((result) => {
              if (!result) { setError("Couldn't render the SVG as PNG."); return; }
              state.blob = result;
              state.extension = "png";
              state.mime = "image/png";
              preview.replaceChildren(canvas);
              setOutput(`PNG ready: ${canvas.width} × ${canvas.height} pixels.`, "png", "image/png");
              state.blob = result;
            }, "image/png");
          } catch (error) { setError(error); }
        };
        image.onerror = () => setError("The SVG couldn't be rasterized by this browser.");
        image.src = url;
      } else {
        setOutput(`SVG parsed and sanitized for preview.\nElements: ${elements}\nUnsafe elements removed: ${safe.removed}`, "txt", "text/plain");
      }
    };
    const render = () => {
      state.renderSequence++;
      state.blob = null;
      output.classList.remove("error");
      try {
        const color = (name, fallback) => /^#[0-9a-f]{6}$/i.test(value(name)) ? value(name) : fallback;
        const first = color("color", "#6757c8");
        const second = color("background", "#ffffff");
        let css = "";
        switch (action) {
          case "palette-generator": {
            const [hue, saturation, lightness] = rgbToHsl(hexToRgb(first));
            const mode = value("harmony") || "complementary";
            const count = numeric("count", 5);
            const offsets = mode === "analogous" ? [-50, -25, 0, 25, 50] : mode === "triadic" ? [0, 120, 240, 0, 120] :
              mode === "shades" ? Array.from({ length: count }, (_, index) => 0) : [0, 180, 0, 180, 0, 180, 0, 180, 0];
            const colors = Array.from({ length: count }, (_, index) => {
              const variation = index / Math.max(1, count - 1);
              const generatedHue = mode === "analogous"
                ? (hue - 60 + variation * 120 + 360) % 360
                : (hue + offsets[index % offsets.length] + 360) % 360;
              const generatedLightness = mode === "shades"
                ? Math.max(0.12, Math.min(0.88, 0.18 + variation * 0.72))
                : Math.max(0.2, Math.min(0.82, lightness + (variation - 0.5) * 0.4));
              return hslToHex(generatedHue, saturation, generatedLightness);
            });
            renderPalette(colors, "--palette");
            preview.style.border = "0";
            return;
          }
          case "gradient-generator": {
            const c1 = color("color1", "#7367d8"), c2 = color("color2", "#67c7b1");
            const kind = value("gradient"), angle = numeric("angle", 135);
            css = kind === "radial" ? `background: radial-gradient(circle, ${c1}, ${c2});`
              : kind === "conic" ? `background: conic-gradient(from ${angle}deg, ${c1}, ${c2});`
                : `background: linear-gradient(${angle}deg, ${c1}, ${c2});`;
            previewText("Gradient preview", { background: css.slice("background: ".length, -1), color: "#172033" });
            break;
          }
          case "css-shadow": {
            const x = numeric("x", 0), y = numeric("y", 12), blur = numeric("blur", 28), spread = numeric("spread", 0), shadowColor = color("color", "#263044");
            css = `box-shadow: ${x}px ${y}px ${blur}px ${spread}px ${shadowColor}55, 0 ${y * 2}px ${blur * 1.6}px ${shadowColor}22;`;
            previewText("Shadow preview", { width: "72%", minHeight: "70px", borderRadius: "14px", background: "#fff", boxShadow: css.slice("box-shadow: ".length, -1) });
            break;
          }
          case "border-radius": {
            const corners = ["top-left", "top-right", "bottom-right", "bottom-left"].map((id) => `${numeric(id, 16)}px`);
            css = `border-radius: ${corners.join(" ")};`;
            previewText("Radius preview", { width: "70%", minHeight: "78px", background: "#7969d2", borderRadius: corners.join(" ") });
            break;
          }
          case "contrast-checker": {
            const foreground = color("foreground", "#172033"), background = color("background", "#ffffff");
            const ratio = contrastRatio(foreground, background);
            const status = (threshold) => ratio >= threshold ? "Pass" : "Fail";
            css = `Contrast ratio: ${ratio.toFixed(2)}:1\nWCAG AA normal text (4.5:1): ${status(4.5)}\nWCAG AA large text (3:1): ${status(3)}\nWCAG AAA normal text (7:1): ${status(7)}\nWCAG AAA large text (4.5:1): ${status(4.5)}`;
            previewText(value("sample") || "Preview text", { color: foreground, backgroundColor: background, minHeight: "90px", fontSize: "18px", fontWeight: "600" });
            setOutput(css, "txt", "text/plain");
            return;
          }
          case "type-scale": {
            const base = numeric("base", 16), ratio = numeric("ratio", 1.25);
            if (ratio <= 1 || ratio > 3) throw new Error("Scale ratio must be greater than 1 and no more than 3.");
            const down = numeric("steps-down", 2), up = numeric("steps-up", 4);
            css = `:root {\n${Array.from({ length: down + up + 1 }, (_, index) => {
              const step = index - down, size = base * ratio ** step;
              return `  --text-${step >= 0 ? "+" : ""}${step}: ${size.toFixed(2)}px;`;
            }).join("\n")}\n}`;
            previewText("Type scale preview", { fontSize: `${base}px`, fontWeight: "700" });
            break;
          }
          case "font-pairing": {
            const heading = value("heading-font") || "Georgia", body = value("body-font") || "Arial";
            css = `:root { --font-heading: "${heading}", serif; --font-body: "${body}", sans-serif; }`;
            preview.replaceChildren();
            const headingNode = document.createElement("strong");
            headingNode.textContent = "Thoughtful type makes ideas clear.";
            headingNode.style.cssText = `display:block;font:700 22px "${heading}",serif;margin-bottom:8px`;
            const bodyNode = document.createElement("span");
            bodyNode.textContent = "This sample helps you compare a display face with comfortable body text.";
            bodyNode.style.cssText = `font:14px/1.5 "${body}",sans-serif`;
            preview.append(headingNode, bodyNode);
            break;
          }
          case "font-preview":
            previewText(value("specimen") || "The quick brown fox", { fontSize: "24px", fontFamily: state.fontName ? `"${state.fontName}"` : "Georgia, serif" });
            css = state.fontName ? `font-family: "${state.fontName}";` : "Choose a local font file to preview it.";
            break;
          case "svg-viewer":
          case "svg-optimizer":
          case "svg-to-png":
          case "svg-inspector":
            renderSvg();
            return;
          case "spacing-calculator": {
            const base = numeric("base", 8), root = numeric("root", 16), steps = numeric("steps", 8);
            css = `:root {\n${Array.from({ length: steps }, (_, index) =>
              `  --space-${index + 1}: ${(base * (index + 1)).toFixed(2)}px; /* ${(base * (index + 1) / root).toFixed(3)}rem */`
            ).join("\n")}\n}`;
            previewText(`Base ${base}px = ${(base / root).toFixed(3)}rem`, { fontSize: "18px", fontWeight: "700" });
            break;
          }
          case "text-shadow-generator": {
            const x = numeric("x", 2), y = numeric("y", 3), colorValue = color("color", "#5244a4");
            const shadows = Array.from({ length: numeric("layers", 1) }, (_, index) =>
              `${x * (index + 1)}px ${y * (index + 1)}px ${numeric("blur", 0)}px ${colorValue}`
            );
            css = `text-shadow: ${shadows.join(", ")};`;
            previewText(value("sample") || "Make it stand out", { fontSize: "25px", fontWeight: "800", color: "#263044", textShadow: shadows.join(", ") });
            break;
          }
          case "glassmorphism-generator": {
            const tint = color("color", "#ffffff"), opacity = numeric("opacity", 24) / 100;
            const rgb = hexToRgb(tint);
            css = `background: rgba(${rgb.join(", ")}, ${opacity});\nbackdrop-filter: blur(${numeric("blur", 16)}px);\nborder: 1px solid rgba(255,255,255,.35);\nborder-radius: ${numeric("radius", 18)}px;`;
            previewText("Frosted glass", { width: "72%", minHeight: "72px", color: "#263044", background: `rgba(${rgb.join(",")},${opacity})`, backdropFilter: `blur(${numeric("blur", 16)}px)`, border: "1px solid #ffffff99", borderRadius: `${numeric("radius", 18)}px`, boxShadow: "0 8px 24px #17203322" });
            break;
          }
          case "neumorphism-generator": {
            const surface = color("color", "#e7eaf0"), distance = numeric("distance", 10), blur = numeric("blur", 24);
            const dark = `-${distance}px -${distance}px ${blur}px #ffffff`, light = `${distance}px ${distance}px ${blur}px #b8bdc7`;
            const pressed = value("mode") === "pressed";
            css = `background: ${surface};\nborder-radius: ${numeric("radius", 18)}px;\nbox-shadow: ${pressed ? `inset ${light}, inset ${dark}` : `${light}, ${dark}`};`;
            previewText(pressed ? "Pressed surface" : "Raised surface", { width: "70%", minHeight: "70px", background: surface, borderRadius: `${numeric("radius", 18)}px`, boxShadow: pressed ? `inset ${light}, inset ${dark}` : `${light}, ${dark}` });
            break;
          }
          case "neo-brutalism-generator": {
            const surface = color("color", "#f7d94c"), border = color("border-color", "#172033"), width = numeric("border", 3), shadow = numeric("shadow", 6);
            css = `border: ${width}px solid ${border};\nbox-shadow: ${shadow}px ${shadow}px 0 ${border};\nbackground: ${surface};`;
            previewText("Tactile card", { width: "70%", minHeight: "72px", background: surface, border: `${width}px solid ${border}`, boxShadow: `${shadow}px ${shadow}px 0 ${border}`, fontWeight: "800" });
            break;
          }
          case "css-button-generator": {
            const background = color("background", "#6252cc"), foreground = color("foreground", "#ffffff"), radius = numeric("radius", 10), padding = numeric("padding", 14);
            const mode = value("style");
            const declarations = mode === "outline" ? `color: ${background};\nbackground: transparent;\nborder: 2px solid ${background};`
              : mode === "soft" ? `color: ${background};\nbackground: ${background}22;\nborder: 0;`
                : `color: ${foreground};\nbackground: ${background};\nborder: ${mode === "brutal" ? "2px solid #172033" : "0"};`;
            const buttonStyles = `${declarations}\npadding: ${padding}px ${padding * 1.7}px;\nborder-radius: ${mode === "brutal" ? 0 : radius}px;`;
            css = `.button {\n${buttonStyles.split("\n").map((line) => `  ${line}`).join("\n")}\n}\n.button:hover { filter: brightness(1.05); transform: translateY(-1px); }`;
            preview.replaceChildren();
            const button = document.createElement("button");
            button.className = "action-button";
            button.textContent = "Preview button";
            button.style.cssText = buttonStyles.replace(/\n/g, ";");
            button.style.cursor = "default";
            preview.append(button);
            break;
          }
          case "css-blob-generator": {
            const values = ["r1", "r2", "r3", "r4"].map((id) => numeric(id, 50));
            css = `border-radius: ${values.join("% ")}% / ${[48, 57, 43, 52].join("% ")}%;`;
            previewText("", { width: "78px", height: "78px", minHeight: "78px", background: color("color", "#8170d5"), borderRadius: css.slice("border-radius: ".length, -1) });
            break;
          }
          case "css-noise-generator": {
            const opacity = numeric("opacity", 14) / 100, size = numeric("size", 180);
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${opacity}"/></svg>`;
            const url = `data:image/svg+xml,${encodeURIComponent(svg)}`;
            css = `background-image: url("${url}");\nbackground-size: ${size}px ${size}px;`;
            previewText("Noise texture", { backgroundImage: `url("${url}")`, backgroundColor: "#e9e9ef", backgroundSize: `${size}px ${size}px` });
            break;
          }
          case "clamp-generator":
          case "responsive-font-calculator": {
            const min = numeric("min-size", 16), max = numeric("max-size", 48);
            const minView = numeric("min-viewport", 360), maxView = numeric("max-viewport", 1440);
            if (max <= min || maxView <= minView) throw new Error("Maximum size and viewport must be greater than their minimums.");
            const slope = (max - min) / (maxView - minView) * 100;
            const intercept = min - slope * minView / 100;
            const expression = `clamp(${min}px, ${intercept.toFixed(3)}px + ${slope.toFixed(3)}vw, ${max}px)`;
            css = `font-size: ${expression};`;
            previewText("Fluid type preview", { fontSize: expression, fontWeight: "700" });
            break;
          }
          case "color-blindness-simulator":
            if (!state.images.length) throw new Error("Choose a local image to simulate.");
            renderVisionPreview();
            return;
          case "background-generator": {
            const c1 = color("color1", "#7d6bd5"), c2 = color("color2", "#a9e3d3"), style = value("style");
            const pattern = makePattern("dots", c1, c2, 28);
            const background = style === "radial" ? `radial-gradient(circle at 30% 30%, ${c1}, ${c2})`
              : style === "mesh" ? `radial-gradient(at 20% 20%, ${c1}, transparent 55%), radial-gradient(at 80% 75%, ${c2}, transparent 55%), #f5f4fb`
                : style === "pattern" ? `${pattern}, ${c2}` : `linear-gradient(135deg, ${c1}, ${c2})`;
            css = `background: ${background};`;
            previewText("Wallpaper preview", { background, color: "#172033" });
            renderBackgroundImage(css, style, c1, c2);
            return;
          }
          case "mesh-gradient-generator": {
            const colors = ["color1", "color2", "color3", "color4"].map((id, index) => color(id, ["#7a62dc", "#77d2b1", "#f5b27e", "#f6d88c"][index]));
            css = `background-color: ${colors[0]};\nbackground-image: radial-gradient(at 20% 20%, ${colors[0]} 0, transparent 55%), radial-gradient(at 80% 20%, ${colors[1]} 0, transparent 55%), radial-gradient(at 20% 80%, ${colors[2]} 0, transparent 55%), radial-gradient(at 80% 80%, ${colors[3]} 0, transparent 55%);`;
            previewText("Mesh gradient", { backgroundColor: colors[0], backgroundImage: `radial-gradient(at 20% 20%, ${colors[0]} 0, transparent 55%),radial-gradient(at 80% 20%, ${colors[1]} 0, transparent 55%),radial-gradient(at 20% 80%, ${colors[2]} 0, transparent 55%),radial-gradient(at 80% 80%, ${colors[3]} 0, transparent 55%)` });
            break;
          }
          case "pattern-generator":
          case "css-pattern-generator": {
            const foreground = color("color", "#6656c7"), background = color("background", "#ffffff"), size = numeric("size", 24);
            const pattern = makePattern(value("pattern") || "dots", foreground, background, size);
            css = `background-color: ${background};\nbackground-image: ${pattern};`;
            previewText("Pattern preview", { backgroundColor: background, backgroundImage: pattern });
            break;
          }
          case "noise-texture-generator":
            renderNoiseTexture();
            return;
          case "px-rem-converter": {
            const amount = numeric("value", 16), root = numeric("root", 16), unit = value("unit");
            const px = unit === "px" ? amount : amount * root;
            css = `${px.toFixed(3)}px = ${(px / root).toFixed(4)}rem = ${(px / root).toFixed(4)}em`;
            setOutput(css, "txt", "text/plain");
            previewText(css);
            return;
          }
          case "viewport-calculator": {
            const unit = value("unit"), amount = numeric("value", 50);
            const width = numeric("width", 1440), height = numeric("height", 900);
            const dimension = unit === "vw" ? width : unit === "vh" ? height : unit === "vmin" ? Math.min(width, height) : Math.max(width, height);
            css = `${amount}${unit} = ${(amount * dimension / 100).toFixed(2)}px at a ${width} × ${height}px viewport`;
            setOutput(css, "txt", "text/plain");
            previewText(css);
            return;
          }
          case "grid-calculator": {
            const amount = numeric("value", 37), grid = numeric("grid", 8);
            const down = Math.floor(amount / grid) * grid, nearest = Math.round(amount / grid) * grid, up = Math.ceil(amount / grid) * grid;
            css = `Below: ${down}px\nNearest: ${nearest}px\nAbove: ${up}px\nCSS token: ${nearest / 16}rem (at 16px root)`;
            setOutput(css, "txt", "text/plain");
            previewText(`${amount}px → ${nearest}px`);
            return;
          }
          case "golden-ratio": {
            const size = numeric("value", 800), phi = (1 + Math.sqrt(5)) / 2;
            css = `Large section: ${(size / phi).toFixed(2)}px\nSmall section: ${(size - size / phi).toFixed(2)}px\nGolden ratio: ${phi.toFixed(6)}\nType scale: ${Array.from({ length: numeric("steps", 5) }, (_, index) => `${(16 * phi ** index).toFixed(2)}px`).join(", ")}`;
            setOutput(css, "txt", "text/plain");
            previewText(`φ = ${phi.toFixed(3)}`);
            return;
          }
          case "color-extractor":
          case "palette-from-image":
            renderImagePalette();
            return;
          case "favicon-generator":
            renderFavicon();
            return;
          case "text-favicon":
            renderTextFavicon();
            return;
          case "sprite-sheet-generator":
            renderSpriteSheet();
            return;
          case "placeholder-image":
            renderPlaceholder();
            return;
          case "css-formatter": {
            const source = value("code");
            css = formatCss(source);
            setOutput(css, "css", "text/css");
            previewText("Formatted CSS", { fontFamily: "Consolas, monospace", fontSize: "12px" });
            return;
          }
          case "css-playground":
            renderCssPlayground();
            return;
          case "code-to-image":
            renderCodeImage();
            return;
          case "lorem-ipsum":
            css = makeLorem(numeric("count", 3), value("unit"), value("start"));
            setOutput(css, "txt", "text/plain");
            previewText(css.slice(0, 160));
            return;
          case "aspect-ratio": {
            const width = numeric("width", 1920), height = numeric("height", 1080), target = numeric("target-width", 1280);
            let a = Math.round(width), b = Math.round(height);
            while (b) [a, b] = [b, a % b];
            const gcd = Math.max(a, 1);
            css = `Aspect ratio: ${width / gcd}:${height / gcd}\nScaled dimensions: ${target} × ${(target * height / width).toFixed(2)}px`;
            setOutput(css, "txt", "text/plain");
            previewText(`${width / gcd}:${height / gcd}`);
            return;
          }
          case "dpi-calculator": {
            const width = numeric("width", 2400), height = numeric("height", 3000), dpi = numeric("dpi", 300);
            css = `Print size: ${(width / dpi).toFixed(2)} × ${(height / dpi).toFixed(2)} inches\nAt 96 DPI: ${(width / 96).toFixed(2)} × ${(height / 96).toFixed(2)} inches\nResolution: ${dpi} DPI`;
            setOutput(css, "txt", "text/plain");
            previewText(`${(width / dpi).toFixed(2)}″ × ${(height / dpi).toFixed(2)}″`);
            return;
          }
          default:
            throw new Error("This design tool is not configured yet.");
        }
        setOutput(css);
      } catch (error) {
        setError(error);
      }
    };
    const renderVisionPreview = () => {
      const { image } = state.images[0];
      const scale = Math.min(1, 1200 / image.naturalWidth, 1200 / image.naturalHeight);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) throw new Error("Canvas processing is unavailable in this browser.");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      const matrices = {
        protanopia: [0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758],
        deuteranopia: [0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7],
        tritanopia: [0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525],
        achromatopsia: [0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722, 0.2126, 0.7152, 0.0722]
      };
      const matrix = matrices[value("vision")];
      if (matrix) {
        for (let index = 0; index < imageData.data.length; index += 4) {
          const red = imageData.data[index], green = imageData.data[index + 1], blue = imageData.data[index + 2];
          imageData.data[index] = matrix[0] * red + matrix[1] * green + matrix[2] * blue;
          imageData.data[index + 1] = matrix[3] * red + matrix[4] * green + matrix[5] * blue;
          imageData.data[index + 2] = matrix[6] * red + matrix[7] * green + matrix[8] * blue;
        }
        context.putImageData(imageData, 0, 0);
      }
      preview.replaceChildren(canvas);
      const sequence = state.renderSequence;
      canvas.toBlob((blob) => {
        if (sequence !== state.renderSequence) return;
        if (!blob) { setError("Couldn't create the simulated image."); return; }
        state.blob = blob;
        state.extension = "png";
        state.mime = "image/png";
      }, "image/png");
      setOutput(`${value("vision")} preview · ${canvas.width} × ${canvas.height}px`, "png", "image/png");
    };
    const renderImagePalette = () => {
      if (!state.images.length) throw new Error("Choose a local image to extract its colors.");
      const { image } = state.images[0];
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 180 / image.naturalWidth, 180 / image.naturalHeight);
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) throw new Error("Canvas processing is unavailable in this browser.");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const buckets = new Map();
      for (let index = 0; index < pixels.length; index += 4) {
        if (pixels[index + 3] < 80) continue;
        const key = [pixels[index], pixels[index + 1], pixels[index + 2]].map((channel) => Math.round(channel / 32) * 32).join(",");
        buckets.set(key, (buckets.get(key) || 0) + 1);
      }
      const colors = [...buckets.entries()].sort((a, b) => b[1] - a[1]).slice(0, numeric("count", 6)).map(([key]) => rgbToHex(key.split(",").map(Number)));
      if (!colors.length) throw new Error("No visible colors could be sampled from this image.");
      renderPalette(colors, "--image-color");
      preview.style.border = "0";
      preview.setAttribute("aria-label", "Extracted image color palette");
      output.textContent += `\nSampled from ${image.naturalWidth} × ${image.naturalHeight}px image.`;
    };
    const renderFavicon = () => {
      if (!state.images.length) throw new Error("Choose a local logo image first.");
      const { image } = state.images[0];
      const size = numeric("size", 128);
      if (size > 512) throw new Error("Favicon size must be 512 px or smaller.");
      const canvas = document.createElement("canvas");
      canvas.width = size; canvas.height = size;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");
      const background = value("background") || "#ffffff";
      const drawIcon = (target, iconSize) => {
        const targetContext = target.getContext("2d");
        if (!targetContext) throw new Error("Canvas rendering is unavailable in this browser.");
        targetContext.fillStyle = background;
        targetContext.fillRect(0, 0, iconSize, iconSize);
        const scale = Math.min(iconSize * 0.82 / image.naturalWidth, iconSize * 0.82 / image.naturalHeight);
        const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
        targetContext.drawImage(image, (iconSize - width) / 2, (iconSize - height) / 2, width, height);
      };
      drawIcon(canvas, size);
      preview.replaceChildren(canvas);
      setOutput(`Favicon pack ready to download as a ZIP: 16, 32, 48, 180, 192 and 512 px PNG icons, plus a web manifest.`, "zip", "application/zip");
      const sequence = state.renderSequence;
      if (!window.JSZip) throw new Error("The ZIP library could not load. Check your connection and reload the page.");
      const zip = new window.JSZip();
      const sizes = [16, 32, 48, 180, 192, 512];
      Promise.all(sizes.map((iconSize) => new Promise((resolve, reject) => {
        const iconCanvas = document.createElement("canvas");
        iconCanvas.width = iconSize; iconCanvas.height = iconSize;
        try { drawIcon(iconCanvas, iconSize); }
        catch (error) { reject(error); return; }
        iconCanvas.toBlob((blob) => blob ? resolve([iconSize, blob]) : reject(new Error("Couldn't render a favicon size.")), "image/png");
      }))).then(async (icons) => {
        if (sequence !== state.renderSequence) return;
        icons.forEach(([iconSize, blob]) => zip.file(`favicon-${iconSize}.png`, blob));
        zip.file("site.webmanifest", JSON.stringify({
          name: "Web app", short_name: "App", icons: [
            { src: "favicon-192.png", sizes: "192x192", type: "image/png" },
            { src: "favicon-512.png", sizes: "512x512", type: "image/png" }
          ], display: "standalone"
        }, null, 2));
        zip.file("favicon-links.html", '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">\n<link rel="apple-touch-icon" href="/favicon-180.png">\n<link rel="manifest" href="/site.webmanifest">');
        const blob = await zip.generateAsync({ type: "blob" });
        if (sequence === state.renderSequence) state.blob = blob;
      }).catch(setError);
    };
    const renderTextFavicon = () => {
      const size = numeric("size", 128), label = value("text").trim() || "M";
      const background = value("background") || "#6757c8", foreground = value("foreground") || "#ffffff";
      const canvas = document.createElement("canvas");
      canvas.width = size; canvas.height = size;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");
      const radius = size * numeric("radius", 22) / 100;
      context.fillStyle = background;
      context.beginPath();
      context.roundRect(0, 0, size, size, radius);
      context.fill();
      context.fillStyle = foreground;
      context.textAlign = "center"; context.textBaseline = "middle";
      context.font = `700 ${Math.round(size * (label.length > 2 ? 0.38 : 0.56))}px system-ui, sans-serif`;
      context.fillText(label.slice(0, 4), size / 2, size / 2, size * 0.82);
      preview.replaceChildren(canvas);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="${background}"/><text x="50%" y="50%" fill="${foreground}" font-family="system-ui,sans-serif" font-size="${Math.round(size * 0.56)}" font-weight="700" text-anchor="middle" dominant-baseline="central">${escapeHtml(label.slice(0, 4))}</text></svg>`;
      setOutput(svg, "svg", "image/svg+xml");
    };
    const renderSpriteSheet = () => {
      if (!state.images.length) throw new Error("Choose one or more local images first.");
      const tile = numeric("tile", 96);
      if (tile > 1024) throw new Error("Tile size must be 1024 px or smaller.");
      const columns = numeric("columns", 0) || Math.ceil(Math.sqrt(state.images.length));
      const rows = Math.ceil(state.images.length / columns);
      const canvas = document.createElement("canvas");
      canvas.width = columns * tile; canvas.height = rows * tile;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");
      state.images.forEach(({ image }, index) => {
        const x = (index % columns) * tile, y = Math.floor(index / columns) * tile;
        const scale = Math.min(tile / image.naturalWidth, tile / image.naturalHeight);
        const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
        context.drawImage(image, x + (tile - width) / 2, y + (tile - height) / 2, width, height);
      });
      preview.replaceChildren(canvas);
      const sequence = state.renderSequence;
      canvas.toBlob((blob) => {
        if (sequence !== state.renderSequence) return;
        if (!blob) { setError("Couldn't create the sprite sheet."); return; }
        state.blob = blob; state.extension = "png"; state.mime = "image/png";
      }, "image/png");
      setOutput(`Sprite sheet: ${columns} columns × ${rows} rows · ${canvas.width} × ${canvas.height}px\n\n.sprite { width: ${tile}px; height: ${tile}px; background-image: url("sprite-sheet.png"); }`, "png", "image/png");
      const frames = state.images.map(({ file }, index) => ({
        name: file.name,
        x: (index % columns) * tile,
        y: Math.floor(index / columns) * tile,
        width: tile,
        height: tile
      }));
      output.textContent += `\n\nFrame map JSON:\n${JSON.stringify(frames, null, 2)}`;
    };
    const renderPlaceholder = () => {
      const width = numeric("width", 640), height = numeric("height", 360);
      if (width > 4096 || height > 4096) throw new Error("Image dimensions must be 4096 px or smaller.");
      const background = value("background") || "#e7e9f2", foreground = value("foreground") || "#51566a";
      const label = value("label") || `${width} × ${height}`;
      const format = value("format") || "png";
      if (format === "svg") {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="${background}"/><text x="50%" y="50%" fill="${foreground}" font-family="sans-serif" font-size="${Math.max(14, Math.min(width, height) / 14)}" text-anchor="middle" dominant-baseline="central">${escapeHtml(label)}</text></svg>`;
        previewText(label, { backgroundColor: background, color: foreground, aspectRatio: `${width} / ${height}` });
        setOutput(svg, "svg", "image/svg+xml");
        return;
      }
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");
      context.fillStyle = background; context.fillRect(0, 0, width, height);
      context.fillStyle = foreground; context.font = `${Math.max(14, Math.min(width, height) / 14)}px system-ui,sans-serif`;
      context.textAlign = "center"; context.textBaseline = "middle"; context.fillText(label, width / 2, height / 2, width * 0.9);
      preview.replaceChildren(canvas);
      const mime = format === "jpeg" ? "image/jpeg" : `image/${format}`;
      const sequence = state.renderSequence;
      canvas.toBlob((blob) => {
        if (sequence !== state.renderSequence) return;
        if (!blob) { setError(`This browser couldn't create ${format.toUpperCase()}.`); return; }
        state.blob = blob; state.extension = format === "jpeg" ? "jpg" : format; state.mime = mime;
      }, mime, 0.92);
      setOutput(`${format.toUpperCase()} placeholder · ${width} × ${height}px`, format === "jpeg" ? "jpg" : format, mime);
    };
    const renderNoiseTexture = () => {
      const width = numeric("width", 512), height = numeric("height", 512), strength = numeric("strength", 18);
      if (width > 2048 || height > 2048) throw new Error("Texture dimensions must be 2048 px or smaller.");
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");
      const data = context.createImageData(width, height);
      for (let index = 0; index < data.data.length; index += 4) {
        const shade = Math.round(128 + (Math.random() - 0.5) * 255 * strength / 100);
        data.data[index] = shade; data.data[index + 1] = shade; data.data[index + 2] = shade; data.data[index + 3] = 255;
      }
      context.putImageData(data, 0, 0);
      preview.replaceChildren(canvas);
      const sequence = state.renderSequence;
      canvas.toBlob((blob) => {
        if (sequence !== state.renderSequence) return;
        if (!blob) { setError("Couldn't create the noise texture."); return; }
        state.blob = blob; state.extension = "png"; state.mime = "image/png";
      }, "image/png");
      setOutput(`Grain texture · ${width} × ${height}px · ${strength}% strength`, "png", "image/png");
    };
    const renderCodeImage = () => {
      const code = value("code");
      if (!code.trim()) throw new Error("Enter some code to create an image.");
      const themes = { dark: ["#111827", "#e5e7eb"], light: ["#f8fafc", "#172033"], purple: ["#211a3d", "#f0eafe"] };
      const [background, foreground] = themes[value("language")] || themes.dark;
      const lines = code.split(/\r?\n/).slice(0, 100);
      const width = 1000, lineHeight = 24, padding = 32, canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = Math.min(4096, padding * 2 + 40 + lines.length * lineHeight);
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");
      context.fillStyle = background; context.fillRect(0, 0, width, canvas.height);
      context.fillStyle = "#ff6b7a"; context.beginPath(); context.arc(24, 23, 5, 0, Math.PI * 2); context.fill();
      context.fillStyle = "#ffc857"; context.beginPath(); context.arc(43, 23, 5, 0, Math.PI * 2); context.fill();
      context.fillStyle = "#68d391"; context.beginPath(); context.arc(62, 23, 5, 0, Math.PI * 2); context.fill();
      context.fillStyle = "#aab1c5"; context.font = "13px system-ui,sans-serif"; context.fillText(value("title") || "code", 84, 27);
      context.font = "15px Consolas, monospace";
      lines.forEach((line, index) => {
        context.fillStyle = "#7c8499"; context.fillText(String(index + 1).padStart(2, " "), padding - 12, 68 + index * lineHeight);
        const tokens = line.slice(0, 110).match(/\/\/.*|\/\*.*?\*\/|"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`|\b(?:const|let|var|function|return|if|else|class|new|true|false|null|await|async|import|from|export)\b|\b\d+(?:\.\d+)?\b|[^\s]+|\s+/g) || [];
        let x = padding + 25;
        tokens.forEach((token) => {
          context.fillStyle = token.startsWith("//") || token.startsWith("/*") ? "#7ee787"
            : /^["'`]/.test(token) ? "#a5d6ff"
              : /^(const|let|var|function|return|if|else|class|new|true|false|null|await|async|import|from|export)$/.test(token) ? "#d2a8ff"
                : /^\d/.test(token) ? "#79c0ff" : foreground;
          context.fillText(token, x, 68 + index * lineHeight);
          x += context.measureText(token).width;
        });
      });
      preview.replaceChildren(canvas);
      const sequence = state.renderSequence;
      canvas.toBlob((blob) => {
        if (sequence !== state.renderSequence) return;
        if (!blob) { setError("Couldn't create a code image."); return; }
        state.blob = blob; state.extension = "png"; state.mime = "image/png";
      }, "image/png");
      setOutput(`Code image · ${width} × ${canvas.height}px`, "png", "image/png");
    };
    const renderCssPlayground = () => {
      const source = value("code");
      if (/@import|url\s*\(|expression\s*\(/i.test(source)) throw new Error("External imports, URLs and CSS expressions are disabled to keep the preview local.");
      const safeCss = source.replace(/<\/style/gi, "\\3c /style");
      const frame = document.createElement("iframe");
      frame.title = "Sandboxed CSS preview";
      frame.setAttribute("sandbox", "");
      frame.srcdoc = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"><style>body{margin:18px;font:14px system-ui,sans-serif;color:#172033}.demo-card{transition:all .2s ease}\n${safeCss}</style><article class="demo-card"><strong>Live CSS preview</strong><p>Change colors, spacing, borders and type with your styles.</p><button>Sample button</button></article>`;
      preview.replaceChildren(frame);
      setOutput(source, "css", "text/css");
    };
    const renderBackgroundImage = (css, style, firstColor, secondColor) => {
      const width = numeric("width", 1200), height = numeric("height", 800);
      if (width > 4096 || height > 4096) throw new Error("Wallpaper dimensions must be 4096 px or smaller.");
      const canvas = document.createElement("canvas");
      canvas.width = width; canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas rendering is unavailable in this browser.");
      context.fillStyle = secondColor;
      context.fillRect(0, 0, width, height);
      if (style === "radial") {
        const gradient = context.createRadialGradient(width * 0.3, height * 0.28, 0, width * 0.3, height * 0.28, Math.max(width, height));
        gradient.addColorStop(0, firstColor); gradient.addColorStop(1, secondColor);
        context.fillStyle = gradient; context.fillRect(0, 0, width, height);
      } else if (style === "mesh") {
        context.fillStyle = firstColor; context.fillRect(0, 0, width, height);
        [[0.2, 0.2, firstColor], [0.8, 0.2, secondColor], [0.25, 0.8, secondColor], [0.8, 0.75, firstColor]].forEach(([x, y, color]) => {
          const gradient = context.createRadialGradient(width * x, height * y, 0, width * x, height * y, Math.max(width, height) * 0.72);
          gradient.addColorStop(0, color); gradient.addColorStop(1, "transparent");
          context.fillStyle = gradient; context.fillRect(0, 0, width, height);
        });
      } else if (style === "pattern") {
        context.fillStyle = firstColor;
        const spacing = 28;
        for (let x = spacing / 2; x < width; x += spacing) {
          for (let y = spacing / 2; y < height; y += spacing) {
            context.beginPath(); context.arc(x, y, 2, 0, Math.PI * 2); context.fill();
          }
        }
      } else {
        const gradient = context.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, firstColor); gradient.addColorStop(1, secondColor);
        context.fillStyle = gradient; context.fillRect(0, 0, width, height);
      }
      preview.replaceChildren(canvas);
      const sequence = state.renderSequence;
      setOutput(`${css}\n\nWallpaper PNG · ${width} × ${height}px`, "png", "image/png");
      canvas.toBlob((blob) => {
        if (sequence !== state.renderSequence) return;
        if (!blob) { setError("Couldn't create the wallpaper image."); return; }
        state.blob = blob;
      }, "image/png");
    };
    const attachFile = async (files) => {
      if (state.fontFace) {
        document.fonts.delete(state.fontFace);
        state.fontFace = null;
      }
      state.objectUrls.forEach((url) => URL.revokeObjectURL(url));
      state.objectUrls = [];
      state.previewUrl = "";
      state.images = [];
      state.blob = null;
      if (!files.length) { render(); return; }
      if (svgActions.has(action)) {
        const source = await files[0].text();
        const svgInput = document.getElementById("design-svg");
        if (svgInput) svgInput.value = source;
      } else if (action === "font-preview") {
        if (state.fontFace) document.fonts.delete(state.fontFace);
        const url = URL.createObjectURL(files[0]);
        state.objectUrls.push(url);
        state.fontName = `LocalFont${Date.now()}`;
        state.fontFace = new FontFace(state.fontName, `url("${url}")`);
        await state.fontFace.load();
        document.fonts.add(state.fontFace);
      } else {
        await loadImages(files);
      }
      render();
    };
    const formatCss = (source) => {
      let outputText = "", depth = 0, token = "", quote = "", comment = false;
      const flush = (suffix, nextDepth) => {
        const source = token.trim();
        const text = suffix === ";" ? source.replace(/\s*:\s*/, ": ") : source;
        if (text) outputText += `${"  ".repeat(Math.max(0, depth))}${text}${suffix}\n`;
        token = "";
        if (nextDepth !== undefined) depth = nextDepth;
      };
      for (let index = 0; index < source.length; index++) {
        const char = source[index], next = source[index + 1];
        if (comment) {
          token += char;
          if (char === "*" && next === "/") { token += "/"; index++; comment = false; }
          continue;
        }
        if (!quote && char === "/" && next === "*") { token += "/*"; index++; comment = true; continue; }
        if (quote) {
          token += char;
          if (char === "\\") { token += source[++index] || ""; continue; }
          if (char === quote) quote = "";
          continue;
        }
        if (char === "'" || char === '"') { quote = char; token += char; }
        else if (char === "{") { flush(" {"); depth++; }
        else if (char === "}") { if (token.trim()) flush(";"); depth = Math.max(0, depth - 1); flush("}"); }
        else if (char === ";") flush(";");
        else token += char;
      }
      if (token.trim()) flush("");
      return outputText.trim();
    };
    const makeLorem = (amount, unit, start) => {
      const words = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat".split(" ");
      const sentence = (count) => Array.from({ length: count }, (_, index) =>
        (start === "standard" && index === 0 ? "Lorem" : words[Math.floor(Math.random() * words.length)])
      ).join(" ").replace(/^./, (letter) => letter.toUpperCase()) + ".";
      if (unit === "words") return Array.from({ length: amount }, (_, index) => start === "standard" && index === 0 ? "Lorem" : words[Math.floor(Math.random() * words.length)]).join(" ");
      if (unit === "sentences") return Array.from({ length: amount }, () => sentence(8 + Math.floor(Math.random() * 9))).join(" ");
      return Array.from({ length: amount }, () => Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => sentence(8 + Math.floor(Math.random() * 9))).join(" ")).join("\n\n");
    };
    const fileControl = document.getElementById("design-file");
    if (fileControl) fileControl.addEventListener("change", () => {
      attachFile(Array.from(fileControl.files || [])).catch(setError);
    });
    const releaseResources = () => {
      state.objectUrls.forEach((url) => URL.revokeObjectURL(url));
      state.objectUrls = [];
      if (state.fontFace) document.fonts.delete(state.fontFace);
      document.getElementById("toolDialog").removeEventListener("close", releaseResources);
    };
    document.getElementById("toolDialog").addEventListener("close", releaseResources);
    dialogBody.querySelectorAll("input:not([type=file]), textarea, select").forEach((element) => {
      element.addEventListener("input", render);
      element.addEventListener("change", render);
    });
    copyButton.addEventListener("click", async () => {
      if (!output.textContent) return;
      try {
        await navigator.clipboard.writeText(output.textContent);
        const toast = document.getElementById("toast");
        toast.textContent = "Copied to clipboard."; toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 2200);
      } catch {
        setError("Clipboard access was blocked by the browser.");
      }
    });
    downloadButton.addEventListener("click", () => {
      if (state.blob) {
        blobDownload(state.blob, `${action}.${state.extension}`);
        return;
      }
      if (["png", "jpg", "webp", "zip"].includes(state.extension)) {
        setError("The generated file is still being prepared. Try downloading again in a moment.");
        return;
      }
      if (!output.textContent) { setError("Generate some output before downloading."); return; }
      blobDownload(new Blob([output.textContent], { type: state.mime }), `${action}.${state.extension}`);
    });
    if (initialFile) attachFile([initialFile]).catch(setError);
    else render();
  };

})();

(function () {
  const tool = (id, name, description, action, type, icon, tone) => ({
    id: `images-${id}`,
    name,
    description,
    category: "Images",
    icon: icon || "▧",
    tone: tone || "blue",
    type: type || "image-suite",
    action
  });

  window.imageToolCatalog = [
    tool("photo-editor", "Photo Editor", "Crop, adjust, filter and annotate a local photo.", "photo-editor", "image-suite", "✎", "lilac"),
    tool("screenshot-studio", "Screenshot Studio", "Frame screenshots with backgrounds and annotations.", "screenshot-studio", "image-suite", "▣", "peach"),
    tool("image-metadata", "Image Metadata", "Inspect image dimensions and JPEG EXIF camera and GPS data.", "image-metadata", "image-suite", "⌕", "blue"),
    tool("remove-metadata", "Remove Metadata", "Strip common metadata chunks without recompressing supported images.", "remove-metadata", "image-suite", "−", "green"),
    tool("image-optimizer", "Image Optimizer", "Create a smaller WebP copy with adjustable quality.", "image-optimizer", "image-suite", "◉", "peach"),
    tool("batch-resize", "Batch Resize", "Resize multiple images to a shared pixel size.", "batch-resize", "image-suite", "↗", "lilac"),
    tool("batch-convert", "Batch Converter", "Convert multiple images to one browser-supported format.", "batch-convert", "image-suite", "⇄", "blue"),
    tool("batch-compress", "Batch Compressor", "Compress a group of images locally as WebP files.", "batch-compress", "image-suite", "◌", "yellow"),
    tool("blur-redact", "Blur & Redact", "Blur or pixelate a selected rectangle before sharing.", "blur-redact", "image-suite", "▰", "peach"),
    tool("pixelate-area", "Pixelate", "Pixelate a selected rectangular area.", "pixelate-area", "image-suite", "▦", "blue"),
    tool("image-splitter", "Image Splitter", "Cut an image into a downloadable grid of tiles.", "image-splitter", "image-suite", "▦", "lilac"),
    tool("image-combiner", "Image Combiner", "Join images side by side or stack them.", "image-combiner", "image-suite", "⇆", "green"),
    tool("contact-sheet", "Contact Sheet", "Lay out local images in a captioned grid.", "contact-sheet", "image-suite", "▦", "yellow"),
    tool("palette-from-image", "Palette from Image", "Turn a local photo into a CSS-ready color palette.", "palette-from-image", "design", "◉", "lilac"),
    tool("image-compare", "Image Compare", "Compare two local images with a wipe or difference view.", "image-compare", "image-suite", "⇆", "blue"),
    tool("image-filters", "Image Filters", "Apply film looks such as Noir, Warm and Matte.", "image-filters", "image-suite", "◐", "peach"),
    tool("image-effects", "Image Effects", "Apply duotone, halftone, sketch, emboss, edges and more.", "image-effects", "image-suite", "✳", "yellow"),
    tool("invert-image", "Invert Colors", "Create a negative of an image.", "invert", "image-suite", "◐", "blue"),
    tool("duotone-generator", "Duotone Effect", "Map image shadows and highlights to two colors.", "duotone", "image-suite", "◒", "lilac"),
    tool("posterize-image", "Posterize Image", "Reduce an image to a few color levels.", "posterize", "image-suite", "▤", "peach"),
    tool("threshold-image", "Black & White Threshold", "Create pure black and white with an adjustable cutoff.", "threshold", "image-suite", "◐", "green"),
    tool("emboss-image", "Emboss Effect", "Give a photo a raised-relief look.", "emboss", "image-suite", "▧", "blue"),
    tool("edge-detection", "Edge Detection", "Highlight image outlines with a Sobel filter.", "edges", "image-suite", "⌕", "lilac"),
    tool("photo-to-sketch", "Photo to Pencil Sketch", "Turn a photo into a monochrome pencil-style drawing.", "sketch", "image-suite", "✎", "yellow"),
    tool("halftone-generator", "Halftone Generator", "Create comic-style dot screens from a photo.", "halftone", "image-suite", "▦", "peach"),
    tool("pixel-art-maker", "Pixelate Image", "Make a blocky pixel-art version of an image.", "pixelate", "image-suite", "▦", "blue"),
    tool("colorize-image", "Colorize Image", "Tint an image with a chosen color.", "colorize", "image-suite", "◒", "lilac"),
    tool("vignette-effect", "Vignette", "Darken the edges to draw focus to the center.", "vignette", "image-suite", "◉", "peach"),
    tool("film-grain", "Film Grain", "Add analog grain and noise to a photo.", "film-grain", "image-suite", "▦", "yellow"),
    tool("sharpen-image", "Sharpen Image", "Increase local contrast for crisper detail.", "sharpen", "image-suite", "✳", "green"),
    tool("gamma-correction", "Gamma Correction", "Brighten or darken image midtones.", "gamma", "image-suite", "◐", "blue"),
    tool("hue-shift", "Hue Shift", "Rotate colors around the color wheel.", "hue", "image-suite", "◒", "lilac"),
    tool("solarize-image", "Solarize", "Create partially inverted, surreal tones.", "solarize", "image-suite", "☼", "peach"),
    tool("image-color-blindness", "Color Blindness Check (Image)", "Preview an image with common color-vision simulations.", "color-blindness-simulator", "design", "◐", "green"),
    tool("image-viewer", "Image Viewer", "Zoom and preview one or more local images.", "image-viewer", "image-suite", "⌕", "blue"),
    tool("image-transform", "Rotate, Flip & Crop (Batch)", "Rotate, flip and crop images to a shared aspect ratio.", "transform-batch", "image-suite", "⤢", "lilac"),
    tool("image-flip", "Image Flipper", "Mirror images horizontally or vertically.", "flip", "image-suite", "⇄", "peach"),
    tool("batch-rotate", "Batch Rotate", "Rotate or flip many images in one operation.", "batch-rotate", "image-suite", "⟳", "blue"),
    tool("batch-crop", "Batch Crop to Ratio", "Center-crop images to common aspect ratios.", "batch-crop", "image-suite", "▣", "yellow"),
    tool("image-border", "Add Border & Frame", "Add padding, a border and a background.", "border-frame", "image-suite", "▢", "green"),
    tool("rounded-corners", "Rounded Corners", "Round image corners and export transparent PNG.", "rounded-corners", "image-suite", "▢", "lilac"),
    tool("circle-crop", "Circle Crop", "Create a circular avatar with a transparent outside.", "circle-crop", "image-suite", "◉", "peach"),
    tool("screenshot-stitch-vertical", "Stitch Screenshots (Vertical)", "Combine screenshots into one long image.", "stitch-vertical", "image-suite", "↕", "blue"),
    tool("screenshot-stitch-horizontal", "Stitch Images (Side by Side)", "Join images from left to right.", "stitch-horizontal", "image-suite", "⇆", "green"),
    tool("browser-mockup", "Browser Mockup", "Place a screenshot in a browser window frame.", "mockup-browser", "image-suite", "▣", "lilac"),
    tool("macos-window-frame", "macOS Window Frame", "Show a screenshot in a macOS-style window.", "mockup-macos", "image-suite", "▣", "peach"),
    tool("windows-window-frame", "Windows Window Frame", "Show a screenshot in a Windows-style title bar.", "mockup-windows", "image-suite", "▣", "blue"),
    tool("phone-mockup", "Phone Mockup", "Place a screenshot inside a modern phone frame.", "mockup-phone", "image-suite", "▯", "green"),
    tool("laptop-mockup", "Laptop Mockup", "Place a screenshot on a laptop display.", "mockup-laptop", "image-suite", "▱", "yellow"),
    tool("jpg-to-png", "JPG to PNG", "Convert one or many JPEG images to PNG.", "convert-png", "image-suite", "⇄", "blue"),
    tool("png-to-jpg", "PNG to JPG", "Convert one or many PNG images to JPEG.", "convert-jpeg", "image-suite", "⇄", "peach"),
    tool("jpg-to-webp", "JPG to WebP", "Convert one or many JPEG images to WebP.", "convert-webp", "image-suite", "⇄", "green"),
    tool("png-to-webp", "PNG to WebP", "Convert one or many PNG images to WebP.", "convert-webp", "image-suite", "⇄", "lilac"),
    tool("webp-to-jpg", "WebP to JPG", "Convert one or many WebP images to JPEG.", "convert-jpeg", "image-suite", "⇄", "yellow"),
    tool("webp-to-png", "WebP to PNG", "Convert one or many WebP images to PNG.", "convert-png", "image-suite", "⇄", "blue"),
    tool("avif-to-jpg", "AVIF to JPG", "Convert AVIF images to JPEG where the browser supports AVIF.", "convert-jpeg", "image-suite", "⇄", "peach"),
    tool("avif-to-png", "AVIF to PNG", "Convert AVIF images to PNG where the browser supports AVIF.", "convert-png", "image-suite", "⇄", "green"),
    tool("bmp-to-png", "BMP to PNG", "Convert BMP images to PNG.", "convert-png", "image-suite", "⇄", "lilac"),
    tool("gif-to-png", "GIF to PNG", "Convert a GIF image to a PNG still image.", "convert-png", "image-suite", "⇄", "yellow"),
    tool("gif-maker", "GIF Maker", "Create an animated GIF from an ordered set of images.", "gif-maker", "image-suite", "▶", "peach"),
    tool("favicon-generator", "Favicon Generator", "Create a PNG favicon and web-app asset pack from a logo.", "favicon-generator", "design", "▣", "blue"),
    tool("text-favicon", "Letter / Emoji Favicon", "Make favicon assets from letters, initials or emoji.", "text-favicon", "design", "A", "lilac"),
    tool("image-to-ico", "Image to ICO", "Build a multi-size Windows icon file from an image.", "image-to-ico", "image-suite", "▣", "yellow"),
    tool("app-icon-generator", "App Icon Generator", "Export common iOS and Android launcher icon sizes.", "app-icon-generator", "image-suite", "▣", "green"),
    tool("remove-background", "Remove Solid Background", "Make a plain, connected background transparent.", "remove-background", "image-suite", "◌", "blue"),
    tool("remove-white-background", "Remove White Background", "Turn near-white pixels transparent, including enclosed areas.", "remove-white-background", "image-suite", "◌", "lilac"),
    tool("signature-extractor", "Signature Extractor", "Lift dark handwriting from paper to a transparent PNG.", "signature-extractor", "image-suite", "✍", "peach"),
    tool("green-screen-remover", "Green Screen Remover", "Remove a green or blue chroma-key background.", "green-screen", "image-suite", "◉", "green"),
    tool("meme-generator", "Meme Generator", "Add classic outlined top and bottom text to an image.", "meme", "image-suite", "T", "yellow"),
    tool("add-caption", "Add Caption to Image", "Add a caption bar above or below a photo.", "caption", "image-suite", "T", "blue"),
    tool("add-text-to-image", "Add Text to Image", "Place outlined text at a chosen position on a photo.", "text-overlay", "image-suite", "T", "lilac"),
    tool("image-to-ascii", "Image to ASCII Art", "Convert an image to plain text, Unicode or colored HTML art.", "ascii", "image-suite", "▤", "peach"),
    tool("sprite-sheet-generator", "Sprite Sheet Generator", "Pack local images into a PNG sprite sheet with CSS and JSON.", "sprite-sheet-generator", "design", "▦", "green"),
    tool("placeholder-image", "Placeholder Image Generator", "Create dummy images as PNG, JPG, WebP or SVG.", "placeholder-image", "design", "▧", "yellow"),
    tool("batch-images", "Batch Image Processor", "Resize, convert and compress images into a ZIP.", "batch-processor", "image-suite", "▦", "blue"),
    tool("images-to-pdf", "Images to PDF", "Combine selected images into a PDF document.", "images", "pdf", "▤", "lilac"),
    tool("pdf-to-images", "PDF to Images", "Render PDF pages to PNG, JPEG or WebP.", "to-images", "pdf", "▧", "peach"),
    tool("pdf-images", "Extract PDF Images", "Extract embedded image objects from a PDF.", "extract-images", "pdf", "▧", "green"),
    tool("svg-to-png", "SVG to PNG", "Rasterize a local SVG image to PNG.", "svg-to-png", "design", "▧", "blue"),
    tool("color-blindness-simulator", "Color Blindness Simulator", "Preview images with color-vision deficiency simulations.", "color-blindness-simulator", "design", "◐", "lilac"),
    tool("background-generator", "Background Generator", "Create wallpapers from gradients, mesh, noise and patterns.", "background-generator", "design", "▧", "peach"),
    tool("mesh-gradient-generator", "Mesh Gradient Generator", "Blend multiple colors into a soft mesh gradient.", "mesh-gradient-generator", "design", "◒", "blue"),
    tool("pattern-generator", "Pattern Generator", "Create dot, grid, stripe, wave and check patterns.", "pattern-generator", "design", "▦", "yellow"),
    tool("noise-texture-generator", "Noise Texture Generator", "Generate grainy textures as PNG.", "noise-texture-generator", "design", "▦", "green"),
    tool("css-pattern-generator", "CSS Pattern Generator", "Create repeating CSS background patterns.", "css-pattern-generator", "design", "▦", "lilac"),
    tool("gif-frames", "GIF Frame Extractor", "Export frames from an animated GIF as separate images.", "gif-frames", "image-suite", "▤", "peach"),
    tool("webcam-photo", "Webcam Photo", "Capture a photo from your camera with an optional countdown.", "webcam-photo", "image-suite", "◉", "blue")
  ];

  const multiActions = new Set([
    "batch-resize", "batch-convert", "batch-compress", "image-combiner",
    "contact-sheet", "image-compare", "image-viewer", "transform-batch", "batch-rotate", "batch-crop",
    "stitch-vertical", "stitch-horizontal", "gif-maker", "batch-processor",
    "convert-png", "convert-jpeg", "convert-webp"
  ]);
  const effectActions = new Set([
    "image-filters", "image-effects", "invert", "duotone", "posterize", "threshold", "emboss",
    "edges", "sketch", "halftone", "pixelate", "colorize", "vignette", "film-grain", "sharpen",
    "gamma", "hue", "solarize"
  ]);
  const convertFormats = {
    "convert-png": "image/png",
    "convert-jpeg": "image/jpeg",
    "convert-webp": "image/webp"
  };

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const field = (id, label, value, type, min, max, step) => `
    <div class="field-group"><label class="field-label" for="suite-${id}">${label}</label>
    <input class="field" id="suite-${id}" type="${type || "text"}" value="${escapeHtml(value)}"
      ${min !== undefined ? `min="${min}"` : ""} ${max !== undefined ? `max="${max}"` : ""}
      ${step !== undefined ? `step="${step}"` : ""}></div>`;
  const colorField = (id, label, value) => field(id, label, value, "color");
  const selectField = (id, label, options) => `
    <div class="field-group"><label class="field-label" for="suite-${id}">${label}</label>
    <select class="field-select" id="suite-${id}">${options.map(([value, name]) =>
      `<option value="${escapeHtml(value)}">${escapeHtml(name)}</option>`).join("")}</select></div>`;
  const row = (...fields) => `<div class="field-row">${fields.join("")}</div>`;
  const numberField = (id, label, value, min, max, step) => field(id, label, value, "number", min, max, step);

  function controlsFor(action) {
    if (effectActions.has(action)) {
      const base = row(numberField("strength", "Effect strength (%)", action === "threshold" ? 50 : 70, 0, 100, 1), numberField("pixel-size", "Pixel size (px)", 12, 2, 80, 1));
      if (action === "duotone") return base + row(colorField("shadow-color", "Shadow color", "#293056"), colorField("highlight-color", "Highlight color", "#f3a45d"));
      if (action === "colorize") return base + colorField("color", "Tint color", "#6757c8");
      if (action === "image-filters") return selectField("filter", "Film look", [["noir", "Noir"], ["warm", "Warm"], ["cool", "Cool"], ["matte", "Matte"], ["fade", "Fade"]]);
      if (action === "image-effects") return selectField("effect", "Effect", [
        ["duotone", "Duotone"], ["halftone", "Halftone"], ["sketch", "Pencil sketch"], ["emboss", "Emboss"], ["edges", "Edge detection"],
        ["posterize", "Posterize"], ["pixelate", "Pixelate"], ["grayscale", "Grayscale"], ["sepia", "Sepia"], ["invert", "Invert"],
        ["vignette", "Vignette"], ["film-grain", "Film grain"], ["sharpen", "Sharpen"], ["threshold", "Threshold"],
        ["solarize", "Solarize"], ["colorize", "Colorize"], ["hue", "Hue shift"], ["warm", "Warm"], ["cool", "Cool"], ["fade", "Fade"], ["matte", "Matte"]
      ]) + base;
      if (action === "gamma") return numberField("gamma", "Gamma", 1.2, 0.1, 4, 0.1);
      if (action === "hue") return numberField("degrees", "Hue shift (degrees)", 90, -360, 360, 1);
      if (action === "threshold") return numberField("threshold", "Black-and-white cutoff (%)", 50, 0, 100, 1);
      if (action === "pixelate") return numberField("pixel-size", "Pixel size (px)", 12, 2, 100, 1);
      return base;
    }
    switch (action) {
      case "photo-editor":
        return row(numberField("brightness", "Brightness (%)", 100, 0, 200, 1), numberField("contrast", "Contrast (%)", 100, 0, 200, 1)) +
          row(numberField("saturation", "Saturation (%)", 100, 0, 250, 1), numberField("rotation", "Rotation (degrees)", 0, -360, 360, 1)) +
          selectField("crop-ratio", "Crop ratio", [["free", "Keep full image"], ["1:1", "1:1 square"], ["4:5", "4:5 portrait"], ["3:2", "3:2 photo"], ["16:9", "16:9 widescreen"]]) +
          row(field("caption", "Optional annotation", "", "text"), colorField("text-color", "Text color", "#ffffff"));
      case "screenshot-studio":
      case "mockup-browser":
      case "mockup-macos":
      case "mockup-windows":
      case "mockup-phone":
      case "mockup-laptop":
        return row(colorField("background", "Frame background", "#e7eaf2"), field("title", "Window title", "Preview", "text")) +
          numberField("padding", "Frame padding (px)", 28, 0, 160, 1);
      case "image-metadata":
        return `<p class="tool-intro">JPEG camera and GPS metadata is read locally when present in the file.</p>`;
      case "remove-metadata":
        return `<p class="tool-intro">JPEG, PNG and WebP metadata chunks are removed without changing image pixels.</p>`;
      case "image-optimizer":
      case "batch-compress":
      case "batch-processor":
        return row(numberField("quality", "WebP quality (%)", 78, 20, 100, 1), numberField("max-width", "Maximum width (px, 0 = original)", 0, 0, 12000, 1));
      case "batch-resize":
        return row(numberField("width", "Width (px)", 1200, 1, 12000, 1), numberField("height", "Height (px)", 800, 1, 12000, 1)) +
          `<label class="check-row"><label><input type="checkbox" id="suite-keep-ratio" checked> Fit inside bounds, keep ratio</label></label>`;
      case "batch-convert":
        return selectField("format", "Output format", [["image/png", "PNG"], ["image/jpeg", "JPEG"], ["image/webp", "WebP"]]) +
          numberField("quality", "Quality (%)", 90, 20, 100, 1);
      case "blur-redact":
        return row(numberField("x", "Left (px)", 0, 0, 12000, 1), numberField("y", "Top (px)", 0, 0, 12000, 1)) +
          row(numberField("width", "Region width (px)", 120, 1, 12000, 1), numberField("height", "Region height (px)", 80, 1, 12000, 1)) +
          row(selectField("mode", "Redaction", [["blur", "Blur"], ["pixelate", "Pixelate"], ["solid", "Solid color"]]), colorField("redact-color", "Solid color", "#000000"));
      case "pixelate-area":
        return row(numberField("x", "Left (px)", 0, 0, 12000, 1), numberField("y", "Top (px)", 0, 0, 12000, 1)) +
          row(numberField("width", "Region width (px)", 120, 1, 12000, 1), numberField("height", "Region height (px)", 80, 1, 12000, 1)) +
          numberField("pixel-size", "Pixel size (px)", 16, 2, 100, 1);
      case "image-splitter":
        return row(numberField("columns", "Columns", 3, 1, 20, 1), numberField("rows", "Rows", 3, 1, 20, 1));
      case "image-combiner":
      case "stitch-vertical":
      case "stitch-horizontal":
        return row(selectField("direction", "Layout", [["horizontal", "Side by side"], ["vertical", "Stack vertically"]]), numberField("gap", "Gap (px)", 0, 0, 500, 1)) +
          colorField("background", "Gap color", "#ffffff");
      case "contact-sheet":
        return row(numberField("columns", "Columns", 4, 1, 12, 1), numberField("tile", "Tile size (px)", 220, 48, 1000, 1)) +
          numberField("caption-size", "Caption size (px)", 14, 8, 48, 1);
      case "image-compare":
        return selectField("view", "Comparison view", [["wipe", "Wipe side by side"], ["difference", "Difference image"], ["overlay", "Overlay"]]);
      case "image-viewer":
        return numberField("zoom", "Zoom (%)", 100, 10, 500, 10);
      case "transform-batch":
      case "batch-rotate":
        return row(selectField("rotation", "Rotation", [["0", "No rotation"], ["90", "90° clockwise"], ["180", "180°"], ["270", "90° counter-clockwise"]]),
          selectField("flip", "Flip", [["none", "No flip"], ["horizontal", "Horizontal"], ["vertical", "Vertical"]]));
      case "flip":
        return selectField("flip", "Flip", [["horizontal", "Horizontal"], ["vertical", "Vertical"]]);
      case "batch-crop":
        return selectField("ratio", "Crop ratio", [["1:1", "1:1 square"], ["4:5", "4:5 portrait"], ["3:2", "3:2 photo"], ["16:9", "16:9 widescreen"], ["9:16", "9:16 story"]]);
      case "border-frame":
        return row(numberField("padding", "Border padding (px)", 24, 0, 500, 1), numberField("radius", "Corner radius (px)", 0, 0, 500, 1)) +
          row(colorField("background", "Frame color", "#ffffff"), colorField("border-color", "Border color", "#d9dce6")) +
          numberField("border-width", "Border width (px)", 0, 0, 80, 1);
      case "rounded-corners":
        return numberField("radius", "Corner radius (%)", 15, 0, 50, 1);
      case "circle-crop":
        return selectField("fit", "Fit", [["cover", "Fill circle"], ["contain", "Fit inside circle"]]);
      case "gif-maker":
        return row(numberField("delay", "Frame delay (ms)", 500, 50, 5000, 50), numberField("width", "Output width (px)", 480, 32, 800, 1));
      case "image-to-ico":
        return `<p class="tool-intro">The generated ICO contains PNG-backed sizes for modern Windows icons.</p>`;
      case "app-icon-generator":
        return `<p class="tool-intro">Generates a ZIP of common iOS and Android PNG launcher-icon sizes.</p>`;
      case "remove-background":
        return row(numberField("tolerance", "Edge color tolerance", 36, 0, 160, 1), colorField("background-color", "Background sample (optional)", "#ffffff"));
      case "remove-white-background":
      case "signature-extractor":
        return numberField("tolerance", "Paper whiteness cutoff (%)", 88, 30, 100, 1);
      case "green-screen":
        return row(selectField("key-color", "Key color", [["green", "Green"], ["blue", "Blue"]]), numberField("tolerance", "Color tolerance", 55, 0, 180, 1)) +
          numberField("spill", "Spill suppression (%)", 25, 0, 100, 1);
      case "meme":
        return row(field("top-text", "Top text", "WHEN THE BUILD PASSES", "text"), field("bottom-text", "Bottom text", "ON THE FIRST TRY", "text")) +
          numberField("font-size", "Text size (px)", 48, 12, 160, 1);
      case "caption":
        return row(field("caption", "Caption", "Add your caption", "text"), selectField("position", "Caption position", [["bottom", "Below image"], ["top", "Above image"]])) +
          colorField("background", "Caption bar", "#ffffff");
      case "text-overlay":
        return row(field("caption", "Text", "Your text", "text"), selectField("position", "Position", [["center", "Center"], ["top-left", "Top left"], ["top-right", "Top right"], ["bottom-left", "Bottom left"], ["bottom-right", "Bottom right"]])) +
          row(colorField("text-color", "Text color", "#ffffff"), colorField("outline-color", "Outline color", "#172033")) +
          numberField("font-size", "Font size (px)", 48, 8, 240, 1);
      case "ascii":
        return row(numberField("columns", "Output width (characters)", 100, 20, 240, 1), selectField("mode", "Character set", [["plain", "ASCII"], ["blocks", "Unicode blocks"], ["html", "Colored HTML"]]));
      case "gif-frames":
        return `<p class="tool-intro">Frame extraction is supported for GIF files decoded by this browser.</p>`;
      case "webcam-photo":
        return row(numberField("countdown", "Countdown (seconds)", 3, 0, 15, 1), selectField("facing", "Camera", [["user", "Front"], ["environment", "Rear"]]));
      default:
        return "";
    }
  }

  const maxInputBytes = 100 * 1024 * 1024;
  const maxCanvasSide = 12000;

  function readNumber(id, fallback) {
    const element = document.getElementById(`suite-${id}`);
    const value = element ? Number(element.value) : fallback;
    return Number.isFinite(value) ? value : fallback;
  }

  function readValue(id, fallback) {
    const element = document.getElementById(`suite-${id}`);
    return element ? element.value : fallback;
  }

  function loadImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!file || file.size > maxInputBytes) {
        reject(new Error("Choose an image smaller than 100 MB."));
        return;
      }
      if (file.type && !file.type.startsWith("image/")) {
        reject(new Error(`${file.name} is not an image file.`));
        return;
      }
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => resolve({ file, image, url });
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error(`${file.name} could not be decoded by this browser. The format may be unsupported.`));
      };
      image.src = url;
    });
  }

  function newCanvas(width, height) {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width < 1 || height < 1 ||
        width > maxCanvasSide || height > maxCanvasSide || width * height > 24_000_000) {
      throw new Error("The requested output is too large. Keep each side at or below 12,000 px and the total under 24 megapixels.");
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width);
    canvas.height = Math.round(height);
    return canvas;
  }

  function canvasFromImage(item, width, height, filter) {
    const canvas = newCanvas(width || item.image.naturalWidth, height || item.image.naturalHeight);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Canvas processing is unavailable in this browser.");
    if (filter) context.filter = filter;
    context.drawImage(item.image, 0, 0, canvas.width, canvas.height);
    context.filter = "none";
    return canvas;
  }

  function canvasBlob(canvas, mime, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error(`This browser cannot export ${mime}. Try PNG or JPEG instead.`));
      }, mime, quality);
    });
  }

  function extensionFor(mime) {
    return mime === "image/jpeg" ? "jpg" : mime === "image/webp" ? "webp" : mime === "image/gif" ? "gif" :
      mime === "image/x-icon" ? "ico" : mime === "image/avif" ? "avif" : mime === "image/bmp" ? "bmp" : "png";
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }

  async function downloadFiles(outputs, useZip) {
    if (!outputs.length) throw new Error("No output was created.");
    if (outputs.length === 1 && !useZip) {
      downloadBlob(outputs[0].blob, outputs[0].name);
      return;
    }
    if (!window.JSZip) throw new Error("ZIP export is unavailable. Check your connection and reload the page.");
    const zip = new window.JSZip();
    outputs.forEach((output) => zip.file(output.name, output.blob));
    const blob = await zip.generateAsync({ type: "blob" });
    downloadBlob(blob, "morrow-images.zip");
  }

  function outputName(file, suffix, mime) {
    const stem = file.name.replace(/\.[^.]+$/, "") || "image";
    return `${stem}${suffix ? `-${suffix}` : ""}.${extensionFor(mime)}`;
  }

  function drawRotated(item, degrees, flip) {
    const angle = ((Number(degrees) % 360) + 360) % 360;
    const swap = angle === 90 || angle === 270;
    const canvas = newCanvas(swap ? item.image.naturalHeight : item.image.naturalWidth,
      swap ? item.image.naturalWidth : item.image.naturalHeight);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas processing is unavailable in this browser.");
    context.translate(canvas.width / 2, canvas.height / 2);
    context.rotate(angle * Math.PI / 180);
    context.scale(flip === "horizontal" ? -1 : 1, flip === "vertical" ? -1 : 1);
    context.drawImage(item.image, -item.image.naturalWidth / 2, -item.image.naturalHeight / 2);
    return canvas;
  }

  function rotateCanvas(source, degrees) {
    const angle = ((Number(degrees) % 360) + 360) % 360;
    const swap = angle === 90 || angle === 270;
    const canvas = newCanvas(swap ? source.height : source.width, swap ? source.width : source.height);
    const context = canvas.getContext("2d");
    context.translate(canvas.width / 2, canvas.height / 2);
    context.rotate(angle * Math.PI / 180);
    context.drawImage(source, -source.width / 2, -source.height / 2);
    return canvas;
  }

  function imagePixels(canvas) {
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Canvas pixel access is unavailable in this browser.");
    return { context, data: context.getImageData(0, 0, canvas.width, canvas.height) };
  }

  function clampByte(value) {
    return Math.max(0, Math.min(255, Math.round(value)));
  }

  function hexRgb(hex) {
    const normalized = /^#[\da-f]{6}$/i.test(hex) ? hex.slice(1) : "6757c8";
    return [parseInt(normalized.slice(0, 2), 16), parseInt(normalized.slice(2, 4), 16), parseInt(normalized.slice(4, 6), 16)];
  }

  function applyEffect(canvas, action) {
    const { context, data: imageData } = imagePixels(canvas);
    const pixels = imageData.data;
    const strength = readNumber("strength", 70) / 100;
    const effect = action === "image-effects" ? readValue("effect", "duotone") :
      action === "image-filters" ? readValue("filter", "noir") : action;
    const shadow = hexRgb(readValue("shadow-color", "#293056"));
    const highlight = hexRgb(readValue("highlight-color", "#f3a45d"));
    const tint = hexRgb(readValue("color", "#6757c8"));
    const levels = Math.max(2, Math.round(2 + strength * 10));
    const gamma = readNumber("gamma", 1.2);
    const threshold = readNumber("threshold", 50) * 2.55;
    const hue = readNumber("degrees", 90);
    const pixelSize = Math.max(2, readNumber("pixel-size", 12));
    const width = canvas.width;
    const height = canvas.height;

    if (effect === "pixelate" || effect === "halftone") {
      const step = effect === "halftone" ? Math.max(4, pixelSize) : pixelSize;
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const index = (y * width + x) * 4;
          if (pixels[index + 3] === 0) continue;
          const r = pixels[index], g = pixels[index + 1], b = pixels[index + 2];
          const luminance = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
          const radius = effect === "halftone" ? Math.max(1, (step / 2) * (1 - luminance)) : 0;
          if (effect === "halftone") {
            context.fillStyle = `rgb(${r},${g},${b})`;
            context.fillRect(x, y, step, step);
            context.fillStyle = `rgba(0,0,0,${1 - luminance})`;
            context.beginPath();
            context.arc(x + step / 2, y + step / 2, radius, 0, Math.PI * 2);
            context.fill();
          } else {
            for (let py = y; py < Math.min(height, y + step); py++) {
              for (let px = x; px < Math.min(width, x + step); px++) {
                const target = (py * width + px) * 4;
                pixels[target] = r; pixels[target + 1] = g; pixels[target + 2] = b;
              }
            }
          }
        }
      }
      if (effect === "pixelate") context.putImageData(imageData, 0, 0);
      return canvas;
    }

    const source = new Uint8ClampedArray(pixels);
    const kernels = {
      edges: [-1, -1, -1, -1, 8, -1, -1, -1, -1],
      emboss: [-2, -1, 0, -1, 1, 1, 0, 1, 2],
      sharpen: [0, -1, 0, -1, 5, -1, 0, -1, 0],
      sketch: [0, 1, 0, 1, -4, 1, 0, 1, 0]
    };
    if (kernels[effect]) {
      const kernel = kernels[effect];
      const sketchValues = effect === "sketch" ? new Uint8ClampedArray(pixels.length) : null;
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const offset = (y * width + x) * 4;
          for (let channel = 0; channel < 3; channel++) {
            let value = effect === "emboss" ? 128 : 0;
            let k = 0;
            for (let ky = -1; ky <= 1; ky++) {
              for (let kx = -1; kx <= 1; kx++) {
                value += source[((y + ky) * width + x + kx) * 4 + channel] * kernel[k++];
              }
            }
            const result = clampByte(value);
            if (sketchValues) sketchValues[offset + channel] = result;
            else pixels[offset + channel] = result;
          }
          if (sketchValues) {
            const gray = (sketchValues[offset] + sketchValues[offset + 1] + sketchValues[offset + 2]) / 3;
            const inverted = 255 - gray;
            const base = (source[offset] + source[offset + 1] + source[offset + 2]) / 3;
            const dodge = Math.min(255, base * 255 / Math.max(1, 255 - inverted));
            pixels[offset] = pixels[offset + 1] = pixels[offset + 2] = clampByte(dodge);
          }
        }
      }
      context.putImageData(imageData, 0, 0);
      return canvas;
    }

    const hueToRgb = (r, g, b, degrees) => {
      const angle = degrees * Math.PI / 180;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const gray = (r + g + b) / 3;
      const u = r - gray, v = g - gray;
      return [gray + u * cos - v * sin, gray + u * sin + v * cos, gray - u * sin - v * cos];
    };
    for (let i = 0; i < pixels.length; i += 4) {
      let r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
      const luminance = r * 0.299 + g * 0.587 + b * 0.114;
      switch (effect) {
        case "invert": r = 255 - r; g = 255 - g; b = 255 - b; break;
        case "grayscale":
        case "noir": r = g = b = luminance; break;
        case "sepia":
          [r, g, b] = [r * .393 + g * .769 + b * .189, r * .349 + g * .686 + b * .168, r * .272 + g * .534 + b * .131];
          break;
        case "duotone":
          r = shadow[0] + (highlight[0] - shadow[0]) * luminance / 255;
          g = shadow[1] + (highlight[1] - shadow[1]) * luminance / 255;
          b = shadow[2] + (highlight[2] - shadow[2]) * luminance / 255;
          break;
        case "posterize":
          r = Math.round(r / 255 * (levels - 1)) * 255 / (levels - 1);
          g = Math.round(g / 255 * (levels - 1)) * 255 / (levels - 1);
          b = Math.round(b / 255 * (levels - 1)) * 255 / (levels - 1);
          break;
        case "threshold":
          r = g = b = luminance >= threshold ? 255 : 0;
          break;
        case "solarize":
          r = r > 128 ? 255 - r : r; g = g > 128 ? 255 - g : g; b = b > 128 ? 255 - b : b;
          break;
        case "colorize":
          r = r * (1 - strength) + tint[0] * strength;
          g = g * (1 - strength) + tint[1] * strength;
          b = b * (1 - strength) + tint[2] * strength;
          break;
        case "gamma":
          r = 255 * Math.pow(r / 255, 1 / gamma);
          g = 255 * Math.pow(g / 255, 1 / gamma);
          b = 255 * Math.pow(b / 255, 1 / gamma);
          break;
        case "hue":
          [r, g, b] = hueToRgb(r, g, b, hue);
          break;
        case "warm": r = r * 1.08; g = g * 1.01; b = b * .90; break;
        case "cool": r = r * .91; g = g * 1.01; b = b * 1.09; break;
        case "fade": r = r * .82 + 32; g = g * .82 + 32; b = b * .82 + 32; break;
        case "matte": r = r * .82 + 28; g = g * .82 + 28; b = b * .82 + 28; break;
        case "film-grain": {
          const noise = (Math.random() - .5) * 58 * strength;
          r += noise; g += noise; b += noise;
          break;
        }
        case "vignette": {
          const x = (i / 4) % width, y = Math.floor(i / 4 / width);
          const dx = (x - width / 2) / Math.max(1, width / 2), dy = (y - height / 2) / Math.max(1, height / 2);
          const factor = Math.max(.18, 1 - (dx * dx + dy * dy) * .45 * strength);
          r *= factor; g *= factor; b *= factor;
          break;
        }
        default: break;
      }
      pixels[i] = clampByte(r); pixels[i + 1] = clampByte(g); pixels[i + 2] = clampByte(b);
    }
    context.putImageData(imageData, 0, 0);
    return canvas;
  }

  function cropToRatio(item, ratio) {
    const [rw, rh] = ratio.split(":").map(Number);
    const targetRatio = rw / rh;
    let width = item.image.naturalWidth, height = item.image.naturalHeight;
    if (width / height > targetRatio) width = Math.round(height * targetRatio);
    else height = Math.round(width / targetRatio);
    const sx = Math.floor((item.image.naturalWidth - width) / 2);
    const sy = Math.floor((item.image.naturalHeight - height) / 2);
    const canvas = newCanvas(width, height);
    canvas.getContext("2d").drawImage(item.image, sx, sy, width, height, 0, 0, width, height);
    return canvas;
  }

  function cropCanvasToRatio(source, ratio) {
    const [rw, rh] = ratio.split(":").map(Number);
    const targetRatio = rw / rh;
    let width = source.width, height = source.height;
    if (width / height > targetRatio) width = Math.round(height * targetRatio);
    else height = Math.round(width / targetRatio);
    const x = Math.floor((source.width - width) / 2);
    const y = Math.floor((source.height - height) / 2);
    const output = newCanvas(width, height);
    output.getContext("2d").drawImage(source, x, y, width, height, 0, 0, width, height);
    return output;
  }

  function addText(context, text, x, y, size, fill, stroke, align) {
    if (!text) return;
    context.font = `bold ${size}px Arial, sans-serif`;
    context.textAlign = align || "center";
    context.textBaseline = "middle";
    context.lineJoin = "round";
    context.lineWidth = Math.max(2, size / 10);
    context.strokeStyle = stroke || "rgba(0,0,0,.7)";
    context.fillStyle = fill || "#fff";
    context.strokeText(text, x, y, context.canvas.width - 30);
    context.fillText(text, x, y, context.canvas.width - 30);
  }

  function drawFramed(item, action) {
    const sourceWidth = item.image.naturalWidth, sourceHeight = item.image.naturalHeight;
    const padding = Math.max(0, readNumber("padding", 28));
    const title = readValue("title", "Preview");
    const background = readValue("background", "#e7eaf2");
    const phone = action === "mockup-phone", laptop = action === "mockup-laptop";
    const header = action === "mockup-browser" ? 40 : action === "mockup-macos" || action === "mockup-windows" ? 34 : 0;
    const frame = phone ? 36 : laptop ? 18 : padding;
    const canvas = newCanvas(sourceWidth + frame * 2, sourceHeight + frame * 2 + header);
    const context = canvas.getContext("2d");
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
    if (phone || laptop) {
      context.fillStyle = "#20222b";
      context.beginPath();
      context.roundRect(0, 0, canvas.width, canvas.height, phone ? 42 : 18);
      context.fill();
    }
    context.fillStyle = "#fff";
    context.fillRect(frame, header, sourceWidth, sourceHeight);
    context.drawImage(item.image, frame, header, sourceWidth, sourceHeight);
    if (action === "mockup-browser" || action === "mockup-macos" || action === "mockup-windows") {
      context.fillStyle = action === "mockup-browser" ? "#f5f6fa" : action === "mockup-windows" ? "#edf0f5" : "#f2f2f4";
      context.fillRect(0, 0, canvas.width, header);
      if (action === "mockup-macos") {
        ["#ff6058", "#ffbd2e", "#28c840"].forEach((color, index) => {
          context.fillStyle = color; context.beginPath(); context.arc(18 + index * 20, header / 2, 5, 0, Math.PI * 2); context.fill();
        });
      }
      context.fillStyle = "#545968"; context.font = "13px Arial";
      context.textAlign = "center"; context.fillText(title, canvas.width / 2, header / 2 + 4);
    }
    return canvas;
  }

  function composeImages(items, direction, gap, background) {
    const vertical = direction === "vertical";
    const width = vertical ? Math.max(...items.map((item) => item.image.naturalWidth)) :
      items.reduce((sum, item) => sum + item.image.naturalWidth, 0) + gap * (items.length - 1);
    const height = vertical ? items.reduce((sum, item) => sum + item.image.naturalHeight, 0) + gap * (items.length - 1) :
      Math.max(...items.map((item) => item.image.naturalHeight));
    const canvas = newCanvas(width, height);
    const context = canvas.getContext("2d");
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
    let offset = 0;
    items.forEach((item) => {
      const x = vertical ? (width - item.image.naturalWidth) / 2 : offset;
      const y = vertical ? offset : (height - item.image.naturalHeight) / 2;
      context.drawImage(item.image, x, y);
      offset += (vertical ? item.image.naturalHeight : item.image.naturalWidth) + gap;
    });
    return canvas;
  }

  function imageToAscii(item, columns, mode) {
    const width = Math.min(240, Math.max(20, columns));
    const height = Math.max(1, Math.round(width * item.image.naturalHeight / item.image.naturalWidth * .5));
    const canvas = newCanvas(width, height);
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(item.image, 0, 0, width, height);
    const pixels = context.getImageData(0, 0, width, height).data;
    const chars = mode === "blocks" ? "█▓▒░ " : "@%#*+=-:. ";
    let output = "";
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const index = (y * width + x) * 4;
        const brightness = (pixels[index] * .299 + pixels[index + 1] * .587 + pixels[index + 2] * .114) / 255;
        const char = chars[Math.min(chars.length - 1, Math.floor((1 - brightness) * chars.length))];
        output += mode === "html" ? `<span style="color:rgb(${pixels[index]},${pixels[index + 1]},${pixels[index + 2]})">${char === " " ? "&nbsp;" : char}</span>` : char;
      }
      output += mode === "html" ? "<br>" : "\n";
    }
    return mode === "html" ? `<pre style="overflow:auto;font:6px/1 monospace">${output}</pre>` : output;
  }

  function encodeLzw(indices) {
    const clear = 256, end = 257;
    let codeSize = 9, nextCode = 258, bitBuffer = 0, bitCount = 0;
    const bytes = [];
    const dictionary = new Map();
    const emit = (code) => {
      bitBuffer |= code << bitCount;
      bitCount += codeSize;
      while (bitCount >= 8) {
        bytes.push(bitBuffer & 255);
        bitBuffer >>>= 8;
        bitCount -= 8;
      }
    };
    emit(clear);
    if (indices.length) {
      let prefix = indices[0];
      for (let i = 1; i < indices.length; i++) {
        const symbol = indices[i];
        const key = prefix * 256 + symbol;
        const found = dictionary.get(key);
        if (found !== undefined) {
          prefix = found;
        } else {
          emit(prefix);
          if (nextCode < 4096) {
            dictionary.set(key, nextCode++);
            if (nextCode === (1 << codeSize) && codeSize < 12) codeSize++;
          } else {
            emit(clear);
            dictionary.clear();
            codeSize = 9;
            nextCode = 258;
          }
          prefix = symbol;
        }
      }
      emit(prefix);
    }
    emit(end);
    if (bitCount) bytes.push(bitBuffer & 255);
    return new Uint8Array(bytes);
  }

  async function encodeAnimatedGif(items, width, delay) {
    if (items.length < 2) throw new Error("Select at least two images to create an animation.");
    if (items.length > 30) throw new Error("GIF Maker supports up to 30 frames at a time.");
    const requestedWidth = Math.min(800, Math.max(32, Math.floor(width)));
    const targetWidth = Math.min(requestedWidth, Math.max(...items.map((item) => item.image.naturalWidth)));
    const sourceMaxHeight = Math.max(...items.map((item) => item.image.naturalHeight * targetWidth / item.image.naturalWidth));
    const height = Math.max(1, Math.min(12000, Math.round(sourceMaxHeight)));
    const frameBytes = targetWidth * height * items.length;
    if (frameBytes > 12_000_000) throw new Error("The selected frames are too large to encode safely. Reduce the output width or number of images.");
    const bytes = [];
    const write = (...values) => values.forEach((value) => bytes.push(value & 255));
    const writeU16 = (value) => write(value & 255, (value >> 8) & 255);
    for (const char of "GIF89a") write(char.charCodeAt(0));
    writeU16(targetWidth); writeU16(height); write(0xf7, 0, 0);
    for (let index = 0; index < 256; index++) {
      const r = (index >> 5) & 7, g = (index >> 2) & 7, b = index & 3;
      write(Math.round(r * 255 / 7), Math.round(g * 255 / 7), Math.round(b * 255 / 3));
    }
    write(0x21, 0xff, 0x0b, ...Array.from("NETSCAPE2.0", (char) => char.charCodeAt(0)), 3, 1, 0, 0, 0);
    const delayCs = Math.max(5, Math.min(500, Math.round(delay / 10)));
    for (const item of items) {
      const canvas = newCanvas(targetWidth, height);
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, targetWidth, height);
      const scale = Math.min(targetWidth / item.image.naturalWidth, height / item.image.naturalHeight);
      const frameWidth = item.image.naturalWidth * scale, frameHeight = item.image.naturalHeight * scale;
      context.drawImage(item.image, (targetWidth - frameWidth) / 2, (height - frameHeight) / 2, frameWidth, frameHeight);
      const pixels = context.getImageData(0, 0, targetWidth, height).data;
      const indexed = new Uint8Array(targetWidth * height);
      for (let i = 0, p = 0; i < pixels.length; i += 4, p++) {
        indexed[p] = (pixels[i] >> 5) << 5 | (pixels[i + 1] >> 5) << 2 | (pixels[i + 2] >> 6);
      }
      const lzw = encodeLzw(indexed);
      write(0x21, 0xf9, 4, 0, delayCs, delayCs >> 8, 0, 0);
      write(0x2c, 0, 0, 0, 0);
      writeU16(targetWidth); writeU16(height); write(0, 8);
      for (let offset = 0; offset < lzw.length; offset += 255) {
        const length = Math.min(255, lzw.length - offset);
        write(length);
        for (let i = 0; i < length; i++) write(lzw[offset + i]);
      }
      write(0);
    }
    write(0x3b);
    return new Blob([new Uint8Array(bytes)], { type: "image/gif" });
  }

  function stripMetadata(file) {
    return file.arrayBuffer().then((buffer) => {
      const bytes = new Uint8Array(buffer);
      const view = new DataView(buffer);
      if (file.type === "image/png" || /\.png$/i.test(file.name)) {
        const signature = [137, 80, 78, 71, 13, 10, 26, 10];
        if (!signature.every((value, index) => bytes[index] === value)) throw new Error("The PNG header is invalid.");
        const chunks = [bytes.slice(0, 8)];
        const strip = new Set(["eXIf", "tEXt", "zTXt", "iTXt"]);
        let offset = 8;
        while (offset + 12 <= bytes.length) {
          const length = view.getUint32(offset);
          const type = String.fromCharCode(...bytes.slice(offset + 4, offset + 8));
          const end = offset + length + 12;
          if (end > bytes.length) throw new Error("The PNG contains a truncated chunk.");
          if (!strip.has(type)) chunks.push(bytes.slice(offset, end));
          offset = end;
          if (type === "IEND") break;
        }
        return new Blob(chunks, { type: "image/png" });
      }
      if (file.type === "image/jpeg" || /\.jpe?g$/i.test(file.name)) {
        const chunks = [bytes.slice(0, 2)];
        let offset = 2;
        while (offset < bytes.length) {
          if (bytes[offset] !== 0xff) { chunks.push(bytes.slice(offset)); break; }
          let markerEnd = offset + 1;
          while (markerEnd < bytes.length && bytes[markerEnd] === 0xff) markerEnd++;
          const marker = bytes[markerEnd];
          if (marker === 0xda || marker === 0xd9) { chunks.push(bytes.slice(offset)); break; }
          const length = (bytes[markerEnd + 1] << 8) | bytes[markerEnd + 2];
          const end = markerEnd + 1 + length;
          if (end > bytes.length || length < 2) throw new Error("The JPEG contains an invalid segment.");
          const isMetadata = marker === 0xe1 || marker === 0xed || marker === 0xfe;
          if (!isMetadata) chunks.push(bytes.slice(offset, end));
          offset = end;
        }
        return new Blob(chunks, { type: "image/jpeg" });
      }
      if (file.type === "image/webp" || /\.webp$/i.test(file.name)) {
        if (String.fromCharCode(...bytes.slice(0, 4)) !== "RIFF" || String.fromCharCode(...bytes.slice(8, 12)) !== "WEBP") {
          throw new Error("The WebP header is invalid.");
        }
        const chunks = [];
        let offset = 12;
        let flags = null;
        while (offset + 8 <= bytes.length) {
          const type = String.fromCharCode(...bytes.slice(offset, offset + 4));
          const length = view.getUint32(offset + 4, true);
          const end = offset + 8 + length + (length % 2);
          if (end > bytes.length) throw new Error("The WebP contains a truncated chunk.");
          if (type === "VP8X" && length >= 10) {
            const chunk = bytes.slice(offset, end);
            chunk[8] &= ~0x0c;
            flags = chunk;
            chunks.push(chunk);
          } else if (type !== "EXIF" && type !== "XMP ") {
            chunks.push(bytes.slice(offset, end));
          }
          offset = end;
        }
        if (!chunks.length) throw new Error("The WebP file has no image chunks.");
        const total = 12 + chunks.reduce((sum, chunk) => sum + chunk.length, 0);
        const output = new Uint8Array(total);
        output.set(bytes.slice(0, 12), 0);
        let cursor = 12;
        chunks.forEach((chunk) => { output.set(chunk, cursor); cursor += chunk.length; });
        const outputView = new DataView(output.buffer);
        outputView.setUint32(4, total - 8, true);
        return new Blob([output], { type: "image/webp" });
      }
      throw new Error("Metadata removal currently supports JPEG, PNG and WebP files.");
    });
  }

  function decodeGifLzw(data, minimumCodeSize, expectedPixels) {
    const clear = 1 << minimumCodeSize, end = clear + 1;
    let codeSize = minimumCodeSize + 1;
    let nextCode = end + 1;
    let bitOffset = 0;
    let dictionary = [];
    const reset = () => {
      dictionary = Array.from({ length: clear }, (_, index) => [index]);
      dictionary[clear] = [];
      dictionary[end] = [];
      codeSize = minimumCodeSize + 1;
      nextCode = end + 1;
    };
    const readCode = () => {
      let value = 0;
      for (let bit = 0; bit < codeSize; bit++) {
        const absolute = bitOffset + bit;
        if (absolute >= data.length * 8) return null;
        value |= ((data[absolute >> 3] >> (absolute & 7)) & 1) << bit;
      }
      bitOffset += codeSize;
      return value;
    };
    reset();
    const output = new Uint8Array(expectedPixels);
    let outputOffset = 0;
    let previous = null;
    while (outputOffset < expectedPixels) {
      const code = readCode();
      if (code === null || code === end) break;
      if (code === clear) {
        reset();
        previous = null;
        continue;
      }
      let entry;
      if (dictionary[code]) entry = dictionary[code];
      else if (code === nextCode && previous) entry = previous.concat(previous[0]);
      else throw new Error("The GIF contains an invalid LZW code stream.");
      for (let i = 0; i < entry.length && outputOffset < expectedPixels; i++) output[outputOffset++] = entry[i];
      if (previous && nextCode < 4096) {
        dictionary[nextCode++] = previous.concat(entry[0]);
        if (nextCode === (1 << codeSize) && codeSize < 12) codeSize++;
      }
      previous = entry;
    }
    if (outputOffset < expectedPixels) throw new Error("The GIF frame data is truncated.");
    return output;
  }

  async function extractGifFrames(file) {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const view = new DataView(buffer);
    const header = String.fromCharCode(...bytes.slice(0, 6));
    if (header !== "GIF87a" && header !== "GIF89a") throw new Error("The selected file is not a valid GIF.");
    const width = view.getUint16(6, true), height = view.getUint16(8, true);
    if (!width || !height || width * height > 40_000_000) throw new Error("The GIF dimensions are invalid or too large.");
    const packed = bytes[10];
    let offset = 13;
    let globalPalette = null;
    if (packed & 0x80) {
      const size = 3 * (1 << ((packed & 7) + 1));
      globalPalette = bytes.slice(offset, offset + size);
      offset += size;
    }
    let transparency = -1;
    const frames = [];
    let totalFramePixels = 0;
    const readSubBlocks = () => {
      const chunks = [];
      let length = 0;
      while (offset < bytes.length) {
        const size = bytes[offset++];
        if (!size) break;
        if (offset + size > bytes.length) throw new Error("The GIF contains a truncated data block.");
        chunks.push(bytes.slice(offset, offset + size));
        length += size;
        offset += size;
      }
      const result = new Uint8Array(length);
      let cursor = 0;
      chunks.forEach((chunk) => { result.set(chunk, cursor); cursor += chunk.length; });
      return result;
    };
    while (offset < bytes.length && frames.length < 60) {
      const marker = bytes[offset++];
      if (marker === 0x3b) break;
      if (marker === 0x21) {
        const label = bytes[offset++];
        if (label === 0xf9) {
          const blockSize = bytes[offset++];
          const flags = bytes[offset];
          if (flags & 1) transparency = bytes[offset + 3];
          offset += blockSize + 1;
        } else {
          readSubBlocks();
        }
        continue;
      }
      if (marker !== 0x2c || offset + 9 > bytes.length) throw new Error("The GIF frame structure is invalid.");
      const left = view.getUint16(offset, true), top = view.getUint16(offset + 2, true);
      const frameWidth = view.getUint16(offset + 4, true), frameHeight = view.getUint16(offset + 6, true);
      const descriptor = bytes[offset + 8];
      offset += 9;
      let palette = globalPalette;
      if (descriptor & 0x80) {
        const length = 3 * (1 << ((descriptor & 7) + 1));
        palette = bytes.slice(offset, offset + length);
        offset += length;
      }
      const minimumCodeSize = bytes[offset++];
      const compressed = readSubBlocks();
      totalFramePixels += frameWidth * frameHeight;
      if (!palette || !frameWidth || !frameHeight || totalFramePixels > 24_000_000) throw new Error("The GIF frames exceed the supported size limit.");
      const indexes = decodeGifLzw(compressed, minimumCodeSize, frameWidth * frameHeight);
      const ordered = new Uint8Array(indexes.length);
      if (descriptor & 0x40) {
        let target = 0;
        for (const [start, step] of [[0, 8], [4, 8], [2, 4], [1, 2]]) {
          for (let y = start; y < frameHeight; y += step) {
            ordered.set(indexes.slice(y * frameWidth, (y + 1) * frameWidth), target);
            target += frameWidth;
          }
        }
      } else {
        ordered.set(indexes);
      }
      const canvas = newCanvas(frameWidth, frameHeight);
      const context = canvas.getContext("2d");
      const imageData = context.createImageData(frameWidth, frameHeight);
      for (let i = 0; i < ordered.length; i++) {
        const color = ordered[i] * 3, destination = i * 4;
        imageData.data[destination] = palette[color] || 0;
        imageData.data[destination + 1] = palette[color + 1] || 0;
        imageData.data[destination + 2] = palette[color + 2] || 0;
        imageData.data[destination + 3] = ordered[i] === transparency ? 0 : 255;
      }
      context.putImageData(imageData, 0, 0);
      frames.push({ left, top, canvas, imageData });
      transparency = -1;
    }
    if (!frames.length) throw new Error("No image frames were found in this GIF.");
    const outputs = [];
    for (let i = 0; i < frames.length; i++) {
      outputs.push({
        name: `${file.name.replace(/\.[^.]+$/, "")}-frame-${String(i + 1).padStart(3, "0")}.png`,
        blob: await canvasBlob(frames[i].canvas, "image/png")
      });
    }
    return outputs;
  }

  function readExifSummary(file) {
    return file.arrayBuffer().then((buffer) => {
      const bytes = new Uint8Array(buffer);
      const tags = [];
      if (file.type !== "image/jpeg" && !/\.jpe?g$/i.test(file.name)) return tags;
      let offset = 2;
      while (offset + 4 < bytes.length && bytes[offset] === 0xff) {
        const marker = bytes[offset + 1];
        const length = (bytes[offset + 2] << 8) + bytes[offset + 3];
        if (marker === 0xe1 && length > 14 && String.fromCharCode(...bytes.slice(offset + 4, offset + 10)) === "Exif\u0000\u0000") {
          const tiff = offset + 10;
          const little = bytes[tiff] === 0x49 && bytes[tiff + 1] === 0x49;
          const view = new DataView(buffer);
          const u16 = (at) => view.getUint16(at, little);
          const u32 = (at) => view.getUint32(at, little);
          if (u16(tiff + 2) !== 42) return tags;
          const ifd = tiff + u32(tiff + 4);
          const count = Math.min(u16(ifd), 512);
          const names = { 0x010f: "Camera make", 0x0110: "Camera model", 0x0132: "Date modified", 0x9003: "Date taken", 0x0131: "Software" };
          let gpsIfd = 0;
          for (let i = 0; i < count; i++) {
            const entry = ifd + 2 + i * 12;
            const tag = u16(entry), type = u16(entry + 2), items = u32(entry + 4);
            if (tag === 0x8825 && type === 4 && items === 1) gpsIfd = tiff + u32(entry + 8);
            if (!names[tag] || type !== 2 || !items || items > 512) continue;
            const valueOffset = items <= 4 ? entry + 8 : tiff + u32(entry + 8);
            const value = String.fromCharCode(...bytes.slice(valueOffset, valueOffset + items)).replace(/\0/g, "").trim();
            if (value) tags.push(`${names[tag]}: ${value}`);
          }
          if (gpsIfd && gpsIfd + 2 < bytes.length) {
            const gpsCount = Math.min(u16(gpsIfd), 128);
            const gps = {};
            for (let i = 0; i < gpsCount; i++) {
              const entry = gpsIfd + 2 + i * 12;
              if (entry + 12 > bytes.length) break;
              const tag = u16(entry), type = u16(entry + 2), items = u32(entry + 4);
              const valueOffset = items <= 4 ? entry + 8 : tiff + u32(entry + 8);
              if ((tag === 1 || tag === 3) && type === 2) {
                gps[tag] = String.fromCharCode(...bytes.slice(valueOffset, valueOffset + Math.min(items, 8))).replace(/\0/g, "");
              } else if ((tag === 2 || tag === 4) && type === 5 && items >= 3 && items <= 3) {
                gps[tag] = [0, 1, 2].map((index) => {
                  const at = valueOffset + index * 8;
                  return view.getUint32(at, little) / Math.max(1, view.getUint32(at + 4, little));
                });
              }
            }
            const coordinate = (values, reference) => {
              if (!values || !reference) return null;
              const degrees = values[0] + values[1] / 60 + values[2] / 3600;
              return `${reference === "S" || reference === "W" ? -degrees : degrees}`;
            };
            const latitude = coordinate(gps[2], gps[1]);
            const longitude = coordinate(gps[4], gps[3]);
            if (latitude !== null && longitude !== null) tags.push(`GPS coordinates: ${latitude}, ${longitude}`);
          }
          return tags;
        }
        if (marker === 0xda || marker === 0xd9 || length < 2) break;
        offset += length + 2;
      }
      return tags;
    });
  }

  async function runAction(action, items) {
    const first = items[0];
    const mime = readValue("format", convertFormats[action] || "image/png");
    const quality = Math.max(.2, Math.min(1, readNumber("quality", 90) / 100));
    if (action === "image-metadata") {
      const exif = await readExifSummary(first.file);
      return { message: `File: ${first.file.name}\nType: ${first.file.type || "unknown"}\nDimensions: ${first.image.naturalWidth} × ${first.image.naturalHeight} px\nSize: ${first.file.size.toLocaleString()} bytes\n${exif.length ? exif.join("\n") : "No readable JPEG camera metadata found."}` };
    }
    if (action === "image-viewer") {
      return { viewer: items, zoom: readNumber("zoom", 100) };
    }
    if (action === "gif-maker") {
      const blob = await encodeAnimatedGif(items, readNumber("width", 480), readNumber("delay", 500));
      return { outputs: [{ name: "animated.gif", blob }] };
    }
    if (action === "gif-frames") {
      if (!first.file.type.includes("gif") && !/\.gif$/i.test(first.file.name)) throw new Error("Choose an animated GIF file.");
      return { outputs: await extractGifFrames(first.file), zip: true };
    }
    if (action === "webcam-photo") {
      const video = document.getElementById("suite-video");
      if (!video || !video.videoWidth) throw new Error("Start the camera and take a photo first.");
      const canvas = newCanvas(video.videoWidth, video.videoHeight);
      canvas.getContext("2d").drawImage(video, 0, 0);
      return { outputs: [{ name: "webcam-photo.png", blob: await canvasBlob(canvas, "image/png") }], preview: canvas };
    }
    if (action === "remove-metadata") {
      const blob = await stripMetadata(first.file);
      return { outputs: [{ name: outputName(first.file, "metadata-removed", blob.type), blob }] };
    }
    if (action === "ascii") return { message: imageToAscii(first, readNumber("columns", 100), readValue("mode", "plain")), html: readValue("mode", "plain") === "html" };
    if (action === "image-splitter") {
      const columns = Math.min(20, Math.max(1, Math.floor(readNumber("columns", 3))));
      const rows = Math.min(20, Math.max(1, Math.floor(readNumber("rows", 3))));
      const outputs = [];
      for (let rowIndex = 0; rowIndex < rows; rowIndex++) {
        for (let column = 0; column < columns; column++) {
          const x = Math.floor(first.image.naturalWidth * column / columns);
          const y = Math.floor(first.image.naturalHeight * rowIndex / rows);
          const width = Math.floor(first.image.naturalWidth * (column + 1) / columns) - x;
          const height = Math.floor(first.image.naturalHeight * (rowIndex + 1) / rows) - y;
          const canvas = newCanvas(width, height);
          canvas.getContext("2d").drawImage(first.image, x, y, width, height, 0, 0, width, height);
          outputs.push({ name: `${first.file.name.replace(/\.[^.]+$/, "")}-${rowIndex + 1}-${column + 1}.png`, blob: await canvasBlob(canvas, "image/png") });
        }
      }
      return { outputs, zip: true };
    }
    if (action === "image-combiner" || action === "stitch-vertical" || action === "stitch-horizontal") {
      const direction = action === "stitch-vertical" ? "vertical" : action === "stitch-horizontal" ? "horizontal" : readValue("direction", "horizontal");
      const canvas = composeImages(items, direction, readNumber("gap", 0), readValue("background", "#ffffff"));
      return { outputs: [{ name: "combined-image.png", blob: await canvasBlob(canvas, "image/png") }], preview: canvas };
    }
    if (action === "contact-sheet") {
      const columns = Math.min(12, Math.max(1, Math.floor(readNumber("columns", 4))));
      const tile = Math.min(1000, Math.max(48, Math.floor(readNumber("tile", 220))));
      const rows = Math.ceil(items.length / columns);
      const caption = Math.max(8, readNumber("caption-size", 14));
      const canvas = newCanvas(columns * tile, rows * (tile + caption + 12));
      const context = canvas.getContext("2d");
      context.fillStyle = "#f3f4f6"; context.fillRect(0, 0, canvas.width, canvas.height);
      items.forEach((item, index) => {
        const x = index % columns * tile, y = Math.floor(index / columns) * (tile + caption + 12);
        const scale = Math.min(tile / item.image.naturalWidth, tile / item.image.naturalHeight);
        const width = item.image.naturalWidth * scale, height = item.image.naturalHeight * scale;
        context.fillStyle = "#fff"; context.fillRect(x, y, tile, tile);
        context.drawImage(item.image, x + (tile - width) / 2, y + (tile - height) / 2, width, height);
        context.fillStyle = "#252938"; context.font = `${caption}px Arial`; context.textAlign = "center";
        context.fillText(item.file.name, x + tile / 2, y + tile + caption + 4, tile - 8);
      });
      return { outputs: [{ name: "contact-sheet.png", blob: await canvasBlob(canvas, "image/png") }], preview: canvas };
    }
    if (action === "image-compare") {
      if (items.length !== 2) throw new Error("Select exactly two images to compare.");
      const width = Math.min(items[0].image.naturalWidth, items[1].image.naturalWidth);
      const height = Math.min(items[0].image.naturalHeight, items[1].image.naturalHeight);
      const mode = readValue("view", "wipe");
      const canvas = newCanvas(mode === "overlay" ? width : width * 2, height);
      const context = canvas.getContext("2d");
      context.drawImage(items[0].image, 0, 0, width, height);
      if (mode === "difference") {
        context.globalCompositeOperation = "difference";
        context.drawImage(items[1].image, 0, 0, width, height);
        context.globalCompositeOperation = "source-over";
        context.drawImage(items[0].image, width, 0, width, height);
        context.globalCompositeOperation = "difference";
        context.drawImage(items[1].image, width, 0, width, height);
        context.globalCompositeOperation = "source-over";
      } else if (mode === "overlay") {
        context.globalAlpha = .5;
        context.drawImage(items[1].image, 0, 0, width, height);
        context.globalAlpha = 1;
      } else {
        context.drawImage(items[1].image, width, 0, width, height);
      }
      return { outputs: [{ name: `comparison-${mode}.png`, blob: await canvasBlob(canvas, "image/png") }], preview: canvas };
    }

    const outputs = [];
    for (let index = 0; index < items.length; index++) {
      const item = items[index];
      let canvas;
      if (action === "batch-processor") {
        const maxWidth = readNumber("max-width", 0);
        const ratio = maxWidth > 0
          ? Math.min(1, maxWidth / item.image.naturalWidth)
          : Math.min(1, 1200 / item.image.naturalWidth, 800 / item.image.naturalHeight);
        canvas = canvasFromImage(item, Math.round(item.image.naturalWidth * ratio), Math.round(item.image.naturalHeight * ratio));
      } else if (action === "batch-resize") {
        let width = readNumber("width", 1200), height = readNumber("height", 800);
        const fit = document.getElementById("suite-keep-ratio");
        if (fit && fit.checked) {
          const ratio = Math.min(width / item.image.naturalWidth, height / item.image.naturalHeight, 1);
          width = Math.round(item.image.naturalWidth * ratio); height = Math.round(item.image.naturalHeight * ratio);
        }
        canvas = canvasFromImage(item, width, height);
      } else if (action === "batch-convert") {
        canvas = canvasFromImage(item);
      } else if (action === "batch-compress" || action === "image-optimizer") {
        const maxWidth = readNumber("max-width", 0);
        const ratio = maxWidth > 0 ? Math.min(1, maxWidth / item.image.naturalWidth) : 1;
        canvas = canvasFromImage(item, Math.round(item.image.naturalWidth * ratio), Math.round(item.image.naturalHeight * ratio));
      } else if (convertFormats[action]) {
        canvas = canvasFromImage(item);
      } else if (effectActions.has(action)) {
        canvas = applyEffect(canvasFromImage(item), action);
      } else if (action === "photo-editor") {
        const filter = `brightness(${readNumber("brightness", 100)}%) contrast(${readNumber("contrast", 100)}%) saturate(${readNumber("saturation", 100)}%)`;
        canvas = canvasFromImage(item, item.image.naturalWidth, item.image.naturalHeight, filter);
        const rotation = readNumber("rotation", 0);
        if (rotation) canvas = rotateCanvas(canvas, rotation);
        const cropRatio = readValue("crop-ratio", "free");
        if (cropRatio !== "free") canvas = cropCanvasToRatio(canvas, cropRatio);
        const annotation = readValue("caption", "");
        if (annotation) addText(canvas.getContext("2d"), annotation, canvas.width / 2, canvas.height - 32, Math.max(14, canvas.width / 28), readValue("text-color", "#ffffff"));
      } else if (action === "transform-batch" || action === "batch-rotate") {
        canvas = drawRotated(item, readNumber("rotation", 0), readValue("flip", "none"));
      } else if (action === "batch-crop") {
        canvas = cropToRatio(item, readValue("ratio", "1:1"));
      } else if (action === "flip") {
        canvas = drawRotated(item, 0, readValue("flip", "horizontal"));
      } else if (action === "rounded-corners" || action === "circle-crop") {
        canvas = canvasFromImage(item);
        const context = canvas.getContext("2d");
        context.globalCompositeOperation = "destination-in";
        context.beginPath();
        if (action === "circle-crop") {
          const side = Math.min(canvas.width, canvas.height);
          const crop = newCanvas(side, side);
          const c = crop.getContext("2d");
          const size = readValue("fit", "cover") === "cover" ? Math.max(side / canvas.width, side / canvas.height) : Math.min(side / canvas.width, side / canvas.height);
          const w = canvas.width * size, h = canvas.height * size;
          c.drawImage(canvas, (side - w) / 2, (side - h) / 2, w, h);
          c.globalCompositeOperation = "destination-in";
          c.beginPath(); c.arc(side / 2, side / 2, side / 2, 0, Math.PI * 2); c.fill();
          canvas = crop;
        } else {
          const radius = Math.min(canvas.width, canvas.height) * Math.max(0, readNumber("radius", 15)) / 100 / 2;
          context.roundRect(0, 0, canvas.width, canvas.height, radius);
          context.fill();
        }
      } else if (action === "border-frame") {
        const padding = readNumber("padding", 24), border = readNumber("border-width", 0);
        const frame = newCanvas(item.image.naturalWidth + (padding + border) * 2, item.image.naturalHeight + (padding + border) * 2);
        const context = frame.getContext("2d");
        context.fillStyle = readValue("background", "#ffffff"); context.fillRect(0, 0, frame.width, frame.height);
        context.strokeStyle = readValue("border-color", "#d9dce6"); context.lineWidth = border;
        if (border) context.strokeRect(border / 2, border / 2, frame.width - border, frame.height - border);
        context.drawImage(item.image, padding + border, padding + border);
        canvas = frame;
      } else if (action.startsWith("mockup-") || action === "screenshot-studio") {
        canvas = drawFramed(item, action);
      } else if (action === "blur-redact" || action === "pixelate-area") {
        canvas = canvasFromImage(item);
        const x = Math.min(canvas.width, Math.max(0, readNumber("x", 0)));
        const y = Math.min(canvas.height, Math.max(0, readNumber("y", 0)));
        const width = Math.min(canvas.width - x, readNumber("width", 120));
        const height = Math.min(canvas.height - y, readNumber("height", 80));
        const context = canvas.getContext("2d");
        if (action === "blur-redact" && readValue("mode", "blur") === "solid") {
          context.fillStyle = readValue("redact-color", "#000000"); context.fillRect(x, y, width, height);
        } else if (action === "blur-redact" && readValue("mode", "blur") === "blur") {
          context.save(); context.filter = `blur(${Math.max(4, Math.min(width, height) / 12)}px)`;
          context.drawImage(canvas, x, y, width, height, x - 12, y - 12, width + 24, height + 24);
          context.restore();
        } else {
          const block = Math.max(2, readNumber("pixel-size", 16));
          const crop = context.getImageData(x, y, width, height);
          const small = newCanvas(Math.max(1, Math.ceil(width / block)), Math.max(1, Math.ceil(height / block)));
          small.getContext("2d").putImageData(crop, 0, 0);
          context.imageSmoothingEnabled = false;
          context.drawImage(small, 0, 0, small.width, small.height, x, y, width, height);
          context.imageSmoothingEnabled = true;
        }
      } else if (action === "remove-background" || action === "remove-white-background" || action === "signature-extractor" || action === "green-screen") {
        canvas = canvasFromImage(item);
        const { context, data } = imagePixels(canvas);
        const px = data.data, width = canvas.width, height = canvas.height;
        const tolerance = readNumber("tolerance", action === "remove-white-background" || action === "signature-extractor" ? 88 : 36);
        const key = action === "green-screen" ? (readValue("key-color", "green") === "green" ? [0, 255, 0] : [0, 0, 255]) :
          action === "remove-background" ? hexRgb(readValue("background-color", "#ffffff")) : [255, 255, 255];
        const whiteThreshold = 255 - (100 - tolerance) * 2.55;
        const limit = tolerance * 1.75;
        if (action === "remove-white-background" || action === "signature-extractor") {
          for (let i = 0; i < px.length; i += 4) {
            if ((px[i] + px[i + 1] + px[i + 2]) / 3 >= whiteThreshold) px[i + 3] = 0;
          }
          context.putImageData(data, 0, 0);
        } else {
          const visited = new Uint8Array(width * height);
          const queue = new Int32Array(width * height);
          let head = 0, tail = 0;
          const enqueue = (position) => {
            if (visited[position]) return;
            visited[position] = 1;
            queue[tail++] = position;
          };
          for (let x = 0; x < width; x++) { enqueue(x); enqueue((height - 1) * width + x); }
          for (let y = 1; y < height - 1; y++) { enqueue(y * width); enqueue(y * width + width - 1); }
          const matches = (i) => Math.sqrt((px[i] - key[0]) ** 2 + (px[i + 1] - key[1]) ** 2 + (px[i + 2] - key[2]) ** 2) < limit;
          while (head < tail) {
            const pos = queue[head++];
            const i = pos * 4;
            if (!matches(i)) continue;
            px[i + 3] = 0;
            const x = pos % width, y = Math.floor(pos / width);
            if (x > 0) enqueue(pos - 1);
            if (x < width - 1) enqueue(pos + 1);
            if (y > 0) enqueue(pos - width);
            if (y < height - 1) enqueue(pos + width);
          }
          context.putImageData(data, 0, 0);
        }
      } else if (action === "meme" || action === "caption" || action === "text-overlay") {
        const caption = readValue("caption", "Add your caption");
        if (action === "caption") {
          const bar = Math.max(48, Math.round(item.image.naturalWidth / 6));
          canvas = newCanvas(item.image.naturalWidth, item.image.naturalHeight + bar);
          const context = canvas.getContext("2d");
          const top = readValue("position", "bottom") === "top";
          context.fillStyle = readValue("background", "#ffffff"); context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(item.image, 0, top ? bar : 0);
          context.fillStyle = "#1f2937"; context.font = `bold ${Math.max(16, bar / 3)}px Arial`; context.textAlign = "center";
          context.fillText(caption, canvas.width / 2, top ? bar / 2 : item.image.naturalHeight + bar / 2, canvas.width - 24);
        } else {
          canvas = canvasFromImage(item);
          const context = canvas.getContext("2d");
          if (action === "meme") {
            const size = Math.min(readNumber("font-size", 48), canvas.width / 8);
            addText(context, readValue("top-text", ""), canvas.width / 2, size, size, "#fff", "#000");
            addText(context, readValue("bottom-text", ""), canvas.width / 2, canvas.height - size, size, "#fff", "#000");
          } else {
            const positions = { center: [canvas.width / 2, canvas.height / 2], "top-left": [18, 24], "top-right": [canvas.width - 18, 24], "bottom-left": [18, canvas.height - 24], "bottom-right": [canvas.width - 18, canvas.height - 24] };
            const [x, y] = positions[readValue("position", "center")];
            context.textAlign = readValue("position", "center").includes("right") ? "right" : readValue("position", "center").includes("left") ? "left" : "center";
            addText(context, caption, x, y, Math.min(readNumber("font-size", 48), canvas.width / 6), readValue("text-color", "#ffffff"), readValue("outline-color", "#172033"), context.textAlign);
          }
        }
      } else if (action === "image-to-ico" || action === "app-icon-generator" || action === "favicon-generator") {
        const sizes = action === "image-to-ico" ? [16, 32, 48, 64, 128, 256] :
          action === "app-icon-generator" ? [48, 72, 96, 144, 192, 256, 384, 512, 1024] : [16, 32, 48, 180, 192, 512];
        const icons = [];
        for (const size of sizes) {
          const icon = newCanvas(size, size);
          const context = icon.getContext("2d");
          const scale = Math.max(size / item.image.naturalWidth, size / item.image.naturalHeight);
          const width = item.image.naturalWidth * scale, height = item.image.naturalHeight * scale;
          context.drawImage(item.image, (size - width) / 2, (size - height) / 2, width, height);
          icons.push({ name: `${size}x${size}.png`, blob: await canvasBlob(icon, "image/png") });
        }
        if (action === "image-to-ico") {
          const pngs = await Promise.all(icons.map((icon) => icon.blob.arrayBuffer()));
          const directoryBytes = 6 + pngs.length * 16;
          const totalBytes = directoryBytes + pngs.reduce((sum, png) => sum + png.byteLength, 0);
          const ico = new Uint8Array(totalBytes);
          const view = new DataView(ico.buffer);
          view.setUint16(2, 1, true);
          view.setUint16(4, pngs.length, true);
          let offset = directoryBytes;
          pngs.forEach((png, index) => {
            const entry = 6 + index * 16;
            const size = sizes[index];
            ico[entry] = size === 256 ? 0 : size;
            ico[entry + 1] = size === 256 ? 0 : size;
            view.setUint16(entry + 4, 1, true);
            view.setUint16(entry + 6, 32, true);
            view.setUint32(entry + 8, png.byteLength, true);
            view.setUint32(entry + 12, offset, true);
            ico.set(new Uint8Array(png), offset);
            offset += png.byteLength;
          });
          return { outputs: [{ name: outputName(item.file, "", "image/x-icon"), blob: new Blob([ico], { type: "image/x-icon" }) }] };
        }
        return { outputs: icons, zip: true };
      } else {
        throw new Error(`The "${action}" workflow is not available yet.`);
      }
      const outputMime = action === "image-optimizer" || action === "batch-compress" ? "image/webp" :
        action === "batch-processor" ? "image/webp" :
        action === "batch-convert" ? mime :
        action === "convert-png" || action === "convert-jpeg" || action === "convert-webp" ? convertFormats[action] :
        action === "image-to-ico" ? "image/png" : "image/png";
      const blob = await canvasBlob(canvas, outputMime, quality);
      const suffix = action === "image-optimizer" || action === "batch-compress" ? "optimized" :
        action.startsWith("convert-") ? "" : action.replace(/[^a-z0-9]+/gi, "-");
      outputs.push({ name: outputName(item.file, suffix, outputMime), blob });
      if (action === "image-optimizer" || action === "photo-editor" || effectActions.has(action) || action === "rounded-corners" || action === "circle-crop" || action === "remove-background") {
        if (index === 0) first.previewCanvas = canvas;
      }
    }
    return { outputs, preview: first.previewCanvas || null, zip: outputs.length > 1 || items.length > 1 };
  }

  window.openImageSuiteTool = function openImageSuiteTool(tool, initialFile) {
    const action = tool.action;
    const allowsMultiple = multiActions.has(action);
    const pickId = "suite-files";
    const dropText = allowsMultiple ? "Choose image files" : "Choose an image";
    const actionIntro = `<p class="tool-intro">${escapeHtml(tool.description)} Files stay on this device.`;
    const input = action === "webcam-photo" ? "" :
      `<label class="drop-small" for="${pickId}"><span>＋</span>${dropText} ${allowsMultiple ? "(multiple allowed)" : ""}</label>
      <input id="${pickId}" type="file" accept="image/*" ${allowsMultiple ? "multiple" : ""} hidden>`;
    const fileNames = `<p class="tool-intro" id="suite-file-names"></p>`;
    const camera = action === "webcam-photo"
      ? `<video id="suite-video" autoplay playsinline style="display:block;width:100%;max-height:300px;background:#17171b;border-radius:8px"></video>
        <button class="action-button" id="suite-camera" type="button">Start camera</button>`
      : "";
    const runLabel = action === "webcam-photo" ? "Take photo" : action === "image-metadata" ? "Read metadata" :
      action === "image-viewer" ? "Refresh viewer" : action === "remove-metadata" ? "Remove metadata" : "Process image";
    const canRun = action !== "image-viewer" && action !== "image-metadata";
    const mediaHtml = `<div class="design-preview" id="suite-preview">Select a local image to begin.</div>`;
    const controls = controlsFor(action);
    const box = document.getElementById("dialogBody");
    box.innerHTML = actionIntro + "</p>" + input + fileNames + camera +
      `<div class="suite-controls">${controls}</div>` +
      `<div class="tool-actions">${canRun ? `<button class="action-button primary" type="button" id="suite-run">${runLabel}</button>` : ""}` +
      `${action === "image-metadata" ? `<button class="action-button primary" type="button" id="suite-run">${runLabel}</button>` : ""}` +
      `${action === "image-viewer" ? `<button class="action-button primary" type="button" id="suite-run">${runLabel}</button>` : ""}` +
      `<button class="action-button" type="button" id="suite-download" hidden>Download</button></div>` +
      mediaHtml + `<pre class="output-box" id="suite-result" aria-live="polite"></pre>`;
    const state = { items: [], urls: [], cameraStream: null, lastOutputs: [], loadVersion: 0 };
    const preview = document.getElementById("suite-preview");
    const result = document.getElementById("suite-result");
    const nameLine = document.getElementById("suite-file-names");
    const downloadButton = document.getElementById("suite-download");
    const cleanup = () => {
      state.urls.forEach((url) => URL.revokeObjectURL(url));
      if (state.cameraStream) state.cameraStream.getTracks().forEach((track) => track.stop());
      state.urls = [];
    };
    const displayItems = () => {
      nameLine.textContent = state.items.length ? `${state.items.length} image${state.items.length === 1 ? "" : "s"} selected: ${state.items.map((item) => item.file.name).join(", ")}` : "";
      if (!state.items.length) {
        preview.textContent = "Select a local image to begin.";
        return;
      }
      const first = state.items[0];
      preview.innerHTML = `<img src="${first.url}" alt="Selected image preview" style="max-width:100%;max-height:240px;object-fit:contain">` +
        (state.items.length > 1 ? `<p>${state.items.length} local images ready</p>` : `<p>${first.image.naturalWidth} × ${first.image.naturalHeight} px</p>`);
    };
    const setItems = async (files) => {
      const version = ++state.loadVersion;
      cleanup();
      state.items = [];
      state.lastOutputs = [];
      result.textContent = "";
      downloadButton.hidden = true;
      displayItems();
      const selected = Array.from(files || []);
      if (!selected.length) { displayItems(); return; }
      if (selected.length > 100) throw new Error("Select no more than 100 files at a time.");
      const total = selected.reduce((sum, file) => sum + file.size, 0);
      if (total > 250 * 1024 * 1024) throw new Error("The combined file size must be under 250 MB.");
      if (!allowsMultiple && selected.length > 1) throw new Error("This tool uses one image at a time.");
      const loaded = [];
      try {
        for (const file of selected) {
          loaded.push(await loadImageFile(file));
          if (version !== state.loadVersion) {
            loaded.forEach((item) => URL.revokeObjectURL(item.url));
            return;
          }
        }
      } catch (error) {
        loaded.forEach((item) => URL.revokeObjectURL(item.url));
        if (version !== state.loadVersion) return;
        displayItems();
        throw error;
      }
      state.items = loaded;
      state.urls = state.items.map((item) => item.url);
      displayItems();
    };
    const setError = (error) => {
      result.classList.add("error");
      result.textContent = error && error.message ? error.message : String(error);
    };
    const run = async () => {
      result.classList.remove("error");
      result.textContent = "Working locally…";
      try {
        if (action === "webcam-photo") {
          const countdown = Math.min(15, Math.max(0, Math.floor(readNumber("countdown", 3))));
          for (let remaining = countdown; remaining > 0; remaining--) {
            result.textContent = `Capturing in ${remaining}…`;
            await new Promise((resolve) => window.setTimeout(resolve, 1000));
          }
        }
        const output = await runAction(action, state.items);
        state.lastOutputs = output.outputs || [];
        if (output.message !== undefined) {
          result.textContent = output.message;
          if (output.html) {
            result.outerHTML = `<div class="output-box" id="suite-result" aria-live="polite">${output.message}</div>`;
          }
          return;
        }
        if (output.viewer) {
          const zoom = Math.max(.1, Math.min(5, output.zoom / 100));
          preview.innerHTML = output.viewer.map((item) => `<figure><img src="${item.url}" alt="${escapeHtml(item.file.name)}" style="max-width:${100 * zoom}%;max-height:400px"><figcaption>${escapeHtml(item.file.name)}</figcaption></figure>`).join("");
          result.textContent = `Showing ${output.viewer.length} image${output.viewer.length === 1 ? "" : "s"}.`;
          return;
        }
        if (output.preview) {
          preview.innerHTML = "";
          const image = document.createElement("img");
          image.src = output.preview.toDataURL("image/png");
          image.alt = "Processed image preview";
          preview.appendChild(image);
        }
        if (output.outputs && output.outputs.length) {
          result.textContent = `${output.outputs.length} output${output.outputs.length === 1 ? "" : "s"} ready. ${output.zip ? "Download as a ZIP." : "Download the result."}`;
          downloadButton.hidden = false;
          downloadButton.textContent = output.zip ? "Download ZIP" : "Download";
          downloadButton.onclick = () => downloadFiles(state.lastOutputs, output.zip).catch(setError);
        } else {
          result.textContent = "Done.";
        }
      } catch (error) {
        setError(error);
      }
    };
    const fileInput = document.getElementById(pickId);
    if (fileInput) fileInput.addEventListener("change", () => setItems(fileInput.files).catch(setError));
    const runButton = document.getElementById("suite-run");
    if (runButton) runButton.addEventListener("click", run);
    if (initialFile && action !== "webcam-photo") setItems([initialFile]).then(() => {
      if (action === "image-viewer" || action === "image-metadata") run();
    }).catch(setError);
    const cameraButton = document.getElementById("suite-camera");
    if (cameraButton) cameraButton.addEventListener("click", async () => {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("Camera access requires a supported browser and a secure HTTPS or localhost page.");
        state.cameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: readValue("facing", "user") }, audio: false
        });
        document.getElementById("suite-video").srcObject = state.cameraStream;
        result.classList.remove("error");
        result.textContent = "Camera is active. Press Take photo to save a still image.";
      } catch (error) {
        setError(error);
      }
    });
    const dialog = document.getElementById("toolDialog");
    if (dialog) dialog.addEventListener("close", cleanup, { once: true });
    if (action === "webcam-photo" && runButton) runButton.addEventListener("click", run);
  };
})();

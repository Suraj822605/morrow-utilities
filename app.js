const tools = [
  { id: "image-resizer", name: "Image Resizer", description: "Resize a picture in a few clicks.", category: "Images", icon: "↗", tone: "lilac", type: "image" },
  { id: "image-compressor", name: "Image Compressor", description: "Shrink an image without leaving your browser.", category: "Images", icon: "◉", tone: "peach", type: "image-compress" },
  { id: "image-inspector", name: "Image Dimensions", description: "Check width, height, aspect ratio and file details.", category: "Images", icon: "⌕", tone: "blue", type: "image-info" },
  { id: "image-converter", name: "Image Converter", description: "Export an image as PNG, JPG or WebP.", category: "Images", icon: "⇄", tone: "lilac", type: "image-action", action: "convert" },
  { id: "image-cropper", name: "Image Cropper", description: "Crop an image by entering its pixel bounds.", category: "Images", icon: "▣", tone: "peach", type: "image-action", action: "crop" },
  { id: "image-rotate", name: "Image Rotator", description: "Rotate, flip and straighten an image.", category: "Images", icon: "⟳", tone: "blue", type: "image-action", action: "rotate" },
  { id: "image-grayscale", name: "Grayscale Image", description: "Convert a photo to black and white.", category: "Images", icon: "◐", tone: "blue", type: "image-action", action: "grayscale" },
  { id: "image-sepia", name: "Sepia Filter", description: "Apply a warm vintage brown tone.", category: "Images", icon: "◒", tone: "yellow", type: "image-action", action: "sepia" },
  { id: "image-blur", name: "Blur Image", description: "Apply a soft blur before downloading.", category: "Images", icon: "◌", tone: "lilac", type: "image-action", action: "blur" },
  { id: "image-watermark", name: "Image Watermark", description: "Stamp text across an image.", category: "Images", icon: "T", tone: "green", type: "image-action", action: "watermark" },
  { id: "image-palette", name: "Color Extractor", description: "Pull dominant colors out of a local image.", category: "Images", icon: "◉", tone: "peach", type: "image-action", action: "palette" },
  { id: "image-base64", name: "Image to Base64", description: "Encode an image as a Base64 data URI.", category: "Images", icon: "01", tone: "yellow", type: "image-action", action: "base64" },
  ...window.imageToolCatalog,
  { id: "pdf-merge", name: "Merge PDFs", description: "Combine PDF files into one document.", category: "PDF", icon: "＋", tone: "peach", type: "pdf", action: "merge" },
  { id: "pdf-split", name: "Split PDF", description: "Break a document into smaller PDFs by page count.", category: "PDF", icon: "⫶", tone: "blue", type: "pdf", action: "split" },
  { id: "pdf-extract", name: "Extract PDF Pages", description: "Save selected pages as a new PDF.", category: "PDF", icon: "▣", tone: "blue", type: "pdf", action: "extract" },
  { id: "pdf-delete", name: "Delete Pages", description: "Remove pages by number or range.", category: "PDF", icon: "−", tone: "peach", type: "pdf", action: "delete" },
  { id: "pdf-reorder", name: "Reorder Pages", description: "Arrange every page in a new sequence.", category: "PDF", icon: "↕", tone: "lilac", type: "pdf", action: "reorder" },
  { id: "pdf-duplicate", name: "Duplicate Pages", description: "Repeat selected pages in place.", category: "PDF", icon: "▣", tone: "yellow", type: "pdf", action: "duplicate" },
  { id: "pdf-rotate", name: "Rotate PDF Pages", description: "Rotate all pages or a selected range.", category: "PDF", icon: "⟳", tone: "lilac", type: "pdf", action: "rotate" },
  { id: "pdf-reverse", name: "Reverse Pages", description: "Turn a document's page order around.", category: "PDF", icon: "⇄", tone: "blue", type: "pdf", action: "reverse" },
  { id: "pdf-odd-even", name: "Extract Odd or Even Pages", description: "Save just the odd- or even-numbered pages.", category: "PDF", icon: "▤", tone: "green", type: "pdf", action: "odd-even" },
  { id: "pdf-watermark", name: "Watermark PDF", description: "Add a sized single or tiled text watermark to selected pages.", category: "PDF", icon: "T", tone: "green", type: "pdf", action: "watermark" },
  { id: "pdf-page-numbers", name: "Add Page Numbers", description: "Place a page number on every page.", category: "PDF", icon: "№", tone: "lilac", type: "pdf", action: "page-numbers" },
  { id: "pdf-date", name: "Add Date", description: "Stamp a chosen date onto every page.", category: "PDF", icon: "◷", tone: "yellow", type: "pdf", action: "date" },
  { id: "pdf-header-footer", name: "Header & Footer", description: "Add a short line of text at the top or bottom.", category: "PDF", icon: "☰", tone: "peach", type: "pdf", action: "header-footer" },
  { id: "pdf-crop", name: "Crop PDF", description: "Trim page edges by entering crop margins.", category: "PDF", icon: "▧", tone: "blue", type: "pdf", action: "crop" },
  { id: "pdf-resize", name: "Resize PDF Pages", description: "Set a new page size while fitting the content.", category: "PDF", icon: "⤢", tone: "lilac", type: "pdf", action: "resize" },
  { id: "pdf-margins", name: "Add Margins", description: "Make room around page content with new margins.", category: "PDF", icon: "□", tone: "green", type: "pdf", action: "margins" },
  { id: "pdf-nup", name: "N-up PDF", description: "Arrange several pages on each sheet.", category: "PDF", icon: "▦", tone: "yellow", type: "pdf", action: "nup" },
  { id: "pdf-booklet", name: "Booklet Maker", description: "Impose pages for printing as a folded booklet.", category: "PDF", icon: "▣", tone: "peach", type: "pdf", action: "booklet" },
  { id: "pdf-front-back", name: "Merge Front & Back Scans", description: "Interleave two scans into one reading-order PDF.", category: "PDF", icon: "⇆", tone: "blue", type: "pdf", action: "front-back" },
  { id: "pdf-info", name: "PDF Inspector", description: "View page count, dimensions and document details.", category: "PDF", icon: "⌕", tone: "yellow", type: "pdf", action: "info" },
  { id: "images-to-pdf", name: "Images to PDF", description: "Bundle PNG and JPEG images into a PDF.", category: "PDF", icon: "▤", tone: "lilac", type: "pdf", action: "images" },
  { id: "pdf-viewer", name: "PDF Viewer", description: "Open and read a PDF in a private in-app preview.", category: "PDF", icon: "▤", tone: "blue", type: "pdf", action: "viewer" },
  { id: "pdf-to-images", name: "PDF to Images", description: "Render selected pages as downloadable images.", category: "PDF", icon: "▧", tone: "peach", type: "pdf", action: "to-images" },
  { id: "pdf-to-jpg", name: "PDF to JPG", description: "Render PDF pages as JPEG images.", category: "PDF", icon: "▧", tone: "yellow", type: "pdf", action: "to-jpg" },
  { id: "pdf-to-png", name: "PDF to PNG", description: "Render PDF pages as lossless PNG images.", category: "PDF", icon: "▧", tone: "green", type: "pdf", action: "to-png" },
  { id: "pdf-to-webp", name: "PDF to WebP", description: "Render PDF pages as WebP images where supported.", category: "PDF", icon: "▧", tone: "lilac", type: "pdf", action: "to-webp" },
  { id: "pdf-to-text", name: "PDF to Text", description: "Extract selectable text from every page.", category: "PDF", icon: "¶", tone: "peach", type: "pdf", action: "to-text" },
  { id: "pdf-word-counter", name: "PDF Word Counter", description: "Count words and characters in the text layer.", category: "PDF", icon: "№", tone: "blue", type: "pdf", action: "word-counter" },
  { id: "pdf-to-html", name: "PDF to HTML", description: "Export the text layer as simple semantic HTML.", category: "PDF", icon: "↗", tone: "yellow", type: "pdf", action: "to-html" },
  { id: "pdf-page-counter", name: "PDF Page Counter", description: "Count pages and see each page's orientation.", category: "PDF", icon: "№", tone: "lilac", type: "pdf", action: "page-counter" },
  { id: "pdf-page-dimensions", name: "PDF Page Size & Orientation", description: "Inspect each page size, rotation and orientation.", category: "PDF", icon: "⤢", tone: "green", type: "pdf", action: "page-dimensions" },
  { id: "pdf-metadata", name: "PDF Metadata", description: "View and update standard document properties.", category: "PDF", icon: "⌕", tone: "peach", type: "pdf", action: "metadata" },
  { id: "pdf-remove-metadata", name: "Remove PDF Metadata", description: "Clear standard document info and XMP metadata.", category: "PDF", icon: "−", tone: "blue", type: "pdf", action: "remove-metadata" },
  { id: "pdf-flatten", name: "Flatten PDF Form", description: "Turn supported form fields into fixed page content.", category: "PDF", icon: "▤", tone: "yellow", type: "pdf", action: "flatten" },
  { id: "pdf-size-analyzer", name: "PDF Size Analyzer", description: "Review file size, pages and PDF object composition.", category: "PDF", icon: "◉", tone: "lilac", type: "pdf", action: "size-analyzer" },
  { id: "pdf-structure", name: "PDF Structure Inspector", description: "Inspect PDF version, forms, annotations and page objects.", category: "PDF", icon: "⌕", tone: "green", type: "pdf", action: "structure" },
  { id: "pdf-version", name: "PDF Version Checker", description: "Check declared version, encryption and tagged structure.", category: "PDF", icon: "01", tone: "peach", type: "pdf", action: "version" },
  { id: "pdf-fonts", name: "PDF Font Inspector", description: "List page fonts and identify embedded font programs.", category: "PDF", icon: "A", tone: "blue", type: "pdf", action: "fonts" },
  { id: "pdf-screenshot", name: "PDF Screenshot", description: "Capture a selected page as a high-resolution PNG.", category: "PDF", icon: "▣", tone: "yellow", type: "pdf", action: "screenshot" },
  { id: "pdf-organizer", name: "PDF Page Organizer", description: "Reorder pages by entering their new sequence.", category: "PDF", icon: "↕", tone: "peach", type: "pdf", action: "organizer" },
  { id: "pdf-delete-range", name: "Remove Pages by Range", description: "Drop page ranges such as 2-4 or 9.", category: "PDF", icon: "−", tone: "blue", type: "pdf", action: "delete" },
  { id: "pdf-annotate", name: "PDF Annotator", description: "Add a text note or translucent highlight to a page.", category: "PDF", icon: "✎", tone: "lilac", type: "pdf", action: "annotate" },
  { id: "pdf-sign", name: "Sign PDF", description: "Place a typed signature on a selected page.", category: "PDF", icon: "✍", tone: "green", type: "pdf", action: "sign" },
  { id: "pdf-redact", name: "Redact PDF (secure)", description: "Permanently remove a selected page area by flattening pages.", category: "PDF", icon: "▰", tone: "peach", type: "pdf", action: "redact" },
  { id: "pdf-compare", name: "Compare PDFs", description: "Compare page counts and rendered page differences.", category: "PDF", icon: "⇆", tone: "blue", type: "pdf", action: "compare" },
  { id: "pdf-bates", name: "Bates Numbering", description: "Add sequential legal document numbers to each page.", category: "PDF", icon: "№", tone: "yellow", type: "pdf", action: "bates" },
  { id: "pdf-attachments", name: "PDF Attachment Extractor", description: "List and download files embedded in the PDF.", category: "PDF", icon: "↥", tone: "lilac", type: "pdf", action: "attachments" },
  { id: "pdf-color-space", name: "PDF Color Space Inspector", description: "Inspect declared page and image color spaces.", category: "PDF", icon: "◉", tone: "green", type: "pdf", action: "color-space" },
  { id: "pdf-compress", name: "Compress PDF", description: "Reduce file size by rasterizing pages at your chosen quality.", category: "PDF", icon: "◌", tone: "yellow", type: "pdf", action: "compress" },
  { id: "pdf-editor", name: "PDF Editor", description: "Quickly add a text note or highlight; use the other PDF tools for forms, pages and redaction.", category: "PDF", icon: "✎", tone: "peach", type: "pdf", action: "editor" },
  { id: "pdf-studio", name: "PDF Studio", description: "A lightweight annotation workspace; signing, watermarking and page tools are available separately.", category: "PDF", icon: "▣", tone: "lilac", type: "pdf", action: "studio" },
  { id: "pdf-extract-images", name: "Extract PDF Images", description: "Save image objects found on PDF pages as PNG files.", category: "PDF", icon: "▧", tone: "green", type: "pdf", action: "extract-images" },
  { id: "text-to-pdf", name: "Text to PDF", description: "Create a paginated PDF from a plain-text file.", category: "PDF", icon: "¶", tone: "blue", type: "pdf", action: "text-to-pdf" },
  { id: "markdown-to-pdf", name: "Markdown to PDF", description: "Create a readable PDF from Markdown text.", category: "PDF", icon: "M", tone: "yellow", type: "pdf", action: "markdown-to-pdf" },
  { id: "docx-to-pdf", name: "Word to PDF", description: "Convert DOCX text into a selectable, paginated PDF.", category: "PDF", icon: "W", tone: "blue", type: "pdf", action: "docx-to-pdf" },
  { id: "pptx-to-pdf", name: "PowerPoint to PDF", description: "Convert slide text from a PPTX file into PDF pages.", category: "PDF", icon: "P", tone: "peach", type: "pdf", action: "pptx-to-pdf" },
  { id: "xlsx-to-pdf", name: "Excel to PDF", description: "Convert spreadsheet and CSV cell values into PDF pages.", category: "PDF", icon: "X", tone: "green", type: "pdf", action: "xlsx-to-pdf" },
  { id: "html-to-pdf", name: "HTML to PDF", description: "Create a simple PDF from sanitized HTML text.", category: "PDF", icon: "<>", tone: "lilac", type: "pdf", action: "html-to-pdf" },
  { id: "pdf-presentation", name: "PDF Presentation Mode", description: "Present pages full-screen with keyboard navigation.", category: "PDF", icon: "▶", tone: "yellow", type: "pdf", action: "presentation" },
  { id: "text-analyzer", name: "Text Analyzer", description: "Words, characters, lines and reading time.", category: "Text", icon: "¶", tone: "peach", type: "text" },
  { id: "case-converter", name: "Case Converter", description: "Switch between common text cases.", category: "Text", icon: "Aa", tone: "yellow", type: "case" },
  ...window.textToolCatalog,
  { id: "json-formatter", name: "JSON Formatter", description: "Format, check and tidy up JSON.", category: "Developer", icon: "{ }", tone: "blue", type: "json" },
  { id: "base64", name: "Base64 Converter", description: "Encode or decode text locally.", category: "Developer", icon: "01", tone: "lilac", type: "base64" },
  { id: "password-generator", name: "Password Generator", description: "Make a strong password on this device.", category: "Developer", icon: "✳", tone: "green", type: "password" },
  { id: "csv-preview", name: "CSV Previewer", description: "Open a CSV and get a quick table preview.", category: "Data", icon: "▦", tone: "green", type: "csv" },
  { id: "unit-converter", name: "Unit Converter", description: "Quickly convert length, weight and temperature.", category: "Everyday", icon: "⇄", tone: "yellow", type: "units" },
  { id: "color-picker", name: "Color Picker", description: "Pick and convert HEX, RGB, HSL and HSV colors.", category: "Design", icon: "◒", tone: "peach", type: "color" },
  { id: "palette-generator", name: "Palette Generator", description: "Create color harmonies, shades, tints and scales.", category: "Design", icon: "◉", tone: "lilac", type: "design", action: "palette-generator" },
  { id: "gradient-generator", name: "Gradient Generator", description: "Build linear, radial and conic CSS gradients.", category: "Design", icon: "◒", tone: "blue", type: "design", action: "gradient-generator" },
  { id: "css-shadow", name: "Shadow Generator", description: "Compose layered CSS box shadows with a live preview.", category: "Design", icon: "▱", tone: "peach", type: "design", action: "css-shadow" },
  { id: "border-radius", name: "Border Radius", description: "Tune each corner and copy the CSS radius.", category: "Design", icon: "▢", tone: "yellow", type: "design", action: "border-radius" },
  { id: "contrast-checker", name: "Contrast Checker", description: "Check WCAG contrast ratios for text and UI colors.", category: "Design", icon: "◐", tone: "green", type: "design", action: "contrast-checker" },
  { id: "type-scale", name: "Type Scale", description: "Generate a modular typographic scale as CSS.", category: "Design", icon: "Aa", tone: "lilac", type: "design", action: "type-scale" },
  { id: "font-pairing", name: "Font Pairing", description: "Preview heading and body font combinations.", category: "Design", icon: "A", tone: "blue", type: "design", action: "font-pairing" },
  { id: "font-preview", name: "Font Preview", description: "Preview local font files with a specimen.", category: "Design", icon: "Aa", tone: "peach", type: "design", action: "font-preview" },
  { id: "svg-viewer", name: "SVG Viewer", description: "Preview and inspect an SVG safely.", category: "Design", icon: "◇", tone: "lilac", type: "design", action: "svg-viewer" },
  { id: "svg-optimizer", name: "SVG Optimizer", description: "Minify SVG markup and remove editor metadata.", category: "Design", icon: "◇", tone: "green", type: "design", action: "svg-optimizer" },
  { id: "svg-to-png", name: "SVG to PNG", description: "Rasterize SVG artwork to PNG at a chosen size.", category: "Design", icon: "▧", tone: "blue", type: "design", action: "svg-to-png" },
  { id: "svg-inspector", name: "SVG Inspector", description: "Inspect SVG dimensions, elements and safety.", category: "Design", icon: "⌕", tone: "yellow", type: "design", action: "svg-inspector" },
  { id: "spacing-calculator", name: "Spacing Calculator", description: "Convert px and rem and generate spacing tokens.", category: "Design", icon: "↕", tone: "peach", type: "design", action: "spacing-calculator" },
  { id: "text-shadow-generator", name: "Text Shadow Generator", description: "Build layered, 3D and neo-brutal text shadows.", category: "Design", icon: "T", tone: "lilac", type: "design", action: "text-shadow-generator" },
  { id: "glassmorphism-generator", name: "Glassmorphism Generator", description: "Create frosted-glass surfaces with backdrop blur.", category: "Design", icon: "▢", tone: "blue", type: "design", action: "glassmorphism-generator" },
  { id: "neumorphism-generator", name: "Neumorphism Generator", description: "Generate soft UI surfaces in raised or pressed styles.", category: "Design", icon: "◒", tone: "peach", type: "design", action: "neumorphism-generator" },
  { id: "neo-brutalism-generator", name: "Neo-Brutalism Generator", description: "Build bold borders, hard shadows and tactile states.", category: "Design", icon: "▰", tone: "yellow", type: "design", action: "neo-brutalism-generator" },
  { id: "css-button-generator", name: "CSS Button Generator", description: "Generate button styles with hover states.", category: "Design", icon: "▰", tone: "green", type: "design", action: "css-button-generator" },
  { id: "css-blob-generator", name: "CSS Blob Generator", description: "Create organic shapes using border-radius CSS.", category: "Design", icon: "◌", tone: "lilac", type: "design", action: "css-blob-generator" },
  { id: "css-noise-generator", name: "CSS Noise Generator", description: "Make a grain texture with a tiny inline SVG.", category: "Design", icon: "▦", tone: "blue", type: "design", action: "css-noise-generator" },
  { id: "clamp-generator", name: "CSS clamp() Generator", description: "Create fluid sizes between viewport widths.", category: "Design", icon: "↔", tone: "peach", type: "design", action: "clamp-generator" },
  { id: "responsive-font-calculator", name: "Responsive Font Calculator", description: "Calculate a fluid font-size clamp() value.", category: "Design", icon: "Aa", tone: "yellow", type: "design", action: "responsive-font-calculator" },
  { id: "color-blindness-simulator", name: "Color Blindness Simulator", description: "Preview an image with common color-vision filters.", category: "Design", icon: "◐", tone: "green", type: "design", action: "color-blindness-simulator" },
  { id: "background-generator", name: "Background Generator", description: "Create gradient, mesh, noise and patterned wallpapers.", category: "Design", icon: "▧", tone: "lilac", type: "design", action: "background-generator" },
  { id: "mesh-gradient-generator", name: "Mesh Gradient Generator", description: "Blend multiple colors into a soft mesh gradient.", category: "Design", icon: "◒", tone: "blue", type: "design", action: "mesh-gradient-generator" },
  { id: "pattern-generator", name: "Pattern Generator", description: "Create dot, grid, stripe and check patterns.", category: "Design", icon: "▦", tone: "peach", type: "design", action: "pattern-generator" },
  { id: "noise-texture-generator", name: "Noise Texture Generator", description: "Generate and download grainy textures as PNG.", category: "Design", icon: "▦", tone: "yellow", type: "design", action: "noise-texture-generator" },
  { id: "css-pattern-generator", name: "CSS Pattern Generator", description: "Build repeating patterns as CSS backgrounds.", category: "Design", icon: "▦", tone: "green", type: "design", action: "css-pattern-generator" },
  { id: "px-rem-converter", name: "px ⇄ rem / em Converter", description: "Convert pixels, rem and em using any root size.", category: "Design", icon: "↔", tone: "lilac", type: "design", action: "px-rem-converter" },
  { id: "viewport-calculator", name: "Viewport Unit Calculator", description: "Convert vw, vh, vmin and vmax to pixels.", category: "Design", icon: "▣", tone: "blue", type: "design", action: "viewport-calculator" },
  { id: "grid-calculator", name: "8px Grid Calculator", description: "Snap measurements to an 8-point or custom grid.", category: "Design", icon: "▦", tone: "peach", type: "design", action: "grid-calculator" },
  { id: "golden-ratio", name: "Golden Ratio Calculator", description: "Split dimensions by φ and build a type scale.", category: "Design", icon: "φ", tone: "yellow", type: "design", action: "golden-ratio" },
  { id: "color-extractor", name: "Color Extractor", description: "Find dominant colors in a local image.", category: "Design", icon: "◉", tone: "green", type: "design", action: "color-extractor" },
  { id: "palette-from-image", name: "Palette from Image", description: "Create a CSS-ready palette from a photo.", category: "Design", icon: "◉", tone: "lilac", type: "design", action: "palette-from-image" },
  { id: "favicon-generator", name: "Favicon Generator", description: "Create a favicon pack of PNG sizes and web app metadata from a logo.", category: "Design", icon: "▣", tone: "blue", type: "design", action: "favicon-generator" },
  { id: "text-favicon", name: "Letter / Emoji Favicon", description: "Make a favicon from text, initials or an emoji.", category: "Design", icon: "A", tone: "peach", type: "design", action: "text-favicon" },
  { id: "sprite-sheet-generator", name: "Sprite Sheet Generator", description: "Pack local images into a PNG sprite sheet.", category: "Design", icon: "▦", tone: "yellow", type: "design", action: "sprite-sheet-generator" },
  { id: "placeholder-image", name: "Placeholder Image Generator", description: "Create dummy images as PNG, JPG, WebP or SVG.", category: "Design", icon: "▧", tone: "green", type: "design", action: "placeholder-image" },
  { id: "css-formatter", name: "CSS Formatter", description: "Beautify CSS rules and media queries.", category: "Design", icon: "{ }", tone: "lilac", type: "design", action: "css-formatter" },
  { id: "css-playground", name: "CSS Playground", description: "Try CSS on a safe live HTML preview.", category: "Design", icon: "▱", tone: "blue", type: "design", action: "css-playground" },
  { id: "code-to-image", name: "Code to Image", description: "Create a highlighted code screenshot for sharing.", category: "Design", icon: "▧", tone: "peach", type: "design", action: "code-to-image" },
  { id: "lorem-ipsum", name: "Lorem Ipsum", description: "Generate placeholder paragraphs, sentences or words.", category: "Design", icon: "¶", tone: "yellow", type: "design", action: "lorem-ipsum" },
  { id: "aspect-ratio", name: "Aspect Ratio Calculator", description: "Calculate and scale dimensions by ratio.", category: "Design", icon: "⤢", tone: "green", type: "design", action: "aspect-ratio" },
  { id: "dpi-calculator", name: "DPI & Print Size", description: "Convert pixels, inches and DPI for printing.", category: "Design", icon: "⤢", tone: "lilac", type: "design", action: "dpi-calculator" }
];

const categoryNames = ["All tools", "Images", "PDF", "Text", "Developer", "Data", "Design", "Everyday"];
document.querySelectorAll(".collection-nav [data-category]").forEach((item) => {
  const count = tools.filter((tool) => tool.category === item.dataset.category).length;
  const badge = item.querySelector(".nav-count");
  if (badge) badge.textContent = count;
});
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
let pdfOutputUrls = [];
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
const themeButton = document.getElementById("themeToggle");
const systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
let themePreference = "system";
function applyTheme(preference, persist) {
  themePreference = preference;
  const isDark = preference === "dark" || preference === "system" && systemThemeQuery.matches;
  document.documentElement.dataset.theme = preference;
  document.documentElement.classList.toggle("theme-dark", isDark);
  document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = isDark ? "#0b1220" : "#f6f7fb";
  const nextTheme = preference === "system" ? "light" : preference === "light" ? "dark" : "system";
  const names = { system: "System", light: "Light", dark: "Dark" };
  themeButton.textContent = preference === "system" ? "◐" : preference === "light" ? "☀" : "☾";
  themeButton.setAttribute("aria-label", `Theme: ${names[preference]}. Click to switch to ${names[nextTheme]}.`);
  themeButton.title = `Theme: ${names[preference]}`;
  if (persist) {
    try { localStorage.setItem("morrow-theme", preference); }
    catch { showToast("Couldn't save this theme preference on your device."); }
  }
}
const savedTheme = document.documentElement.dataset.theme;
applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : "system", false);
themeButton.addEventListener("click", () => {
  const next = themePreference === "system" ? "light" : themePreference === "light" ? "dark" : "system";
  applyTheme(next, true);
});
const updateSystemTheme = () => {
  if (themePreference === "system") applyTheme("system", false);
};
if (systemThemeQuery.addEventListener) systemThemeQuery.addEventListener("change", updateSystemTheme);
else if (systemThemeQuery.addListener) systemThemeQuery.addListener(updateSystemTheme);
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
async function detectFileFormat(file) {
  const header = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const extension = file.name.includes(".") ? file.name.split(".").pop().toLowerCase() : "";
  const ascii = (start, length) => String.fromCharCode(...header.slice(start, start + length));
  const matches = (signature) => signature.every((byte, index) => header[index] === byte);
  if (ascii(0, 5) === "%PDF-") return { name: "PDF", family: "pdf", evidence: "file signature" };
  if (matches([137, 80, 78, 71, 13, 10, 26, 10])) return { name: "PNG image", family: "image", evidence: "file signature" };
  if (matches([255, 216, 255])) return { name: "JPEG image", family: "image", evidence: "file signature" };
  if (["GIF87a", "GIF89a"].includes(ascii(0, 6))) return { name: "GIF image", family: "image", evidence: "file signature" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return { name: "WebP image", family: "image", evidence: "file signature" };
  if (ascii(0, 2) === "BM") return { name: "BMP image", family: "image", evidence: "file signature" };
  const officeZip = matches([80, 75, 3, 4]);
  const officeMimeFamilies = {
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx"
  };
  const zipFormats = {
    docx: "Word document (DOCX)",
    pptx: "PowerPoint presentation (PPTX)",
    xlsx: "Excel workbook (XLSX)"
  };
  const officeFamily = zipFormats[extension] ? extension : officeMimeFamilies[file.type];
  if (officeZip && officeFamily) return { name: zipFormats[officeFamily], family: officeFamily, evidence: "ZIP signature and file metadata" };
  if (officeZip) return { name: "ZIP archive", family: "archive", evidence: "file signature" };
  if (file.type === "text/csv") return { name: "CSV spreadsheet", family: "csv", evidence: "browser MIME type" };
  if (file.type === "text/markdown") return { name: "Markdown document", family: "markdown", evidence: "browser MIME type" };
  if (file.type === "text/html") return { name: "HTML document", family: "html", evidence: "browser MIME type" };

  const formats = {
    pdf: ["PDF", "pdf"], png: ["PNG image", "image"], jpg: ["JPEG image", "image"], jpeg: ["JPEG image", "image"],
    gif: ["GIF image", "image"], webp: ["WebP image", "image"], bmp: ["BMP image", "image"], svg: ["SVG image", "image"],
    json: ["JSON document", "json"], csv: ["CSV spreadsheet", "csv"], txt: ["Plain text", "text"], log: ["Text log", "text"],
    md: ["Markdown document", "markdown"], markdown: ["Markdown document", "markdown"], html: ["HTML document", "html"], htm: ["HTML document", "html"],
    svg: ["SVG image", "svg"], woff: ["WOFF font", "font"], woff2: ["WOFF2 font", "font"], ttf: ["TrueType font", "font"], otf: ["OpenType font", "font"]
  };
  if (formats[extension]) return { name: formats[extension][0], family: formats[extension][1], evidence: "file extension (signature not detected)" };
  if (["font/woff", "font/woff2", "font/ttf", "font/otf", "application/font-sfnt"].includes(file.type)) return { name: "Font file", family: "font", evidence: "browser MIME type" };
  if (file.type === "image/svg+xml") return { name: "SVG image", family: "svg", evidence: "browser MIME type" };
  if (file.type.startsWith("image/")) return { name: `${file.type} image`, family: "image", evidence: "browser MIME type" };
  if (file.type === "application/pdf") return { name: "PDF (unverified)", family: "pdf", evidence: "browser MIME type; signature not detected" };

  const sample = new TextDecoder().decode(header).replace(/^\uFEFF/, "").trimStart();
  if (/^(<!doctype\s+html|<html\b|<head\b|<body\b|<div\b|<main\b|<article\b|<p\b|<h[1-6]\b)/i.test(sample)) return { name: "HTML document", family: "html", evidence: "content signature" };
  if (/^[\[{]/.test(sample) && file.size <= 1024 * 1024) {
    try {
      JSON.parse(await file.text());
      return { name: "JSON document", family: "json", evidence: "valid JSON content" };
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
    }
  }
  if (file.type.startsWith("text/")) return { name: "Text document", family: "text", evidence: "browser MIME type" };
  return { name: "Unknown format", family: "unknown", evidence: "no supported signature found" };
}
function getSuggestedTools(format) {
  const ids = {
    image: ["image-resizer", "image-compressor", "image-inspector", "image-converter", "images-to-pdf"],
    pdf: ["pdf-viewer", "pdf-info", "pdf-to-images", "pdf-to-text", "pdf-compress"],
    json: ["json-formatter"],
    csv: ["csv-preview", "xlsx-to-pdf"],
    text: ["text-analyzer", "text-word-counter", "text-text-cleaner", "text-to-pdf", "case-converter"],
    markdown: ["text-markdown-editor", "text-markdown-preview", "text-markdown-to-html", "text-markdown-formatter", "markdown-to-pdf", "text-analyzer", "text-to-pdf"],
    html: ["text-html-to-markdown", "text-strip-html-tags", "html-to-pdf"],
    docx: ["docx-to-pdf"],
    pptx: ["pptx-to-pdf"],
    xlsx: ["xlsx-to-pdf"],
    svg: ["svg-viewer", "svg-inspector", "svg-optimizer", "svg-to-png"],
    font: ["font-preview"]
  };
  return (ids[format.family] || []).map((id) => tools.find((tool) => tool.id === id)).filter(Boolean);
}
let fileDetectionSequence = 0;
async function handleFiles(files) {
  const file = files && files[0];
  if (!file) return;
  const sequence = ++fileDetectionSequence;
  const notice = document.getElementById("fileNotice");
  notice.hidden = false;
  notice.textContent = "Checking the file format locally…";
  let format;
  try {
    format = await detectFileFormat(file);
  } catch (error) {
    if (sequence !== fileDetectionSequence) return;
    notice.textContent = `Couldn't inspect ${file.name}: ${error instanceof Error ? error.message : "file format detection failed."}`;
    showToast("Couldn't detect this file's format.");
    return;
  }
  if (sequence !== fileDetectionSequence) return;
  const suggestions = getSuggestedTools(format);
  notice.replaceChildren();
  const icon = document.createElement("span");
  icon.className = "recent-file-icon";
  icon.textContent = format.family === "image" ? "▧" : format.family === "json" ? "{ }" : format.family === "pdf" ? "▤" : "▤";
  const details = document.createElement("div");
  details.className = "file-notice-details";
  const name = document.createElement("strong");
  name.textContent = file.name;
  const size = document.createElement("span");
  size.textContent = formatBytes(file.size);
  details.append(name, size);
  const detected = document.createElement("span");
  detected.className = "file-format-label";
  detected.textContent = `Detected: ${format.name} · ${format.evidence}`;
  const suggested = document.createElement("div");
  suggested.className = "file-suggestions";
  const suggestedLabel = document.createElement("strong");
  suggestedLabel.textContent = suggestions.length ? "Suggested tools" : "No matching tools available yet";
  suggested.append(suggestedLabel);
  suggestions.forEach((tool, index) => {
    const button = document.createElement("button");
    button.className = index === 0 ? "file-suggestion-button primary" : "file-suggestion-button";
    button.textContent = index === 0 ? `Open ${tool.name} ↗` : tool.name;
    button.addEventListener("click", () => openTool(tool, file));
    suggested.append(button);
  });
  notice.append(icon, details, detected, suggested);
  const suggestion = suggestions[0];
  const entry = { name: file.name, size: formatBytes(file.size), tool: suggestion ? suggestion.name : "No suggested tool", icon: format.family === "image" ? "▧" : format.family === "json" ? "{ }" : "▤" };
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
      const sentences = (text.match(/[.!?]+(?=\s|$)/g) || []).length || (words ? 1 : 0);
      const paragraphs = text.trim() ? text.trim().split(/\r?\n\s*\r?\n/).filter(Boolean).length : 0;
      const values = [["Words", words], ["Sentences", sentences], ["Paragraphs", paragraphs], ["Characters", text.length], ["Lines", lines], ["Read time", `${words ? Math.ceil(words / 220) : 0} min`]];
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
    dialogBody.innerHTML = intro + `<div class="field-row"><div class="field-group"><label class="field-label" for="colorInput">Choose a color</label><input class="field" style="height:64px;padding:5px" type="color" id="colorInput" value="#7866dc"></div><div class="field-group"><label class="field-label" for="colorHex">HEX value</label><input class="field" id="colorHex" value="#7866dc" spellcheck="false"><div class="tool-actions"><button class="action-button primary" id="copyColor">Copy HEX</button></div></div></div><div id="colorSwatch" style="height:75px;border-radius:8px;background:#7866dc"></div><div class="output-box" id="colorConversions" aria-live="polite"></div>`;
    const picker = document.getElementById("colorInput"), hex = document.getElementById("colorHex"), swatch = document.getElementById("colorSwatch");
    const updateColor = () => {
      if (!/^#[0-9a-f]{6}$/i.test(hex.value)) {
        document.getElementById("colorConversions").textContent = "Enter a valid six-digit HEX color.";
        return;
      }
      const value = hex.value.toLowerCase();
      const [r, g, b] = [1, 3, 5].map((index) => parseInt(value.slice(index, index + 2), 16));
      const [red, green, blue] = [r, g, b].map((channel) => channel / 255);
      const max = Math.max(red, green, blue), min = Math.min(red, green, blue), delta = max - min;
      let hue = 0, saturationHsl = 0, saturationHsv = max ? delta / max : 0;
      const lightness = (max + min) / 2;
      if (delta) {
        if (max === red) hue = ((green - blue) / delta) % 6;
        else if (max === green) hue = (blue - red) / delta + 2;
        else hue = (red - green) / delta + 4;
        hue = (hue * 60 + 360) % 360;
        saturationHsl = delta / (1 - Math.abs(2 * lightness - 1));
      }
      const converted = [
        `RGB: rgb(${r}, ${g}, ${b})`,
        `HSL: hsl(${Math.round(hue)} ${Math.round(saturationHsl * 100)}% ${Math.round(lightness * 100)}%)`,
        `HSV: hsv(${Math.round(hue)} ${Math.round(saturationHsv * 100)}% ${Math.round(max * 100)}%)`
      ];
      document.getElementById("colorConversions").textContent = converted.join("\n");
      picker.value = value;
      swatch.style.background = value;
    };
    picker.addEventListener("input", () => { hex.value = picker.value; updateColor(); });
    hex.addEventListener("input", updateColor);
    document.getElementById("copyColor").addEventListener("click", () => copyText(hex.value));
    updateColor();
  } else if (tool.type === "pdf") {
    openPdfTool(tool, file);
  } else if (tool.type === "design") {
    window.openDesignTool(tool, file);
  } else if (tool.type === "image-suite") {
    window.openImageSuiteTool(tool, file);
  } else if (tool.type === "text-suite") {
    window.openTextTool(tool, file);
  }
}

function openPdfTool(tool, initialFile) {
  const action = tool.action;
  if (!window.PDFLib) {
    dialogBody.innerHTML = `<p class="tool-intro">${escapeHtml(tool.description)}</p><div class="output-box error">The PDF library could not load. Check your connection and reload the page to use PDF tools.</div>`;
    return;
  }

  const imagesOnly = action === "images";
  const multiple = action === "merge" || action === "front-back" || action === "compare" || imagesOnly;
  const conversionAccept = {
    "text-to-pdf": ".txt,text/plain",
    "markdown-to-pdf": ".md,.markdown,text/markdown",
    "html-to-pdf": ".html,.htm,text/html",
    "docx-to-pdf": ".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "pptx-to-pdf": ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "xlsx-to-pdf": ".xlsx,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv"
  };
  const accept = imagesOnly ? "image/png,image/jpeg,.png,.jpg,.jpeg" : conversionAccept[action] || "application/pdf,.pdf";
  const selectLabel = imagesOnly ? "Choose PNG or JPEG images" : conversionAccept[action] ? "Choose a source file" : action === "front-back" ? "Choose front scan, then back scan" : multiple ? "Choose PDF files" : "Choose a PDF file";
  const actionLabel = {
    merge: "Preview merged PDF",
    split: "Split into PDFs",
    extract: "Preview extracted pages",
    delete: "Preview with pages removed",
    reorder: "Preview reordered pages",
    duplicate: "Preview duplicated pages",
    rotate: "Preview rotated PDF",
    reverse: "Preview reversed pages",
    "odd-even": "Preview selected pages",
    watermark: "Preview watermark",
    "page-numbers": "Preview page numbers",
    date: "Preview dated PDF",
    "header-footer": "Preview header & footer",
    crop: "Preview cropped pages",
    resize: "Preview resized pages",
    margins: "Preview added margins",
    nup: "Preview sheet layout",
    booklet: "Preview booklet",
    "front-back": "Preview combined scans",
    organizer: "Preview organized pages",
    info: "Inspect PDF",
    images: "Preview images PDF",
    viewer: "Open PDF preview",
    "to-images": "Render PDF pages",
    "to-jpg": "Convert pages to JPG",
    "to-png": "Convert pages to PNG",
    "to-webp": "Convert pages to WebP",
    "to-text": "Extract text",
    "word-counter": "Count PDF words",
    "to-html": "Export HTML",
    "page-counter": "Count pages",
    "page-dimensions": "Inspect page sizes",
    metadata: "Save PDF metadata",
    "remove-metadata": "Remove metadata",
    flatten: "Flatten form fields",
    "size-analyzer": "Analyze PDF size",
    structure: "Inspect PDF structure",
    version: "Check PDF version",
    fonts: "Inspect fonts",
    screenshot: "Capture page",
    annotate: "Preview annotation",
    sign: "Preview signed PDF",
    redact: "Preview secure redaction",
    compare: "Compare documents",
    bates: "Preview Bates numbers",
    attachments: "Extract attachments",
    "color-space": "Inspect color spaces",
    compress: "Compress PDF",
    editor: "Open quick editor",
    studio: "Open PDF workspace",
    "extract-images": "Extract image objects",
    "text-to-pdf": "Create PDF",
    "markdown-to-pdf": "Create PDF",
    "docx-to-pdf": "Convert Word document",
    "pptx-to-pdf": "Convert presentation",
    "xlsx-to-pdf": "Convert spreadsheet",
    "html-to-pdf": "Convert HTML",
    presentation: "Start presentation"
  }[action];
  const rangeControl = (label, value) => `<div class="field-group"><label class="field-label" for="pdfPageRange">${label}</label><input class="field" id="pdfPageRange" value="${value}" placeholder="Example: 1-3, 5"></div>`;
  const marginControls = (prefix, defaults) => `<div class="field-row">${["Top", "Right", "Bottom", "Left"].map((label, index) => `<div class="field-group"><label class="field-label" for="${prefix}${label}">${label} margin (pt)</label><input class="field" type="number" min="0" step="1" id="${prefix}${label}" value="${defaults[index]}"></div>`).join("")}</div>`;
  const controls = action === "split"
    ? `<div class="field-group"><label class="field-label" for="pdfSplitSize">Pages in each file</label><input class="field" type="number" id="pdfSplitSize" min="1" max="500" step="1" value="1"></div><p class="tool-intro">Each part will be available as its own PDF download.</p>`
    : action === "extract" || action === "delete" || action === "duplicate"
      ? rangeControl(action === "extract" ? "Pages to extract" : action === "delete" ? "Pages to remove" : "Pages to duplicate", action === "extract" ? "1" : "1")
      : action === "reorder" || action === "organizer"
        ? `<div class="field-group"><label class="field-label" for="pdfPageOrder">New page order</label><input class="field" id="pdfPageOrder" placeholder="For example: 3, 1, 2"><small>Enter every page number once.</small></div>`
        : action === "rotate"
      ? `<div class="field-row"><div class="field-group"><label class="field-label" for="pdfPageRange">Pages to rotate</label><input class="field" id="pdfPageRange" value="all" placeholder="all or 1-3, 5"></div><div class="field-group"><label class="field-label" for="pdfRotation">Rotation</label><select class="field-select" id="pdfRotation"><option value="90">90° clockwise</option><option value="180">180°</option><option value="270">90° counter-clockwise</option></select></div></div>`
      : action === "odd-even"
        ? `<div class="field-group"><label class="field-label" for="pdfOddEven">Pages to keep</label><select class="field-select" id="pdfOddEven"><option value="odd">Odd-numbered pages</option><option value="even">Even-numbered pages</option></select></div>`
      : action === "watermark"
        ? `<div class="field-group"><label class="field-label" for="pdfWatermarkText">Watermark text</label><input class="field" id="pdfWatermarkText" maxlength="80" placeholder="Confidential"></div><div class="field-group"><label class="field-label" for="pdfPageRange">Pages to watermark</label><input class="field" id="pdfPageRange" value="all" placeholder="all or 1-3, 5"></div><div class="field-group"><label class="field-label" for="pdfWatermarkMode">Layout</label><select class="field-select" id="pdfWatermarkMode"><option value="single">Single watermark</option><option value="pattern">Tiled pattern</option></select></div><div class="field-group"><label class="field-label" for="pdfWatermarkSize">Text size <span id="pdfWatermarkSizeValue">36 pt</span></label><input id="pdfWatermarkSize" type="range" min="12" max="96" value="36" style="width:100%;accent-color:#7868d7"></div><div class="field-group"><label class="field-label" for="pdfWatermarkOpacity">Opacity <span id="pdfOpacityValue">18%</span></label><input id="pdfWatermarkOpacity" type="range" min="5" max="60" value="18" style="width:100%;accent-color:#7868d7"></div>`
        : action === "page-numbers"
          ? `<div class="field-row"><div class="field-group"><label class="field-label" for="pdfNumberStart">Start numbering at</label><input class="field" type="number" id="pdfNumberStart" min="1" max="99999" value="1"></div><div class="field-group"><label class="field-label" for="pdfNumberPosition">Position</label><select class="field-select" id="pdfNumberPosition"><option value="bottom-center">Bottom center</option><option value="bottom-right">Bottom right</option><option value="top-center">Top center</option></select></div></div><div class="field-group"><label class="field-label" for="pdfNumberSize">Text size (pt)</label><input class="field" type="number" id="pdfNumberSize" min="6" max="72" value="12"></div>`
          : action === "date"
            ? `<div class="field-row"><div class="field-group"><label class="field-label" for="pdfDate">Date</label><input class="field" type="date" id="pdfDate" value="${new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)}"></div><div class="field-group"><label class="field-label" for="pdfDatePosition">Position</label><select class="field-select" id="pdfDatePosition"><option value="bottom-right">Bottom right</option><option value="bottom-center">Bottom center</option><option value="top-right">Top right</option></select></div></div>`
            : action === "header-footer"
              ? `<div class="field-group"><label class="field-label" for="pdfHeaderText">Header text</label><input class="field" id="pdfHeaderText" maxlength="120" placeholder="Optional header"></div><div class="field-group"><label class="field-label" for="pdfFooterText">Footer text</label><input class="field" id="pdfFooterText" maxlength="120" placeholder="Optional footer"></div><small>Use {page} or {pages} to insert page numbers.</small>`
              : action === "crop"
                ? marginControls("pdfCrop", [0, 0, 0, 0])
                : action === "resize"
                  ? `<div class="field-row"><div class="field-group"><label class="field-label" for="pdfResizeWidth">Page width (pt)</label><input class="field" type="number" id="pdfResizeWidth" min="1" max="14400" value="612"></div><div class="field-group"><label class="field-label" for="pdfResizeHeight">Page height (pt)</label><input class="field" type="number" id="pdfResizeHeight" min="1" max="14400" value="792"></div></div><small>Content is scaled to fit the new page size.</small>`
                  : action === "margins"
                    ? marginControls("pdfMargin", [36, 36, 36, 36])
                    : action === "nup"
                      ? `<div class="field-group"><label class="field-label" for="pdfNupCount">Pages per sheet</label><select class="field-select" id="pdfNupCount"><option value="2">2 pages</option><option value="4">4 pages</option><option value="6">6 pages</option><option value="9">9 pages</option><option value="16">16 pages</option></select></div>`
                      : action === "front-back"
                        ? `<div class="field-group"><label class="check-row"><input type="checkbox" id="pdfReverseBacks" checked> Reverse the back scan order</label><small>Turn this off if the back scan is already in reading order.</small></div>`
        : action === "annotate" || action === "editor" || action === "studio"
          ? `<div class="field-group"><label class="field-label" for="pdfAnnotationMode">Annotation type</label><select class="field-select" id="pdfAnnotationMode"><option value="text">Text note</option><option value="highlight">Highlight box</option></select></div><div class="field-group"><label class="field-label" for="pdfAnnotationText">Note text (for text notes)</label><input class="field" id="pdfAnnotationText" maxlength="160" placeholder="Add a note"></div><div class="field-row"><div class="field-group"><label class="field-label" for="pdfAnnotationPage">Page</label><input class="field" type="number" id="pdfAnnotationPage" min="1" value="1"></div><div class="field-group"><label class="field-label" for="pdfAnnotationSize">Text size (pt)</label><input class="field" type="number" id="pdfAnnotationSize" min="6" max="72" value="12"></div></div><div class="field-row"><div class="field-group"><label class="field-label" for="pdfAnnotationX">Left (pt)</label><input class="field" type="number" id="pdfAnnotationX" min="0" value="36"></div><div class="field-group"><label class="field-label" for="pdfAnnotationY">Bottom (pt)</label><input class="field" type="number" id="pdfAnnotationY" min="0" value="36"></div></div><div class="field-row"><div class="field-group"><label class="field-label" for="pdfAnnotationWidth">Highlight width (pt)</label><input class="field" type="number" id="pdfAnnotationWidth" min="1" value="120"></div><div class="field-group"><label class="field-label" for="pdfAnnotationHeight">Highlight height (pt)</label><input class="field" type="number" id="pdfAnnotationHeight" min="1" value="24"></div></div>`
          : action === "sign"
            ? `<div class="field-group"><label class="field-label" for="pdfSignatureText">Typed signature</label><input class="field" id="pdfSignatureText" maxlength="100" placeholder="Your name"></div><div class="field-row"><div class="field-group"><label class="field-label" for="pdfSignaturePage">Page</label><input class="field" type="number" id="pdfSignaturePage" min="1" value="1"></div><div class="field-group"><label class="field-label" for="pdfSignatureSize">Text size (pt)</label><input class="field" type="number" id="pdfSignatureSize" min="8" max="72" value="24"></div></div><div class="field-row"><div class="field-group"><label class="field-label" for="pdfSignatureX">Left (pt)</label><input class="field" type="number" id="pdfSignatureX" min="0" value="36"></div><div class="field-group"><label class="field-label" for="pdfSignatureY">Bottom (pt)</label><input class="field" type="number" id="pdfSignatureY" min="0" value="36"></div></div>`
            : action === "redact"
              ? `<div class="field-group"><label class="field-label" for="pdfRedactPage">Page to redact</label><input class="field" type="number" id="pdfRedactPage" min="1" value="1"></div><div class="field-row"><div class="field-group"><label class="field-label" for="pdfRedactX">Left (pt)</label><input class="field" type="number" id="pdfRedactX" min="0" value="36"></div><div class="field-group"><label class="field-label" for="pdfRedactY">Bottom (pt)</label><input class="field" type="number" id="pdfRedactY" min="0" value="36"></div></div><div class="field-row"><div class="field-group"><label class="field-label" for="pdfRedactWidth">Width (pt)</label><input class="field" type="number" id="pdfRedactWidth" min="1" value="144"></div><div class="field-group"><label class="field-label" for="pdfRedactHeight">Height (pt)</label><input class="field" type="number" id="pdfRedactHeight" min="1" value="36"></div></div><div class="field-group"><label class="field-label" for="pdfRenderDpi">Output resolution</label><select class="field-select" id="pdfRenderDpi"><option value="96">96 DPI</option><option value="150" selected>150 DPI</option><option value="200">200 DPI</option></select></div><small>For secure removal, every page is rasterized; text, links, forms and metadata are not preserved.</small>`
              : action === "bates"
                ? `<div class="field-row"><div class="field-group"><label class="field-label" for="pdfBatesPrefix">Prefix</label><input class="field" id="pdfBatesPrefix" maxlength="24" value="DOC-"></div><div class="field-group"><label class="field-label" for="pdfBatesStart">Starting number</label><input class="field" type="number" id="pdfBatesStart" min="1" value="1"></div></div><div class="field-row"><div class="field-group"><label class="field-label" for="pdfBatesDigits">Number digits</label><input class="field" type="number" id="pdfBatesDigits" min="1" max="12" value="6"></div><div class="field-group"><label class="field-label" for="pdfBatesPosition">Position</label><select class="field-select" id="pdfBatesPosition"><option value="bottom-right">Bottom right</option><option value="bottom-center">Bottom center</option><option value="top-right">Top right</option></select></div></div>`
                : action === "compress"
                  ? `<div class="field-group"><label class="field-label" for="pdfRenderDpi">Output resolution</label><select class="field-select" id="pdfRenderDpi"><option value="72">72 DPI</option><option value="96" selected>96 DPI</option><option value="150">150 DPI</option></select></div><div class="field-group"><label class="field-label" for="pdfCompressQuality">JPEG quality <span id="pdfCompressQualityValue">55%</span></label><input id="pdfCompressQuality" type="range" min="25" max="90" value="55" style="width:100%;accent-color:#7868d7"></div><small>Compression rasterizes pages and removes selectable text, forms, links and metadata.</small>`
        : ["to-images", "to-jpg", "to-png", "to-webp"].includes(action)
          ? `<div class="field-group"><label class="field-label" for="pdfPageRange">Pages to render</label><input class="field" id="pdfPageRange" value="all" placeholder="all or 1-3, 5"></div><div class="field-group"><label class="field-label" for="pdfRenderDpi">Resolution (DPI)</label><select class="field-select" id="pdfRenderDpi"><option value="96">96 DPI</option><option value="150" selected>150 DPI</option><option value="200">200 DPI</option><option value="300">300 DPI</option></select></div><small>Renders at most 50 pages per export.</small>`
          : action === "screenshot"
            ? `<div class="field-row"><div class="field-group"><label class="field-label" for="pdfScreenshotPage">Page number</label><input class="field" type="number" id="pdfScreenshotPage" min="1" value="1"></div><div class="field-group"><label class="field-label" for="pdfRenderDpi">Resolution (DPI)</label><select class="field-select" id="pdfRenderDpi"><option value="96">96 DPI</option><option value="150" selected>150 DPI</option><option value="200">200 DPI</option><option value="300">300 DPI</option></select></div></div>`
            : action === "metadata"
              ? `<div class="field-group"><label class="field-label" for="pdfMetaTitle">Title</label><input class="field" id="pdfMetaTitle" maxlength="240" placeholder="Document title"></div><div class="field-group"><label class="field-label" for="pdfMetaAuthor">Author</label><input class="field" id="pdfMetaAuthor" maxlength="120" placeholder="Author"></div><div class="field-group"><label class="field-label" for="pdfMetaSubject">Subject</label><input class="field" id="pdfMetaSubject" maxlength="240" placeholder="Subject"></div><div class="field-group"><label class="field-label" for="pdfMetaKeywords">Keywords</label><input class="field" id="pdfMetaKeywords" maxlength="240" placeholder="Comma-separated keywords"></div><small>Blank fields leave existing values unchanged.</small>`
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
    pdfOutputUrls.forEach((url) => URL.revokeObjectURL(url));
    pdfOutputUrls = [];
    preview.hidden = true;
    preview.replaceChildren();
  };
  const loadDocument = async (pdfFile) => window.PDFLib.PDFDocument.load(await pdfFile.arrayBuffer());
  const showPdfPreview = (bytes, filename, artifacts) => {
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
    preview.append(heading, frame);
    if (!artifacts || artifacts.length <= 1) preview.append(actions);
    if (artifacts && artifacts.length > 1) {
      const downloads = document.createElement("div");
      downloads.className = "tool-actions";
      artifacts.forEach((artifact) => {
        const url = URL.createObjectURL(new Blob([artifact.bytes], { type: "application/pdf" }));
        pdfOutputUrls.push(url);
        const link = document.createElement("a");
        link.className = "action-button";
        link.href = url;
        link.download = artifact.filename;
        link.textContent = `Download ${artifact.filename}`;
        downloads.append(link);
      });
      preview.append(downloads);
    }
    setStatus("Preview ready. Review the PDF, then download it if it looks right.");
  };
  const showDownloads = (artifacts, previewType) => {
    clearPreview();
    preview.hidden = false;
    const heading = document.createElement("strong");
    heading.className = "pdf-preview-title";
    heading.textContent = artifacts.length === 1 ? `Ready: ${artifacts[0].filename}` : `Ready: ${artifacts.length} files`;
    preview.append(heading);
    if (previewType === "image" && artifacts.length) {
      const imageUrl = URL.createObjectURL(new Blob([artifacts[0].bytes], { type: artifacts[0].type }));
      pdfOutputUrls.push(imageUrl);
      const image = document.createElement("img");
      image.className = "pdf-preview-image";
      image.src = imageUrl;
      image.alt = `Preview of ${artifacts[0].filename}`;
      preview.append(image);
    } else if (previewType === "text" && artifacts.length) {
      const output = document.createElement("pre");
      output.className = "pdf-text-preview";
      output.textContent = artifacts[0].previewText || "";
      preview.append(output);
    }
    const downloads = document.createElement("div");
    downloads.className = "tool-actions";
    artifacts.forEach((artifact) => {
      const url = URL.createObjectURL(new Blob([artifact.bytes], { type: artifact.type }));
      pdfOutputUrls.push(url);
      const link = document.createElement("a");
      link.className = "action-button primary";
      link.href = url;
      link.download = artifact.filename;
      link.textContent = `Download ${artifact.filename}`;
      downloads.append(link);
    });
    preview.append(downloads);
    setStatus(artifacts.length === 1 ? "File ready to download." : `${artifacts.length} files ready to download.`);
  };
  const loadPdfJsDocument = async (pdfFile) => {
    if (!window.pdfjsLib) throw new Error("The PDF rendering library could not load. Check your connection and reload the page.");
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
    return window.pdfjsLib.getDocument({ data: new Uint8Array(await pdfFile.arrayBuffer()) }).promise;
  };
  const extractPdfText = async (pdfFile, selectedPages) => {
    const documentProxy = await loadPdfJsDocument(pdfFile);
    const indices = selectedPages || Array.from({ length: documentProxy.numPages }, (_, index) => index);
    const pages = [];
    for (const index of indices) {
      const page = await documentProxy.getPage(index + 1);
      const content = await page.getTextContent();
      pages.push(content.items.map((item) => item.str).join(" "));
    }
    return pages;
  };
  const rasterizePdf = async (pdfFile, dpi, format, quality, redaction) => {
    const source = await loadPdfJsDocument(pdfFile);
    if (source.numPages > 50) throw new Error("This operation supports up to 50 pages at a time.");
    const output = await window.PDFLib.PDFDocument.create();
    const scale = dpi / 72;
    for (let index = 0; index < source.numPages; index++) {
      const page = await source.getPage(index + 1);
      const viewport = page.getViewport({ scale });
      if (viewport.width * viewport.height > 20000000) throw new Error(`Page ${index + 1} is too large at ${dpi} DPI. Choose a lower resolution.`);
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const context = canvas.getContext("2d");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({ canvasContext: context, viewport }).promise;
      if (redaction && redaction.pageIndex === index) {
        const [x0, y0, x1, y1] = page.view;
        const rect = viewport.convertToViewportRectangle([x0 + redaction.x, y0 + redaction.y, x0 + redaction.x + redaction.width, y0 + redaction.y + redaction.height]);
        const left = Math.min(rect[0], rect[2]), top = Math.min(rect[1], rect[3]);
        context.fillStyle = "#000";
        context.fillRect(left, top, Math.abs(rect[2] - rect[0]), Math.abs(rect[3] - rect[1]));
      }
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, format, format === "image/jpeg" ? quality : undefined));
      if (!blob || blob.type !== format) throw new Error(`This browser couldn't create ${format}.`);
      const image = format === "image/jpeg"
        ? await output.embedJpg(await blob.arrayBuffer())
        : await output.embedPng(await blob.arrayBuffer());
      const outputPage = output.addPage([viewport.width / scale, viewport.height / scale]);
      outputPage.drawImage(image, { x: 0, y: 0, width: viewport.width / scale, height: viewport.height / scale });
      canvas.width = 0;
      canvas.height = 0;
    }
    return output.save();
  };
  const createPdfFromText = async (sourceText) => {
    const output = await window.PDFLib.PDFDocument.create();
    const font = await output.embedFont(window.PDFLib.StandardFonts.Helvetica);
    const fontSize = 11, lineHeight = 16, pageWidth = 612, pageHeight = 792, margin = 48;
    const lines = [];
    for (const rawLine of String(sourceText).replace(/\r\n?/g, "\n").split("\n")) {
      if (!rawLine) { lines.push(""); continue; }
      let current = "";
      for (const word of rawLine.split(/\s+/)) {
        const candidate = current ? `${current} ${word}` : word;
        if (font.widthOfTextAtSize(candidate, fontSize) <= pageWidth - margin * 2) {
          current = candidate;
        } else {
          if (current) lines.push(current);
          current = "";
          for (const character of word) {
            const next = current + character;
            if (font.widthOfTextAtSize(next, fontSize) > pageWidth - margin * 2 && current) {
              lines.push(current);
              current = character;
            } else current = next;
          }
        }
      }
      lines.push(current);
    }
    const linesPerPage = Math.floor((pageHeight - margin * 2) / lineHeight);
    const chunks = [];
    for (let start = 0; start < Math.max(lines.length, 1); start += linesPerPage) chunks.push(lines.slice(start, start + linesPerPage));
    for (const chunk of chunks) {
      const page = output.addPage([pageWidth, pageHeight]);
      chunk.forEach((line, index) => {
        if (line) page.drawText(line, { x: margin, y: pageHeight - margin - fontSize - index * lineHeight, size: fontSize, font });
      });
    }
    return { bytes: await output.save(), pages: chunks.length };
  };
  const run = async () => {
    clearPreview();
    result.textContent = "";
    result.classList.remove("error");
    if (!files.length) { setError("Choose a file to continue."); return; }
    if (files.length > 20) { setError("Choose 20 files or fewer at a time."); return; }
    if (files.some((item) => item.size > 100 * 1024 * 1024)) { setError("Each file must be 100 MB or smaller."); return; }
    setStatus("Processing locally…");
    try {
      if (action === "images") {
        const pdfDocument = await window.PDFLib.PDFDocument.create();
        for (const imageFile of files) {
          const imageFormat = await detectFileFormat(imageFile);
          const isPng = imageFormat.name === "PNG image" || imageFile.type === "image/png";
          const isJpeg = imageFormat.name === "JPEG image" || imageFile.type === "image/jpeg";
          if (!isPng && !isJpeg) {
            throw new Error(`${imageFile.name} is not a PNG or JPEG image.`);
          }
          const bytes = await imageFile.arrayBuffer();
          const image = isPng
            ? await pdfDocument.embedPng(bytes)
            : await pdfDocument.embedJpg(bytes);
          const page = pdfDocument.addPage([image.width, image.height]);
          page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
        }
        showPdfPreview(await pdfDocument.save(), "images.pdf");
        result.textContent = `${files.length} image(s) added to the PDF. Preview it below before downloading.`;
        return;
      }

      const conversionActions = ["text-to-pdf", "markdown-to-pdf", "html-to-pdf", "docx-to-pdf", "pptx-to-pdf", "xlsx-to-pdf"];
      if (conversionActions.includes(action)) {
        if (files.length !== 1) { setError("Choose exactly one source file."); return; }
        const sourceFile = files[0];
        let sourceText = "";
        let limitation = "";
        if (action === "text-to-pdf") {
          sourceText = await sourceFile.text();
        } else if (action === "markdown-to-pdf") {
          sourceText = (await sourceFile.text())
            .replace(/```[\s\S]*?```/g, (block) => block.replace(/^```[^\n]*\n?/, "").replace(/```$/, ""))
            .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
            .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
            .replace(/^#{1,6}\s+/gm, "")
            .replace(/^\s*[-*+]\s+/gm, "• ")
            .replace(/^\s*\d+\.\s+/gm, "• ")
            .replace(/[*_~`]/g, "");
          limitation = "Markdown styling and images are simplified to plain text.";
        } else if (action === "html-to-pdf") {
          const parsed = new DOMParser().parseFromString(await sourceFile.text(), "text/html");
          parsed.querySelectorAll("script,style,iframe,object,embed,form,svg").forEach((node) => node.remove());
          sourceText = parsed.body.innerText || parsed.body.textContent || "";
          limitation = "HTML is sanitized and converted to text; CSS, images and page layout are not preserved.";
        } else if (action === "docx-to-pdf") {
          if (!window.mammoth) throw new Error("The DOCX converter could not load. Check your connection and reload the page.");
          sourceText = (await window.mammoth.extractRawText({ arrayBuffer: await sourceFile.arrayBuffer() })).value;
          limitation = "DOCX text is preserved; layout, images, tables and embedded objects may be simplified or omitted.";
        } else if (action === "pptx-to-pdf") {
          if (!window.JSZip) throw new Error("The PPTX reader could not load. Check your connection and reload the page.");
          const archive = await window.JSZip.loadAsync(await sourceFile.arrayBuffer());
          const slideFiles = Object.values(archive.files).filter((entry) => !entry.dir && /^ppt\/slides\/slide\d+\.xml$/.test(entry.name));
          slideFiles.sort((a, b) => Number(a.name.match(/slide(\d+)/)[1]) - Number(b.name.match(/slide(\d+)/)[1]));
          if (!slideFiles.length) throw new Error("No slides were found in this PowerPoint file.");
          const slides = [];
          for (const slideFile of slideFiles) {
            const xml = new DOMParser().parseFromString(await slideFile.async("text"), "application/xml");
            const paragraphs = [...xml.getElementsByTagNameNS("*", "p")].map((paragraph) =>
              [...paragraph.getElementsByTagNameNS("*", "t")].map((node) => node.textContent || "").join("")
            ).filter(Boolean);
            slides.push(paragraphs.join("\n"));
          }
          sourceText = slides.map((slide, index) => `Slide ${index + 1}\n${slide}`).join("\n\n");
          limitation = "Slide text is converted; graphics, transitions, speaker notes and original layout are not preserved.";
        } else {
          if (!window.XLSX) throw new Error("The spreadsheet reader could not load. Check your connection and reload the page.");
          const workbook = window.XLSX.read(await sourceFile.arrayBuffer(), { type: "array" });
          sourceText = workbook.SheetNames.map((name) => `Sheet: ${name}\n${window.XLSX.utils.sheet_to_csv(workbook.Sheets[name])}`).join("\n\n");
          limitation = "Cell values are converted to plain text; formulas, formatting and charts are not preserved.";
        }
        const generated = await createPdfFromText(sourceText);
        const outputName = sourceFile.name.replace(/\.[^.]+$/, "") || "converted";
        showPdfPreview(generated.bytes, `${outputName}.pdf`);
        result.textContent = `Created a ${generated.pages}-page PDF. ${limitation}`.trim();
        return;
      }

      for (const item of files) {
        const format = await detectFileFormat(item);
        if (format.family !== "pdf") throw new Error("Choose PDF files only.");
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
      if (action === "front-back") {
        if (files.length !== 2) { setError("Choose exactly two PDFs: the front scan first, then the back scan."); return; }
        const fronts = await loadDocument(files[0]);
        const backs = await loadDocument(files[1]);
        if (!fronts.getPageCount() || !backs.getPageCount()) { setError("Both scans need at least one page."); return; }
        const frontIndices = Array.from({ length: fronts.getPageCount() }, (_, index) => index);
        const backIndices = Array.from({ length: backs.getPageCount() }, (_, index) => index);
        if (document.getElementById("pdfReverseBacks").checked) backIndices.reverse();
        const combined = await window.PDFLib.PDFDocument.create();
        for (let index = 0; index < Math.max(frontIndices.length, backIndices.length); index++) {
          if (frontIndices[index] !== undefined) combined.addPage((await combined.copyPages(fronts, [frontIndices[index]]))[0]);
          if (backIndices[index] !== undefined) combined.addPage((await combined.copyPages(backs, [backIndices[index]]))[0]);
        }
        showPdfPreview(await combined.save(), "front-and-back.pdf");
        result.textContent = `Combined ${frontIndices.length} front page(s) and ${backIndices.length} back page(s) in reading order.`;
        return;
      }
      if (action === "compare") {
        if (files.length !== 2) { setError("Choose exactly two PDFs to compare."); return; }
        const [leftDocument, rightDocument] = await Promise.all(files.map(loadPdfJsDocument));
        const pageTotal = Math.max(leftDocument.numPages, rightDocument.numPages);
        if (pageTotal > 50) { setError("Compare PDFs with 50 pages or fewer at a time."); return; }
        const rows = [];
        for (let index = 1; index <= pageTotal; index++) {
          const renderComparable = async (pdf, pageNumber) => {
            if (pageNumber > pdf.numPages) return null;
            const page = await pdf.getPage(pageNumber);
            const original = page.getViewport({ scale: 1 });
            const scale = Math.min(300 / original.width, 360 / original.height);
            const viewport = page.getViewport({ scale });
            const canvas = document.createElement("canvas");
            canvas.width = 300;
            canvas.height = 360;
            const context = canvas.getContext("2d", { willReadFrequently: true });
            context.fillStyle = "#fff";
            context.fillRect(0, 0, canvas.width, canvas.height);
            await page.render({
              canvasContext: context,
              viewport,
              transform: [1, 0, 0, 1, (canvas.width - viewport.width) / 2, (canvas.height - viewport.height) / 2]
            }).promise;
            return context.getImageData(0, 0, canvas.width, canvas.height).data;
          };
          const [left, right] = await Promise.all([
            renderComparable(leftDocument, index),
            renderComparable(rightDocument, index)
          ]);
          if (!left || !right) {
            rows.push([index, "100%", !left ? "Missing from first PDF" : "Missing from second PDF"]);
            continue;
          }
          let changed = 0;
          const pixelCount = left.length / 4;
          for (let offset = 0; offset < left.length; offset += 4) {
            if (Math.max(Math.abs(left[offset] - right[offset]), Math.abs(left[offset + 1] - right[offset + 1]), Math.abs(left[offset + 2] - right[offset + 2])) > 32) changed++;
          }
          rows.push([index, `${(changed / pixelCount * 100).toFixed(2)}%`, "Rendered pixel difference"]);
        }
        result.innerHTML = `<div><strong>${pageTotal} page position(s) compared at low resolution</strong></div><table class="pdf-data-table"><thead><tr><th>Page</th><th>Difference</th><th>Details</th></tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table><small>Scores are visual estimates; selectable text and document metadata are not compared.</small>`;
        return;
      }
      const pdfDocument = await loadDocument(files[0]);
      const pageCount = pdfDocument.getPageCount();
      if (!pageCount) { setError("This PDF has no pages to process."); return; }
      if (action === "viewer") {
        showPdfPreview(await files[0].arrayBuffer(), files[0].name);
        result.textContent = "Opened the PDF in the preview. Use your browser viewer controls to read it.";
        return;
      }
      if (action === "presentation") {
        const documentProxy = await loadPdfJsDocument(files[0]);
        clearPreview();
        preview.hidden = false;
        const shell = document.createElement("div");
        shell.className = "pdf-presentation";
        const canvas = document.createElement("canvas");
        canvas.className = "pdf-slide-canvas";
        canvas.tabIndex = 0;
        const controls = document.createElement("div");
        controls.className = "tool-actions";
        const previous = document.createElement("button");
        previous.className = "action-button";
        previous.textContent = "Previous";
        const counter = document.createElement("span");
        counter.className = "pdf-slide-count";
        const next = document.createElement("button");
        next.className = "action-button";
        next.textContent = "Next";
        const fullscreen = document.createElement("button");
        fullscreen.className = "action-button primary";
        fullscreen.textContent = "Full screen";
        const downloadUrl = URL.createObjectURL(new Blob([await files[0].arrayBuffer()], { type: "application/pdf" }));
        pdfOutputUrls.push(downloadUrl);
        const download = document.createElement("a");
        download.className = "action-button";
        download.href = downloadUrl;
        download.download = files[0].name;
        download.textContent = "Download original";
        controls.append(previous, counter, next, fullscreen, download);
        shell.append(canvas, controls);
        preview.append(shell);
        let currentPage = 1;
        const drawSlide = async () => {
          const page = await documentProxy.getPage(currentPage);
          const initial = page.getViewport({ scale: 1 });
          const scale = Math.min(1.5, 1000 / initial.width, 700 / initial.height);
          const viewport = page.getViewport({ scale });
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
          counter.textContent = `${currentPage} / ${documentProxy.numPages}`;
          previous.disabled = currentPage <= 1;
          next.disabled = currentPage >= documentProxy.numPages;
        };
        previous.addEventListener("click", () => { if (currentPage > 1) { currentPage--; drawSlide().catch((error) => setError(`Couldn't render page: ${error instanceof Error ? error.message : "Unexpected PDF rendering error."}`)); } });
        next.addEventListener("click", () => { if (currentPage < documentProxy.numPages) { currentPage++; drawSlide().catch((error) => setError(`Couldn't render page: ${error instanceof Error ? error.message : "Unexpected PDF rendering error."}`)); } });
        canvas.addEventListener("keydown", (event) => {
          if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") next.click();
          else if (event.key === "ArrowLeft" || event.key === "PageUp") previous.click();
        });
        fullscreen.addEventListener("click", async () => {
          try { await shell.requestFullscreen(); }
          catch (error) { setError(`Couldn't enter full screen: ${error instanceof Error ? error.message : "Permission was denied."}`); }
        });
        await drawSlide();
        canvas.focus();
        result.textContent = `Presentation ready: ${documentProxy.numPages} page(s). Use the arrow keys or controls to navigate.`;
        return;
      }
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
      if (action === "page-counter" || action === "page-dimensions") {
        const pages = pdfDocument.getPages();
        const rows = pages.map((page, index) => {
          const size = page.getSize();
          const rotation = ((page.getRotation().angle % 360) + 360) % 360;
          const width = rotation === 90 || rotation === 270 ? size.height : size.width;
          const height = rotation === 90 || rotation === 270 ? size.width : size.height;
          const orientation = Math.abs(width - height) < 1 ? "Square" : width > height ? "Landscape" : "Portrait";
          return [index + 1, `${Math.round(width)} × ${Math.round(height)} pt`, orientation, `${rotation}°`];
        });
        const paperName = (width, height) => {
          const known = [["A4", 595, 842], ["Letter", 612, 792], ["Legal", 612, 1008], ["A3", 842, 1191], ["A5", 420, 595]];
          const match = known.find(([, w, h]) => Math.abs(width - w) < 3 && Math.abs(height - h) < 3 || Math.abs(width - h) < 3 && Math.abs(height - w) < 3);
          return match ? match[0] : "Custom";
        };
        const dimensions = pages.map((page, index) => {
          const size = page.getSize();
          const rotation = ((page.getRotation().angle % 360) + 360) % 360;
          const width = rotation === 90 || rotation === 270 ? size.height : size.width;
          const height = rotation === 90 || rotation === 270 ? size.width : size.height;
          return [index + 1, `${width.toFixed(1)} × ${height.toFixed(1)} pt`, paperName(width, height), width > height ? "Landscape" : width < height ? "Portrait" : "Square", `${rotation}°`];
        });
        const rowsToShow = action === "page-counter" ? rows : dimensions;
        const header = action === "page-counter" ? ["Page", "Size", "Orientation", "Rotation"] : ["Page", "Size", "Paper", "Orientation", "Rotation"];
        result.innerHTML = `<div><strong>${pageCount} page(s)</strong></div><table class="pdf-data-table"><thead><tr>${header.map((item) => `<th>${item}</th>`).join("")}</tr></thead><tbody>${rowsToShow.map((row) => `<tr>${row.map((item) => `<td>${escapeHtml(item)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
        return;
      }
      if (action === "attachments") {
        const documentProxy = await loadPdfJsDocument(files[0]);
        const attachments = await documentProxy.getAttachments();
        const artifacts = Object.values(attachments || {}).map((attachment, index) => {
          const safeName = (attachment.filename || `attachment-${index + 1}`).replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").slice(0, 160);
          return { bytes: attachment.content, type: "application/octet-stream", filename: safeName };
        });
        if (!artifacts.length) { result.textContent = "No embedded file attachments were found."; return; }
        showDownloads(artifacts);
        result.textContent = `Found ${artifacts.length} embedded attachment(s).`;
        return;
      }
      if (action === "extract-images") {
        const documentProxy = await loadPdfJsDocument(files[0]);
        const artifacts = [];
        const imageOps = new Set([
          window.pdfjsLib.OPS.paintImageXObject,
          window.pdfjsLib.OPS.paintJpegXObject,
          window.pdfjsLib.OPS.paintInlineImageXObject
        ]);
        for (let pageNumber = 1; pageNumber <= documentProxy.numPages; pageNumber++) {
          const page = await documentProxy.getPage(pageNumber);
          const viewport = page.getViewport({ scale: 0.5 });
          if (viewport.width * viewport.height > 20000000) throw new Error(`Page ${pageNumber} is too large to inspect safely.`);
          const renderCanvas = document.createElement("canvas");
          renderCanvas.width = Math.ceil(viewport.width);
          renderCanvas.height = Math.ceil(viewport.height);
          await page.render({ canvasContext: renderCanvas.getContext("2d"), viewport }).promise;
          const operators = await page.getOperatorList();
          const seen = new Set();
          for (let opIndex = 0; opIndex < operators.fnArray.length; opIndex++) {
            if (!imageOps.has(operators.fnArray[opIndex])) continue;
            const args = operators.argsArray[opIndex] || [];
            const imageId = args[0];
            if (typeof imageId === "string" && seen.has(imageId)) continue;
            if (typeof imageId === "string") seen.add(imageId);
            let image = operators.fnArray[opIndex] === window.pdfjsLib.OPS.paintInlineImageXObject ? imageId : null;
            if (!image && typeof imageId === "string") {
              if (page.objs && page.objs.has(imageId)) image = page.objs.get(imageId);
              else if (page.commonObjs && page.commonObjs.has(imageId)) image = page.commonObjs.get(imageId);
            }
            if (!image) continue;
            const bitmap = image.bitmap || image;
            const width = bitmap.width || bitmap.naturalWidth;
            const height = bitmap.height || bitmap.naturalHeight;
            if (!width || !height || width * height > 20000000) continue;
            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext("2d");
            if (bitmap.data && bitmap.data.length) {
              const pixels = bitmap.data;
              const channels = Math.floor(pixels.length / (width * height));
              if (![1, 3, 4].includes(channels)) continue;
              const imageData = context.createImageData(width, height);
              for (let pixel = 0; pixel < width * height; pixel++) {
                const sourceOffset = pixel * channels, targetOffset = pixel * 4;
                imageData.data[targetOffset] = pixels[sourceOffset];
                imageData.data[targetOffset + 1] = channels === 1 ? pixels[sourceOffset] : pixels[sourceOffset + 1];
                imageData.data[targetOffset + 2] = channels === 1 ? pixels[sourceOffset] : pixels[sourceOffset + 2];
                imageData.data[targetOffset + 3] = channels === 4 ? pixels[sourceOffset + 3] : 255;
              }
              context.putImageData(imageData, 0, 0);
            } else {
              context.drawImage(bitmap, 0, 0, width, height);
            }
            const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
            if (blob) artifacts.push({ bytes: await blob.arrayBuffer(), type: "image/png", filename: `pdf-page-${pageNumber}-image-${artifacts.length + 1}.png` });
            canvas.width = 0;
            canvas.height = 0;
            if (artifacts.length >= 100) break;
          }
          renderCanvas.width = 0;
          renderCanvas.height = 0;
          if (artifacts.length >= 100) break;
        }
        if (!artifacts.length) { result.textContent = "No extractable embedded image objects were found."; return; }
        showDownloads(artifacts, "image");
        result.textContent = `Extracted ${artifacts.length} embedded image object(s) as PNG.`;
        return;
      }
      if (action === "color-space") {
        const rows = [];
        for (const [index, page] of pdfDocument.getPages().entries()) {
          const resources = page.node.Resources();
          const spacesRef = resources && resources.get(window.PDFLib.PDFName.of("ColorSpace"));
          const spaces = spacesRef ? pdfDocument.context.lookup(spacesRef) : null;
          if (spaces && typeof spaces.keys === "function") {
            spaces.keys().forEach((key) => {
              const value = pdfDocument.context.lookup(spaces.get(key));
              rows.push([index + 1, "Resource", key.toString(), value ? value.toString() : "Unknown"]);
            });
          }
          const xObjectsRef = resources && resources.get(window.PDFLib.PDFName.of("XObject"));
          const xObjects = xObjectsRef ? pdfDocument.context.lookup(xObjectsRef) : null;
          if (xObjects && typeof xObjects.keys === "function") {
            xObjects.keys().forEach((key) => {
              const object = pdfDocument.context.lookup(xObjects.get(key));
              const dictionary = object && object.dict ? object.dict : object;
              const subtype = dictionary && dictionary.get && dictionary.get(window.PDFLib.PDFName.of("Subtype"));
              if (subtype && subtype.toString() === "/Image") {
                const space = dictionary.get(window.PDFLib.PDFName.of("ColorSpace"));
                rows.push([index + 1, "Image", key.toString(), space ? space.toString() : "Inherited or unknown"]);
              }
            });
          }
        }
        result.innerHTML = rows.length
          ? `<table class="pdf-data-table"><thead><tr><th>Page</th><th>Kind</th><th>Resource</th><th>Declared color space</th></tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table><small>These are declared resources; color profiles and transparency are not fully interpreted.</small>`
          : "No explicit color space or image resources were found.";
        return;
      }
      if (action === "redact" || action === "compress") {
        const dpi = Number(document.getElementById("pdfRenderDpi").value);
        if (action === "compress") {
          const quality = Number(document.getElementById("pdfCompressQuality").value) / 100;
          const bytes = await rasterizePdf(files[0], dpi, "image/jpeg", quality);
          showPdfPreview(bytes, "compressed-rasterized.pdf");
          const delta = files[0].size - bytes.length;
          result.textContent = delta > 0
            ? `Rasterized at ${dpi} DPI and reduced the file by ${formatBytes(delta)} (${Math.round(delta / files[0].size * 100)}%). Text and interactive features are not preserved.`
            : `Rasterized at ${dpi} DPI, but the result is ${formatBytes(Math.abs(delta))} larger. Text and interactive features are not preserved.`;
          return;
        }
        const pageNumber = Number(document.getElementById("pdfRedactPage").value);
        const x = Number(document.getElementById("pdfRedactX").value);
        const y = Number(document.getElementById("pdfRedactY").value);
        const width = Number(document.getElementById("pdfRedactWidth").value);
        const height = Number(document.getElementById("pdfRedactHeight").value);
        if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > pageCount || ![x, y, width, height].every(Number.isFinite) || x < 0 || y < 0 || width <= 0 || height <= 0) {
          setError(`Enter a page from 1 to ${pageCount} and positive rectangle dimensions and position.`);
          return;
        }
        const source = await loadPdfJsDocument(files[0]);
        const sourcePage = await source.getPage(pageNumber);
        const pageWidth = sourcePage.view[2] - sourcePage.view[0], pageHeight = sourcePage.view[3] - sourcePage.view[1];
        if (x + width > pageWidth || y + height > pageHeight) { setError(`The redaction rectangle must fit within the page (${Math.round(pageWidth)} × ${Math.round(pageHeight)} pt).`); return; }
        const bytes = await rasterizePdf(files[0], dpi, "image/png", 1, { pageIndex: pageNumber - 1, x, y, width, height });
        showPdfPreview(bytes, "redacted.pdf");
        result.textContent = "Redaction area was permanently covered in the flattened output. All pages are rasterized and original text and metadata are removed.";
        return;
      }
      if (action === "metadata") {
        const title = document.getElementById("pdfMetaTitle").value.trim();
        const author = document.getElementById("pdfMetaAuthor").value.trim();
        const subject = document.getElementById("pdfMetaSubject").value.trim();
        const keywords = document.getElementById("pdfMetaKeywords").value.split(",").map((item) => item.trim()).filter(Boolean);
        if (title) pdfDocument.setTitle(title);
        if (author) pdfDocument.setAuthor(author);
        if (subject) pdfDocument.setSubject(subject);
        if (keywords.length) pdfDocument.setKeywords(keywords);
        showPdfPreview(await pdfDocument.save(), "metadata-updated.pdf");
        result.textContent = "Updated the document properties. Preview it below before downloading.";
        return;
      }
      if (action === "remove-metadata") {
        pdfDocument.setTitle("");
        pdfDocument.setAuthor("");
        pdfDocument.setSubject("");
        pdfDocument.setKeywords([]);
        pdfDocument.setCreator("");
        pdfDocument.setProducer("");
        pdfDocument.catalog.delete(window.PDFLib.PDFName.of("Metadata"));
        showPdfPreview(await pdfDocument.save(), "metadata-removed.pdf");
        result.textContent = "Removed standard document properties and the catalog XMP metadata reference.";
        return;
      }
      if (action === "flatten") {
        const form = pdfDocument.getForm();
        const fieldCount = form.getFields().length;
        if (fieldCount) form.flatten();
        showPdfPreview(await pdfDocument.save(), "flattened.pdf");
        result.textContent = fieldCount ? `Flattened ${fieldCount} form field(s).` : "No form fields were found; saved a PDF copy.";
        return;
      }
      if (action === "to-images" || action === "to-jpg" || action === "to-png" || action === "to-webp" || action === "screenshot") {
        const rendering = await loadPdfJsDocument(files[0]);
        const selected = action === "screenshot"
          ? [Number(document.getElementById("pdfScreenshotPage").value) - 1]
          : parsePdfPageRange(document.getElementById("pdfPageRange").value, rendering.numPages);
        if (!selected || !selected.length || selected.some((index) => index < 0 || index >= rendering.numPages)) {
          setError(action === "screenshot" ? `Enter a page number from 1 to ${rendering.numPages}.` : `Enter valid pages from 1 to ${rendering.numPages}, such as 1-3, 5.`);
          return;
        }
        if (selected.length > 50) { setError("Render 50 pages or fewer at a time."); return; }
        const dpi = Number(document.getElementById("pdfRenderDpi").value);
        const format = action === "to-jpg" ? "image/jpeg" : action === "to-webp" ? "image/webp" : "image/png";
        const extension = format === "image/jpeg" ? "jpg" : format === "image/webp" ? "webp" : "png";
        const baseName = files[0].name.replace(/\.pdf$/i, "") || "page";
        const artifacts = [];
        for (const index of selected) {
          const page = await rendering.getPage(index + 1);
          const viewport = page.getViewport({ scale: dpi / 72 });
          if (viewport.width * viewport.height > 20000000) throw new Error(`Page ${index + 1} is too large at ${dpi} DPI. Choose a lower resolution.`);
          const canvas = document.createElement("canvas");
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, format, format === "image/jpeg" ? 0.92 : undefined));
          if (!blob) throw new Error(`Couldn't render page ${index + 1} as ${extension.toUpperCase()}.`);
          if (blob.type !== format) throw new Error(`${extension.toUpperCase()} export is not supported by this browser.`);
          artifacts.push({ bytes: await blob.arrayBuffer(), type: format, filename: `${baseName}-page-${index + 1}.${extension}` });
          canvas.width = 0;
          canvas.height = 0;
        }
        showDownloads(artifacts, "image");
        result.textContent = `Rendered ${artifacts.length} page(s) at ${dpi} DPI.`;
        return;
      }
      if (action === "to-text" || action === "word-counter" || action === "to-html") {
        const pages = await extractPdfText(files[0]);
        const text = pages.map((page, index) => `Page ${index + 1}\n${page}`).join("\n\n");
        if (action === "word-counter") {
          const extracted = pages.join(" ");
          const words = extracted.trim() ? extracted.trim().split(/\s+/).length : 0;
          result.innerHTML = `<div><strong>${words.toLocaleString()} words</strong></div><div>${extracted.length.toLocaleString()} characters · ${pages.length} pages with extractable text</div>`;
          return;
        }
        const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${escapeHtml(files[0].name)}</title><style>body{font:16px/1.6 system-ui,sans-serif;max-width:50rem;margin:3rem auto;padding:0 1rem}article{white-space:pre-wrap;border-bottom:1px solid #ddd;padding:1rem 0}</style><body>${pages.map((page, index) => `<article><h2>Page ${index + 1}</h2>${escapeHtml(page)}</article>`).join("")}</body></html>`;
        const filename = files[0].name.replace(/\.pdf$/i, "");
        const artifact = action === "to-html"
          ? { bytes: new TextEncoder().encode(html), type: "text/html;charset=utf-8", filename: `${filename || "document"}.html`, previewText: html }
          : { bytes: new TextEncoder().encode(text), type: "text/plain;charset=utf-8", filename: `${filename || "document"}.txt`, previewText: text };
        showDownloads([artifact], "text");
        result.textContent = action === "to-text" ? "Extracted the selectable text layer. Scanned pages without OCR text may be empty." : "Created simple HTML from the selectable text layer; page layout and images are not preserved.";
        return;
      }
      if (action === "version" || action === "structure" || action === "size-analyzer" || action === "fonts") {
        const bytes = new Uint8Array(await files[0].arrayBuffer());
        const version = new TextDecoder().decode(bytes.subarray(0, 8)).match(/%PDF-(\d\.\d)/);
        const objectTypes = new Map();
        for (const [, object] of pdfDocument.context.enumerateIndirectObjects()) {
          const type = ["PDFRawStream", "PDFDict", "PDFArray", "PDFStream", "PDFName", "PDFNumber", "PDFString", "PDFHexString", "PDFBool", "PDFNull"]
            .find((name) => window.PDFLib[name] && object instanceof window.PDFLib[name]) || "Other";
          objectTypes.set(type, (objectTypes.get(type) || 0) + 1);
        }
        const fontRows = [];
        const pages = pdfDocument.getPages();
        pages.forEach((page, pageIndex) => {
          const resources = page.node.Resources();
          const fontRef = resources && resources.get(window.PDFLib.PDFName.of("Font"));
          const fontDictionary = fontRef ? pdfDocument.context.lookup(fontRef) : null;
          if (!fontDictionary || typeof fontDictionary.keys !== "function") return;
          fontDictionary.keys().forEach((fontKey) => {
            const font = pdfDocument.context.lookup(fontDictionary.get(fontKey));
            const baseFont = font && font.get && font.get(window.PDFLib.PDFName.of("BaseFont"));
            const descriptorRef = font && font.get && font.get(window.PDFLib.PDFName.of("FontDescriptor"));
            const descriptor = descriptorRef ? pdfDocument.context.lookup(descriptorRef) : null;
            const embedded = descriptor && ["FontFile", "FontFile2", "FontFile3"].some((key) => descriptor.get(window.PDFLib.PDFName.of(key)));
            fontRows.push([pageIndex + 1, fontKey.toString(), baseFont ? baseFont.toString() : "Unknown", embedded ? "Embedded" : "Not detected"]);
          });
        });
        let rows;
        if (action === "fonts") {
          rows = fontRows.length
            ? `<table class="pdf-data-table"><thead><tr><th>Page</th><th>Resource</th><th>Font</th><th>Embedding</th></tr></thead><tbody>${fontRows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
            : "<p>No page font resources were found.</p>";
        } else if (action === "size-analyzer") {
          const objects = [...objectTypes.entries()].sort((a, b) => b[1] - a[1]);
          rows = `<div><strong>${formatBytes(files[0].size)}</strong> · ${pageCount} pages</div><div>PDF object types: ${objects.map(([type, count]) => `${escapeHtml(type.replace(/^PDF/, ""))}: ${count}`).join(" · ") || "none"}</div><p>This is a structural estimate; embedded image/font byte sizes are not decoded separately.</p>`;
        } else if (action === "version") {
          rows = `<div><strong>Header version:</strong> ${escapeHtml(version ? version[1] : "Not found")}</div><div><strong>Encrypted:</strong> ${pdfDocument.isEncrypted ? "Yes" : "No"}</div><div><strong>Tagged structure:</strong> ${pdfDocument.catalog.get(window.PDFLib.PDFName.of("MarkInfo")) ? "Present" : "Not detected"}</div>`;
        } else {
          const objectSummary = [...objectTypes.entries()].sort((a, b) => b[1] - a[1]).map(([type, count]) => `${type.replace(/^PDF/, "")}: ${count}`).join(", ");
          const annotationCount = pages.reduce((total, page) => total + (page.node.Annots() ? page.node.Annots().size() : 0), 0);
          rows = `<div><strong>PDF version:</strong> ${escapeHtml(version ? version[1] : "Not found")}</div><div><strong>Pages:</strong> ${pageCount}</div><div><strong>Form fields:</strong> ${pdfDocument.getForm().getFields().length}</div><div><strong>Annotations:</strong> ${annotationCount}</div><div><strong>Indirect objects:</strong> ${escapeHtml(objectSummary || "None")}</div>`;
        }
        result.innerHTML = rows;
        return;
      }

      let pageIndices = null;
      if (["extract", "delete", "duplicate", "rotate", "watermark"].includes(action)) {
        pageIndices = parsePdfPageRange(document.getElementById("pdfPageRange").value, pageCount);
        if (!pageIndices || !pageIndices.length) { setError(`Enter valid page numbers from 1 to ${pageCount}, such as 1-3, 5.`); return; }
      }

      if (action === "split") {
        const pagesPerFile = Number(document.getElementById("pdfSplitSize").value);
        if (!Number.isInteger(pagesPerFile) || pagesPerFile < 1 || pagesPerFile > 500) { setError("Pages per file must be a whole number from 1 to 500."); return; }
        const artifacts = [];
        for (let start = 0, part = 1; start < pageCount; start += pagesPerFile, part++) {
          const output = await window.PDFLib.PDFDocument.create();
          const indices = Array.from({ length: Math.min(pagesPerFile, pageCount - start) }, (_, index) => start + index);
          (await output.copyPages(pdfDocument, indices)).forEach((page) => output.addPage(page));
          artifacts.push({ bytes: await output.save(), filename: `split-${String(part).padStart(3, "0")}.pdf` });
        }
        showPdfPreview(artifacts[0].bytes, artifacts[0].filename, artifacts);
        result.textContent = `Created ${artifacts.length} PDF part(s). Each part has its own download link below the preview.`;
      } else if (action === "extract" || action === "delete" || action === "reorder" || action === "organizer" || action === "duplicate" || action === "reverse" || action === "odd-even") {
        let indices;
        if (action === "extract") indices = pageIndices;
        else if (action === "delete") {
          const removed = new Set(pageIndices);
          indices = Array.from({ length: pageCount }, (_, index) => index).filter((index) => !removed.has(index));
          if (!indices.length) { setError("Choose fewer pages to remove so at least one page remains."); return; }
        }         else if (action === "reorder" || action === "organizer") {
          indices = parsePdfPageOrder(document.getElementById("pdfPageOrder").value, pageCount);
          if (!indices) { setError(`Enter every page number from 1 to ${pageCount} exactly once, separated by commas.`); return; }
        } else if (action === "duplicate") {
          const duplicates = new Set(pageIndices);
          indices = [];
          for (let index = 0; index < pageCount; index++) {
            indices.push(index);
            if (duplicates.has(index)) indices.push(index);
          }
        } else if (action === "reverse") {
          indices = Array.from({ length: pageCount }, (_, index) => pageCount - index - 1);
        } else {
          const parity = document.getElementById("pdfOddEven").value === "odd" ? 0 : 1;
          indices = Array.from({ length: pageCount }, (_, index) => index).filter((index) => index % 2 === parity);
        }
        if (!indices.length) { setError("There are no pages in that selection to save."); return; }
        const extracted = await window.PDFLib.PDFDocument.create();
        const pages = await extracted.copyPages(pdfDocument, indices);
        pages.forEach((page) => extracted.addPage(page));
        const filename = action === "extract" ? "extracted-pages.pdf" : action === "delete" ? "pages-removed.pdf" : action === "reorder" || action === "organizer" ? "reordered.pdf" : action === "duplicate" ? "duplicated-pages.pdf" : action === "reverse" ? "reversed.pdf" : `${document.getElementById("pdfOddEven").value}-pages.pdf`;
        showPdfPreview(await extracted.save(), filename);
        result.textContent = action === "extract" ? `Extracted ${indices.length} page(s). Preview it below before downloading.` : `Created a ${indices.length}-page PDF. Preview it below before downloading.`;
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
        const size = Number(document.getElementById("pdfWatermarkSize").value);
        const opacity = Number(document.getElementById("pdfWatermarkOpacity").value) / 100;
        const mode = document.getElementById("pdfWatermarkMode").value;
        const textWidth = font.widthOfTextAtSize(text, size);
        let patternMarks = 0;
        for (const index of pageIndices) {
          const page = pdfDocument.getPages()[index];
          const { width, height } = page.getSize();
          if (mode === "pattern") {
            const stepX = Math.max(textWidth + size * 1.5, size * 3);
            const stepY = size * 3.5;
            for (let row = 0, y = -size; y < height + size; row++, y += stepY) {
              const offset = row % 2 ? stepX / 2 : 0;
              for (let x = -stepX; x < width + stepX; x += stepX) {
                if (++patternMarks > 10000) throw new Error("This pattern would add too many marks. Increase the text size or choose fewer pages.");
                page.drawText(text, {
                  x: x + offset,
                  y,
                  size,
                  font,
                  color: window.PDFLib.rgb(0.55, 0.55, 0.55),
                  opacity,
                  rotate: window.PDFLib.degrees(-32)
                });
              }
            }
          } else {
            page.drawText(text, {
              x: (width - textWidth) / 2,
              y: height / 2,
              size,
              font,
              color: window.PDFLib.rgb(0.55, 0.55, 0.55),
              opacity,
              rotate: window.PDFLib.degrees(-32)
            });
          }
        }
        showPdfPreview(await pdfDocument.save(), "watermarked.pdf");
        result.textContent = `Added the ${mode === "pattern" ? "tiled pattern" : "watermark"} to ${pageIndices.length} page(s). Preview it below before downloading.`;
      } else if (action === "page-numbers" || action === "date" || action === "header-footer") {
        const font = await pdfDocument.embedFont(window.PDFLib.StandardFonts.Helvetica);
        const pages = pdfDocument.getPages();
        const numberStart = Number(document.getElementById("pdfNumberStart")?.value);
        const numberSize = Number(document.getElementById("pdfNumberSize")?.value);
        const dateValue = document.getElementById("pdfDate")?.value;
        const textSize = action === "page-numbers" ? numberSize : 10;
        if (action === "page-numbers" && (!Number.isInteger(numberStart) || numberStart < 1 || !Number.isFinite(numberSize) || numberSize < 6 || numberSize > 72)) {
          setError("Choose a page number of 1 or higher and a text size from 6 to 72 pt."); return;
        }
        if (action === "date" && !dateValue) { setError("Choose a date to add."); return; }
        const dateText = dateValue ? new Date(`${dateValue}T00:00:00`).toLocaleDateString() : "";
        const header = document.getElementById("pdfHeaderText")?.value.trim() || "";
        const footer = document.getElementById("pdfFooterText")?.value.trim() || "";
        if (action === "header-footer" && !header && !footer) { setError("Enter header text, footer text, or both."); return; }
        pages.forEach((page, index) => {
          const { width, height } = page.getSize();
          if (action === "page-numbers" || action === "date") {
            const text = action === "page-numbers" ? String(numberStart + index) : dateText;
            const position = document.getElementById(action === "page-numbers" ? "pdfNumberPosition" : "pdfDatePosition").value;
            const textWidth = font.widthOfTextAtSize(text, textSize);
            const x = position.endsWith("right") ? width - textWidth - 24 : position.endsWith("center") ? (width - textWidth) / 2 : 24;
            const y = position.startsWith("top") ? height - textSize - 20 : 18;
            page.drawText(text, { x: Math.max(12, x), y: Math.max(12, y), size: textSize, font, color: window.PDFLib.rgb(0.25, 0.25, 0.3) });
          } else {
            const drawLine = (text, y) => {
              const resolved = text.replace(/\{page\}/gi, String(index + 1)).replace(/\{pages\}/gi, String(pageCount));
              const textWidth = font.widthOfTextAtSize(resolved, 10);
              page.drawText(resolved, { x: Math.max(18, (width - textWidth) / 2), y, size: 10, font, color: window.PDFLib.rgb(0.25, 0.25, 0.3) });
            };
            if (header) drawLine(header, height - 24);
            if (footer) drawLine(footer, 14);
          }
        });
        const filename = action === "page-numbers" ? "numbered.pdf" : action === "date" ? "dated.pdf" : "header-footer.pdf";
        showPdfPreview(await pdfDocument.save(), filename);
        result.textContent = `Updated ${pageCount} page(s). Preview the PDF below before downloading.`;
      } else if (action === "annotate" || action === "editor" || action === "studio" || action === "sign" || action === "bates") {
        const pages = pdfDocument.getPages();
        const font = await pdfDocument.embedFont(action === "sign" ? window.PDFLib.StandardFonts.TimesRomanItalic : window.PDFLib.StandardFonts.Helvetica);
        if (action === "bates") {
          const prefix = document.getElementById("pdfBatesPrefix").value;
          const start = Number(document.getElementById("pdfBatesStart").value);
          const digits = Number(document.getElementById("pdfBatesDigits").value);
          const position = document.getElementById("pdfBatesPosition").value;
          if (!Number.isInteger(start) || start < 1 || !Number.isInteger(digits) || digits < 1 || digits > 12) { setError("Use a starting number of 1 or higher and 1 to 12 digits."); return; }
          pages.forEach((page, index) => {
            const text = `${prefix}${String(start + index).padStart(digits, "0")}`;
            const { width, height } = page.getSize();
            const textWidth = font.widthOfTextAtSize(text, 10);
            const x = position.endsWith("right") ? width - textWidth - 24 : (width - textWidth) / 2;
            const y = position.startsWith("top") ? height - 24 : 18;
            page.drawText(text, { x: Math.max(12, x), y: Math.max(12, y), size: 10, font, color: window.PDFLib.rgb(0.2, 0.2, 0.24) });
          });
          showPdfPreview(await pdfDocument.save(), "bates-numbered.pdf");
          result.textContent = `Added sequential Bates numbers to ${pageCount} page(s).`;
          return;
        }
        const pageNumber = Number(document.getElementById(action === "sign" ? "pdfSignaturePage" : "pdfAnnotationPage").value);
        const x = Number(document.getElementById(action === "sign" ? "pdfSignatureX" : "pdfAnnotationX").value);
        const y = Number(document.getElementById(action === "sign" ? "pdfSignatureY" : "pdfAnnotationY").value);
        const size = Number(document.getElementById(action === "sign" ? "pdfSignatureSize" : "pdfAnnotationSize").value);
        if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > pageCount || ![x, y, size].every(Number.isFinite) || x < 0 || y < 0 || size < 6 || size > 72) { setError(`Enter a page from 1 to ${pageCount} and valid size and position values.`); return; }
        const page = pages[pageNumber - 1];
        const pageSize = page.getSize();
        if (x >= pageSize.width || y >= pageSize.height) { setError("The chosen position must be within the page bounds."); return; }
        if (action === "sign") {
          const text = document.getElementById("pdfSignatureText").value.trim();
          if (!text) { setError("Enter the signature text."); return; }
          page.drawText(text, { x, y, size, font, color: window.PDFLib.rgb(0.12, 0.18, 0.35) });
        } else if (document.getElementById("pdfAnnotationMode").value === "highlight") {
          const width = Number(document.getElementById("pdfAnnotationWidth").value);
          const height = Number(document.getElementById("pdfAnnotationHeight").value);
          if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 || x + width > pageSize.width || y + height > pageSize.height) { setError("The highlight rectangle must have positive dimensions and fit on the page."); return; }
          page.drawRectangle({ x, y, width, height, color: window.PDFLib.rgb(1, 0.9, 0.2), opacity: 0.35 });
        } else {
          const text = document.getElementById("pdfAnnotationText").value.trim();
          if (!text) { setError("Enter note text or choose the highlight option."); return; }
          page.drawText(text, { x, y, size, font, color: window.PDFLib.rgb(0.18, 0.18, 0.22) });
        }
        showPdfPreview(await pdfDocument.save(), action === "sign" ? "signed.pdf" : "annotated.pdf");
        result.textContent = action === "sign" ? "Added a typed signature. It is not a cryptographic digital signature." : "Added the selected annotation. Form editing is not included in this lightweight editor.";
      } else if (action === "crop" || action === "margins") {
        const prefix = action === "crop" ? "pdfCrop" : "pdfMargin";
        const values = ["Top", "Right", "Bottom", "Left"].map((side) => Number(document.getElementById(`${prefix}${side}`).value));
        if (values.some((value) => !Number.isFinite(value) || value < 0)) { setError("Enter non-negative margin values in points."); return; }
        for (const page of pdfDocument.getPages()) {
          if (action === "crop") {
            const box = page.getCropBox();
            const [top, right, bottom, left] = values;
            if (left + right >= box.width || top + bottom >= box.height) { setError("Crop margins must leave a positive page width and height."); return; }
            page.setCropBox(box.x + left, box.y + bottom, box.width - left - right, box.height - top - bottom);
          } else {
            const [top, right, bottom, left] = values;
            if (page.getWidth() + left + right > 14400 || page.getHeight() + top + bottom > 14400) { setError("The new page size cannot exceed 14,400 pt in either direction."); return; }
            page.translateContent(left, bottom);
            const annotations = page.node.Annots();
            if (annotations) {
              const rectName = window.PDFLib.PDFName.of("Rect");
              for (let index = 0; index < annotations.size(); index++) {
                const annotation = pdfDocument.context.lookup(annotations.lookup(index));
                const rect = annotation.lookup(rectName);
                if (!rect || rect.size() !== 4) continue;
                const translatedRect = [0, 1, 2, 3].map((coordinate) =>
                  rect.lookup(coordinate).asNumber() + (coordinate % 2 === 0 ? left : bottom)
                );
                annotation.set(rectName, pdfDocument.context.obj(translatedRect));
              }
            }
            page.setSize(page.getWidth() + left + right, page.getHeight() + top + bottom);
          }
        }
        showPdfPreview(await pdfDocument.save(), action === "crop" ? "cropped.pdf" : "margins-added.pdf");
        result.textContent = action === "crop" ? "Trimmed the page view. Preview it below before downloading." : "Added margins around the page content. Preview it below before downloading.";
      } else if (action === "resize") {
        const width = Number(document.getElementById("pdfResizeWidth").value);
        const height = Number(document.getElementById("pdfResizeHeight").value);
        if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 || width > 14400 || height > 14400) {
          setError("Enter page dimensions greater than 0 and no larger than 14,400 pt."); return;
        }
        for (const page of pdfDocument.getPages()) {
          const size = page.getSize();
          page.scaleContent(width / size.width, height / size.height);
          page.scaleAnnotations(width / size.width, height / size.height);
          page.setSize(width, height);
        }
        showPdfPreview(await pdfDocument.save(), "resized.pdf");
        result.textContent = `Resized ${pageCount} page(s) to ${width} × ${height} pt.`;
      } else if (action === "nup" || action === "booklet") {
        const pages = pdfDocument.getPages();
        const size = pages[0].getSize();
        const perSheet = action === "nup" ? Number(document.getElementById("pdfNupCount").value) : null;
        const columns = perSheet === 6 || perSheet === 9 ? 3 : perSheet === 16 ? 4 : 2;
        const rows = perSheet === 2 ? 1 : perSheet === 6 ? 2 : columns;
        const outputWidth = size.width * (action === "nup" ? columns : 2);
        const outputHeight = size.height * (action === "nup" ? rows : 1);
        if (outputWidth > 14400 || outputHeight > 14400) { setError("The sheet layout would exceed 14,400 pt. Use a smaller source page size."); return; }
        const embedded = await pdfDocument.embedPages(pages);
        const output = await window.PDFLib.PDFDocument.create();
        if (action === "nup") {
          for (let start = 0; start < pageCount; start += perSheet) {
            const sheet = output.addPage([size.width * columns, size.height * rows]);
            for (let slot = 0; slot < perSheet && start + slot < pageCount; slot++) {
              const source = embedded[start + slot];
              const col = slot % columns, row = Math.floor(slot / columns);
              const cellWidth = size.width, cellHeight = size.height;
              const scale = Math.min(cellWidth / source.width, cellHeight / source.height);
              const drawWidth = source.width * scale, drawHeight = source.height * scale;
              sheet.drawPage(source, {
                x: col * cellWidth + (cellWidth - drawWidth) / 2,
                y: (rows - row - 1) * cellHeight + (cellHeight - drawHeight) / 2,
                width: drawWidth,
                height: drawHeight
              });
            }
          }
        } else {
          const paddedCount = Math.ceil(pageCount / 4) * 4;
          for (let sheetIndex = 0; sheetIndex < paddedCount / 4; sheetIndex++) {
            const pairs = [
              [paddedCount - 1 - 2 * sheetIndex, 2 * sheetIndex],
              [2 * sheetIndex + 1, paddedCount - 2 - 2 * sheetIndex]
            ];
            for (const pair of pairs) {
              const sheet = output.addPage([size.width * 2, size.height]);
              pair.forEach((pageNumber, side) => {
                if (pageNumber >= pageCount) return;
                const source = embedded[pageNumber];
                const scale = Math.min(size.width / source.width, size.height / source.height);
                const drawWidth = source.width * scale, drawHeight = source.height * scale;
                sheet.drawPage(source, {
                  x: side * size.width + (size.width - drawWidth) / 2,
                  y: (size.height - drawHeight) / 2,
                  width: drawWidth,
                  height: drawHeight
                });
              });
            }
          }
        }
        showPdfPreview(await output.save(), action === "nup" ? "n-up.pdf" : "booklet.pdf");
        result.textContent = action === "nup" ? `Arranged the pages ${document.getElementById("pdfNupCount").value} per sheet.` : `Prepared a ${Math.ceil(pageCount / 4) * 4}-page booklet layout, including blank pages where needed.`;
      }
    } catch (error) {
      setError(`Couldn't process this file: ${error instanceof Error ? error.message : "Unexpected PDF error."}`);
    }
  };

  fileInput.addEventListener("change", async () => {
    clearPreview();
    files = Array.from(fileInput.files || []);
    showFiles();
    result.textContent = "";
    if (action === "metadata" && files.length) {
      try {
        const source = await loadDocument(files[0]);
        document.getElementById("pdfMetaTitle").value = source.getTitle() || "";
        document.getElementById("pdfMetaAuthor").value = source.getAuthor() || "";
        document.getElementById("pdfMetaSubject").value = source.getSubject() || "";
        document.getElementById("pdfMetaKeywords").value = source.getKeywords() || "";
      } catch (error) {
        setError(`Couldn't read document properties: ${error instanceof Error ? error.message : "Unexpected PDF error."}`);
      }
    }
    if (action === "info" && files.length) run();
  });
  document.getElementById("runPdfTool").addEventListener("click", run);
  const opacity = document.getElementById("pdfWatermarkOpacity");
  if (opacity) opacity.addEventListener("input", () => {
    document.getElementById("pdfOpacityValue").textContent = `${opacity.value}%`;
  });
  const watermarkSize = document.getElementById("pdfWatermarkSize");
  if (watermarkSize) watermarkSize.addEventListener("input", () => {
    document.getElementById("pdfWatermarkSizeValue").textContent = `${watermarkSize.value} pt`;
  });
  const compressQuality = document.getElementById("pdfCompressQuality");
  if (compressQuality) compressQuality.addEventListener("input", () => {
    document.getElementById("pdfCompressQualityValue").textContent = `${compressQuality.value}%`;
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
function parsePdfPageOrder(value, pageCount) {
  const parts = value.split(",").map((part) => part.trim());
  if (parts.length !== pageCount || parts.some((part) => !/^\d+$/.test(part))) return null;
  const indices = parts.map((part) => Number(part) - 1);
  if (indices.some((index) => index < 0 || index >= pageCount) || new Set(indices).size !== pageCount) return null;
  return indices;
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
  pdfOutputUrls.forEach((url) => URL.revokeObjectURL(url));
  pdfOutputUrls = [];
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

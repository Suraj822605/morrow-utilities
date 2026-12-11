(function () {
  const tool = (id, name, description, action, type) => ({
    id: `text-${id}`,
    name,
    description,
    action,
    type: type || "text-suite",
    category: "Text",
    icon: "¶",
    tone: "peach"
  });

  window.textToolCatalog = [
    tool("markdown-editor", "Markdown Editor", "Write Markdown with a live, sanitized preview.", "markdown-editor"),
    tool("markdown-preview", "Markdown Preview", "Render Markdown with a safe, full-width preview.", "markdown-preview"),
    tool("latex-editor", "LaTeX Editor", "Edit LaTeX source locally and export a .tex file.", "latex-editor"),
    tool("text-cleaner", "Text Cleaner", "Trim, deduplicate, sort and clean up messy text.", "text-cleaner"),
    tool("word-counter", "Word Counter", "Count words as you type or paste.", "word-counter"),
    tool("character-counter", "Character Counter", "Count characters with and without spaces, and UTF-8 bytes.", "character-counter"),
    tool("reading-time", "Reading Time", "Estimate reading and speaking time.", "reading-time"),
    tool("remove-duplicate-lines", "Remove Duplicate Lines", "Keep the first occurrence of every line.", "remove-duplicate-lines"),
    tool("sort-lines", "Sort Lines", "Sort lines alphabetically, naturally or by length.", "sort-lines"),
    tool("reverse-lines", "Reverse Lines", "Reverse the order of lines.", "reverse-lines"),
    tool("remove-empty-lines", "Remove Empty Lines", "Delete blank lines from text.", "remove-empty-lines"),
    tool("extract-urls", "Extract URLs", "Pull web links out of text.", "extract-urls"),
    tool("extract-emails", "Extract Emails", "Find email addresses in text.", "extract-emails"),
    tool("extract-hashtags", "Extract Hashtags", "Collect hashtags from posts.", "extract-hashtags"),
    tool("extract-mentions", "Extract Mentions", "Collect @mentions from posts.", "extract-mentions"),
    tool("camel-case", "camelCase", "Convert words to camelCase.", "case-camel"),
    tool("pascal-case", "PascalCase", "Convert words to PascalCase.", "case-pascal"),
    tool("snake-case", "snake_case", "Convert words to snake_case.", "case-snake"),
    tool("kebab-case", "kebab-case", "Convert words to kebab-case.", "case-kebab"),
    tool("slug-generator", "Slug Generator", "Turn titles into clean URL slugs.", "slug-generator"),
    tool("lorem-ipsum", "Lorem Ipsum", "Generate placeholder paragraphs, sentences or words.", "lorem-ipsum"),
    tool("text-diff", "Text Diff", "Compare two versions of any text.", "text-diff"),
    tool("find-replace", "Find & Replace", "Replace text using plain or regular-expression search.", "find-replace"),
    tool("line-numbers", "Line Numbers", "Add or remove line numbers.", "line-numbers"),
    tool("whitespace-visualizer", "Whitespace Visualizer", "Reveal tabs, NBSPs and invisible characters.", "whitespace-visualizer"),
    tool("markdown-to-html", "Markdown to HTML", "Convert Markdown to safe, sanitized HTML.", "markdown-to-html"),
    tool("html-to-markdown", "HTML to Markdown", "Convert HTML to Markdown after parsing it locally.", "html-to-markdown"),
    tool("markdown-toc", "Markdown TOC Generator", "Create a table of contents with heading anchors.", "markdown-toc"),
    tool("markdown-link-extractor", "Markdown Link Extractor", "Extract links, images and reference definitions.", "markdown-link-extractor"),
    tool("markdown-formatter", "Markdown Formatter", "Normalize headings, lists and spacing.", "markdown-formatter"),
    tool("duplicate-word-finder", "Duplicate Word Finder", "Find repeated words and accidental doubles.", "duplicate-word-finder"),
    tool("repeated-phrase-finder", "Repeated Phrase Finder", "Find phrases that appear more than once.", "repeated-phrase-finder"),
    tool("shuffle-lines", "Shuffle Lines", "Randomize the order of lines.", "shuffle-lines"),
    tool("trim-whitespace", "Trim Whitespace", "Remove spaces at the start and end of each line.", "trim-whitespace"),
    tool("remove-extra-spaces", "Remove Extra Spaces", "Collapse repeated spaces and tabs.", "remove-extra-spaces"),
    tool("strip-html-tags", "Strip HTML Tags", "Extract plain text from HTML markup.", "strip-html-tags"),
    tool("smart-quotes", "Smart Quotes to Straight", "Replace curly quotation marks and apostrophes.", "smart-quotes"),
    tool("extract-numbers", "Extract Numbers", "Pull numeric values out of text.", "extract-numbers"),
    tool("extract-phone-numbers", "Extract Phone Numbers", "Find phone numbers in text.", "extract-phone-numbers"),
    tool("constant-case", "CONSTANT_CASE", "Convert words to CONSTANT_CASE.", "case-constant"),
    tool("dot-case", "dot.case", "Convert words to dot.case.", "case-dot"),
    tool("path-case", "path/case", "Convert words to path/case.", "case-path"),
    tool("lowercase", "lowercase", "Convert all text to lowercase.", "case-lower"),
    tool("uppercase", "UPPERCASE", "Convert all text to uppercase.", "case-upper"),
    tool("title-case", "Title Case", "Capitalize the words in a title.", "case-title"),
    tool("sentence-case", "Sentence case", "Capitalize the start of each sentence.", "case-sentence"),
    tool("sentence-counter", "Sentence Counter", "Count sentences and estimate average sentence length.", "sentence-counter"),
    tool("paragraph-counter", "Paragraph Counter", "Count paragraphs and words per paragraph.", "paragraph-counter"),
    tool("line-counter", "Line Counter", "Count lines, blank lines and longest line length.", "line-counter"),
    tool("markdown-diff", "Markdown Diff", "Compare two Markdown documents line by line.", "markdown-diff"),
    tool("fancy-text-generator", "Fancy Text Generator", "Generate 30 Unicode styles that paste into plain text.", "fancy-text-generator"),
    tool("bold-text-generator", "Bold Text Generator", "Convert text to bold Unicode characters.", "style-bold"),
    tool("italic-text-generator", "Italic Text Generator", "Convert text to italic Unicode characters.", "style-italic"),
    tool("cursive-text-generator", "Cursive Text Generator", "Convert text to script-style Unicode characters.", "style-script"),
    tool("strikethrough-text", "Strikethrough Text", "Add combining strikethrough marks to text.", "style-strikethrough"),
    tool("upside-down-text", "Upside Down Text", "Flip supported letters and reverse the text.", "style-upside-down"),
    tool("small-caps-text", "Small Caps Text", "Convert supported letters to Unicode small caps.", "style-small-caps"),
    tool("bubble-text", "Bubble Text", "Convert supported letters to circled Unicode characters.", "style-circled"),
    tool("fancy-to-plain-text", "Fancy Text to Plain Text", "Normalize styled Unicode text to ordinary letters.", "fancy-to-plain-text"),
    tool("image-to-ascii", "Image to ASCII Art", "Convert a local image to plain or Unicode text art.", "ascii", "image-suite"),
    tool("pdf-to-text", "PDF to Text", "Extract the text layer from every PDF page.", "to-text", "pdf"),
    tool("text-to-pdf", "Text to PDF", "Turn plain text into a clean, paginated PDF.", "text-to-pdf", "pdf"),
    tool("markdown-to-pdf", "Markdown to PDF", "Create a readable PDF from Markdown.", "markdown-to-pdf", "pdf"),
    tool("unicode-inspector", "Unicode Character Inspector", "Inspect code points, UTF-8/16 bytes and character types.", "unicode-inspector"),
    tool("text-redactor", "Text Redactor", "Replace email, phone, card and user-specified names.", "text-redactor"),
    tool("encrypt-text", "Encrypt Text", "Encrypt a message locally with a password.", "encrypt-text"),
    tool("decrypt-text", "Decrypt Text", "Decrypt a Morrow password-encrypted message.", "decrypt-text")
  ];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const get = (id) => document.getElementById(`text-${id}`);
  const wordMatches = (text) => text.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || [];
  const linesOf = (text) => text.replace(/\r\n?/g, "\n").split("\n");
  const unique = (values) => [...new Set(values)];

  function wordsFromPhrase(text) {
    const separated = text.replace(/([a-z\d])([A-Z])/g, "$1 $2");
    return (separated.match(/[\p{L}\p{N}]+/gu) || []).map((part) => part.toLocaleLowerCase());
  }

  function convertCase(text, mode) {
    if (mode === "upper") return text.toLocaleUpperCase();
    if (mode === "lower") return text.toLocaleLowerCase();
    if (mode === "title") return text.toLocaleLowerCase().replace(/(^|[^\p{L}\p{N}])([\p{L}\p{N}])/gu, (_, prefix, letter) => prefix + letter.toLocaleUpperCase());
    if (mode === "sentence") return text.toLocaleLowerCase().replace(/(^\s*|[.!?]\s+)([\p{L}])/gu, (_, prefix, letter) => prefix + letter.toLocaleUpperCase());
    const words = wordsFromPhrase(text);
    if (mode === "camel") return words.map((word, index) => index ? word[0].toLocaleUpperCase() + word.slice(1) : word).join("");
    if (mode === "pascal") return words.map((word) => word[0].toLocaleUpperCase() + word.slice(1)).join("");
    if (mode === "snake") return words.join("_");
    if (mode === "kebab") return words.join("-");
    if (mode === "constant") return words.join("_").toLocaleUpperCase();
    if (mode === "dot") return words.join(".");
    if (mode === "path") return words.join("/");
    return text;
  }

  function renderMarkdown(markdown) {
    const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
    const html = [];
    let listType = "";
    let codeLines = [];
    let inCode = false;
    const closeList = () => {
      if (listType) html.push(`</${listType}>`);
      listType = "";
    };
    const inline = (line) => {
      const code = [];
      let output = escapeHtml(line).replace(/`([^`]+)`/g, (_, contents) => {
        const key = `\u0000${code.length}\u0000`;
        code.push(`<code>${contents}</code>`);
        return key;
      });
      output = output
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/__([^_]+)__/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>")
        .replace(/_([^_]+)_/g, "<em>$1</em>")
        .replace(/~~([^~]+)~~/g, "<del>$1</del>");
      return output.replace(/\u0000(\d+)\u0000/g, (_, index) => code[Number(index)]);
    };
    for (const line of lines) {
      if (/^\s*```/.test(line)) {
        closeList();
        if (inCode) {
          html.push(`<pre><code>${codeLines.join("\n")}</code></pre>`);
          codeLines = [];
          inCode = false;
        } else {
          codeLines = [];
          inCode = true;
        }
        continue;
      }
      if (inCode) {
        codeLines.push(escapeHtml(line));
        continue;
      }
      const heading = line.match(/^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
      const unordered = line.match(/^\s*[-*+]\s+(.+)$/);
      const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
      if (heading) {
        closeList();
        const level = heading[1].length;
        html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      } else if (unordered || ordered) {
        const nextType = unordered ? "ul" : "ol";
        if (listType !== nextType) {
          closeList();
          listType = nextType;
          html.push(`<${listType}>`);
        }
        html.push(`<li>${inline((unordered || ordered)[1])}</li>`);
      } else if (/^\s*>\s?/.test(line)) {
        closeList();
        html.push(`<blockquote>${inline(line.replace(/^\s*>\s?/, ""))}</blockquote>`);
      } else if (/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)) {
        closeList();
        html.push("<hr>");
      } else if (!line.trim()) {
        closeList();
      } else {
        closeList();
        html.push(`<p>${inline(line)}</p>`);
      }
    }
    closeList();
    if (inCode) html.push(`<pre><code>${codeLines.join("\n")}</code></pre>`);
    return html.join("\n");
  }

  function htmlToMarkdown(source) {
    const parser = new DOMParser();
    const documentHtml = parser.parseFromString(source, "text/html");
    documentHtml.querySelectorAll("script,style,iframe,object,embed").forEach((node) => node.remove());
    const convert = (node) => {
      if (node.nodeType === Node.TEXT_NODE) return node.nodeValue.replace(/\s+/g, " ");
      if (node.nodeType !== Node.ELEMENT_NODE) return "";
      const tag = node.tagName.toLowerCase();
      const content = [...node.childNodes].map(convert).join("");
      if (/^h[1-6]$/.test(tag)) return `\n${"#".repeat(Number(tag[1]))} ${content.trim()}\n\n`;
      if (tag === "p" || tag === "div") return `\n${content.trim()}\n\n`;
      if (tag === "br") return "\n";
      if (tag === "strong" || tag === "b") return `**${content}**`;
      if (tag === "em" || tag === "i") return `*${content}*`;
      if (tag === "del" || tag === "s" || tag === "strike") return `~~${content}~~`;
      if (tag === "code") return `\`${content}\``;
      if (tag === "pre") return `\n\`\`\`\n${node.textContent.trim()}\n\`\`\`\n\n`;
      if (tag === "a") {
        const href = node.getAttribute("href") || "";
        return /^https?:\/\//i.test(href) ? `[${content}](${href})` : content;
      }
      if (tag === "img") {
        const src = node.getAttribute("src") || "";
        return /^(https?:\/\/|\/|\.\/)/i.test(src) ? `![${node.getAttribute("alt") || ""}](${src})` : node.getAttribute("alt") || "";
      }
      if (tag === "li") return `\n- ${content.trim()}`;
      if (tag === "blockquote") return `\n${content.trim().split("\n").map((line) => `> ${line}`).join("\n")}\n\n`;
      if (tag === "hr") return "\n---\n\n";
      return content;
    };
    return [...documentHtml.body.childNodes].map(convert).join("").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  function diffLines(leftText, rightText) {
    const left = linesOf(leftText), right = linesOf(rightText);
    if (left.length > 300 || right.length > 300) throw new Error("For reliable comparison, keep each version under 300 lines.");
    const columns = right.length + 1;
    const table = new Uint16Array((left.length + 1) * columns);
    for (let i = left.length - 1; i >= 0; i--) {
      for (let j = right.length - 1; j >= 0; j--) {
        table[i * columns + j] = left[i] === right[j]
          ? table[(i + 1) * columns + j + 1] + 1
          : Math.max(table[(i + 1) * columns + j], table[i * columns + j + 1]);
      }
    }
    const result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
      if (left[i] === right[j]) result.push(`  ${left[i++]}`), j++;
      else if (table[(i + 1) * columns + j] >= table[i * columns + j + 1]) result.push(`- ${left[i++]}`);
      else result.push(`+ ${right[j++]}`);
    }
    while (i < left.length) result.push(`- ${left[i++]}`);
    while (j < right.length) result.push(`+ ${right[j++]}`);
    return result.join("\n");
  }

  const smallCapsMap = Object.fromEntries(Array.from("abcdefghijklmnopqrstuvwxyz").map((letter, index) => [
    letter, Array.from("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ")[index] || letter
  ]));
  const upsideMap = {
    a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ",
    k: "ʞ", l: "ן", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ",
    u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z", ".": "˙", ",": "ʻ", "?": "¿", "!": "¡",
    "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "'": ",", '"': "„", "&": "⅋"
  };
  const superscript = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺", "-": "⁻", "=": "⁼", "(": "⁽", ")": "⁾", n: "ⁿ", i: "ⁱ" };
  const subscript = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊", "-": "₋", "=": "₌", "(": "₍", ")": "₎", a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ" };
  const mirrorMap = { b: "d", d: "b", p: "q", q: "p", "<": ">", ">": "<", "(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "/": "\\", "\\": "/", "A": "∀", "E": "Ǝ", "M": "W", "W": "M" };
  const scriptUpper = Array.from("𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵");
  const scriptLower = Array.from("𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏");
  const frakturUpper = Array.from("𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ");
  const doubleStruckUpper = Array.from("𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ");

  function mathAlphabet(text, upper, lower, digits) {
    return Array.from(text, (char) => {
      const code = char.codePointAt(0);
      if (code >= 65 && code <= 90 && upper) return String.fromCodePoint(upper + code - 65);
      if (code >= 97 && code <= 122 && lower) return String.fromCodePoint(lower + code - 97);
      if (code >= 48 && code <= 57 && digits) return String.fromCodePoint(digits + code - 48);
      return char;
    }).join("");
  }

  const fancyStyles = [
    ["bold", "Bold"], ["italic", "Italic"], ["bold-italic", "Bold italic"], ["script", "Cursive script"],
    ["bold-script", "Bold script"], ["fraktur", "Fraktur"], ["double-struck", "Double-struck"],
    ["monospace", "Monospace"], ["sans-serif", "Sans serif"], ["sans-bold", "Sans bold"],
    ["sans-italic", "Sans italic"], ["sans-bold-italic", "Sans bold italic"], ["circled", "Circled"],
    ["negative-circled", "Negative circled"], ["squared", "Squared"], ["fullwidth", "Fullwidth"],
    ["small-caps", "Small caps"], ["upside-down", "Upside down"], ["strikethrough", "Strikethrough"],
    ["underline", "Underline"], ["superscript", "Superscript"], ["subscript", "Subscript"],
    ["regional", "Regional indicators"], ["bubble", "Bubble"], ["wide", "Wide spacing"],
    ["alternating", "Alternating case"], ["reverse", "Reverse"], ["mirror", "Mirror"],
    ["leet", "Leetspeak"], ["plain", "Plain text"]
  ];

  function fancyText(text, style) {
    if (style === "bold") return mathAlphabet(text, 0x1d400, 0x1d41a, 0x1d7ce);
    if (style === "italic") return Array.from(text, (char) =>
      char === "h" ? "ℎ" : mathAlphabet(char, 0x1d434, 0x1d44e)
    ).join("");
    if (style === "bold-italic") return mathAlphabet(text, 0x1d468, 0x1d482);
    if (style === "bold-script") return mathAlphabet(text, 0x1d4d0, 0x1d4ea);
    if (style === "script") return Array.from(text, (char) => {
      const index = char.toUpperCase().charCodeAt(0) - 65;
      if (index >= 0 && index < 26 && char.toUpperCase() === char) return scriptUpper[index];
      const lowerIndex = char.toLowerCase().charCodeAt(0) - 97;
      if (lowerIndex >= 0 && lowerIndex < 26 && char.toLowerCase() === char) return scriptLower[lowerIndex];
      return char;
    }).join("");
    if (style === "fraktur") return Array.from(text, (char) => {
      const code = char.codePointAt(0);
      if (code >= 65 && code <= 90) return frakturUpper[code - 65];
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d51e + code - 97);
      return char;
    }).join("");
    if (style === "double-struck") return Array.from(text, (char) => {
      const code = char.codePointAt(0);
      if (code >= 65 && code <= 90) return doubleStruckUpper[code - 65];
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d552 + code - 97);
      if (code >= 48 && code <= 57) return String.fromCodePoint(0x1d7d8 + code - 48);
      return char;
    }).join("");
    if (style === "monospace") return mathAlphabet(text, 0x1d670, 0x1d68a, 0x1d7f6);
    if (style === "sans-serif") return mathAlphabet(text, 0x1d5a0, 0x1d5ba, 0x1d7e2);
    if (style === "sans-bold") return mathAlphabet(text, 0x1d5d4, 0x1d5ee, 0x1d7ec);
    if (style === "sans-italic") return mathAlphabet(text, 0x1d608, 0x1d622);
    if (style === "sans-bold-italic") return mathAlphabet(text, 0x1d63c, 0x1d656);
    if (style === "circled" || style === "bubble") return Array.from(text, (char) => {
      const code = char.codePointAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x24b6 + code - 65);
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x24d0 + code - 97);
      if (code >= 49 && code <= 57) return String.fromCodePoint(0x2460 + code - 49);
      if (char === "0") return "⓪";
      return char;
    }).join("");
    if (style === "negative-circled") return Array.from(text, (char) => {
      const code = char.toUpperCase().charCodeAt(0);
      return code >= 65 && code <= 90 ? String.fromCodePoint(0x1f150 + code - 65) : char;
    }).join("");
    if (style === "squared") return Array.from(text, (char) => {
      const code = char.toUpperCase().charCodeAt(0);
      return code >= 65 && code <= 90 ? String.fromCodePoint(0x1f130 + code - 65) : char;
    }).join("");
    if (style === "fullwidth") return Array.from(text, (char) => {
      const code = char.codePointAt(0);
      return char === " " ? "\u3000" : code >= 33 && code <= 126 ? String.fromCodePoint(code + 0xfee0) : char;
    }).join("");
    if (style === "small-caps") return text.toLocaleLowerCase().replace(/[a-z]/g, (char) => smallCapsMap[char]);
    if (style === "upside-down") return Array.from(text).reverse().map((char) => upsideMap[char.toLowerCase()] || char).join("");
    if (style === "strikethrough" || style === "underline") return Array.from(text).map((char) => char + (style === "underline" ? "\u0332" : "\u0336")).join("");
    if (style === "superscript") return Array.from(text, (char) => superscript[char] || char).join("");
    if (style === "subscript") return Array.from(text, (char) => subscript[char] || char).join("");
    if (style === "regional") return Array.from(text.toUpperCase(), (char) => char >= "A" && char <= "Z" ? String.fromCodePoint(0x1f1e6 + char.charCodeAt(0) - 65) : char).join("");
    if (style === "wide") return Array.from(text).join(" ");
    if (style === "alternating") return Array.from(text, (char, index) => index % 2 ? char.toLocaleLowerCase() : char.toLocaleUpperCase()).join("");
    if (style === "reverse") return Array.from(text).reverse().join("");
    if (style === "mirror") return Array.from(text).reverse().map((char) => mirrorMap[char] || char).join("");
    if (style === "leet") return text.replace(/[aAeEiIoOsStT]/g, (char) => ({ a: "4", A: "4", e: "3", E: "3", i: "1", I: "1", o: "0", O: "0", s: "5", S: "5", t: "7", T: "7" })[char]);
    return text;
  }

  function plainText(text) {
    return text.normalize("NFKD")
      .replace(/[\u0300-\u036f\u0332\u0336]/g, "")
      .replace(/[⓪⓿]/g, "0")
      .replace(/[①-⑨]/g, (char) => String.fromCharCode(48 + char.codePointAt(0) - 0x2460))
      .replace(/[Ⓐ-Ⓩⓐ-ⓩ]/g, (char) => char.normalize("NFKD"))
      .replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g, "");
  }

  function createToc(markdown) {
    const headings = markdown.match(/^#{1,6}\s+.+$/gm) || [];
    return headings.map((line) => {
      const match = line.match(/^(#{1,6})\s+(.+)$/);
      const title = match[2].replace(/\s+#+\s*$/, "").trim();
      const slug = title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
      return `${"  ".repeat(match[1].length - 1)}- [${title}](#${slug})`;
    }).join("\n");
  }

  function extractMarkdownLinks(markdown) {
    const links = [];
    const inline = /!?\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g;
    const references = /^\s*\[([^\]]+)\]:\s*(\S+)/gm;
    let match;
    while ((match = inline.exec(markdown))) {
      links.push(`${match[0].startsWith("!") ? "Image" : "Link"}\t${match[1]}\t${match[2]}`);
    }
    while ((match = references.exec(markdown))) links.push(`Reference\t${match[1]}\t${match[2]}`);
    return unique(links).join("\n");
  }

  function extractUnique(text, regex) {
    const matches = text.match(regex) || [];
    return unique(matches).join("\n");
  }

  function luhnValid(value) {
    const digits = value.replace(/\D/g, "");
    if (digits.length < 13 || digits.length > 19) return false;
    let sum = 0, alternate = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = Number(digits[i]);
      if (alternate) { digit *= 2; if (digit > 9) digit -= 9; }
      sum += digit;
      alternate = !alternate;
    }
    return sum % 10 === 0;
  }

  function bytesToBase64(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
  }

  function base64ToBytes(encoded) {
    const binary = atob(encoded);
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  }

  async function encryptText(text, password) {
    if (!password) throw new Error("Enter a password before encrypting.");
    if (!window.crypto || !crypto.subtle || !crypto.getRandomValues) throw new Error("Secure encryption requires Web Crypto on HTTPS or localhost.");
    const encoder = new TextEncoder();
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 250000, hash: "SHA-256" }, material, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
    const encrypted = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encoder.encode(text)));
    const payload = new Uint8Array(salt.length + iv.length + encrypted.length);
    payload.set(salt);
    payload.set(iv, salt.length);
    payload.set(encrypted, salt.length + iv.length);
    return `MORROW-TEXT-1:${bytesToBase64(payload)}`;
  }

  async function decryptText(text, password) {
    if (!password) throw new Error("Enter the password used to encrypt this message.");
    if (!window.crypto || !crypto.subtle) throw new Error("Secure decryption requires Web Crypto on HTTPS or localhost.");
    const parts = text.trim().split(":");
    if (parts.length !== 2 || parts[0] !== "MORROW-TEXT-1") throw new Error("This is not a Morrow encrypted-text message.");
    const payload = base64ToBytes(parts[1]);
    if (payload.length < 44) throw new Error("The encrypted message is incomplete.");
    const salt = payload.slice(0, 16), iv = payload.slice(16, 28), ciphertext = payload.slice(28);
    const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 250000, hash: "SHA-256" }, material, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    try {
      const plaintext = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ciphertext);
      return new TextDecoder("utf-8", { fatal: true }).decode(plaintext);
    } catch {
      throw new Error("Decryption failed. Check the password and make sure the message is unchanged.");
    }
  }

  function loremIpsum(paragraphs, wordsPerParagraph) {
    const sample = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua";
    return Array.from({ length: paragraphs }, (_, index) => {
      const words = Array.from({ length: wordsPerParagraph }, (_, wordIndex) => {
        const offset = (index * 7 + wordIndex) % sample.split(" ").length;
        return sample.split(" ")[offset];
      });
      words[0] = words[0][0].toUpperCase() + words[0].slice(1);
      return `${words.join(" ")}.`;
    }).join("\n\n");
  }

  function lineCounts(text) {
    const lines = text ? linesOf(text) : [];
    const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).filter((part) => part.trim()) : [];
    const words = wordMatches(text);
    const sentenceCount = (text.match(/[.!?]+(?=\s|$)/g) || []).length || (text.trim() ? 1 : 0);
    return { lines, paragraphs, words, sentenceCount };
  }

  function transform(action, input, secondInput) {
    const lines = linesOf(input);
    if (action === "text-cleaner") {
      let output = lines;
      if (get("clean-trim").checked) output = output.map((line) => line.trim());
      if (get("clean-spaces").checked) output = output.map((line) => line.replace(/[ \t]{2,}/g, " ").trim());
      if (get("clean-empty").checked) output = output.filter((line) => line.trim());
      if (get("clean-duplicates").checked) output = unique(output);
      if (get("clean-sort").checked) output = output.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
      return output.join("\n");
    }
    if (action.startsWith("case-")) return convertCase(input, action.slice(5));
    if (action === "latex-editor") return input;
    if (action === "slug-generator") return convertCase(input, "lower").normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
    if (action === "remove-duplicate-lines") return unique(lines).join("\n");
    if (action === "sort-lines") {
      const mode = get("sort-mode").value;
      return lines.sort(mode === "length" ? (a, b) => a.length - b.length : (a, b) => a.localeCompare(b, undefined, { numeric: mode === "natural", sensitivity: "base" })).join("\n");
    }
    if (action === "reverse-lines") return lines.reverse().join("\n");
    if (action === "remove-empty-lines") return lines.filter((line) => line.trim()).join("\n");
    if (action === "extract-urls") return extractUnique(input, /https?:\/\/[^\s<>"'`]+/gi);
    if (action === "extract-emails") return extractUnique(input, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi);
    if (action === "extract-hashtags") return extractUnique(input, /#[\p{L}\p{N}_]+/gu);
    if (action === "extract-mentions") return extractUnique(input, /@[\p{L}\p{N}_]+/gu);
    if (action === "lorem-ipsum") return loremIpsum(Math.max(1, Math.min(20, Number(get("paragraphs").value) || 1)), Math.max(5, Math.min(100, Number(get("words-per-paragraph").value) || 40)));
    if (action === "text-diff" || action === "markdown-diff") return diffLines(input, secondInput);
    if (action === "find-replace") {
      const find = get("find").value;
      if (!find) throw new Error("Enter text to find.");
      const replace = get("replace").value;
      if (get("regex").checked) {
        if (find.length > 256) throw new Error("Keep regular-expression patterns under 257 characters.");
        let expression;
        try { expression = new RegExp(find, get("case-sensitive").checked ? "g" : "gi"); }
        catch (error) { throw new Error(`Invalid regular expression: ${error.message}`); }
        return input.replace(expression, replace);
      }
      return input.split(get("case-sensitive").checked ? find : new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi")).join(replace);
    }
    if (action === "line-numbers") {
      if (get("line-mode").value === "remove") return lines.map((line) => line.replace(/^\s*\d+[.:)]\s?/, "")).join("\n");
      const width = String(lines.length).length;
      return lines.map((line, index) => `${String(index + 1).padStart(width, " ")}. ${line}`).join("\n");
    }
    if (action === "whitespace-visualizer") {
      const replacements = { " ": "·", "\t": "→\t", "\u00a0": "⍽", "\u200b": "⟦ZWSP⟧", "\u200c": "⟦ZWNJ⟧", "\u200d": "⟦ZWJ⟧", "\r": "⟦CR⟧", "\n": "↵\n" };
      return Array.from(input, (char) => replacements[char] || (char === "\u202f" ? "⟦NNBSP⟧" : char)).join("");
    }
    if (action === "markdown-to-html" || action === "markdown-editor" || action === "markdown-preview") return renderMarkdown(input);
    if (action === "html-to-markdown") return htmlToMarkdown(input);
    if (action === "markdown-toc") return createToc(input);
    if (action === "markdown-link-extractor") return extractMarkdownLinks(input);
    if (action === "markdown-formatter") {
      return input.replace(/\r\n?/g, "\n").split("\n").map((line) => {
        const trimmed = line.trimEnd();
        const heading = trimmed.match(/^\s*(#{1,6})\s*(.*)$/);
        if (heading) return `${heading[1]} ${heading[2].replace(/\s+#+\s*$/, "").trim()}`.trimEnd();
        const list = trimmed.match(/^\s*[*+]\s+/);
        if (list) return `- ${trimmed.replace(/^\s*[*+]\s+/, "")}`;
        return trimmed;
      }).join("\n").replace(/\n{3,}/g, "\n\n").trim();
    }
    if (action === "duplicate-word-finder") {
      const counts = new Map();
      wordMatches(input).forEach((word) => counts.set(word.toLocaleLowerCase(), (counts.get(word.toLocaleLowerCase()) || 0) + 1));
      const duplicates = [...counts].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]);
      return duplicates.length ? duplicates.map(([word, count]) => `${word}\t${count} occurrences`).join("\n") : "No repeated words found.";
    }
    if (action === "repeated-phrase-finder") {
      const words = wordMatches(input).map((word) => word.toLocaleLowerCase());
      const size = Math.max(2, Math.min(6, Number(get("phrase-length").value) || 3));
      const counts = new Map();
      for (let i = 0; i <= words.length - size; i++) {
        const phrase = words.slice(i, i + size).join(" ");
        counts.set(phrase, (counts.get(phrase) || 0) + 1);
      }
      const matches = [...counts].filter(([, count]) => count > 1).sort((a, b) => b[1] - a[1]);
      return matches.length ? matches.map(([phrase, count]) => `${phrase}\t${count} occurrences`).join("\n") : "No repeated phrases found.";
    }
    if (action === "shuffle-lines") {
      const result = [...lines];
      for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result.join("\n");
    }
    if (action === "trim-whitespace") return lines.map((line) => line.trim()).join("\n");
    if (action === "remove-extra-spaces") return lines.map((line) => line.replace(/[ \t]{2,}/g, " ").trim()).join("\n");
    if (action === "strip-html-tags") {
      const doc = new DOMParser().parseFromString(input, "text/html");
      doc.querySelectorAll("script,style").forEach((node) => node.remove());
      return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
    }
    if (action === "smart-quotes") return input.replace(/[“”„‟]/g, '"').replace(/[‘’‚‛]/g, "'");
    if (action === "extract-numbers") return (input.match(/[-+]?\d[\d,]*(?:\.\d+)?(?:e[-+]?\d+)?/gi) || []).join("\n");
    if (action === "extract-phone-numbers") {
      const numbers = input.match(/\+?\d[\d().\s-]{7,}\d/g) || [];
      return unique(numbers.filter((number) => {
        const length = number.replace(/\D/g, "").length;
        return length >= 7 && length <= 15;
      }).map((number) => number.trim())).join("\n");
    }
    if (action === "sentence-counter" || action === "paragraph-counter" || action === "line-counter" || action === "word-counter" || action === "character-counter" || action === "reading-time") {
      const stats = lineCounts(input);
      if (action === "word-counter") return `${stats.words.length.toLocaleString()} words`;
      if (action === "character-counter") return `${input.length.toLocaleString()} characters including spaces\n${input.replace(/\s/g, "").length.toLocaleString()} characters excluding whitespace\n${new TextEncoder().encode(input).length.toLocaleString()} UTF-8 bytes`;
      if (action === "reading-time") return `Reading time: ${Math.max(1, Math.ceil(stats.words.length / 220))} min\nSpeaking time: ${Math.max(1, Math.ceil(stats.words.length / 130))} min\n${stats.words.length} words`;
      if (action === "sentence-counter") return `${stats.sentenceCount} sentences\n${stats.sentenceCount ? (stats.words.length / stats.sentenceCount).toFixed(1) : 0} average words per sentence`;
      if (action === "paragraph-counter") return `${stats.paragraphs.length} paragraphs\n${stats.paragraphs.map((paragraph, index) => `Paragraph ${index + 1}: ${wordMatches(paragraph).length} words`).join("\n")}`;
      const blank = stats.lines.filter((line) => !line.trim()).length;
      const longest = Math.max(0, ...stats.lines.map((line) => line.length));
      return `${stats.lines.length} lines\n${blank} blank lines\n${longest} characters in the longest line`;
    }
    if (action === "fancy-text-generator") return fancyText(input, get("fancy-style").value);
    if (action.startsWith("style-")) return fancyText(input, action.slice(6));
    if (action === "fancy-to-plain-text") return plainText(input);
    if (action === "unicode-inspector") {
      const chars = Array.from(input);
      if (chars.length > 2000) throw new Error("Inspect at most 2,000 characters at a time.");
      return chars.map((char, index) => {
        const code = char.codePointAt(0);
        const codeName = code <= 0x1f || code >= 0x7f && code <= 0x9f ? "control character" :
          /\p{L}/u.test(char) ? "letter" : /\p{N}/u.test(char) ? "number" : /\s/u.test(char) ? "whitespace" : "symbol";
        const utf8 = Array.from(new TextEncoder().encode(char), (byte) => byte.toString(16).padStart(2, "0")).join(" ");
        return `${String(index + 1).padStart(4, " ")}  U+${code.toString(16).toUpperCase().padStart(4, "0")}  ${JSON.stringify(char)}  ${codeName}  UTF-8 ${utf8}  UTF-16 ${char.length} unit${char.length === 1 ? "" : "s"}`;
      }).join("\n");
    }
    if (action === "text-redactor") {
      let output = input;
      if (get("redact-emails").checked) output = output.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[REDACTED EMAIL]");
      if (get("redact-cards").checked) output = output.replace(/\b(?:\d[ -]*?){13,19}\b/g, (value) => luhnValid(value) ? "[REDACTED CARD]" : value);
      if (get("redact-phones").checked) {
        output = output.replace(/\+?\d[\d().\s-]{7,}\d/g, (value) => {
          const length = value.replace(/\D/g, "").length;
          return length >= 7 && length <= 15 ? "[REDACTED PHONE]" : value;
        });
      }
      const names = get("redact-names").value.split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
      for (const name of names) output = output.replace(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "[REDACTED NAME]");
      return output;
    }
    throw new Error(`The "${action}" tool is not available.`);
  }

  function controlsFor(action) {
    if (action === "text-cleaner") return `<div class="check-row"><label><input type="checkbox" id="text-clean-trim" checked> Trim lines</label><label><input type="checkbox" id="text-clean-spaces"> Collapse extra spaces</label><label><input type="checkbox" id="text-clean-empty"> Remove blank lines</label><label><input type="checkbox" id="text-clean-duplicates"> Remove duplicate lines</label><label><input type="checkbox" id="text-clean-sort"> Sort lines</label></div>`;
    if (action === "sort-lines") return `<div class="field-group"><label class="field-label" for="text-sort-mode">Sort order</label><select class="field-select" id="text-sort-mode"><option value="alphabetical">Alphabetical</option><option value="natural">Natural (numbers)</option><option value="length">By line length</option></select></div>`;
    if (action === "lorem-ipsum") return `<div class="field-row"><div class="field-group"><label class="field-label" for="text-paragraphs">Paragraphs</label><input class="field" id="text-paragraphs" type="number" min="1" max="20" value="3"></div><div class="field-group"><label class="field-label" for="text-words-per-paragraph">Words per paragraph</label><input class="field" id="text-words-per-paragraph" type="number" min="5" max="100" value="40"></div></div>`;
    if (action === "text-diff" || action === "markdown-diff") return `<label class="field-label" for="text-second">Second version</label><textarea class="tool-textarea" id="text-second" placeholder="Paste the second version here..."></textarea>`;
    if (action === "find-replace") return `<div class="field-row"><div class="field-group"><label class="field-label" for="text-find">Find</label><input class="field" id="text-find"></div><div class="field-group"><label class="field-label" for="text-replace">Replace with</label><input class="field" id="text-replace"></div></div><div class="check-row"><label><input type="checkbox" id="text-regex"> Regular expression</label><label><input type="checkbox" id="text-case-sensitive"> Case sensitive</label></div>`;
    if (action === "line-numbers") return `<div class="field-group"><label class="field-label" for="text-line-mode">Action</label><select class="field-select" id="text-line-mode"><option value="add">Add line numbers</option><option value="remove">Remove line numbers</option></select></div>`;
    if (action === "repeated-phrase-finder") return `<div class="field-group"><label class="field-label" for="text-phrase-length">Phrase length</label><input class="field" id="text-phrase-length" type="number" min="2" max="6" value="3"></div>`;
    if (action === "fancy-text-generator") return `<div class="field-group"><label class="field-label" for="text-fancy-style">Unicode style</label><select class="field-select" id="text-fancy-style">${fancyStyles.map(([value, name]) => `<option value="${value}">${name}</option>`).join("")}</select></div>`;
    if (action === "text-redactor") return `<div class="check-row"><label><input type="checkbox" id="text-redact-emails" checked> Emails</label><label><input type="checkbox" id="text-redact-phones" checked> Phone numbers</label><label><input type="checkbox" id="text-redact-cards" checked> Payment-card numbers</label></div><div class="field-group"><label class="field-label" for="text-redact-names">Custom names or terms (one per line)</label><textarea class="tool-textarea" id="text-redact-names" style="min-height:70px"></textarea></div>`;
    if (action === "encrypt-text" || action === "decrypt-text") return `<div class="field-group"><label class="field-label" for="text-password">Password</label><input class="field" id="text-password" type="password" autocomplete="new-password"></div>`;
    if (action === "latex-editor") return `<p class="tool-intro">This local editor exports LaTeX source. It does not compile a PDF; the full TeX Live engine is not bundled.</p>`;
    return "";
  }

  window.openTextTool = function openTextTool(tool, initialFile) {
    const action = tool.action;
    const isMarkdown = action === "markdown-editor" || action === "markdown-preview" || action === "markdown-to-html";
    const isLive = ["word-counter", "character-counter", "reading-time", "sentence-counter", "paragraph-counter", "line-counter"].includes(action);
    const intro = `<p class="tool-intro">${escapeHtml(tool.description)} Your text stays in this browser.</p>`;
    const controls = controlsFor(action);
    const inputLabel = action === "text-diff" || action === "markdown-diff" ? "First version" :
      action === "latex-editor" ? "LaTeX source" : action === "html-to-markdown" || action === "strip-html-tags" ? "HTML input" : "Your text";
    const preview = isMarkdown ? `<h3 class="field-label">Safe Markdown preview</h3><div class="design-preview" id="text-markdown-preview"></div>` : "";
    const buttons = action === "markdown-preview" ? "" :
      `<div class="tool-actions"><button class="action-button primary" id="text-run" type="button">${isLive ? "Analyze" : "Process"}</button><button class="action-button" id="text-copy" type="button">Copy output</button><button class="action-button" id="text-download" type="button">Download</button></div>`;
    const dialogBody = document.getElementById("dialogBody");
    dialogBody.innerHTML = intro + controls +
      `<label class="field-label" for="text-source">${inputLabel}</label><textarea class="tool-textarea" id="text-source" placeholder="Type or paste text here..."></textarea>` +
      (action === "markdown-preview" ? `<button class="action-button primary" id="text-preview-button" type="button">Update preview</button>` : "") +
      buttons + preview + `<pre class="output-box" id="text-result" aria-live="polite"></pre>`;
    const source = get("source");
    const result = get("result");
    const markdownPreview = get("markdown-preview");
    let downloadableText = "";
    let downloadMime = "text/plain;charset=utf-8";
    const setResult = (text, isError) => {
      result.classList.toggle("error", Boolean(isError));
      result.textContent = text;
      downloadableText = text;
      downloadMime = action === "markdown-to-html" ? "text/html;charset=utf-8" : "text/plain;charset=utf-8";
    };
    const run = async () => {
      try {
        result.classList.remove("error");
        const value = source.value;
        if (value.length > 2_000_000 || (get("second") && get("second").value.length > 2_000_000)) {
          throw new Error("Process text up to 2 MB per input at a time.");
        }
        if (action === "encrypt-text") setResult(await encryptText(value, get("password").value));
        else if (action === "decrypt-text") setResult(await decryptText(value, get("password").value));
        else if (action === "markdown-editor" || action === "latex-editor") setResult(value);
        else setResult(transform(action, value, get("second") ? get("second").value : ""));
        if (markdownPreview && action !== "markdown-to-html") markdownPreview.innerHTML = renderMarkdown(value);
        if (action === "markdown-to-html") {
          const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Markdown export</title><body>${downloadableText}</body></html>`;
          downloadableText = html;
        }
      } catch (error) {
        setResult(error.message || String(error), true);
      }
    };
    const updatePreview = () => {
      if (!markdownPreview) return;
      if (source.value.length > 1_000_000) {
        markdownPreview.textContent = "The live preview is limited to 1 MB of Markdown.";
        return;
      }
      markdownPreview.innerHTML = renderMarkdown(source.value);
    };
    const copy = async () => {
      if (!downloadableText) { setResult("There is no output to copy yet.", true); return; }
      try {
        await navigator.clipboard.writeText(downloadableText);
        if (typeof window.showToast === "function") window.showToast("Copied to clipboard.");
      } catch {
        setResult("Clipboard access was blocked by the browser.", true);
      }
    };
    const download = () => {
      if (!downloadableText) { setResult("There is no output to download yet.", true); return; }
      const extensions = {
        "markdown-editor": "md", "markdown-preview": "md", "markdown-to-html": "html",
        "html-to-markdown": "md", "latex-editor": "tex", "encrypt-text": "txt", "decrypt-text": "txt"
      };
      const blob = new Blob([downloadableText], { type: downloadMime });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `morrow-${action}.${extensions[action] || "txt"}`;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    };
    if (initialFile) {
      if (initialFile.size > 10 * 1024 * 1024) setResult("Text files larger than 10 MB are not loaded into this editor.", true);
      else {
        const reader = new FileReader();
        reader.onload = () => { source.value = String(reader.result || ""); if (isMarkdown) updatePreview(); if (isLive) run(); };
        reader.onerror = () => setResult(`Couldn't read ${initialFile.name}.`, true);
        reader.readAsText(initialFile);
      }
    }
    if (isMarkdown) {
      source.addEventListener("input", updatePreview);
      updatePreview();
    }
    if (isLive) source.addEventListener("input", run);
    if (get("run")) get("run").addEventListener("click", run);
    if (get("preview-button")) get("preview-button").addEventListener("click", updatePreview);
    if (get("copy")) get("copy").addEventListener("click", copy);
    if (get("download")) get("download").addEventListener("click", download);
    if (action === "lorem-ipsum") run();
    if (isLive) run();
  };
})();

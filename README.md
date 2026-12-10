# Morrow

Morrow is a static browser-based utility app. It has no server-side runtime,
package installation, or build step. Image, PDF, and text processing happens
locally in the browser. PDF features use pinned `pdf-lib` and PDF.js browser
bundles from jsDelivr; the office-file converters also use Mammoth, JSZip, and
SheetJS. These libraries process selected files locally; document contents are
not uploaded.
Dropping a file detects common formats from signatures, MIME types, and file
extensions, then offers relevant tools for the detected format.

Generated PDFs and image/text exports can be previewed before downloading.
Watermarks support a centered stamp or repeated diagonal pattern, adjustable
text size and opacity, and selected-page ranges. Page tools include splitting,
rearranging, numbering, metadata, crop/resize/margins, N-up, booklet, and
front/back scan ordering. Split parts are separate PDF downloads, not a ZIP.
N-up and booklet rebuild page content, so forms and links may not carry through.

Some operations have deliberate fidelity limits: compression rasterizes every
page and can make a file larger; secure redaction also rasterizes every page,
which removes selectable text and interactive features; typed signatures are
not cryptographic signatures. DOCX, PPTX, XLSX, Markdown, and HTML conversions
prioritize text and do not preserve full source layout or embedded media.
Image/font and color-space inspection reports declared PDF resources rather
than decoding every embedded profile or stream.

Password unlock/protection/password-change/permission tools and a full TeX Live
LaTeX compiler are not included. `pdf-lib` does not provide PDF encryption or
decryption, and protected PDFs cannot be unlocked by this app.
The current PDF gallery covers 58 of JellyKit's 63 listed tools, plus Morrow's
existing general PDF inspector; the five unsupported tools are the four
password/encryption operations and the full LaTeX compiler.

## Deploy to Vercel

1. Push `index.html`, `styles.css`, `app.js`, and `vercel.json` to a GitHub
   repository.
2. In Vercel, create a project and import that repository.
3. Use the **Other** framework preset. Leave the build and install commands
   blank, and set the output directory to `.`.
4. Deploy the project.
5. In the Vercel project’s **Settings → Domains**, add `pdf.kit`. Follow the
   DNS records Vercel shows for the domain, then wait for domain verification
   and TLS provisioning.

No DNS records are changed by this project. Keep the existing registrar setup
until Vercel gives you the exact records required for your account.

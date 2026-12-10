# Morrow

Morrow is a static browser-based utility app. It has no server-side runtime,
package installation, or build step. Image, PDF, and text processing happens
locally in the browser. PDF tools load the pinned `pdf-lib` browser bundle from
jsDelivr; document contents are processed locally and are not uploaded.
Generated PDFs can be previewed in the tool dialog before downloading.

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

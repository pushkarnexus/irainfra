# IRA Infra Solutions website
Static site (no build step): index.html, services.html, contact.html, assets/.

## Deploy on GitHub Pages
1. Create a repo and upload all these files (keep the assets folder).
2. Settings > Pages > Deploy from branch > main / root.
3. Settings > Pages > Custom domain: enter your domain. GitHub creates a CNAME file.
4. At your domain registrar, add four A records for @ : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a CNAME record www -> YOURUSERNAME.github.io
5. Once DNS propagates, tick "Enforce HTTPS".

## Edit
- WhatsApp/email numbers: assets/main.js (top) and the wa.me links in the footer of each page.
- Replace assets/logo.svg with your real logo (same filename), or use a PNG and update the <img> tags.

# MDCHub Cloud — Managed ERPNext Hosting (`mdchub.org`)

Dedicated Next.js + Tailwind CSS website for **MDCHub Cloud**, explaining why self-hosting ERPNext creates operational risks and how MDCHub solves them across **India** and **UAE** cloud regions.

## Key Features
- **Customer-First Storytelling**: Clear breakdown of self-hosting pain points (`bench update` conflicts, unverified backups, slow MariaDB reports, SSL/security gaps, generic VPS support).
- **Interactive Problem → Solution Comparison**: Category tabs contrasting DIY VPS risks against MDCHub's Frappe-engineered managed cloud.
- **Custom-Quote Deployment Tiers**: Tailored sizing without rigid cookie-cutter pricing.
- **Direct Lead Capture**: Validated Demo & Custom Quote Request Form routing directly to WhatsApp (`+971 55 161 8462`) and Email (`info@mdchub.org`) — works 100% statically on GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Static Export & GitHub Pages Hosting

`next.config.ts` is configured with `output: "export"` so `npm run build` produces a pure static bundle inside `./out`.
- For project URL hosting (`https://dilshu.github.io/mdchub.org/`), build with `NEXT_PUBLIC_BASE_PATH=/mdchub.org` and push `./out` (with `.nojekyll`) to the `gh-pages` branch.
- When attaching custom domain `mdchub.org` in **Settings → Pages → Custom domain**, rebuild without `NEXT_PUBLIC_BASE_PATH` (or add the Next.js Pages workflow from **Actions → New workflow** in GitHub Web UI).
- Later, when moving to your AMD Linux server, you can serve `./out` directly via Nginx or run Node.js.

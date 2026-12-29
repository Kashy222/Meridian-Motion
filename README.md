# Meridian Motion — Website Repository

Physiotherapy & Sports Rehabilitation clinic website (Khadakpada, Kalyan West).  
Built with **Vite** (static multi-page HTML/CSS/JS), supporting **English, Marathi, and Hindi**, local SEO, and a **100% free Google Sheets CMS**.

## Folder Structure

- **Root (`*.html`)** — All 8 pages (`index.html`, `about.html`, `services.html`, `service-details.html`, `testimonials.html`, `blog.html`, `faq.html`, `contact.html`)
- **`src/`** — Styles & scripts (`home.css`, `pages.css`, `home.js`, `i18n.js`, `cms.js`, `cms-config.js`)
- **`public/`** — Static assets (`images/`, `images/archive-v1/` backups, `robots.txt`, `sitemap.xml`)
- **`docs/`** — All client handover & reference guides:
  - [`HANDOVER_CHECKLIST.md`](docs/HANDOVER_CHECKLIST.md) — Ownership transfer, `Leads` script & SEO steps
  - [`DOCTORS_PHONE_CHEATSHEET.md`](docs/DOCTORS_PHONE_CHEATSHEET.md) — WhatsApp-ready phone update guide for the doctors
  - [`CLIENT_CMS_PLAN.md`](docs/CLIENT_CMS_PLAN.md) — Google Sheets CMS structure & Apps Script
  - [`SEO_PLAN.md`](docs/SEO_PLAN.md) — Free local SEO strategy
  - [`INSTAGRAM_AUTO_SYNC_PLAN.md`](docs/INSTAGRAM_AUTO_SYNC_PLAN.md) — Optional Meta Graph API auto-sync plan
- **`_local-archive/`** — Old local scratch files (ignored by Git)

## Commands

```bash
npm run dev     # Start local preview
npm run build   # Build production bundle into dist/
```

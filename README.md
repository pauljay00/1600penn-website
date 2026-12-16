# 1600penn.info — website

Plain HTML/CSS, no build step. Hosted on **Cloudflare Workers** as static files (Worker `1600penn-website`, settings in `wrangler.jsonc`).
This site replaced the old IONOS "MyWebsite Now" site in December 2026.

## Pages
| URL | File |
|---|---|
| `/` | `index.html` |
| `/support-1600-penn/` | `support-1600-penn/index.html` |
| `/about-the-founder/` | `about-the-founder/index.html` |
| `/legal-notice/` | `legal-notice/index.html` |
| `/privacy-policy/` | `privacy-policy/index.html` |

These addresses are used by the iOS app (Settings → Privacy/Legal, Donate tab). **Don't rename them.**

Header and footer are copied into each page. If you change one, change all five (and `404.html`).
The look (colors, fonts, buttons) is described in `DESIGN.md`.

## Other files
- `assets/tokens.css`: colors, fonts, sizes (change the brand here).
- `assets/main.css`: all layout and components.
- `assets/img/`: images, already compressed (WebP).
- `_redirects`: short links (`/support`, `/privacy`, `/app` …) and old WordPress paths.
- `_headers`: security headers and caching.
- `sitemap.xml`, `robots.txt`: for search engines.
- `wrangler.jsonc`: Cloudflare settings. `.assetsignore` keeps this README, DESIGN.md and the settings file off the public site.

## Preview locally
```
python3 -m http.server 8080   # then open http://localhost:8080
```

## Deploy
Cloudflare deploys automatically on every push to `main`.
One-time setup in the Cloudflare dashboard: **Workers & Pages → Create application → Connect GitHub**, repository `pauljay00/1600penn-website`, then:
- Project name: `1600penn-website` (must match `name` in `wrangler.jsonc`)
- Build command: empty
- Deploy command: `npx wrangler deploy`
- Path (root directory): empty

Test locally the way Cloudflare serves it: `npx wrangler dev`.

This repository is only the website. The iOS app and its backend live in `pauljay00/1600-penn`; changing files here does not affect Railway or the app.

## Search (SEO)

- Every page has its own title (under 70 characters) and description (under 160), a canonical link to `https://www.1600penn.info/...`, and a share card (`assets/img/share-card.jpg`, 1200×630).
- The home page carries structured data (Organization, WebSite, the iPhone app as a free MobileApplication, and the FAQ). The About page describes Brandon Watts as founder. Never add ratings or review counts that don't come from real data.
- `sitemap.xml` lists the five pages; update `<lastmod>` when a page changes.
- When 1600penn.info moves to Cloudflare: make `1600penn.info` redirect (301) to `https://www.1600penn.info`, so there is one address. Then add the site to Google Search Console and Bing Webmaster Tools and submit `https://www.1600penn.info/sitemap.xml`.

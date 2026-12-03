\# AI Mock Certs (`aimockcerts.com`) — Project State

\*\*Last Updated:\*\* 2026-12-02 23:39 IST

\*\*Repo:\*\* `C:\\Users\\Lenovo\\certprep-hub` (React + Vite + Tailwind v4, hosted on Cloudflare Pages, Supabase Auth/Postgres)

\*\*Target Milestone:\*\* December 7, 2026 Anthropic Claude certification syllabus update



\---



\## 1. Completed \& Deployed

\- \*\*Auth \& Access Control (`src/App.jsx`):\*\*

&#x20; - `requireAuth` gates \*\*both\*\* `Practice` mode and `Timed Exam` mode (guests can browse catalog, flip Study Guides/1-Min Cheat Sheets, and run the 10-question Pre-Mock diagnostic).

&#x20; - Google SSO + Email/Password active via Supabase (`auth.users`).

\- \*\*Pre-Mock Modal Fix:\*\*

&#x20; - Fixed blank option rendering by normalizing string vs object option payloads.

\- \*\*UI \& Typography Polish:\*\*

&#x20; - Custom emerald (`#071510` / `#F4F7F5`) + amber developer palette.

&#x20; - Applied `Plus Jakarta Sans` + `JetBrains Mono` typography in `index.html` and `src/index.css`.

&#x20; - Deployed `cobe` global learner globe, footer human visitor counter (`localhost` excluded), 1-minute cheat sheets, badge fixes, and exit-quiz confirmation warnings.

\- \*\*SEO Foundation (`index.html`):\*\*

&#x20; - Title, meta description, canonical URL, Open Graph, Twitter Card, and `WebSite` JSON-LD schema live.



\---



\## 2. Question Bank Upgrade Status (Target: \~25% A/B/C/D split, <25% longest-option = answer)

\- \*\*Completed (3/12):\*\*

&#x20; - `public/data/cca-f.json`

&#x20; - `public/data/aif-c01.json`

&#x20; - `public/data/az-900.json`

\- \*\*In Progress / Remaining (9/12):\*\*

&#x20; - `ccao-f.json` (checkpoint cleared; ready to run 0–500)

&#x20; - `ccar-p.json` (checkpoint at `ccar-p.upgraded-progress.json`)

&#x20; - `ccdv-f.json` (#1 highest-traffic bank)

&#x20; - `ccdv-p.json`

&#x20; - `dva-c03.json`, `gcp-ace.json`, `gh-300.json`, `saa-c03.json`, `sy0-701.json`

\- \*\*Hardware Constraint:\*\* Windows Lenovo laptop (`7.91 GB` RAM) — always run Node scripts with `$env:NODE\_OPTIONS="--max-old-space-size=1536"`.



\---



\## 3. Remaining To-Do Items

1\. \*\*Finish \& Audit Remaining 9 Question Banks:\*\* Complete sequential loop with `scripts/gemini-upgrade-banks.mjs` + `scripts/audit-banks.mjs`, then commit \& push.

2\. \*\*Search Engine Indexing:\*\*

&#x20;  - Generate \& push `public/sitemap.xml` and `public/robots.txt`.

&#x20;  - Submit `sitemap.xml` in Google Search Console (`aimockcerts.com`) \& import into Bing Webmaster Tools.

3\. \*\*Cache Optimization (`public/\_headers`):\*\*

&#x20;  - Add `Cache-Control: public, max-age=3600` for `/data/\*.json` once all 12 banks are finalized (pushes Cloudflare cache hit rate from 82.6% to >92%).

4\. \*\*Growth \& Packaging:\*\*

&#x20;  - Google Analytics / AdSense readiness check.

&#x20;  - Android TWA/Capacitor packaging.

&#x20;  - LinkedIn content pipeline (12 tracks, 2–3 posts/day ahead of Dec 7).


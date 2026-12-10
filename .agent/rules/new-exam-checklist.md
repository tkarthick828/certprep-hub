# New Exam & Feature Release Checklist

Whenever new certifications/exams are added or major features are updated in `certprep-hub`, follow this checklist in order:

## 1. Exam Catalog (`public/data/catalog.json`)
- Add the new exam entry with `id`, `provider`, `code`, `hashtag`, `title`, `examQuestionCount`, `durationMinutes`, `passMarkDisplay`, `scoringType`, `scoringNote`, `blueprintVersion`, `lastVerifiedDate`, `officialSourceUrl`, and `domains`.
- Verify all `domains` weights sum to **100%**.

## 2. Question Bank Generation & Validation
- Generate the question bank (`500` questions default):
  ```powershell
  $env:GEMINI_API_KEY="your-api-key-here"
  node scripts/gemini-generate-new-banks.mjs <exam-id-1> <exam-id-2>
  ```
- Validate every generated bank with `audit-banks.mjs`:
  ```powershell
  node scripts/audit-banks.mjs "public/data/<exam-id>.json"
  ```
  - Confirm ~500 items, balanced `A/B/C/D` distribution, and `Longest = Answer` around ~23% (under 25%).
- **Mandatory Authenticity Check** (after `audit-banks.mjs`):
  ```powershell
  $env:GEMINI_API_KEY="your-api-key-here"
  node scripts/verify-authenticity.mjs "c:\Users\Lenovo\certprep-hub\public\data\<exam-id>.json" --sample 20
  ```
  - Confirm high agreement rate and review/fix any flagged items before building.

## 3. UI & Study Content
- **`src/App.jsx`**:
  - If adding a new provider, add its entry to `PROVIDERS` (icon/colors/shortDesc).
  - Update the provider's `shortDesc` and the fallback exam code ticker string.
- **`src/CompareTab.jsx`**:
  - Add the new exam(s) to the relevant `LEARNING_PATHS` track(s) and `EXAM_COMPARE_ROWS`.
- **`src/studyDecksData.js`**:
  - Add **at least 10 high-quality postcards** per exam, covering **every domain** in `catalog.json` (at least 1 postcard per domain).
  - Ensure `examTip` and `commonTrap` (Traps & Tricks) are crystal clear, high-signal, and exam-accurate.
- **`public/data/recaps.json` (`node scripts/gen-recaps.mjs`)**:
  - Regenerate `recaps.json` so every exam has a complete, useful **1-Minute Cheat Sheet** (`0–20s`, `20–40s`, `40–60s`, `numbersToMemorize`, `decisionMatrix`, `preExamChecklist`).

## 4. SEO & Static Pages
- **`index.html`**:
  - Update the total certification track count (e.g., `24 tracks`) and total question count (e.g., `12,000+`) in meta tags, JSON-LD schema, and body copy.
  - Add `<li ...><a href="/exams/<exam-id>/">...</a></li>` links for each new exam.
- **Build & Sitemap**:
  - Run `npm run build` (runs `node scripts/build-seo.js && vite build`) to regenerate `public/exams/<exam-id>/index.html`, `public/sitemap.xml`, and `dist/`.

## 5. Mandatory Local Smoke Testing & Git Push
- **Always run local Playwright smoke tests before pushing:**
  1. Run `npm run build`
  2. Start preview server: `npm run preview -- --port 5173`
  3. Run `npx playwright test` and confirm **100% pass** (all tests green).
- Commit and push all changes (`git add -A`, `git commit`, `git push`).
- After deployment, optionally resubmit `sitemap.xml` or request indexing for new `/exams/<exam-id>/` URLs in Google Search Console.

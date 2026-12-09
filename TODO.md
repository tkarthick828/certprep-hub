# Pending Tasks (After Current Question Bank Generation Finishes)

1. **Expand Study Guides (`src/studyDecksData.js`)**
   - Expand all 29 decks that currently have `< 10` topics to **≥ 10 high-quality postcards** per exam.
   - Ensure **every domain** in `public/data/catalog.json` has at least 1 dedicated postcard.
   - Regenerate `public/data/recaps.json` (`node scripts/gen-recaps.mjs`) so all 37 exams have complete **1-Minute Cheat Sheets** (`0–20s`, `20–40s`, `40–60s`, `numbersToMemorize`, `decisionMatrix`, `preExamChecklist`).

2. **Add "X vs Y" Comparison Tables in Study Guides / Cheat Sheets**
   - Add concise side-by-side comparison tables for commonly confused term pairs wherever possible (e.g., *Context Management vs. Prompt Caching*, *Before-Save vs. After-Save Flow*, *SCP vs. IAM Policy*, *Data Drift vs. Concept Drift*, *SOQL vs. SOSL*).

3. **Question Bank Audit Follow-Ups**
   - Fix `ai-103-0351` (zero data retention header) and regex-scan `public/data/ai-103.json` for legacy `Azure AI Studio` / `Azure AI Foundry` naming holdovers → update to `Microsoft Foundry` / `Foundry Tools` where applicable.
   - Spot-check the 8 disagreed questions from `verify-authenticity.mjs` (`5` in `sf-pd1`: `0001, 0051, 0301, 0326, 0476`; `3` in `aif-c01`: `0201, 0251, 0351`) to tighten any ambiguous stems.
   - Run `verify-authenticity.mjs` on tracks 31–37 (`az-305`, `sap-c02`, `gcp-pca`, `oci-genai`, `pmp`, `az-500`, `scs-c02`) before publishing.

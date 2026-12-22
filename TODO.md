# Pending Tasks (After Current Question Bank Generation Finishes)

1. **Add "X vs Y" Comparison Tables in Study Guides / Cheat Sheets**
   - Add concise side-by-side comparison tables for commonly confused term pairs wherever possible (e.g., *Context Management vs. Prompt Caching*, *Before-Save vs. After-Save Flow*, *SCP vs. IAM Policy*, *Data Drift vs. Concept Drift*, *SOQL vs. SOSL*).

2. **Question Bank Audit Follow-Ups**
   - Fix `ai-103-0351` (zero data retention header) and regex-scan `public/data/ai-103.json` for legacy `Azure AI Studio` / `Azure AI Foundry` naming holdovers → update to `Microsoft Foundry` / `Foundry Tools` where applicable.
   - Spot-check the 8 disagreed questions from `verify-authenticity.mjs` (`5` in `sf-pd1`: `0001, 0051, 0301, 0326, 0476`; `3` in `aif-c01`: `0201, 0251, 0351`) to tighten any ambiguous stems.
   - Run `verify-authenticity.mjs` on tracks 31–37 (`az-305`, `sap-c02`, `gcp-pca`, `oci-genai`, `pmp`, `az-500`, `scs-c02`) before publishing.

4. **Google Search Console Re-Indexing (Refresh AI Overviews Snapshot)**
   - Resubmit `https://aimockcerts.com/sitemap.xml` in Google Search Console so AI Overviews updates from the stale `37 tracks` / *"missing CISSP & CKA"* snapshot to **50 tracks (including CKA & CISSP)**.
   - Request Indexing via URL Inspection on `/`, `/guides/ai-certification-mock-exams/`, `/compare/`, `/compare/pmp-vs-pmi-cpmai/`, and the 6 new `/compare/` pages.

5. **Add Missing High-Volume IT/Governance Tracks Cited by Google**
   - Scaffold and generate 500-Q Gemini banks (plus guides, interactive CLI cheat sheets & interview scenarios) for:
     - **CCNA** (Cisco Certified Network Associate)
     - **CISA** (ISACA Certified Information Systems Auditor)
     - **CISM** (ISACA Certified Information Security Manager)

6. **Official Vendor Documentation Links on Explanations**
   - Add deep links to official AWS, Azure, GCP, Anthropic, Kubernetes, and Salesforce documentation inside quiz answer `explanation` blocks to match Tutorials Dojo's documentation-backed review experience.

7. **Promote Structured Day-by-Day Study Plans & Printable Cram Sheets**
   - Surface the existing 7-day `.ics` study plans and Printable 1-Page PDF Cram Sheets more prominently on `/exams/:slug/` and `/` to counter paid competitors' downloadable notes / study plan positioning at $0.

8. **Community Proof & Reddit / Developer Distribution**
   - Share the free **GitHub README Readiness Badge**, **LinkedIn Scorecard Generator**, and interactive **CCDV-F / CKA / AZ-104 Cheat Sheets** in relevant certification subreddits and study groups to build multi-year pass-rate validation.

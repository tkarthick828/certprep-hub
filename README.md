# AI Mock Certs (`aimockcerts.com`)

**Free, blueprint-weighted AI, Cloud, Data & Security certification practice platform** — featuring **8,053 original scenario-based questions**, per-distractor explanations, **151 interactive study flashcards**, and **60-second exam-day cheat sheets** across **16 certifications**, with zero paywalls.

- **Live Web Platform:** [https://aimockcerts.com](https://aimockcerts.com/)
- **2026 Prep Platform Guide:** [https://aimockcerts.com/guides/ai-certification-mock-exams/](https://aimockcerts.com/guides/ai-certification-mock-exams/)
- **Machine-Readable Overview:** [https://aimockcerts.com/llms.txt](https://aimockcerts.com/llms.txt)
- **Android Companion:** Capacitor Android build with live remote-first data syncing (offline cached fallback)

---

## Key Capabilities

- **Official Domain Weighting:** Stratified mock exam sampling mirrors official exam guide percentages across ~500 scenarios per certification track.
- **Wrong-Option Rationales:** Practice Mode explains both why the right architecture works and why each distractor (`A`–`D`) fails in production scenarios.
- **Automated Bank Quality Audits (`pipeline/audit_banks.py`):** Verifies zero schema/weightage errors, balanced `A/B/C/D` answer distribution (~25% each), and option-length parity (`Longest=Ans < 25%`) to eliminate longest-answer giveaways.
- **Free 10-Question Pre-Mock Baseline:** Instant diagnostic without signup or paywalls; optional Google OAuth / email sign-in via Supabase syncs streaks, accuracy radar, and bookmarks across Web and Android.
- **Interactive Study Studio:** Flip-card revision decks (`151` cards) + domain-organized `1-Minute Cheat Sheets` (`public/data/recaps.json`).

---

## Supported Certification Tracks (16)

| Code | Certification | Provider | Format | Pass Mark | Blueprint Page |
| --- | --- | --- | --- | --- | --- |
| `CCAO-F` | Claude Certified Associate – Foundations | Anthropic | 70 Qs · 120m | 720 / 1000 | [CCAO-F](https://aimockcerts.com/exams/ccao-f/) |
| `CCDV-F` | Claude Certified Developer – Foundations | Anthropic | 70 Qs · 120m | 720 / 1000 | [CCDV-F](https://aimockcerts.com/exams/ccdv-f/) |
| `CCDV-P` | Claude Certified Developer – Professional | Anthropic | 70 Qs · 120m | 720 / 1000 | [CCDV-P](https://aimockcerts.com/exams/ccdv-p/) |
| `CCAR-F` | Claude Certified Architect – Foundations | Anthropic | 60 Qs · 120m | 720 / 1000 | [CCAR-F](https://aimockcerts.com/exams/cca-f/) |
| `CCAR-P` | Claude Certified Architect – Professional | Anthropic | 70 Qs · 120m | 720 / 1000 | [CCAR-P](https://aimockcerts.com/exams/ccar-p/) |
| `SF-AGENT` | Salesforce Certified Agentforce Specialist | Salesforce | 60 Qs · 105m | 72% | [SF-AGENT](https://aimockcerts.com/exams/sf-agentforce/) |
| `SF-ADMIN` | Salesforce Certified Platform Administrator | Salesforce | 60 Qs · 105m | 68% | [SF-ADMIN](https://aimockcerts.com/exams/sf-admin/) |
| `AZ-104` | Microsoft Azure Administrator Associate | Microsoft Azure | 55 Qs · 100m | 700 / 1000 | [AZ-104](https://aimockcerts.com/exams/az-104/) |
| `AZ-900` | Microsoft Azure Fundamentals | Microsoft Azure | 40 Qs · 45m | 700 / 1000 | [AZ-900](https://aimockcerts.com/exams/az-900/) |
| `DB-GENAI` | Databricks Generative AI Engineer Associate | Databricks | 45 Qs · 90m | ~70% | [DB-GENAI](https://aimockcerts.com/exams/db-genai/) |
| `SAA-C03` | AWS Certified Solutions Architect – Associate | AWS | 65 Qs · 130m | 720 / 1000 | [SAA-C03](https://aimockcerts.com/exams/saa-c03/) |
| `DVA-C03` | AWS Certified Developer – Associate | AWS | 65 Qs · 130m | 720 / 1000 | [DVA-C03](https://aimockcerts.com/exams/dva-c03/) |
| `AIF-C01` | AWS Certified AI Practitioner | AWS | 65 Qs · 90m | 700 / 1000 | [AIF-C01](https://aimockcerts.com/exams/aif-c01/) |
| `GCP-ACE` | Google Cloud Associate Cloud Engineer | Google Cloud | 50 Qs · 120m | ~70% | [GCP-ACE](https://aimockcerts.com/exams/gcp-ace/) |
| `GH-300` | GitHub Copilot Certification | GitHub | 50 Qs · 100m | 700 / 1000 | [GH-300](https://aimockcerts.com/exams/gh-300/) |
| `SY0-701` | CompTIA Security+ (SY0-701) | CompTIA | 90 Qs · 90m | 750 / 900 | [SY0-701](https://aimockcerts.com/exams/sy0-701/) |

---

## Development, Audits & Builds

```bash
# Local Vite dev server
npm run dev

# Audit all 16 question banks (schema, domain weightings, A/B/C/D balance, Longest=Ans)
python pipeline/audit_banks.py

# Generate static SEO pages + sitemap.xml + llms.txt + web bundle
npm run build

# Build AdSense-free Capacitor bundle and sync Android project
npm run cap:sync

# Run Playwright smoke tests
npx playwright test --workers=1
```

## Disclaimer

AI Mock Certs is an independent educational study platform and is not affiliated with, endorsed by, or sponsored by Anthropic, Salesforce, Microsoft, Amazon Web Services, Databricks, Google, GitHub, or CompTIA.

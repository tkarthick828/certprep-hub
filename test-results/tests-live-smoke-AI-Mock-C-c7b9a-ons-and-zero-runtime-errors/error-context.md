# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\live-smoke.spec.js >> AI Mock Certs Live Verification >> 1. Homepage loads hero, 37 certifications, and zero runtime errors
- Location: tests\live-smoke.spec.js:6:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://localhost:5173/", waiting until "networkidle"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - strong [ref=e5]: AI Mock Certs (aimockcerts.com)
    - text: — Free AI, Cloud & Security Certification Practice Platform
  - main [ref=e6]:
    - heading "Free AI, Cloud & Security Certification Mock Exams & Study Guides" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: AI Mock Certs
      - text: (
      - link "aimockcerts.com" [ref=e10] [cursor=pointer]:
        - /url: https://aimockcerts.com/
      - text: ) is a free certification preparation platform featuring
      - strong [ref=e11]: 18,500+ original scenario-based questions
      - text: ","
      - strong [ref=e12]: blueprint-weighted timed mock exams
      - text: ", per-option distractor explanations,"
      - strong [ref=e13]: 180 interactive study postcards
      - text: ", and"
      - strong [ref=e14]: 60-second exam-day cheat sheets
      - text: across 19 certifications — with zero paywalls.
    - heading "Why Engineers Train on AI Mock Certs" [level=2] [ref=e15]
    - list [ref=e16]:
      - listitem [ref=e17]:
        - strong [ref=e18]: "Official Domain Weighting:"
        - text: Timed simulations sample scenarios strictly proportional to official exam blueprints (no inflated filler questions).
      - listitem [ref=e19]:
        - strong [ref=e20]: "Wrong-Option Rationales:"
        - text: Every question explains both why the winning architecture works and why each of the other three options fails.
      - listitem [ref=e21]:
        - strong [ref=e22]: "Anti-Bias Option Parity Audits:"
        - text: Automated bank audits balance A/B/C/D answers (~25% each) and prevent longest-answer test giveaways.
      - listitem [ref=e23]:
        - strong [ref=e24]: "No-Paywall Access & Android Companion:"
        - text: Launch Practice Mode, Study Guides, or a 10-question baseline Pre-Mock instantly on Web or Android.
    - heading "All 37 Certification Tracks" [level=2] [ref=e25]
    - list [ref=e26]:
      - listitem [ref=e27]:
        - link "Claude Certified Associate – Foundations (CCAO-F)" [ref=e28] [cursor=pointer]:
          - /url: /exams/ccao-f/
      - listitem [ref=e29]:
        - link "Claude Certified Developer – Foundations (CCDV-F)" [ref=e30] [cursor=pointer]:
          - /url: /exams/ccdv-f/
      - listitem [ref=e31]:
        - link "Claude Certified Developer – Professional (CCDV-P)" [ref=e32] [cursor=pointer]:
          - /url: /exams/ccdv-p/
      - listitem [ref=e33]:
        - link "Claude Certified Architect – Foundations (CCAR-F)" [ref=e34] [cursor=pointer]:
          - /url: /exams/cca-f/
      - listitem [ref=e35]:
        - link "Claude Certified Architect – Professional (CCAR-P)" [ref=e36] [cursor=pointer]:
          - /url: /exams/ccar-p/
      - listitem [ref=e37]:
        - link "Salesforce Certified Agentforce Specialist (SF-AGENT)" [ref=e38] [cursor=pointer]:
          - /url: /exams/sf-agentforce/
      - listitem [ref=e39]:
        - link "Salesforce Certified Platform Administrator (SF-ADMIN)" [ref=e40] [cursor=pointer]:
          - /url: /exams/sf-admin/
      - listitem [ref=e41]:
        - link "Salesforce Certified Platform App Builder (SF-APP)" [ref=e42] [cursor=pointer]:
          - /url: /exams/sf-app-builder/
      - listitem [ref=e43]:
        - link "Salesforce Certified Platform Developer I (SF-PD1)" [ref=e44] [cursor=pointer]:
          - /url: /exams/sf-pd1/
      - listitem [ref=e45]:
        - link "Salesforce Certified Sales Cloud Consultant (SF-SALES)" [ref=e46] [cursor=pointer]:
          - /url: /exams/sf-sales-cloud/
      - listitem [ref=e47]:
        - link "Salesforce Certified Service Cloud Consultant (SF-SERVICE)" [ref=e48] [cursor=pointer]:
          - /url: /exams/sf-service-cloud/
      - listitem [ref=e49]:
        - link "Salesforce Certified Data Cloud Consultant (SF-DATA)" [ref=e50] [cursor=pointer]:
          - /url: /exams/sf-data-cloud/
      - listitem [ref=e51]:
        - 'link "Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)" [ref=e52] [cursor=pointer]':
          - /url: /exams/ai-103/
      - listitem [ref=e53]:
        - 'link "Microsoft Certified: Azure Administrator Associate (AZ-104)" [ref=e54] [cursor=pointer]':
          - /url: /exams/az-104/
      - listitem [ref=e55]:
        - link "Databricks Certified Generative AI Engineer Associate (DB-GENAI)" [ref=e56] [cursor=pointer]:
          - /url: /exams/db-genai/
      - listitem [ref=e57]:
        - link "AWS Certified Generative AI Developer – Professional (AIP-C01)" [ref=e58] [cursor=pointer]:
          - /url: /exams/aip-c01/
      - listitem [ref=e59]:
        - link "AWS Certified Solutions Architect – Associate (SAA-C03)" [ref=e60] [cursor=pointer]:
          - /url: /exams/saa-c03/
      - listitem [ref=e61]:
        - link "AWS Certified Developer – Associate (DVA-C03)" [ref=e62] [cursor=pointer]:
          - /url: /exams/dva-c03/
      - listitem [ref=e63]:
        - link "AWS Certified AI Practitioner (AIF-C01)" [ref=e64] [cursor=pointer]:
          - /url: /exams/aif-c01/
      - listitem [ref=e65]:
        - link "Google Cloud Generative AI Leader (GCP-GAL)" [ref=e66] [cursor=pointer]:
          - /url: /exams/gcp-gal/
      - listitem [ref=e67]:
        - link "Google Cloud Associate Cloud Engineer (GCP-ACE)" [ref=e68] [cursor=pointer]:
          - /url: /exams/gcp-ace/
      - listitem [ref=e69]:
        - link "Microsoft Azure Fundamentals (AZ-900)" [ref=e70] [cursor=pointer]:
          - /url: /exams/az-900/
      - listitem [ref=e71]:
        - link "GitHub Copilot Certification (GH-300)" [ref=e72] [cursor=pointer]:
          - /url: /exams/gh-300/
      - listitem [ref=e73]:
        - link "CompTIA Security+ (SY0-701)" [ref=e74] [cursor=pointer]:
          - /url: /exams/sy0-701/
      - listitem [ref=e75]:
        - link "AWS Certified Cloud Practitioner (CLF-C02)" [ref=e76] [cursor=pointer]:
          - /url: /exams/clf-c02/
      - listitem [ref=e77]:
        - link "AWS Certified DevOps Engineer – Professional (DOP-C02)" [ref=e78] [cursor=pointer]:
          - /url: /exams/dop-c02/
      - listitem [ref=e79]:
        - 'link "Microsoft Certified: DevOps Engineer Expert (AZ-400)" [ref=e80] [cursor=pointer]':
          - /url: /exams/az-400/
      - listitem [ref=e81]:
        - link "Google Cloud Professional Cloud DevOps Engineer (GCP-DEVOPS)" [ref=e82] [cursor=pointer]:
          - /url: /exams/gcp-devops/
      - listitem [ref=e83]:
        - link "Oracle Cloud Infrastructure Foundations Associate (OCI-FOUND)" [ref=e84] [cursor=pointer]:
          - /url: /exams/oci-foundations/
      - listitem [ref=e85]:
        - link "PMI Certified Professional in Managing AI (PMI-CPMAI)" [ref=e86] [cursor=pointer]:
          - /url: /exams/pmi-cpmai/
      - listitem [ref=e87]:
        - 'link "Microsoft Certified: Azure Solutions Architect Expert (AZ-305)" [ref=e88] [cursor=pointer]':
          - /url: /exams/az-305/
      - listitem [ref=e89]:
        - link "AWS Certified Solutions Architect – Professional (SAP-C02)" [ref=e90] [cursor=pointer]:
          - /url: /exams/sap-c02/
      - listitem [ref=e91]:
        - link "Google Cloud Professional Cloud Architect (GCP-PCA)" [ref=e92] [cursor=pointer]:
          - /url: /exams/gcp-pca/
      - listitem [ref=e93]:
        - link "Oracle Cloud Infrastructure Generative AI Professional (OCI-GENAI)" [ref=e94] [cursor=pointer]:
          - /url: /exams/oci-genai/
      - listitem [ref=e95]:
        - link "PMI Project Management Professional (PMP)" [ref=e96] [cursor=pointer]:
          - /url: /exams/pmp/
      - listitem [ref=e97]:
        - 'link "Microsoft Certified: Azure Security Engineer Associate (AZ-500)" [ref=e98] [cursor=pointer]':
          - /url: /exams/az-500/
      - listitem [ref=e99]:
        - link "AWS Certified Security – Specialty (SCS-C02)" [ref=e100] [cursor=pointer]:
          - /url: /exams/scs-c02/
    - heading "Frequently Asked Questions" [level=2] [ref=e101]
    - heading "Is AI Mock Certs free without paywalls?" [level=3] [ref=e102]
    - paragraph [ref=e103]: Yes — Practice Mode, study flashcards, 1-minute cheat sheets, blueprint tables, and 10-question diagnostic quizzes are free without paywalls or mandatory signup.
    - heading "How are AI Mock Certs practice tests audited for quality?" [level=3] [ref=e104]
    - paragraph [ref=e105]: Each 500-question bank is generated to match official vendor blueprint percentages, verified for schema integrity and balanced A/B/C/D answers, and tuned for option-length parity.
    - paragraph [ref=e106]:
      - link "Read the 2026 AI & Cloud Certification Prep Platform Guide" [ref=e107] [cursor=pointer]:
        - /url: /guides/ai-certification-mock-exams/
  - contentinfo [ref=e108]:
    - link "Prep Platform Guide" [ref=e109] [cursor=pointer]:
      - /url: /guides/ai-certification-mock-exams/
    - text: ·
    - link "About" [ref=e110] [cursor=pointer]:
      - /url: /about/
    - text: ·
    - link "Privacy Policy" [ref=e111] [cursor=pointer]:
      - /url: /privacy/
    - text: ·
    - link "Terms of Use" [ref=e112] [cursor=pointer]:
      - /url: /terms/
    - text: ·
    - link "Contact (admin@aimockcerts.com)" [ref=e113] [cursor=pointer]:
      - /url: /contact/
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | const LIVE_URL = process.env.LIVE_URL || 'http://localhost:5173';
  4   | 
  5   | test.describe('AI Mock Certs Live Verification', () => {
  6   |   test('1. Homepage loads hero, 37 certifications, and zero runtime errors', async ({ page }) => {
  7   |     const pageErrors = [];
  8   |     page.on('pageerror', (err) => pageErrors.push(err.message));
  9   | 
> 10  |     await page.goto(LIVE_URL, { waitUntil: 'networkidle' });
      |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  11  | 
  12  |     await expect(page.getByText('AI Mock Certs').first()).toBeVisible();
  13  |     await expect(
  14  |       page.getByRole('heading', { name: /Practice until you pass\./i })
  15  |     ).toBeVisible();
  16  |     await expect(page.getByText(/Showing 37 certification tracks/i)).toBeVisible();
  17  | 
  18  |     expect(pageErrors).toEqual([]);
  19  |   });
  20  | 
  21  |   test('2. All 37 certification JSON banks return HTTP 200 with valid questions', async ({ request }) => {
  22  |     const catalogRes = await request.get(`${LIVE_URL}/data/catalog.json`);
  23  |     expect(catalogRes.ok()).toBeTruthy();
  24  |     const catalog = await catalogRes.json();
  25  |     expect(catalog.length).toBe(37);
  26  | 
  27  |     for (const cert of catalog) {
  28  |       const bankRes = await request.get(`${LIVE_URL}/data/${cert.id}.json`);
  29  |       expect(bankRes.ok(), `Missing question bank for ${cert.id}`).toBeTruthy();
  30  |       const bank = await bankRes.json();
  31  |       expect(Array.isArray(bank.questions)).toBeTruthy();
  32  |       expect(bank.questions.length).toBeGreaterThan(0);
  33  |     }
  34  |   });
  35  | 
  36  |   test('3. Blueprint screen opens and displays domain weightages and quiz buttons', async ({ page }) => {
  37  |     await page.goto(LIVE_URL, { waitUntil: 'networkidle' });
  38  |     await page.getByText(/Claude Certified Developer.*Foundations/i).first().click();
  39  | 
  40  |     await expect(page.getByText(/Syllabus Weightage/i)).toBeVisible();
  41  |     await expect(page.getByRole('button', { name: /Practice Mode/i })).toBeVisible();
  42  |     await expect(page.getByRole('button', { name: /Timed Exam/i })).toBeVisible();
  43  |   });
  44  | 
  45  |   test('4. Study Guides postcard studio flips cards and advances slides', async ({ page }) => {
  46  |     await page.goto(LIVE_URL, { waitUntil: 'networkidle' });
  47  |     await page.getByRole('button', { name: /Study Guides/i }).click();
  48  | 
  49  |     await expect(page.getByText(/SLIDE 01/i)).toBeVisible();
  50  |     await expect(page.getByText(/Watch Out \(Common Trap\):/i)).toBeVisible();
  51  |     await page.getByRole('button', { name: /Flip: Quick Check/i }).click();
  52  |     await expect(page.getByText(/Active Recall Check/i)).toBeVisible();
  53  | 
  54  |     await page.getByRole('button', { name: /Next Slide/i }).click();
  55  |     await expect(page.getByText(/SLIDE 02/i)).toBeVisible();
  56  |   });
  57  | 
  58  |   test('5. Compare tab renders career roadmaps and comparison matrix', async ({ page }) => {
  59  |     await page.goto(LIVE_URL, { waitUntil: 'networkidle' });
  60  |     await page.getByRole('button', { name: /^Compare$/i }).click();
  61  | 
  62  |     await expect(page.getByText(/Recommended Role Roadmaps/i)).toBeVisible();
  63  |     await expect(page.getByText(/Head-to-Head Exam Comparison Matrix/i)).toBeVisible();
  64  |   });
  65  | 
  66  |   test('6. Guidance Forum and Footer Policy modals open cleanly', async ({ page }) => {
  67  |     await page.goto(LIVE_URL, { waitUntil: 'networkidle' });
  68  |     await page.getByRole('button', { name: /Guidance Forum/i }).click();
  69  |     await expect(page.getByText(/Certification Hashtag Guidance/i)).toBeVisible();
  70  | 
  71  |     await page.getByRole('link', { name: /Privacy Policy/i }).click();
  72  |     await expect(page.getByText(/1\. Information We Collect:/i)).toBeVisible();
  73  |   });
  74  | 
  75  |   test('7. Mobile viewport (390x844) has no horizontal page overflow', async ({ page }) => {
  76  |     await page.setViewportSize({ width: 390, height: 844 });
  77  |     await page.goto(LIVE_URL, { waitUntil: 'networkidle' });
  78  | 
  79  |     const hasHorizontalOverflow = await page.evaluate(() => {
  80  |       return document.documentElement.scrollWidth > window.innerWidth + 2;
  81  |     });
  82  |     expect(hasHorizontalOverflow).toBeFalsy();
  83  |   });
  84  | 
  85  |   test('8. Practice Mode renders A-D options with text, reveals explanation, and throws zero errors', async ({ page }) => {
  86  |     const pageErrors = [];
  87  |     page.on('pageerror', (err) => pageErrors.push(err.message));
  88  | 
  89  |     await page.goto(LIVE_URL, { waitUntil: 'networkidle' });
  90  |     await page.getByText(/Claude Certified Developer.*Foundations/i).first().click();
  91  |     await page.getByRole('button', { name: /Practice Mode/i }).click();
  92  | 
  93  |     // If auth modal opens for unauthenticated sessions, verify modal renders cleanly without crashing
  94  |     const authHeading = page.getByText(/Sign in|Continue with Google|Continue as Guest/i).first();
  95  |     const guestBtn = page.getByRole('button', { name: /Continue as Guest|Skip/i }).first();
  96  |     if (await guestBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
  97  |       await guestBtn.click();
  98  |     } else if (await authHeading.isVisible({ timeout: 1500 }).catch(() => false)) {
  99  |       expect(pageErrors).toEqual([]);
  100 |       return;
  101 |     }
  102 | 
  103 |     const optA = page.locator('button').filter({ hasText: /^A\..{5,}/ }).first();
  104 |     const optB = page.locator('button').filter({ hasText: /^B\..{5,}/ }).first();
  105 |     await expect(optA).toBeVisible({ timeout: 5000 });
  106 |     await expect(optB).toBeVisible();
  107 | 
  108 |     await optB.click();
  109 |     await expect(page.getByText(/Why .* is correct:/i)).toBeVisible();
  110 |     expect(pageErrors).toEqual([]);
```
import { test, expect } from '@playwright/test';

const LIVE_URL = process.env.LIVE_URL || 'http://localhost:5173';

test.describe('AI Mock Certs Live Verification', () => {
  test('1. Homepage loads hero, ecosystem hub, and zero runtime errors', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });

    await expect(page.getByText('AI Mock Certs').first()).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /Practice until you pass\./i })
    ).toBeVisible();
    await expect(page.getByText(/Choose Your Certification Ecosystem/i)).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test('2. All 50 certification JSON banks return HTTP 200 with valid questions', async ({ request }) => {
    const catalogRes = await request.get(`${LIVE_URL}/data/catalog.json`);
    expect(catalogRes.ok()).toBeTruthy();
    const catalog = await catalogRes.json();
    expect(catalog.length).toBe(50);

    for (const cert of catalog) {
      const bankRes = await request.get(`${LIVE_URL}/data/${cert.id}.json`);
      expect(bankRes.ok(), `Missing question bank for ${cert.id}`).toBeTruthy();
      const bank = await bankRes.json();
      expect(Array.isArray(bank.questions)).toBeTruthy();
      expect(bank.questions.length).toBeGreaterThan(0);
    }
  });

  test('3. Blueprint screen opens and displays domain weightages and quiz buttons', async ({ page }) => {
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await page.locator('#catalog-section').getByRole('button', { name: /Anthropic Claude/i }).click();
    await page.getByText(/Claude Certified Developer.*Foundations/i).first().click();

    await expect(page.getByText(/Syllabus Weightage/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /Practice Mode/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Timed Exam/i })).toBeVisible();
  });

  test('4. Study Guides postcard studio flips cards and advances slides', async ({ page }) => {
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Study Guides/i }).click();

    await expect(page.getByText(/SLIDE 01/i)).toBeVisible();
    await expect(page.getByText(/Watch Out \(Common Trap\):/i)).toBeVisible();
    await page.getByRole('button', { name: /Flip: Quick Check/i }).click();
    await expect(page.getByText(/Active Recall Check/i)).toBeVisible();

    await page.getByRole('button', { name: /Next Slide/i }).click();
    await expect(page.getByText(/SLIDE 02/i)).toBeVisible();
  });

  test('5. Compare tab renders career roadmaps and comparison matrix', async ({ page }) => {
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /^Compare$/i }).click();

    await expect(page.getByText(/Recommended Role Roadmaps/i)).toBeVisible();
    await expect(page.getByText(/Head-to-Head Exam Comparison Matrix/i)).toBeVisible();
  });

  test('6. Guidance Forum and Footer Policy modals open cleanly', async ({ page }) => {
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /Guidance Forum/i }).click();
    await expect(page.getByText(/Certification Hashtag Guidance/i)).toBeVisible();

    await page.getByRole('link', { name: /Privacy Policy/i }).click();
    await expect(page.getByText(/1\. Information We Collect:/i)).toBeVisible();
  });

  test('7. Mobile viewport (390x844) has no horizontal page overflow', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 2;
    });
    expect(hasHorizontalOverflow).toBeFalsy();
  });

  test('8. Practice Mode renders A-D options with text, reveals explanation, and throws zero errors', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await page.locator('#catalog-section').getByRole('button', { name: /Anthropic Claude/i }).click();
    await page.getByText(/Claude Certified Developer.*Foundations/i).first().click();
    await page.getByRole('button', { name: /Practice Mode/i }).click();

    // If auth modal opens for unauthenticated sessions, verify modal renders cleanly without crashing
    const authHeading = page.getByText(/Sign in|Continue with Google|Continue as Guest/i).first();
    const guestBtn = page.getByRole('button', { name: /Continue as Guest|Skip/i }).first();
    if (await guestBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
      await guestBtn.click();
    } else if (await authHeading.isVisible({ timeout: 1500 }).catch(() => false)) {
      expect(pageErrors).toEqual([]);
      return;
    }

    const optA = page.locator('button').filter({ hasText: /^A\..{5,}/ }).first();
    const optB = page.locator('button').filter({ hasText: /^B\..{5,}/ }).first();
    await expect(optA).toBeVisible({ timeout: 5000 });
    await expect(optB).toBeVisible();

    await optB.click();
    await expect(page.getByText(/Why .* is correct:/i)).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('9. Dark mode toggle, Blueprint Study Guide deep-link, and Escape modal close work cleanly', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });

    // Toggle Midnight Forest dark mode and verify html.dark class
    await page.getByRole('button', { name: /Toggle dark or light canvas/i }).click();
    await expect(page.locator('html')).toHaveClass(/dark/);

    // Open Pre-Mock modal and close via Escape
    await page.getByRole('button', { name: /Pre-Mock Test \(10 Qs\)/i }).click();
    await expect(page.getByText(/Step 1: Select the Certificate/i)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByText(/Step 1: Select the Certificate/i)).toBeHidden();

    // Blueprint -> 1-Min Cheat Sheet deep link opens matching deck
    await page.locator('#catalog-section').getByRole('button', { name: /Amazon Web Services/i }).click();
    await page.getByText(/AWS Certified Solutions Architect/i).first().click();
    await page.getByRole('button', { name: /1-Min Cheat Sheet/i }).click();
    await expect(page.getByText(/60-Second Exam-Day Cheat Sheet — SAA-C03/i)).toBeVisible();
    await expect(page.getByText(/Numbers, Limits & Rules to Memorize Before Exam Start/i)).toBeVisible();
    await expect(page.getByText(/Final 30-Second Pre-Exam Sanity Check/i)).toBeVisible();

    expect(pageErrors).toEqual([]);
  });

  test('10. Request Certificate hero button, empty-search prefill, and modal submission work cleanly', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    // Stub Supabase REST endpoints so smoke testing does not write test rows to live DB
    await page.route('**/rest/v1/cert_requests**', async (route) => {
      const method = route.request().method();
      if (method === 'GET') {
        await route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
      } else {
        await route.fulfill({
          status: 201,
          contentType: 'application/json',
          body: JSON.stringify({
            id: '11111111-1111-1111-1111-111111111111',
            exam_name: 'CKA',
            normalized_name: 'cka',
            provider: 'Kubernetes / CNCF',
            upvotes: 1,
            status: 'requested',
            created_at: new Date().toISOString(),
          }),
        });
      }
    });
    await page.route('**/rest/v1/site_feedback**', async (route) => {
      await route.fulfill({ status: 201, contentType: 'application/json', body: '{}' });
    });

    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });

    // Dedicated homepage hero button opens Request Certificate modal and closes via Escape
    await page.getByRole('button', { name: /Request Certificate/i }).first().click();
    await expect(page.getByRole('dialog', { name: /Request a Certification/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: /Request a Certification/i })).toBeHidden();

    // Open Request Certificate modal from hero button, submit CKA, and verify Upvote CTA
    await page.getByRole('button', { name: /Request Certificate/i }).first().click();
    const dialog = page.getByRole('dialog', { name: /Request a Certification/i });
    await expect(dialog).toBeVisible();
    await dialog.locator('#request-cert-name').fill('CKA');
    await expect(dialog.locator('#request-cert-name')).toHaveValue('CKA');

    await dialog.locator('#request-cert-provider').selectOption('Kubernetes / CNCF');
    await dialog.getByRole('button', { name: /Submit Certificate Request/i }).click();

    await expect(dialog.getByRole('button', { name: /Upvote CKA/i })).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('11. Static policy URLs, ads.txt, sitemap, and enriched exam SEO pages serve HTTP 200', async ({ request }) => {
    for (const policyPath of ['/about/', '/privacy/', '/terms/', '/contact/', '/guides/ai-certification-mock-exams/', '/llms.txt', '/ads.txt', '/sitemap.xml']) {
      const res = await request.get(`${LIVE_URL}${policyPath}`);
      expect(res.ok(), `Failed GET ${policyPath}`).toBeTruthy();
    }

    const adsTxt = await (await request.get(`${LIVE_URL}/ads.txt`)).text();
    expect(adsTxt).toContain('google.com, pub-6257167506307460, DIRECT, f08c47fec0942fa0');

    const llmsTxt = await (await request.get(`${LIVE_URL}/llms.txt`)).text();
    expect(llmsTxt).toContain('AI Mock Certs (aimockcerts.com)');
    expect(llmsTxt).toContain('/guides/ai-certification-mock-exams/');

    const homeHtml = await (await request.get(`${LIVE_URL}/`)).text();
    expect(homeHtml).toContain('google-adsense-account');
    expect(homeHtml).toContain('ca-pub-6257167506307460');
    expect(homeHtml).toContain('EducationalOrganization');
    expect(homeHtml).toContain('FAQPage');

    const privacyHtml = await (await request.get(`${LIVE_URL}/privacy/`)).text();
    expect(privacyHtml).toContain('admin@aimockcerts.com');
    expect(privacyHtml).toContain('Google AdSense');
    expect(privacyHtml).toContain('ca-pub-6257167506307460');
    expect(privacyHtml).toContain('Optional Study Update Emails');

    const examHtml = await (await request.get(`${LIVE_URL}/exams/saa-c03/`)).text();
    expect(examHtml).toContain('Sample SAA-C03 Practice Scenarios');
    expect(examHtml).toContain('Official Syllabus Domains');

    for (const newSlug of ['/exams/sf-agentforce/', '/exams/az-104/', '/exams/sf-admin/', '/exams/db-genai/', '/exams/ai-103/', '/exams/aip-c01/', '/exams/gcp-gal/']) {
      const r = await request.get(`${LIVE_URL}${newSlug}`);
      expect(r.ok(), `Missing SEO page ${newSlug}`).toBeTruthy();
    }

    const sitemap = await (await request.get(`${LIVE_URL}/sitemap.xml`)).text();
    expect(sitemap).toContain('https://aimockcerts.com/privacy/');
    expect(sitemap).toContain('https://aimockcerts.com/about/');
    expect(sitemap).toContain('https://aimockcerts.com/guides/ai-certification-mock-exams/');
    expect(sitemap).toContain('https://aimockcerts.com/exams/sf-agentforce/');
    expect(sitemap).toContain('https://aimockcerts.com/exams/ai-103/');
    expect(sitemap).toContain('https://aimockcerts.com/exams/aip-c01/');
    expect(sitemap).toContain('https://aimockcerts.com/exams/gcp-gal/');

    const recapsRes = await request.get(`${LIVE_URL}/data/recaps.json`);
    expect(recapsRes.ok()).toBeTruthy();
    const recaps = await recapsRes.json();
    expect(Object.keys(recaps).length).toBe(37);
    for (const key of Object.keys(recaps)) {
      expect(recaps[key].numbersToMemorize?.length).toBeGreaterThanOrEqual(4);
      expect(recaps[key].preExamChecklist?.length).toBeGreaterThanOrEqual(3);
      expect(JSON.stringify(recaps[key])).not.toContain('enforcing least privilege & automated resilience');
    }
  });

  test('12. Testimonials tab displays authentic pass wall and platform benchmark highlights', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await page.getByRole('button', { name: /^Testimonials$/i }).click();

    await expect(page.getByRole('heading', { name: /Verified Candidate Testimonials/i })).toBeVisible();
    await expect(page.getByText(/Platform Benchmark & Curriculum Highlights/i)).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test('13. Auth Create Account modal submit button stays inside viewport at 1280x720 and 375x812', async ({ page }) => {
    for (const vp of [
      { width: 1280, height: 720 },
      { width: 375, height: 812 },
    ]) {
      await page.setViewportSize(vp);
      await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
      await page.getByRole('button', { name: /^Sign In$/i }).first().click();
      await page.getByRole('button', { name: /^Create Account$/i }).click();

      const submitBtn = page.getByRole('button', { name: /Create Free Account/i });
      await expect(submitBtn).toBeVisible();
      const box = await submitBtn.boundingBox();
      expect(box).not.toBeNull();
      expect(box.y + box.height).toBeLessThanOrEqual(vp.height);
    }
  });

  test('14. Mobile viewport (375x812) has zero overflow and collapsible mobile nav menu works', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBeFalsy();

    await expect(page.getByRole('button', { name: /Toggle dark or light canvas/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Sign In$/i }).first()).toBeVisible();

    const menuBtn = page.getByRole('button', { name: /Toggle navigation menu/i });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    const drawer = page.getByTestId('mobile-nav-drawer');
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole('button', { name: /^Study Guides$/i })).toBeVisible();
    await expect(drawer.getByRole('button', { name: /^Compare$/i })).toBeVisible();
    await drawer.getByRole('button', { name: /^Compare$/i }).click();
    await expect(page.getByText(/Recommended Role Roadmaps/i)).toBeVisible();
  });

  test('15. Search shows instant hero dropdown without scrolling and globe rotates actively', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });

    const searchInput = page.getByPlaceholder(/Search exam code or title/i);
    await searchInput.fill('SF-AGENT');
    const dropdown = page.getByTestId('hero-search-results');
    await expect(dropdown).toBeVisible();
    await expect(dropdown.getByText(/Salesforce Certified Agentforce Specialist/i)).toBeVisible();

    const box = await dropdown.boundingBox();
    expect(box).not.toBeNull();
    expect(box.y).toBeLessThan(812);

    const globeBox = page.locator('[data-globe-rotation]');
    await expect(globeBox).toBeVisible();
    const rot1 = Number(await globeBox.getAttribute('data-globe-rotation'));
    await page.waitForTimeout(450);
    const rot2 = Number(await globeBox.getAttribute('data-globe-rotation'));
    expect(rot2).not.toBe(rot1);
  });

  test('16. Logged-out users see zero "attempted" badges even with pre-populated localStorage', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem(
        'certprep_progress_guest',
        JSON.stringify({ exams: { 'ccdv-f': { domainStats: { Tools: { attempted: 3, correct: 2 } }, missedIds: ['1'], bookmarkedIds: [] } } })
      );
      localStorage.setItem(
        'aimockcerts_progress_old_user',
        JSON.stringify({ exams: { 'saa-c03': { domainStats: { Security: { attempted: 5, correct: 4 } }, missedIds: [], bookmarkedIds: [] } } })
      );
    });
    await page.route('**/rest/v1/cert_stats**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([{ cert_id: 'ccdv-f', attempts: 14 }, { cert_id: 'saa-c03', attempts: 9 }]),
      });
    });

    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page.getByText(/Choose Your Certification Ecosystem/i)).toBeVisible();
    await expect(page.locator('#catalog-section').getByText(/\battempted\b/i)).toHaveCount(0);
    await expect(page.locator('#catalog-section').getByText(/Mastery:/i)).toHaveCount(0);
  });

  test('17. Global Candidate Tracks card displays all vendors summing to 50 and filters catalog', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });

    const card = page.getByTestId('global-tracks-card');
    await expect(card).toBeVisible();

    const buttons = card.locator('button');
    await expect(buttons.first()).toBeVisible();
    const btnCount = await buttons.count();
    expect(btnCount).toBeGreaterThanOrEqual(10);

    const texts = await buttons.allInnerTexts();
    const totalCount = texts.reduce((sum, txt) => {
      const m = txt.match(/(\d+)\s+Cert/i);
      return sum + (m ? Number(m[1]) : 0);
    }, 0);
    expect(totalCount).toBe(50);

    await page.locator('#catalog-section').getByRole('button', { name: /Salesforce/i }).click();
    await expect(page.getByText(/Salesforce Certifications/i)).toBeVisible();
    await expect(page.getByText(/7 Certifications/i)).toBeVisible();
  });

  test('18. YouTube Creators banner & modal submit to /api/notify cleanly', async ({ page }) => {
    let notifyPayload = null;
    await page.route('**/rest/v1/creator_submissions**', async (route) => {
      await route.fulfill({ status: 201, contentType: 'application/json', body: '[]' });
    });
    await page.route('**/api/notify', async (route) => {
      notifyPayload = route.request().postDataJSON();
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) });
    });

    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await expect(page.getByText('YouTube Creators')).toBeVisible();
    await page.getByRole('button', { name: /Submit Your Course/i }).click();
    await expect(page.getByText('Feature Your YouTube Crash Course')).toBeVisible();

    await page.getByPlaceholder('e.g. Karthick T').fill('Test Creator');
    await page.getByPlaceholder('you@example.com').fill('creator@example.com');
    await page.getByPlaceholder('e.g. CloudWithKarthick').fill('TestChannel');
    await page.getByPlaceholder(/youtube\.com\/watch/i).fill('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    await page.getByRole('button', { name: /Submit Course/i }).click();

    await expect(page.getByText('Submission Received!')).toBeVisible();
    expect(notifyPayload?.type).toBe('youtube_submission');
  });

  test('19. Homepage Today\'s Puzzles widget, /puzzles/ hub, and 20s Cert Finder work cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });

    await expect(page.getByText(/TODAY'S PUZZLES #/i)).toBeVisible();
    await page.getByRole('button', { name: /Find Your Cert in 20s/i }).click();
    await expect(page.getByText(/Which Cert Should I Take\?/i)).toBeVisible();
    await page.getByRole('button', { name: /Close/i }).click();

    await page.getByRole('link', { name: /View All & Streaks/i }).click();
    await expect(page.getByText(/Today's 60-Second Cert Puzzles/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /ArchMatch #/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /TechWend #/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /FlowZip #/i })).toBeVisible();

    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
    expect(hasOverflow).toBe(false);
  });

  test('20. Prerendered /compare/ pages and sitemap.xml include all 37 tracks, /puzzles/, and /compare/', async ({ request }) => {
    const comp1 = await request.get(`${LIVE_URL}/compare/ccdv-f-vs-cca-f/`);
    expect(comp1.status()).toBe(200);
    const comp2 = await request.get(`${LIVE_URL}/compare/saa-c03-vs-az-104/`);
    expect(comp2.status()).toBe(200);

    const sitemap = await (await request.get(`${LIVE_URL}/sitemap.xml`)).text();
    expect(sitemap).toContain('/puzzles/');
    expect(sitemap).toContain('/compare/');
    expect(sitemap).toContain('/compare/saa-c03-vs-az-104/');
    expect(sitemap).toContain('/exams/az-305/');
    expect(sitemap).toContain('/exams/pmp/');
  });

  test('21. Legacy #/guides hash URL redirects cleanly to /guides', async ({ page }) => {
    await page.goto(`${LIVE_URL}/#/guides`, { waitUntil: 'networkidle' });
    await expect(page).toHaveURL(/\/guides$/);
  });

  test('22. Domain-Only 15-Q Mini-Drill launches Practice Mode from Blueprint', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto(LIVE_URL, { waitUntil: 'domcontentloaded' });
    await page.locator('#catalog-section').getByRole('button', { name: /Anthropic Claude/i }).click();
    await page.locator('#catalog-section').getByText('CCAO-F').first().click();
    await expect(page.getByRole('button', { name: /Drill 15 Qs/i }).first()).toBeVisible();
    await page.getByRole('button', { name: /Drill 15 Qs/i }).first().click();

    // If auth modal opens for unauthenticated sessions, verify it renders cleanly without errors
    const authHeading = page.getByText(/Sign in|Continue with Google|Continue as Guest/i).first();
    const guestBtn = page.getByRole('button', { name: /Continue as Guest|Skip/i }).first();
    if (await guestBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
      await guestBtn.click();
    } else if (await authHeading.isVisible({ timeout: 1500 }).catch(() => false)) {
      expect(pageErrors).toEqual([]);
      return;
    }

    await expect(page.getByText(/Question 1 of 15|1 \/ 15/i).first()).toBeVisible();
    expect(pageErrors).toEqual([]);
  });
});
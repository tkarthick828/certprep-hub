import { chromium } from '@playwright/test';

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const SLUGS = ['cissp', 'az-104', 'ccdv-f'];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
const page = await context.newPage();

let failed = false;

for (const slug of SLUGS) {
  await page.goto(`${BASE}/guides/${slug}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  // Switch to 1-Min Cheat Sheet view (where X vs Y table & summary cards live)
  const recapBtn = page.getByRole('button', { name: /1-Min Cheat Sheet/i });
  if (await recapBtn.isVisible({ timeout: 4000 }).catch(() => false)) {
    await recapBtn.click();
    await page.waitForTimeout(400);
  }

  const metrics = await page.evaluate(() => {
    const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
    const table = document.querySelector('table');
    const scrollWrap = table?.parentElement;
    const wrapStyle = scrollWrap ? getComputedStyle(scrollWrap) : null;
    const tableStyle = table ? getComputedStyle(table) : null;
    const bodyOverflowX = getComputedStyle(document.body).overflowX;
    return {
      docScrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      docOverflow,
      bodyOverflowX,
      hasTable: !!table,
      wrapOverflowX: wrapStyle?.overflowX || 'none',
      wrapClientWidth: scrollWrap?.clientWidth || 0,
      wrapScrollWidth: scrollWrap?.scrollWidth || 0,
      tableMinWidth: tableStyle?.minWidth || 'none',
      tableScrollWidth: table?.scrollWidth || 0,
    };
  });

  const ok =
    metrics.docOverflow <= 1 &&
    metrics.bodyOverflowX !== 'hidden' &&
    (!metrics.hasTable || (metrics.wrapOverflowX === 'auto' && metrics.wrapScrollWidth > metrics.wrapClientWidth));

  console.log(
    `${slug.toUpperCase().padEnd(6)} | doc:${metrics.docScrollWidth}/${metrics.innerWidth} (overflow=${metrics.docOverflow}) | body.overflowX=${metrics.bodyOverflowX} | table=${metrics.hasTable} wrap=${metrics.wrapOverflowX} (${metrics.wrapClientWidth}px/${metrics.wrapScrollWidth}px) minW=${metrics.tableMinWidth} | ${ok ? 'PASS' : 'CHECK'}`
  );
  if (!ok) failed = true;
}

await browser.close();
process.exit(failed ? 1 : 0);

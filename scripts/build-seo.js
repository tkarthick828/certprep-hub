import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://aimockcerts.com';
const BRAND_NAME = 'AI Mock Certs';

const rootDir = process.cwd();
const catalogPath = path.join(rootDir, 'public', 'data', 'catalog.json');
const publicDir = path.join(rootDir, 'public');
const examsOutDir = path.join(publicDir, 'exams');

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));

fs.mkdirSync(examsOutDir, { recursive: true });

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function getLatestLastmodDate(items) {
  let latest = '';
  for (const item of items) {
    const d = String(item.lastVerifiedDate || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d > latest) {
      latest = d;
    }
  }
  return latest || new Date().toISOString().slice(0, 10);
}

const latestSiteDate = getLatestLastmodDate(catalog);

// Generate per-exam static SEO landing pages under /exams/<id>/index.html
for (const cert of catalog) {
  const certId = encodeURIComponent(cert.id);
  const canonicalUrl = `${SITE_URL}/exams/${certId}/`;
  const appDeepLink = `${SITE_URL}/?cert=${certId}`;
  const preMockLink = `${SITE_URL}/?premock=1`;
  const lastmod = /^\d{4}-\d{2}-\d{2}$/.test(String(cert.lastVerifiedDate || ''))
    ? cert.lastVerifiedDate
    : latestSiteDate;

  const title = `${escapeHtml(cert.title)} (${escapeHtml(cert.code)}) Practice Tests & Blueprint | ${BRAND_NAME}`;
  const description = escapeHtml(
    `Practice ${cert.code} (${cert.provider} - ${cert.title}) with domain-weighted mock exams, timed simulations, and study guides on ${BRAND_NAME}. ${cert.examQuestionCount} questions, ${cert.durationMinutes} mins, pass mark ${cert.passMarkDisplay}.`
  );

  const domainRows = Array.isArray(cert.domains)
    ? cert.domains
        .map((dom) => {
          const estQs = Math.round((Number(dom.weight || 0) / 100) * Number(cert.examQuestionCount || 0));
          return `<li><strong>${escapeHtml(dom.name)}</strong> — ${escapeHtml(dom.weight)}% (~${estQs} questions)</li>`;
        })
        .join('\n          ')
    : '';

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How many questions and how long is the ${cert.code} (${cert.title}) exam?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `The ${cert.code} exam has ${cert.examQuestionCount} questions, a ${cert.durationMinutes}-minute duration, and a pass mark of ${cert.passMarkDisplay}.`,
        },
      },
      {
        '@type': 'Question',
        name: `How is the ${cert.code} exam scored?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${cert.scoringType}: ${cert.scoringNote}`,
        },
      },
    ],
  };

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${cert.title} (${cert.code}) Exam Prep`,
    description: `${cert.provider} ${cert.title} (${cert.code}) scenario practice questions, timed mock simulation, and syllabus breakdown.`,
    provider: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
    },
    educationalCredentialAwarded: `${cert.provider} ${cert.code}`,
  };

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${canonicalUrl}" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${BRAND_NAME}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonicalUrl}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />

    <script type="application/ld+json">${JSON.stringify(courseSchema)}</script>
    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>

    <style>
      body { font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 0; background: #f4f7f5; color: #0f172a; line-height: 1.6; }
      header { background: #05120d; color: #fff; padding: 16px 24px; border-bottom: 1px solid #064e3b; }
      .nav-inner { max-width: 920px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
      .brand { font-weight: 800; font-size: 18px; color: #fff; text-decoration: none; }
      .container { max-width: 920px; margin: 28px auto; padding: 0 20px 48px; }
      .card { background: #fff; border: 1px solid #cbd5e1; border-radius: 16px; padding: 24px; margin-bottom: 20px; }
      .meta-badge { display: inline-block; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; margin-right: 8px; }
      h1 { margin: 12px 0 8px; font-size: 28px; line-height: 1.2; }
      .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; margin: 18px 0; text-align: center; }
      .stats strong { display: block; font-size: 16px; color: #0f172a; }
      .actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 18px; }
      .btn-primary { background: #047857; color: #fff; text-decoration: none; padding: 11px 18px; border-radius: 10px; font-weight: 700; font-size: 14px; }
      .btn-secondary { background: #fef3c7; color: #451a03; border: 1px solid #fcd34d; text-decoration: none; padding: 11px 18px; border-radius: 10px; font-weight: 700; font-size: 14px; }
      footer { max-width: 920px; margin: 0 auto; padding: 0 20px 32px; font-size: 13px; color: #475569; }
      a { color: #047857; }
    </style>
  </head>
  <body>
    <header>
      <div class="nav-inner">
        <a class="brand" href="${SITE_URL}/">${BRAND_NAME}</a>
        <div>
          <a href="${SITE_URL}/" style="color: #a7f3d0; text-decoration: none; margin-right: 16px; font-size: 14px;">All Certifications</a>
          <a href="${preMockLink}" style="color: #fcd34d; text-decoration: none; font-size: 14px; font-weight: 700;">10-Q Pre-Mock</a>
        </div>
      </div>
    </header>

    <main class="container">
      <article class="card">
        <div>
          <span class="meta-badge">${escapeHtml(cert.provider)} • ${escapeHtml(cert.code)}</span>
          ${cert.blueprintVersion ? `<span class="meta-badge">${escapeHtml(cert.blueprintVersion)}</span>` : ''}
          ${cert.hashtag ? `<span class="meta-badge">${escapeHtml(cert.hashtag)}</span>` : ''}
        </div>
        <h1>${escapeHtml(cert.title)}</h1>
        <p>${escapeHtml(cert.scoringType)} — ${escapeHtml(cert.scoringNote)}</p>

        <div class="stats">
          <div><span>Duration</span><strong>${escapeHtml(cert.durationMinutes)} Mins</strong></div>
          <div><span>Exam Format</span><strong>${escapeHtml(cert.examQuestionCount)} Qs</strong></div>
          <div><span>Pass Mark</span><strong>${escapeHtml(cert.passMarkDisplay)}</strong></div>
        </div>

        <h2>Syllabus Domains &amp; Weightages</h2>
        <ul>
          ${domainRows}
        </ul>

        <div class="actions">
          <a class="btn-primary" href="${appDeepLink}">Launch Practice &amp; Timed Exam</a>
          <a class="btn-secondary" href="${preMockLink}">Take 10-Question Pre-Mock</a>
        </div>
      </article>
    </main>

    <footer>
      <p>${BRAND_NAME} (${SITE_URL}) • Last verified: ${escapeHtml(lastmod)} • <a href="${SITE_URL}/">Return to ${BRAND_NAME}</a></p>
    </footer>
  </body>
</html>
`;

  const certDir = path.join(examsOutDir, cert.id);
  fs.mkdirSync(certDir, { recursive: true });
  fs.writeFileSync(path.join(certDir, 'index.html'), html, 'utf-8');
}

// Generate public/sitemap.xml
const urlEntries = [
  `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  ...catalog.map((cert) => {
    const loc = `${SITE_URL}/exams/${encodeURIComponent(cert.id)}/`;
    const lastmod = /^\d{4}-\d{2}-\d{2}$/.test(String(cert.lastVerifiedDate || ''))
      ? cert.lastVerifiedDate
      : latestSiteDate;
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`;
  }),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

console.log(`Generated ${catalog.length} exam SEO pages and public/sitemap.xml for ${SITE_URL}`);

build_seo_js = r'''import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const CATALOG_PATH = path.join(ROOT_DIR, 'public', 'data', 'catalog.json');

// Update this default once your custom domain is live (or pass SITE_URL env var)
const SITE_URL = (
  process.env.SITE_URL || 'https://certprep-hub.tkarthick828.workers.dev'
).replace(/\/+$/, '');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getQuestionCount(certId) {
  const bankPath = path.join(ROOT_DIR, 'public', 'data', `${certId}.json`);
  if (!fs.existsSync(bankPath)) return 0;
  try {
    const parsed = JSON.parse(fs.readFileSync(bankPath, 'utf-8'));
    return Array.isArray(parsed.questions) ? parsed.questions.length : 0;
  } catch {
    return 0;
  }
}

function renderExamLandingHtml(cert, bankCount, allCerts) {
  const pageUrl = `${SITE_URL}/exams/${cert.id}/`;
  const title = `${cert.title} (${cert.code}) Free Practice Test & Study Guide | CertPrep Hub`;
  const description = `Prepare for ${cert.provider} ${cert.title} (${cert.code}) with ${
    bankCount || cert.examQuestionCount
  } scenario-based practice questions, a 10-question pre-mock check, and full syllabus domain breakdowns (${cert.durationMinutes} mins, pass mark ${cert.passMarkDisplay}).`;

  const domainRows = cert.domains
    .map((d) => {
      const estExamQs = Math.round((d.weight / 100) * cert.examQuestionCount);
      return `
        <div class="domain-row">
          <div class="domain-top">
            <span class="domain-name">${escapeHtml(d.name)}</span>
            <span class="domain-meta">${d.weight}% (~${estExamQs} exam Qs)</span>
          </div>
          <div class="bar-bg"><div class="bar-fill" style="width:${d.weight}%"></div></div>
        </div>`;
    })
    .join('\n');

  const relatedLinks = allCerts
    .filter((c) => c.id !== cert.id)
    .map(
      (c) =>
        `<a class="chip" href="/exams/${escapeHtml(c.id)}/">${escapeHtml(
          c.code
        )} — ${escapeHtml(c.title)}</a>`
    )
    .join('\n');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${cert.title} (${cert.code}) Exam Preparation`,
    description,
    provider: {
      '@type': 'Organization',
      name: 'CertPrep Hub',
      url: SITE_URL,
    },
    isAccessibleForFree: true,
    courseCode: cert.code,
  };

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${escapeHtml(pageUrl)}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(pageUrl)}" />
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
    <style>
      body { margin: 0; font-family: system-ui, -apple-system, sans-serif; background: #F4F7F5; color: #0f172a; line-height: 1.55; }
      header { background: #05120D; color: #fff; padding: 14px 20px; border-bottom: 1px solid #064e3b; }
      .nav { max-width: 960px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
      .brand { color: #fff; text-decoration: none; font-weight: 800; display: flex; align-items: center; gap: 8px; }
      .badge-cph { background: #34d399; color: #05120d; font-family: monospace; font-weight: 900; padding: 3px 7px; border-radius: 6px; font-size: 12px; }
      .container { max-width: 960px; margin: 28px auto; padding: 0 16px 48px; }
      .hero { background: linear-gradient(135deg, #05140E, #09241A); color: #fff; border-radius: 20px; padding: 28px; box-shadow: 0 10px 25px rgba(5,20,14,0.14); }
      .pill { display: inline-block; background: rgba(255,255,255,0.12); color: #fcd34d; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; margin-bottom: 10px; }
      h1 { margin: 0 0 10px; font-size: clamp(1.45rem, 3vw, 2.1rem); line-height: 1.2; }
      .sub { color: #d1fae5; font-size: 0.95rem; max-width: 720px; margin: 0 0 20px; }
      .cta-row { display: flex; flex-wrap: wrap; gap: 12px; }
      .btn-primary { background: #fbbf24; color: #05120d; text-decoration: none; font-weight: 800; padding: 12px 18px; border-radius: 12px; font-size: 0.9rem; }
      .btn-secondary { background: rgba(255,255,255,0.12); color: #fff; border: 1px solid rgba(255,255,255,0.25); text-decoration: none; font-weight: 700; padding: 12px 18px; border-radius: 12px; font-size: 0.9rem; }
      .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 22px; margin-top: 20px; }
      .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; text-align: center; }
      .stat-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; }
      .stat-label { font-size: 11px; color: #64748b; text-transform: uppercase; font-weight: 700; }
      .stat-val { font-size: 1.05rem; font-weight: 800; color: #064e3b; margin-top: 2px; }
      .domain-row { margin-bottom: 14px; }
      .domain-top { display: flex; justify-content: space-between; font-size: 0.88rem; font-weight: 600; margin-bottom: 5px; gap: 8px; }
      .domain-meta { color: #475569; white-space: nowrap; }
      .bar-bg { background: #e2e8f0; height: 8px; border-radius: 999px; overflow: hidden; }
      .bar-fill { background: #059669; height: 100%; border-radius: 999px; }
      .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
      .chip { background: #f1f5f9; color: #0f172a; text-decoration: none; font-size: 0.8rem; font-weight: 600; padding: 7px 12px; border-radius: 10px; border: 1px solid #cbd5e1; }
      .chip:hover { border-color: #059669; background: #ecfdf5; }
    </style>
  </head>
  <body>
    <header>
      <div class="nav">
        <a class="brand" href="/"><span class="badge-cph">CPH</span><span>CertPrep Hub</span></a>
        <a class="btn-primary" style="padding:8px 14px;font-size:12px;" href="/?cert=${escapeHtml(cert.id)}">Launch Interactive Simulator</a>
      </div>
    </header>
    <main class="container">
      <section class="hero">
        <span class="pill">${escapeHtml(cert.provider)} • ${escapeHtml(cert.code)} • ${escapeHtml(cert.hashtag)}</span>
        <h1>${escapeHtml(cert.title)} (${escapeHtml(cert.code)}) Practice Exams &amp; Study Guide</h1>
        <p class="sub">${escapeHtml(description)}</p>
        <div class="cta-row">
          <a class="btn-primary" href="/?cert=${escapeHtml(cert.id)}">Start Free Practice (${bankCount || cert.examQuestionCount} Qs)</a>
          <a class="btn-secondary" href="/?premock=1">Take 10-Question Pre-Mock Check</a>
        </div>
      </section>

      <section class="card">
        <div class="stats">
          <div class="stat-box"><div class="stat-label">Exam Sitting</div><div class="stat-val">${cert.examQuestionCount} Questions</div></div>
          <div class="stat-box"><div class="stat-label">Time Limit</div><div class="stat-val">${cert.durationMinutes} Minutes</div></div>
          <div class="stat-box"><div class="stat-label">Passing Score</div><div class="stat-val">${escapeHtml(cert.passMarkDisplay)}</div></div>
          <div class="stat-box"><div class="stat-label">Practice Bank</div><div class="stat-val">${bankCount} Scenario Qs</div></div>
        </div>
        <p style="font-size:0.85rem;color:#475569;margin:16px 0 0;"><strong>Scoring Format (${escapeHtml(cert.scoringType)}):</strong> ${escapeHtml(cert.scoringNote)}</p>
      </section>

      <section class="card">
        <h2 style="margin-top:0;font-size:1.15rem;">Official Syllabus Domain Weightage</h2>
        ${domainRows}
      </section>

      <section class="card">
        <h2 style="margin-top:0;font-size:1.05rem;">Explore More Cloud, AI &amp; Security Certifications</h2>
        <div class="chips">${relatedLinks}</div>
      </section>
    </main>
  </body>
</html>`;
}

function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ directory not found. Run "vite build" first.');
  }

  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf-8'));
  const todayIso = new Date().toISOString().slice(0, 10);

  // 1. Inject canonical tag into dist/index.html if missing
  const rootIndexPath = path.join(DIST_DIR, 'index.html');
  if (fs.existsSync(rootIndexPath)) {
    let rootHtml = fs.readFileSync(rootIndexPath, 'utf-8');
    if (!rootHtml.includes('rel="canonical"')) {
      rootHtml = rootHtml.replace(
        '</head>',
        `    <link rel="canonical" href="${SITE_URL}/" />\n  </head>`
      );
      fs.writeFileSync(rootIndexPath, rootHtml, 'utf-8');
    }
  }

  // 2. Generate static SEO landing pages for each exam in /exams/<id>/index.html
  const urls = [
    { loc: `${SITE_URL}/`, priority: '1.0', changefreq: 'weekly' },
  ];

  catalog.forEach((cert) => {
    const bankCount = getQuestionCount(cert.id);
    const examDir = path.join(DIST_DIR, 'exams', cert.id);
    fs.mkdirSync(examDir, { recursive: true });
    fs.writeFileSync(
      path.join(examDir, 'index.html'),
      renderExamLandingHtml(cert, bankCount, catalog),
      'utf-8'
    );
    urls.push({
      loc: `${SITE_URL}/exams/${cert.id}/`,
      priority: '0.9',
      changefreq: 'weekly',
    });
  });

  // 3. Write sitemap.xml & robots.txt into dist/
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  const robotsContent = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsContent, 'utf-8');

  console.log(
    `[build-seo] Generated ${catalog.length} static exam pages, sitemap.xml, and robots.txt for ${SITE_URL}`
  );
}

run();
'''

with open("build-seo.js", "w", encoding="utf-8", newline="\n") as f:
    f.write(build_seo_js)

print("Generated build-seo.js:", len(build_seo_js), "bytes")
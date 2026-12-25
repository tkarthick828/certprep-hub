import fs from 'node:fs';
import path from 'node:path';
import { STUDY_DECKS } from '../src/studyDecksData.js';
import { RICH_COMPARISONS } from './compare-data.mjs';
import { ECOSYSTEMS } from '../src/data/ecosystems.js';
import { MAINTAINER } from '../src/data/maintainer.js';

const AUTHOR_PERSON_SCHEMA = {
  '@type': 'Person',
  name: MAINTAINER.name,
  jobTitle: MAINTAINER.role,
  sameAs: [MAINTAINER.githubUrl, MAINTAINER.linkedinUrl],
};

function renderMaintainerCard() {
  return `<aside aria-label="Site maintainer" style="margin-top:20px;padding:12px 14px;border:1px solid #d1fae5;border-radius:12px;background:#f0fdf4;color:#064e3b;font-size:13px;line-height:1.45;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;box-sizing:border-box;max-width:100%;">
        <span style="min-width:0;overflow-wrap:anywhere;">Maintained by <strong>${escapeHtml(MAINTAINER.name)}</strong> — ${escapeHtml(MAINTAINER.role)} · ${escapeHtml(MAINTAINER.credential)}</span>
        <span style="display:inline-flex;flex-wrap:wrap;gap:12px;font-weight:700;white-space:nowrap;">
          <a href="${escapeHtml(MAINTAINER.githubUrl)}" target="_blank" rel="noopener noreferrer" style="color:#047857;text-decoration:none;">GitHub ↗</a>
          <a href="${escapeHtml(MAINTAINER.linkedinUrl)}" target="_blank" rel="noopener noreferrer" style="color:#047857;text-decoration:none;">LinkedIn ↗</a>
        </span>
      </aside>`;
}

const QUICK_VERDICTS = {
  'gh-300-vs-ccdv-f':
    'Choose GitHub Copilot (GH-300) if your team already works inside GitHub and wants faster validation of IDE autocomplete, chat, and enterprise Copilot governance. Choose Claude Certified Developer – Foundations (CCDV-F) if you build production LLM applications directly on the Anthropic Messages API, prompt caching, tool use, and MCP. Developers building AI products often take GH-300 first, then CCDV-F.',
  'pmp-vs-pmi-cpmai':
    'Choose PMP for broad, industry-agnostic project and program leadership across Predictive, Agile, and Hybrid teams—it remains the strongest baseline credential for general PM hiring. Choose PMI-CPMAI if you specifically manage AI/ML delivery, data readiness, model drift, and trustworthy AI governance. If you are targeting senior AI Program Manager roles in 2026, earn PMP first and add PMI-CPMAI second.',
  'gcp-ace-vs-gcp-pca':
    'Choose Google Cloud Associate Cloud Engineer (GCP-ACE) if you are newer to GCP and want hands-on console and gcloud CLI fluency across Compute Engine, GKE, IAM, and VPCs. Choose Professional Cloud Architect (GCP-PCA) once you can design resilient, multi-region architectures with SLA, security, and cost trade-offs using case studies. Most candidates take GCP-ACE first, then step up to GCP-PCA.',
};

function renderQuickVerdict(slug) {
  const verdict = QUICK_VERDICTS[slug];
  if (!verdict) return '';
  return `<div role="note" aria-label="Quick Verdict" style="margin:14px 0 18px;padding:14px 16px;border-left:4px solid #047857;border-radius:10px;background:#ecfdf5;color:#064e3b;font-size:14px;line-height:1.55;box-sizing:border-box;max-width:100%;overflow-wrap:anywhere;">
        <strong style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#065f46;margin-bottom:4px;">Quick Verdict</strong>
        ${escapeHtml(verdict)}
      </div>`;
}

const SITE_URL = 'https://aimockcerts.com';
const BRAND_NAME = 'AI Mock Certs';
const CONTACT_EMAIL = 'admin@aimockcerts.com';

const rootDir = process.cwd();
const catalogPath = path.join(rootDir, 'public', 'data', 'catalog.json');
const publicDir = path.join(rootDir, 'public');
const examsOutDir = path.join(publicDir, 'exams');

const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));

const EXAM_TO_LABS = {
  cka: [{ slug: 'cka-pod-debug', label: 'CKA Pod Debug CLI Lab (kubectl)' }],
  'saa-c03': [{ slug: 'aws-s3-cli', label: 'AWS S3 Versioning CLI Lab (aws)' }],
  'dva-c03': [{ slug: 'aws-s3-cli', label: 'AWS S3 Versioning CLI Lab (aws)' }],
  'gcp-ace': [{ slug: 'gcp-iam-cli', label: 'GCP IAM Binding CLI Lab (gcloud)' }],
  'gcp-pca': [{ slug: 'gcp-iam-cli', label: 'GCP IAM Binding CLI Lab (gcloud)' }],
};

const COMPARE_PAIRS = [
  ['ccdv-f', 'cca-f'],
  ['cca-f', 'ccar-p'],
  ['aif-c01', 'ai-103'],
  ['saa-c03', 'sap-c02'],
  ['saa-c03', 'az-104'],
  ['az-104', 'az-305'],
  ['gcp-ace', 'gcp-pca'],
  ['pmp', 'pmi-cpmai'],
  ['sf-admin', 'sf-app-builder'],
  ['clf-c02', 'az-900'],
  ['dva-c03', 'dop-c02'],
  ['scs-c02', 'az-500'],
  ['gh-300', 'ccdv-f'],
  ['oci-foundations', 'oci-genai'],
  ['sy0-701', 'scs-c02'],
  ['sf-pd1', 'sf-agentforce'],
];

function getMatchingLabs(examIds) {
  const seen = new Set();
  const out = [];
  for (const id of examIds) {
    for (const lab of EXAM_TO_LABS[id] || []) {
      if (!seen.has(lab.slug)) {
        seen.add(lab.slug);
        out.push(lab);
      }
    }
  }
  return out;
}

function getCompareLinksForCert(certId) {
  const seen = new Set();
  const out = [];
  for (const rc of RICH_COMPARISONS) {
    if (rc.idA === certId || rc.idB === certId) {
      seen.add(rc.slug);
      out.push({ slug: rc.slug, label: `Compare: ${rc.heading.replace(/ \(2026\).*/, '')}` });
    }
  }
  for (const [idA, idB] of COMPARE_PAIRS) {
    if (idA === certId || idB === certId) {
      const slug = `${idA}-vs-${idB}`;
      if (!seen.has(slug)) {
        seen.add(slug);
        out.push({ slug, label: `Compare: ${idA.toUpperCase()} vs ${idB.toUpperCase()}` });
      }
    }
  }
  return out;
}

fs.mkdirSync(examsOutDir, { recursive: true });

function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const k = line.slice(0, eqIdx).trim();
    const v = line.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    out[k] = v;
  }
  return out;
}

function loadAdsenseClientId() {
  const localEnv = readEnvFile(path.join(rootDir, '.env.local'));
  const prodEnv = readEnvFile(path.join(rootDir, '.env.production'));
  const candidate = String(
    process.env.VITE_ADSENSE_CLIENT_ID ||
      prodEnv.VITE_ADSENSE_CLIENT_ID ||
      localEnv.VITE_ADSENSE_CLIENT_ID ||
      ''
  ).trim();
  return /^ca-pub-\d+$/.test(candidate) ? candidate : '';
}

const ADSENSE_CLIENT_ID = loadAdsenseClientId();

function getAdsenseHeadTags() {
  if (!ADSENSE_CLIENT_ID) return '';
  return [
    `    <meta name="google-adsense-account" content="${ADSENSE_CLIENT_ID}" />`,
    `    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}" crossorigin="anonymous"></script>`,
  ].join('\n');
}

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

const BASE_CSS = `
  body { font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 0; background: #f4f7f5; color: #0f172a; line-height: 1.65; }
  header { background: #05120d; color: #fff; padding: 16px 24px; border-bottom: 1px solid #064e3b; }
  .nav-inner { max-width: 960px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
  .nav-links { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; font-size: 14px; }
  .brand { font-weight: 800; font-size: 18px; color: #fff; text-decoration: none; }
  .container { max-width: 960px; margin: 28px auto; padding: 0 20px 48px; }
  .card { background: #fff; border: 1px solid #cbd5e1; border-radius: 16px; padding: 24px; margin-bottom: 20px; }
  .meta-badge { display: inline-block; background: #ecfdf5; color: #065f46; border: 1px solid #a7f3d0; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; margin: 0 8px 6px 0; }
  h1 { margin: 12px 0 8px; font-size: 28px; line-height: 1.2; color: #052e16; }
  h2 { margin: 22px 0 10px; font-size: 19px; color: #064e3b; }
  h3 { margin: 16px 0 8px; font-size: 16px; color: #0f172a; }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 14px; margin: 18px 0; text-align: center; }
  .stats strong { display: block; font-size: 16px; color: #0f172a; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0 18px; font-size: 14px; }
  th, td { border: 1px solid #e2e8f0; padding: 9px 12px; text-align: left; }
  th { background: #f1f5f9; color: #0f172a; font-weight: 700; }
  .sample-q { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin: 14px 0; }
  .sample-q ol { margin: 10px 0; padding-left: 20px; }
  .sample-q li { margin-bottom: 6px; font-size: 14px; }
  details { margin-top: 10px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; padding: 10px 12px; font-size: 14px; }
  summary { cursor: pointer; font-weight: 700; color: #065f46; }
  .actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 18px; }
  .btn-primary { background: #047857; color: #fff; text-decoration: none; padding: 11px 18px; border-radius: 10px; font-weight: 700; font-size: 14px; }
  .btn-secondary { background: #fef3c7; color: #451a03; border: 1px solid #fcd34d; text-decoration: none; padding: 11px 18px; border-radius: 10px; font-weight: 700; font-size: 14px; }
  .related-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin-top: 12px; }
  .related-link { display: block; padding: 12px 14px; border: 1px solid #e2e8f0; border-radius: 12px; text-decoration: none; background: #f8fafc; color: #0f172a; font-size: 14px; font-weight: 600; }
  .related-link:hover { border-color: #059669; }
  footer { max-width: 960px; margin: 0 auto; padding: 0 20px 36px; font-size: 13px; color: #475569; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; border-top: 1px solid #e2e8f0; padding-top: 18px; }
  .footer-links { display: flex; flex-wrap: wrap; gap: 16px; }
  a { color: #047857; }
`;

function renderStaticShell({ title, description, canonicalUrl, extraHead = '', mainHtml }) {
  const adsenseTags = getAdsenseHeadTags();
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="robots" content="index, follow" />
    <meta name="author" content="AI Mock Certs" />
    <meta name="theme-color" content="#05140E" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" href="/favicon-48x48.png" sizes="48x48" />
    <link rel="icon" type="image/png" href="/logo-192.png" sizes="192x192" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${BRAND_NAME}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:image" content="${SITE_URL}/og-image.png" />
    <meta property="og:image:secure_url" content="${SITE_URL}/og-image.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${SITE_URL}/og-image.png" />
${adsenseTags ? `${adsenseTags}\n` : ''}${extraHead}
    <style>${BASE_CSS}</style>
  </head>
  <body>
    <header>
      <div class="nav-inner">
        <a class="brand" href="${SITE_URL}/">${BRAND_NAME}</a>
        <div class="nav-links">
          <a href="${SITE_URL}/" style="color: #a7f3d0; text-decoration: none;">All Certifications</a>
          <a href="${SITE_URL}/about/" style="color: #d1fae5; text-decoration: none;">About</a>
          <a href="${SITE_URL}/privacy/" style="color: #d1fae5; text-decoration: none;">Privacy</a>
          <a href="${SITE_URL}/contact/" style="color: #d1fae5; text-decoration: none;">Contact</a>
          <a href="${SITE_URL}/?premock=1" style="color: #fcd34d; text-decoration: none; font-weight: 700;">10-Q Pre-Mock</a>
        </div>
      </div>
    </header>

    <main class="container">
      ${mainHtml}
    </main>

    <footer>
      <div>
        <strong>${BRAND_NAME}</strong> (${SITE_URL}) · Contact: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>
      </div>
      <div class="footer-links">
        <a href="${SITE_URL}/">Home</a>
        <a href="${SITE_URL}/labs/">CLI Labs</a>
        <a href="${SITE_URL}/guides/ai-certification-mock-exams/">AI Mock Exams Guide</a>
        <a href="${SITE_URL}/about/">About</a>
        <a href="${SITE_URL}/faq/">FAQ</a>
        <a href="${SITE_URL}/methodology/">Methodology</a>
        <a href="${SITE_URL}/changelog/">Changelog</a>
        <a href="${SITE_URL}/privacy/">Privacy Policy</a>
        <a href="${SITE_URL}/terms/">Terms of Use</a>
        <a href="${SITE_URL}/contact/">Contact</a>
      </div>
    </footer>
  </body>
</html>
`;
}

function normalizeQuestionOptions(q) {
  if (!Array.isArray(q?.options)) return [];
  return q.options
    .map((opt, idx) => {
      if (typeof opt === 'string') {
        return { label: String.fromCharCode(65 + idx), text: opt.trim() };
      }
      if (opt && typeof opt === 'object') {
        return {
          label: String(opt.label || String.fromCharCode(65 + idx)).trim(),
          text: String(opt.text || '').trim(),
        };
      }
      return null;
    })
    .filter((o) => o && o.text);
}

function pickSampleQuestions(certId, maxCount = 2) {
  const bankPath = path.join(publicDir, 'data', `${certId}.json`);
  if (!fs.existsSync(bankPath)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(bankPath, 'utf-8'));
    const items = Array.isArray(raw?.questions) ? raw.questions : [];
    const chosen = [];
    const usedDomains = new Set();

    for (const q of items) {
      const correct = Array.isArray(q.correctAnswers)
        ? q.correctAnswers
        : q.answer
          ? [q.answer]
          : [];
      const opts = normalizeQuestionOptions(q);
      if (
        correct.length !== 1 ||
        opts.length !== 4 ||
        !q.question ||
        !q.explanation ||
        String(q.question).length < 60
      ) {
        continue;
      }
      if (usedDomains.has(q.domain) && chosen.length === 1) continue;
      chosen.push({
        domain: q.domain || 'Exam Scenario',
        question: String(q.question).trim(),
        options: opts,
        correctLabel: String(correct[0]).trim(),
        explanation: String(q.explanation).trim(),
      });
      if (q.domain) usedDomains.add(q.domain);
      if (chosen.length >= maxCount) break;
    }

    return chosen;
  } catch {
    return [];
  }
}

// 1. Generate per-exam rich static SEO & study pages under /exams/<id>/index.html
for (const cert of catalog) {
  const certId = encodeURIComponent(cert.id);
  const canonicalUrl = `${SITE_URL}/exams/${certId}/`;
  const appDeepLink = `${SITE_URL}/?cert=${certId}`;
  const preMockLink = `${SITE_URL}/?premock=1`;
  const lastmod = /^\d{4}-\d{2}-\d{2}$/.test(String(cert.lastVerifiedDate || ''))
    ? cert.lastVerifiedDate
    : latestSiteDate;

  const title = `Free ${cert.code} Practice Test & Study Guide (2026 Blueprint) — ${cert.title} | ${BRAND_NAME}`;
  const description = `Free ${cert.code} Practice Test & Study Guide (2026 Blueprint) — 500+ Scenario Questions, Traps & Tricks & No Paywall. ${cert.title} (${cert.provider}): ${cert.examQuestionCount} exam Qs, ${cert.durationMinutes} mins, pass mark ${cert.passMarkDisplay}.`;

  const domainTableRows = Array.isArray(cert.domains)
    ? cert.domains
        .map((dom) => {
          const estQs = Math.round(
            (Number(dom.weight || 0) / 100) * Number(cert.examQuestionCount || 0)
          );
          return `<tr><td>${escapeHtml(dom.name)}</td><td>${escapeHtml(dom.weight)}%</td><td>~${estQs} questions</td></tr>`;
        })
        .join('\n          ')
    : '';

  const samples = pickSampleQuestions(cert.id, 3);
  const sampleHtml = samples.length
    ? `
      <section class="card">
        <h2>Sample ${escapeHtml(cert.code)} Practice Scenarios &amp; Rationales</h2>
        <p>Preview representative scenario questions from our ${escapeHtml(cert.code)} practice bank before launching a full Practice Mode or Timed Mock session.</p>
        ${samples
          .map(
            (sq, idx) => `
          <div class="sample-q">
            <div><span class="meta-badge">Sample ${idx + 1} · ${escapeHtml(sq.domain)}</span></div>
            <p><strong>${escapeHtml(sq.question)}</strong></p>
            <ol type="A">
              ${sq.options.map((opt) => `<li>${escapeHtml(opt.text)}</li>`).join('\n              ')}
            </ol>
            <details>
              <summary>Show Correct Answer (${escapeHtml(sq.correctLabel)}) &amp; Explanation</summary>
              <p>${escapeHtml(sq.explanation)}</p>
            </details>
          </div>`
          )
          .join('\n        ')}
      </section>`
    : '';

  const relatedCerts = catalog
    .filter((other) => other.id !== cert.id && other.provider === cert.provider)
    .concat(catalog.filter((other) => other.id !== cert.id && other.provider !== cert.provider))
    .slice(0, 4);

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

  const mainHtml = `
      <article class="card">
        <div>
          <span class="meta-badge">${escapeHtml(cert.provider)} • ${escapeHtml(cert.code)}</span>
          ${cert.blueprintVersion ? `<span class="meta-badge">${escapeHtml(cert.blueprintVersion)}</span>` : ''}
          ${cert.hashtag ? `<span class="meta-badge">${escapeHtml(cert.hashtag)}</span>` : ''}
        </div>
        <h1>${escapeHtml(cert.title)} (${escapeHtml(cert.code)}) Exam Prep</h1>
        <p>${escapeHtml(cert.scoringType)} — ${escapeHtml(cert.scoringNote)}</p>

        <div class="stats">
          <div><span>Duration</span><strong>${escapeHtml(cert.durationMinutes)} Mins</strong></div>
          <div><span>Exam Format</span><strong>${escapeHtml(cert.examQuestionCount)} Qs</strong></div>
          <div><span>Pass Mark</span><strong>${escapeHtml(cert.passMarkDisplay)}</strong></div>
        </div>

        <h2>Official Syllabus Domains &amp; Question Distribution</h2>
        <p>
          Timed mock simulations on ${BRAND_NAME} sample questions proportionally from each official ${escapeHtml(cert.code)} blueprint domain
          so your readiness report accurately highlights weak objectives before exam day.
        </p>
        <table>
          <thead>
            <tr>
              <th>Exam Domain</th>
              <th>Weightage</th>
              <th>Approx. Questions</th>
            </tr>
          </thead>
          <tbody>
            ${domainTableRows}
          </tbody>
        </table>

        <h2>How to Prepare Effectively for ${escapeHtml(cert.code)}</h2>
        <p>
          Start with a 10-question baseline pre-mock to establish your starting accuracy across all ${Array.isArray(cert.domains) ? cert.domains.length : ''} domains.
          Next, switch to Practice Mode with immediate rationale feedback to study why distractors fail in production scenarios, review interactive study postcards,
          and finish with at least two full ${escapeHtml(cert.durationMinutes)}-minute timed mock simulations scoring consistently above ${escapeHtml(cert.passMarkDisplay)}.
        </p>

        <div class="actions">
          <a class="btn-primary" href="${appDeepLink}">Launch ${escapeHtml(cert.code)} Practice &amp; Timed Exam</a>
          <a class="btn-secondary" href="${preMockLink}">Take 10-Question Pre-Mock</a>
          ${getMatchingLabs([cert.id])
            .map(
              (lab) =>
                `<a class="btn-secondary" href="${SITE_URL}/labs/${lab.slug}/">Try ${escapeHtml(lab.label)} →</a>`
            )
            .join('\n          ')}
        </div>
      </article>
      ${sampleHtml}
      <section class="card">
        <h2>Explore Related Certification Tracks &amp; Guides</h2>
        <div class="related-grid">
          ${relatedCerts
            .map(
              (rel) =>
                `<a class="related-link" href="${SITE_URL}/exams/${encodeURIComponent(rel.id)}/">${escapeHtml(rel.code)} · ${escapeHtml(rel.title)}</a>`
            )
            .join('\n          ')}
          ${getCompareLinksForCert(cert.id)
            .map(
              (cl) =>
                `<a class="related-link" href="${SITE_URL}/compare/${cl.slug}/">${escapeHtml(cl.label)}</a>`
            )
            .join('\n          ')}
          ${getMatchingLabs([cert.id])
            .map(
              (lab) =>
                `<a class="related-link" href="${SITE_URL}/labs/${lab.slug}/">Interactive Lab: ${escapeHtml(lab.label)}</a>`
            )
            .join('\n          ')}
        </div>
        <p style="margin-top: 14px; font-size: 13px; color: #475569;">Last verified: ${escapeHtml(lastmod)} · <a href="${SITE_URL}/methodology/" style="color:#047857;font-weight:600;">How these questions are built &amp; audited</a> · Spot an objective change? Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
      </section>
  `;

  const html = renderStaticShell({
    title,
    description,
    canonicalUrl,
    extraHead: `    <script type="application/ld+json">${JSON.stringify(courseSchema)}</script>\n    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n`,
    mainHtml,
  });

  const certDir = path.join(examsOutDir, cert.id);
  fs.mkdirSync(certDir, { recursive: true });
  fs.writeFileSync(path.join(certDir, 'index.html'), html, 'utf-8');
}

// 2. Generate static policy pages (/about/, /privacy/, /terms/, /contact/) for crawlers & AdSense verification
const policyPages = [
  {
    slug: 'about',
    title: `About ${BRAND_NAME} | Independent Cloud, AI & Security Exam Prep`,
    description: `Learn about ${BRAND_NAME} (aimockcerts.com), our ${catalog.length} certification exam tracks, editorial review workflow, and independent educational mission.`,
    mainHtml: `
      <article class="card">
        <h1>About ${BRAND_NAME}</h1>
        <p>
          <strong>${BRAND_NAME}</strong> (<a href="${SITE_URL}/">${SITE_URL}</a>) is an independent certification preparation platform built for cloud engineers,
          AI developers, solutions architects, DevSecOps practitioners, and technical leaders preparing for industry-recognized exams.
        </p>
        <h2>What We Provide</h2>
        <ul>
          <li><strong>Blueprint-Weighted Timed Mock Exams:</strong> Realistic full-length simulations weighted proportionally to official vendor exam domains—complete with <strong>Strike-Out Elimination</strong> (desktop right-click + mobile <code>×</code> toggle) and a <strong>Live Pacing Coach</strong> showing per-question target pace.</li>
          <li><strong>Scenario Practice Mode, Traps &amp; Official Docs Links:</strong> Instant explanations covering why the right architecture works, why each of the three distractors fails, common exam-day traps, and direct <strong>Official Vendor Docs Reference</strong> links.</li>
          <li><strong>Spaced-Repetition Mistake Vault:</strong> Missed questions are automatically saved locally and resurfaced on a <strong>1-day / 3-day / 7-day</strong> spaced-repetition schedule until mastered.</li>
          <li><strong>Interactive CLI Labs &amp; Cheat Sheets:</strong> Browser-side simulated <a href="${SITE_URL}/labs/">Interactive CLI Labs</a> (<code>kubectl</code>, <code>aws</code>, <code>gcloud</code>) plus <a href="${SITE_URL}/cheatsheets/">clickable CLI/config cheat sheets &amp; interview scenarios</a>.</li>
          <li><strong>Interactive Study Postcards, Cram Sheets &amp; Study Plans:</strong> 530+ high-yield flashcards, 60-second exam-day cheat sheets, <strong>Printable 1-Page Cram Sheets</strong> (<code>@media print</code>), and 7/14/30-Day Study Plans with <strong><code>.ics</code> calendar export</strong>.</li>
          <li><strong>10-Question Pre-Mock, ROI Calculator &amp; Readiness Badges:</strong> Fast login-free diagnostic quizzes, an <a href="${SITE_URL}/compare/">Exam ROI &amp; Retake Cost Calculator</a>, and embeddable GitHub README Readiness Badges (<code>/api/badge.svg</code>).</li>
        </ul>
        <h2>Editorial &amp; Accuracy Audit</h2>
        <p>
          Every certification bank on ${BRAND_NAME} is <strong>blueprint-stratified</strong> to match official domain weights and
          undergoes <strong>blind answer-key verification</strong> (solving sampled scenario questions independently without access to
          answer keys to catch ambiguous stems or outdated vendor terminology), alongside automated option-length parity,
          ~25% A/B/C/D answer-balance checks, and active refinement from candidate feedback.
        </p>
        <h2>${catalog.length} Supported Certification Tracks</h2>
        <p>
          Our library spans 26,500+ original scenario questions across ${ECOSYSTEMS.length} ecosystems: Anthropic Claude, Salesforce, Amazon Web Services (AWS),
          Microsoft Azure, Google Cloud (GCP), Oracle Cloud Infrastructure (OCI), PMI (PMP &amp; PMI-CPMAI), Databricks, GitHub, CompTIA, CNCF (CKA), ISC2 (CISSP), Cisco (CCNA), and ISACA (CISA &amp; CISM).
        </p>
        <h2>Independence &amp; Trademark Disclaimer</h2>
        <p>
          ${BRAND_NAME} is an independent educational study platform and is not affiliated with, endorsed by, or sponsored by Anthropic, Salesforce, Amazon Web Services,
          Databricks, Google, Microsoft, Oracle, PMI, GitHub, CompTIA, CNCF, ISC2, Cisco, or ISACA. All certification titles, exam codes, and trademarks belong to their respective owners.
        </p>
        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/">Browse All ${catalog.length} Certifications</a>
          <a class="btn-secondary" href="${SITE_URL}/methodology/">Our Methodology</a>
          <a class="btn-secondary" href="${SITE_URL}/changelog/">Syllabus Changelog</a>
          <a class="btn-secondary" href="${SITE_URL}/contact/">Contact Editorial Team</a>
        </div>
        ${renderMaintainerCard()}
      </article>
    `,
  },
  {
    slug: 'disclaimer',
    title: `Disclaimer | ${BRAND_NAME}`,
    description: `Independent educational disclaimer and trademark notice for ${BRAND_NAME} (aimockcerts.com).`,
    mainHtml: `
      <article class="card">
        <h1>Disclaimer &amp; Trademark Notice</h1>
        <p><strong>${BRAND_NAME}</strong> (<a href="${SITE_URL}/">${SITE_URL}</a>) is an independent educational study platform and is <strong>not affiliated with, endorsed by, or sponsored by</strong> Anthropic, Amazon Web Services (AWS), Microsoft, Google, Salesforce, Oracle, PMI, CompTIA, Databricks, GitHub, CNCF, ISC2, Cisco, or ISACA.</p>
        <p>All certification titles, exam codes, and trademarks belong to their respective owners. All practice questions are original scenario-based simulations designed to align with official 2026 exam blueprints.</p>
      </article>
    `,
  },
  {
    slug: 'privacy-policy',
    title: `Privacy Policy | ${BRAND_NAME}`,
    description: `Privacy Policy, Google AdSense cookie disclosure, GDPR/CCPA/DPDP rights, and opt-out links for ${BRAND_NAME}.`,
    mainHtml: `
      <article class="card">
        <h1>Privacy Policy</h1>
        <p><strong>${BRAND_NAME}</strong> (<a href="${SITE_URL}/">${SITE_URL}</a>) respects your privacy. This policy explains how we handle data, cookies, and third-party advertising.</p>
        <h2>1. Google AdSense &amp; Cookies</h2>
        <p>We use Google AdSense to display ads. Third-party vendors, including Google, use cookies (including the DoubleClick DART cookie) to serve ads based on your prior visits to this site or other websites. You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" rel="noopener noreferrer">Google Ads Settings</a>.</p>
        <h2>2. Local Storage &amp; Telemetry</h2>
        <p>Your quiz progress, bookmarks, and daily puzzle streaks are stored locally in your browser via <code>localStorage</code>. We do not sell personal information.</p>
        <h2>3. Your Rights (GDPR / CCPA / DPDP)</h2>
        <p>You may clear your browser storage at any time or contact <a href="mailto:admin@aimockcerts.com">admin@aimockcerts.com</a> for any privacy inquiries.</p>
      </article>
    `,
  },
  {
    slug: 'privacy',
    title: `Privacy Policy | ${BRAND_NAME}`,
    description: `Privacy Policy for ${BRAND_NAME} (aimockcerts.com), covering analytics, Supabase progress syncing, Google AdSense cookies, GDPR/CCPA rights, and data deletion.`,
    mainHtml: `
      <article class="card">
        <h1>Privacy Policy</h1>
        <p><strong>Effective Date:</strong> December 2026 · <strong>Domain:</strong> ${SITE_URL} · <strong>Contact:</strong> <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>

        <h2>1. Information We Collect</h2>
        <p>
          You can browse certification blueprints, take 10-question pre-mock tests, and review study guides on ${BRAND_NAME} without creating an account.
          If you choose to sign in via Google OAuth or email authentication (powered by Supabase), we store your basic account identifier, optional study goal settings,
          practice accuracy history, bookmarked scenarios, and community forum/testimonial posts you submit so progress syncs across devices.
        </p>

        <h2>2. Local Storage &amp; Browser Preferences</h2>
        <p>
          We use browser <code>localStorage</code> to save UI preferences (such as dark/light canvas theme and font size), local diagnostic progress,
          and certificate request votes. You can clear these entries anytime through your browser settings.
        </p>

        <h2>3. Google AdSense, Cookies &amp; Third-Party Advertising</h2>
        <p>
          To keep core practice question banks and study postcards freely accessible, ${BRAND_NAME} uses or may display Google AdSense advertisements.
          Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to ${SITE_URL} or other websites on the Internet.
        </p>
        <ul>
          <li>Google's use of advertising cookies enables it and its partners to serve ads to visitors based on their visits to this site and/or other sites on the Internet.</li>
          <li>Users may opt out of personalized advertising by visiting <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google My Ad Center / Ads Settings</a>.</li>
          <li>Alternatively, you can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.</li>
        </ul>

        <h2>4. Data Sharing, Retention &amp; Deletion Rights (GDPR / CCPA)</h2>
        <p>
          We do not sell personal information to third parties. Depending on your jurisdiction (including the EEA, UK, and California), you have the right
          to request access to, correction of, or deletion of personal data stored by your account. You can reset exam study history directly inside your Profile tab
          or request full account deletion by emailing <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.
        </p>

        <h2>5. Optional Study Update Emails &amp; Unsubscribe</h2>
        <p>
          If you explicitly opt in during account registration or inside your Profile settings, ${BRAND_NAME} may send occasional educational emails when new study cards, 1-minute cheat sheets, blueprint updates, or newly requested certifications go live.
          You can withdraw consent and unsubscribe anytime by unchecking the option in your Profile settings, clicking the unsubscribe link in any update email, or writing to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.
        </p>

        <h2>6. Children&apos;s Privacy</h2>
        <p>
          ${BRAND_NAME} is intended for adult professionals and students aged 13 and older preparing for technical certifications and does not knowingly collect personal information from children under 13.
        </p>
      </article>
    `,
  },
  {
    slug: 'terms',
    title: `Terms of Use | ${BRAND_NAME}`,
    description: `Terms of Use and academic integrity guidelines for ${BRAND_NAME} (aimockcerts.com).`,
    mainHtml: `
      <article class="card">
        <h1>Terms of Use</h1>
        <p>By accessing or using <strong>${BRAND_NAME}</strong> (<a href="${SITE_URL}/">${SITE_URL}</a>), you agree to these Terms of Use.</p>

        <h2>1. Original Educational Content</h2>
        <p>
          All practice questions, explanations, domain weightage summaries, scaled score estimates, and study postcards published on ${BRAND_NAME}
          are original educational materials designed to help candidates learn real-world cloud, AI, and security architecture concepts aligned with public exam guides.
        </p>

        <h2>2. Strictly No Live Exam Dumps</h2>
        <p>
          ${BRAND_NAME} strictly prohibits proprietary or NDA-protected live exam questions ("exam dumps"). Practice scores and readiness ratings are
          self-assessment benchmarks and do not guarantee a passing score on official vendor examinations.
        </p>

        <h2>3. Acceptable Use</h2>
        <p>
          You agree not to run automated scrapers against our question banks, redistribute question JSON datasets commercially, spam certificate requests,
          or post misleading, abusive, or copyrighted material in community forum discussions.
        </p>

        <h2>4. Limitation of Liability &amp; Updates</h2>
        <p>
          Vendor certification blueprints evolve over time. While we regularly audit domain weights and technical explanations, content is provided "as is"
          without warranty of any kind. Please report outdated exam details to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.
        </p>
      </article>
    `,
  },
  {
    slug: 'contact',
    title: `Contact & Blueprint Corrections | ${BRAND_NAME}`,
    description: `Contact ${BRAND_NAME} (admin@aimockcerts.com) for exam blueprint corrections, question explanations, account support, or new certification requests.`,
    mainHtml: `
      <article class="card">
        <h1>Contact &amp; Blueprint Corrections</h1>
        <p>
          We actively maintain accuracy across all ${catalog.length} certification tracks. If an official vendor updates exam objectives, domain weights, or service behaviors,
          or if you need assistance with your account, reach out anytime.
        </p>

        <h2>Direct Support &amp; Editorial Contact</h2>
        <ul>
          <li><strong>Email:</strong> <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></li>
          <li><strong>Website:</strong> <a href="${SITE_URL}/">${SITE_URL}</a></li>
        </ul>

        <h2>Reporting a Question Fix or Blueprint Change</h2>
        <p>
          When reporting a question clarification or syllabus update, please include the exam code (e.g., <code>CCDV-F</code>, <code>SAA-C03</code>, <code>GCP-ACE</code>),
          question ID if visible, and a brief note describing the expected technical behavior or updated exam guide section.
        </p>

        <h2>Requesting a New Certification</h2>
        <p>
          Looking for an exam we do not cover yet? Use the <strong>Request Certificate</strong> tool on our home page to submit the exam code and upvote community requests.
        </p>

        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/">Return to ${BRAND_NAME}</a>
          <a class="btn-secondary" href="mailto:${CONTACT_EMAIL}">Email ${CONTACT_EMAIL}</a>
        </div>
      </article>
    `,
  },
  {
    slug: 'methodology',
    title: `Methodology, Quality Standards & Honest Scope | ${BRAND_NAME}`,
    description: `How ${BRAND_NAME} builds and audits ${catalog.length} free certification mock exams across ${ECOSYSTEMS.length} ecosystems—psychometric anti-guessing rules, distractor rationales, weekly syllabus audits, and honest scope.`,
    extraHead: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is AI Mock Certs completely free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Yes. Every certification track on ${BRAND_NAME} (aimockcerts.com) is 100% free with zero paywall—including Practice Mode, timed mock exams, diagnostic tests, flashcards, interactive CLI cheat sheets, and interview scenarios.`,
          },
        },
        {
          '@type': 'Question',
          name: 'How many questions are included in each certification exam track?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Each of our ${catalog.length} certification tracks across ${ECOSYSTEMS.length} ecosystems includes approximately 500 blueprint-weighted practice questions, paired with a 10-question baseline diagnostic, concept flashcards, and interactive CLI/config cheat sheets.`,
          },
        },
        {
          '@type': 'Question',
          name: 'How are questions kept realistic and resistant to AI pattern-guessing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Automated psychometric checks enforce equal option lengths across all four choices (A, B, C, D) and a balanced ~25% answer-key distribution so candidates cannot rely on LLM-style clues such as picking the longest option. Every question also includes step-by-step explanations for the correct answer and why each of the three distractors fails.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does AI Mock Certs include video courses or live cloud sandboxes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. To stay 100% free with zero paywall, aimockcerts.com does not sell full video courses or host live browser cloud sandboxes/labs. It focuses strictly on rapid scenario-based exam drills, psychometric anti-guessing checks, interactive CLI cheat sheets, and interview prep—designed to pair cleanly with free vendor hands-on tiers such as AWS Free Tier, Azure Free Account, or local kind/minikube clusters for CKA.',
          },
        },
        {
          '@type': 'Question',
          name: 'How often are exam syllabuses and questions updated?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We run automated weekly quality and syllabus staleness audits to prune outdated terminology and align blueprints rapidly—including same-month updates like the December 7, 2026 Anthropic Claude syllabus blueprint changes. Changes are documented on our public changelog.',
          },
        },
      ],
    })}</script>`,
    mainHtml: `
      <article class="card">
        <span class="badge">Last Updated: December 2026</span>
        <h1>Methodology, Quality Standards &amp; Honest Scope</h1>
        <p>
          <strong>${BRAND_NAME}</strong> (<a href="${SITE_URL}/">${SITE_URL}</a>) is built to be transparent about how our practice questions,
          cheat sheets, and readiness benchmarks are engineered, audited, and scoped.
        </p>

        <h2>Question Bank Scale</h2>
        <ul>
          <li><strong>${catalog.length} certification tracks across ${ECOSYSTEMS.length} ecosystems</strong> (including Anthropic Claude, AWS, Microsoft Azure, Google Cloud, Salesforce, Oracle OCI, PMI, CompTIA, Databricks, GitHub, CNCF, ISC2, Cisco, and ISACA).</li>
          <li><strong>~500 blueprint-weighted practice questions per track</strong>, plus 10-question baseline diagnostic tests, study postcards/flashcards, interactive CLI/config cheat sheets, and real-world interview prep scenarios.</li>
        </ul>

        <h2>Anti-Guessing Psychometric Rules</h2>
        <ul>
          <li><strong>Equal option lengths</strong> across all four choices (<code>A</code>, <code>B</code>, <code>C</code>, <code>D</code>) to prevent length-bias cues common in LLM-generated quizzes (such as the longest option always being correct).</li>
          <li><strong>Balanced answer-key distribution</strong> (~25% per letter) checked programmatically on every bank to eliminate positional pattern guessing.</li>
        </ul>

        <h2>Full Distractor Rationales</h2>
        <ul>
          <li>Every question includes a step-by-step explanation for <strong>why the correct answer works</strong> under the official exam blueprint.</li>
          <li>Each item also explains <strong>why each of the three incorrect options fails</strong>, turning wrong guesses into targeted architecture lessons.</li>
        </ul>

        <h2>Weekly Syllabus &amp; Staleness Audits</h2>
        <ul>
          <li>Automated weekly quality and syllabus audits check for outdated product names, deprecated flags, schema integrity, and answer-key balance.</li>
          <li>Rapid vendor updates—such as the <strong>December 7, 2026 Anthropic Claude syllabus blueprint changes</strong>—are reflected directly in the affected banks, guides, and <a href="${SITE_URL}/changelog/">public changelog</a>.</li>
        </ul>

        <h2>What AI Mock Certs Is Not (Honest Scope)</h2>
        <ul>
          <li><code>aimockcerts.com</code> <strong>does not sell full video courses or host live browser cloud sandboxes/labs</strong>.</li>
          <li>To stay 100% free with zero paywall, the platform focuses purely on rapid scenario-based exam drills, psychometric anti-guessing checks, interactive CLI cheat sheets, and interview prep—plus lightweight <strong>client-side simulated <a href="${SITE_URL}/labs/">Interactive CLI Labs</a></strong> (<code>kubectl</code>, <code>aws</code>, <code>gcloud</code>) that run entirely in the browser with zero backend cost.</li>
          <li>For real cloud consoles, it is designed to pair cleanly with free vendor hands-on tiers—such as <strong>AWS Free Tier</strong>, <strong>Azure Free Account</strong>, or local <strong><code>kind</code> / <code>minikube</code></strong> clusters for CKA.</li>
        </ul>

        <h2>Exam-Day Realism &amp; Active Recall Tools</h2>
        <ul>
          <li><strong>Strike-Out Elimination &amp; Live Pacing Coach:</strong> Right-click (desktop) or tap <code>×</code> (mobile) to cross out eliminated distractors while tracking your live per-question target pace during timed simulations.</li>
          <li><strong>Spaced-Repetition Mistake Vault:</strong> Missed questions are automatically resurfaced locally on a <strong>1-day / 3-day / 7-day</strong> schedule until answered correctly twice.</li>
          <li><strong>Official Vendor Docs References &amp; Cram Sheets:</strong> Quiz explanations link straight to official vendor docs, paired with <strong>Printable 1-Page Cram Sheets</strong> (<code>@media print</code>), 7-day <code>.ics</code> study plans, an <a href="${SITE_URL}/compare/">Exam ROI Calculator</a>, and embeddable GitHub README Readiness Badges (<code>/api/badge.svg</code>).</li>
        </ul>

        <h2>Community Calibration (Growing Signal)</h2>
        <ul>
          <li>Because the platform is open-access and recently launched, score benchmarks are built organically through user readiness badges and optional anonymous pass/fail check-ins rather than legacy paid-user pools.</li>
        </ul>
        <div id="calibration-pulse-summary" style="display:none;margin:10px 0 18px;padding:10px 14px;border:1px solid #d1fae5;border-radius:10px;background:#ecfdf5;color:#065f46;font-size:13px;font-weight:600;"></div>
        <script>
          (function () {
            fetch('/api/calibration')
              .then(function (r) { return r.ok ? r.json() : null; })
              .then(function (d) {
                if (!d || typeof d.total !== 'number' || d.total < (d.minDisplayThreshold || 5)) return;
                var el = document.getElementById('calibration-pulse-summary');
                if (!el) return;
                el.textContent = 'Community calibration is growing — ' + d.total + ' anonymous check-ins logged.';
                el.style.display = 'block';
              })
              .catch(function () {});
          })();
        </script>

        <h2>Frequently Asked Questions</h2>
        <div style="display: grid; gap: 14px; margin-top: 12px;">
          <div>
            <h3>Is AI Mock Certs completely free?</h3>
            <p>Yes. Every certification track on ${BRAND_NAME} (aimockcerts.com) is 100% free with zero paywall—including Practice Mode, timed mock exams, diagnostic tests, flashcards, interactive CLI cheat sheets, and interview scenarios.</p>
          </div>
          <div>
            <h3>How many questions are included in each certification exam track?</h3>
            <p>Each of our ${catalog.length} certification tracks across ${ECOSYSTEMS.length} ecosystems includes approximately 500 blueprint-weighted practice questions, paired with a 10-question baseline diagnostic, concept flashcards, and interactive CLI/config cheat sheets.</p>
          </div>
          <div>
            <h3>How are questions kept realistic and resistant to AI pattern-guessing?</h3>
            <p>Automated psychometric checks enforce equal option lengths across all four choices (A, B, C, D) and a balanced ~25% answer-key distribution so candidates cannot rely on LLM-style clues such as picking the longest option. Every question also includes step-by-step explanations for the correct answer and why each of the three distractors fails.</p>
          </div>
          <div>
            <h3>Does AI Mock Certs include video courses or live cloud sandboxes?</h3>
            <p>No. To stay 100% free with zero paywall, aimockcerts.com does not sell full video courses or host live browser cloud sandboxes/labs. It focuses strictly on rapid scenario-based exam drills, psychometric anti-guessing checks, interactive CLI cheat sheets, and interview prep—designed to pair cleanly with free vendor hands-on tiers such as AWS Free Tier, Azure Free Account, or local kind/minikube clusters for CKA.</p>
          </div>
          <div>
            <h3>How often are exam syllabuses and questions updated?</h3>
            <p>We run automated weekly quality and syllabus staleness audits to prune outdated terminology and align blueprints rapidly—including same-month updates like the December 7, 2026 Anthropic Claude syllabus blueprint changes. Changes are documented on our public changelog.</p>
          </div>
        </div>

        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/">Browse All ${catalog.length} Certifications</a>
          <a class="btn-secondary" href="${SITE_URL}/changelog/">View Syllabus Changelog</a>
          <a class="btn-secondary" href="${SITE_URL}/about/">About ${BRAND_NAME}</a>
        </div>
        ${renderMaintainerCard()}
      </article>
    `,
  },
  {
    slug: 'changelog',
    title: `Public Syllabus & Audit Log (Changelog) | ${BRAND_NAME}`,
    description: `Chronological syllabus updates, question bank audits, and new feature releases across all ${catalog.length} certification tracks on ${BRAND_NAME}.`,
    mainHtml: `
      <article class="card">
        <span class="badge">Last Updated: December 2026</span>
        <h1>Public Syllabus &amp; Audit Log</h1>
        <p>
          A chronological log of blueprint updates, psychometric audits, and feature releases on
          <strong>${BRAND_NAME}</strong> (<a href="${SITE_URL}/">${SITE_URL}</a>). See our
          <a href="${SITE_URL}/methodology/">Methodology &amp; Quality Standards</a> for how every bank is audited.
        </p>

        <h2>December 2026 — Catalog Expansion &amp; SEO Architecture</h2>
        <ul>
          <li>Expanded the catalog to <strong>${catalog.length} certification tracks across ${ECOSYSTEMS.length} ecosystems</strong> (including Tier 1 &amp; Tier 2 Azure tracks, CKA, CISSP, AWS MLS-C01, Cisco CCNA, ISACA CISA, and ISACA CISM), each with ~500 blueprint-weighted practice scenarios, 10-topic study guides, 1-minute cheat sheets, interactive CLI/config cards, and interview scenarios.</li>
          <li>Published <strong>21 side-by-side comparison guides</strong> plus the <code>/compare/</code> index (22 compare pages total) with structured <code>FAQPage</code> schema and direct links to matching mock exams and cheat sheets.</li>
          <li>Prerendered static SEO HTML pages across all routes (<code>/exams/*</code>, <code>/ecosystems/*</code>, <code>/cheatsheets/*</code>, <code>/guides/*</code>, <code>/compare/*</code>, <code>/methodology/</code>, and <code>/changelog/</code>) and updated <code>sitemap.xml</code> and <code>llms.txt</code>.</li>
          <li>Fixed shared mobile horizontal clipping across Study Guides and Comparison tables (375px–390px viewports) with dedicated <code>overflow-x-auto</code> scroll wrappers and <code>min-w-0</code> flex/grid guards.</li>
          <li>Launched <strong><a href="${SITE_URL}/labs/">Interactive CLI Labs</a> (<code>/labs/</code>)</strong> — 100% client-side simulated terminal labs for CKA (<code>kubectl</code>), AWS S3 (<code>aws</code>), and GCP IAM (<code>gcloud</code>) with flag-order-independent validation, live checklists, hints, and mobile quick-insert chips.</li>
        </ul>

        <h2>December 2026 — Claude Blueprint Sync &amp; Exam-Day Utilities</h2>
        <ul>
          <li>Updated <strong>Anthropic Claude</strong> certification tracks for the <strong>December 7, 2026 blueprint</strong> (including CCDV-F pacing and scenario alignment notes).</li>
          <li>Launched <strong>Strike-Out Elimination</strong> (desktop right-click + mobile <code>×</code> toggle) to cross out eliminated distractors during timed exams.</li>
          <li>Added the <strong>Live Pacing Coach</strong> showing per-question target pace during timed mock simulations.</li>
          <li>Shipped the <strong>Spaced-Repetition Mistake Vault</strong> (1-day / 3-day / 7-day weak-spot resurfacing stored in <code>localStorage</code>).</li>
          <li>Added the <strong>Exam ROI Calculator</strong>, <strong>Printable 1-Page Cram Sheets</strong> (<code>@media print</code>), and embeddable <strong>GitHub README Readiness Badges</strong> (<code>/api/badge.svg</code>).</li>
        </ul>

        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/">Browse All ${catalog.length} Certifications</a>
          <a class="btn-secondary" href="${SITE_URL}/methodology/">Read Our Methodology</a>
          <a class="btn-secondary" href="${SITE_URL}/contact/">Report a Blueprint Update</a>
        </div>
      </article>
    `,
  },
  {
    slug: 'faq',
    title: `Frequently Asked Questions (FAQ) | ${BRAND_NAME}`,
    description: `Answers to common questions about ${BRAND_NAME}—100% free ${catalog.length} certification mock exams, anti-guessing parity, Interactive CLI Labs, Dec 2026 updates, and study tools.`,
    extraHead: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is AI Mock Certs completely free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Yes. Every certification track on ${BRAND_NAME} (aimockcerts.com) is 100% free with zero paywall—including Practice Mode, timed mock exams, diagnostic tests, flashcards, Interactive CLI Labs, cheat sheets, and interview scenarios.`,
          },
        },
        {
          '@type': 'Question',
          name: 'How many questions are included in each certification exam track?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Each of our ${catalog.length} certification tracks across ${ECOSYSTEMS.length} ecosystems includes approximately 500 blueprint-weighted practice questions, paired with a 10-question baseline diagnostic, concept flashcards, and interactive CLI/config cheat sheets.`,
          },
        },
        {
          '@type': 'Question',
          name: 'How are questions kept realistic and resistant to AI pattern-guessing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Automated psychometric checks enforce equal option lengths across all four choices (A, B, C, D) and a balanced ~25% answer-key distribution so candidates cannot rely on LLM-style clues such as picking the longest option. Every question also includes explanations for why each of the three distractors fails.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does AI Mock Certs include video courses or live cloud sandboxes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No paid video courses or hosted live cloud consoles. Instead, aimockcerts.com offers lightweight client-side simulated Interactive CLI Labs (/labs/) for kubectl, aws, and gcloud—designed to pair cleanly with free vendor hands-on tiers like AWS Free Tier, Azure Free Account, or local kind/minikube clusters.',
          },
        },
        {
          '@type': 'Question',
          name: 'How often are exam syllabuses and questions updated?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'All tracks are synced with December 2026 updates and audited weekly for staleness—including rapid updates like the December 7, 2026 Anthropic Claude syllabus blueprint changes. Every update is logged on our public changelog.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need to create an account to practice?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No account is required to browse blueprints, take the 10-question baseline diagnostic, flip flashcards, use Interactive CLI Labs, or read cheat sheets. Optional sign-in syncs your quiz history and Mistake Vault progress across devices.',
          },
        },
        {
          '@type': 'Question',
          name: 'What exam-day tools and study utilities are included?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Every track includes Strike-Out option elimination (desktop right-click and mobile × toggle), a Live Pacing Coach for timed mocks, a Spaced-Repetition Mistake Vault (1d/3d/7d intervals), Printable 1-Page Cram Sheets, 7-day .ics calendar study plans, Official Vendor Docs links, an Exam ROI Calculator (/compare/), and embeddable GitHub README Readiness Badges (/api/badge.svg).',
          },
        },
      ],
    })}</script>`,
    mainHtml: `
      <article class="card">
        <span class="badge">Last Updated: December 2026</span>
        <h1>Frequently Asked Questions</h1>
        <p>
          Everything you need to know about practicing on <strong>${BRAND_NAME}</strong> (<a href="${SITE_URL}/">${SITE_URL}</a>).
          For deeper details on our psychometric rules and audits, see our <a href="${SITE_URL}/methodology/">Methodology</a> and <a href="${SITE_URL}/changelog/">Changelog</a>.
        </p>

        <div style="display: grid; gap: 16px; margin-top: 16px;">
          <div>
            <h2>Is AI Mock Certs completely free?</h2>
            <p>Yes. Every certification track on ${BRAND_NAME} (aimockcerts.com) is 100% free with zero paywall—including Practice Mode, timed mock exams, diagnostic tests, flashcards, Interactive CLI Labs, cheat sheets, and interview scenarios.</p>
          </div>
          <div>
            <h2>How many questions are included in each certification exam track?</h2>
            <p>Each of our ${catalog.length} certification tracks across ${ECOSYSTEMS.length} ecosystems includes approximately 500 blueprint-weighted practice questions, paired with a 10-question baseline diagnostic, concept flashcards, and interactive CLI/config cheat sheets.</p>
          </div>
          <div>
            <h2>How are questions kept realistic and resistant to AI pattern-guessing?</h2>
            <p>Automated psychometric checks enforce equal option lengths across all four choices (A, B, C, D) and a balanced ~25% answer-key distribution so candidates cannot rely on LLM-style clues such as picking the longest option. Every question also includes explanations for why each of the three distractors fails.</p>
          </div>
          <div>
            <h2>Does AI Mock Certs include video courses or live cloud sandboxes?</h2>
            <p>No paid video courses or hosted live cloud consoles. Instead, aimockcerts.com offers lightweight client-side simulated <a href="${SITE_URL}/labs/">Interactive CLI Labs</a> for <code>kubectl</code>, <code>aws</code>, and <code>gcloud</code>—designed to pair cleanly with free vendor hands-on tiers like AWS Free Tier, Azure Free Account, or local <code>kind</code>/<code>minikube</code> clusters.</p>
          </div>
          <div>
            <h2>How often are exam syllabuses and questions updated?</h2>
            <p>All tracks are synced with December 2026 updates and audited weekly for staleness—including rapid updates like the December 7, 2026 Anthropic Claude syllabus blueprint changes. Every update is logged on our <a href="${SITE_URL}/changelog/">public changelog</a>.</p>
          </div>
          <div>
            <h2>Do I need to create an account to practice?</h2>
            <p>No account is required to browse blueprints, take the 10-question baseline diagnostic, flip flashcards, use Interactive CLI Labs, or read cheat sheets. Optional sign-in syncs your quiz history and Mistake Vault progress across devices.</p>
          </div>
          <div>
            <h2>What exam-day tools and study utilities are included?</h2>
            <p>Every track includes <strong>Strike-Out option elimination</strong> (desktop right-click and mobile <code>×</code> toggle), a <strong>Live Pacing Coach</strong> for timed mocks, a <strong>Spaced-Repetition Mistake Vault</strong> (1d/3d/7d intervals), <strong>Printable 1-Page Cram Sheets</strong>, 7-day <code>.ics</code> calendar study plans, <strong>Official Vendor Docs</strong> links, an <a href="${SITE_URL}/compare/">Exam ROI Calculator</a>, and embeddable GitHub README Readiness Badges (<code>/api/badge.svg</code>).</p>
          </div>
        </div>

        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/">Browse All ${catalog.length} Certifications</a>
          <a class="btn-secondary" href="${SITE_URL}/labs/">Try CLI Labs</a>
          <a class="btn-secondary" href="${SITE_URL}/methodology/">Read Methodology</a>
        </div>
      </article>
    `,
  },
];

for (const page of policyPages) {
  const canonicalUrl = `${SITE_URL}/${page.slug}/`;
  const html = renderStaticShell({
    title: page.title,
    description: page.description,
    canonicalUrl,
    extraHead: page.extraHead || '',
    mainHtml: page.mainHtml,
  });
  const outDir = path.join(publicDir, page.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
}

// 2b. Generate flagship informational AEO/GEO guide page (/guides/ai-certification-mock-exams/)
const guideSlug = 'guides/ai-certification-mock-exams';
const guideUrl = `${SITE_URL}/${guideSlug}/`;
const totalStudyCards = STUDY_DECKS.reduce((sum, d) => sum + (d.topics?.length || 0), 0);
const guideCatalogRows = catalog
  .map(
    (c) =>
      `<tr><td><a href="${SITE_URL}/exams/${encodeURIComponent(c.id)}/"><strong>${escapeHtml(c.code)}</strong></a></td><td>${escapeHtml(c.provider)}</td><td>${escapeHtml(c.title)}</td><td>${escapeHtml(c.examQuestionCount)} Qs · ${escapeHtml(c.durationMinutes)} mins</td><td>${escapeHtml(c.passMarkDisplay)}</td></tr>`
  )
  .join('\n          ');

const guideArticleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'AI & Cloud Certification Mock Exams Platform Guide (2026)',
  description: `How AI Mock Certs provides free blueprint-weighted mock exams, distractor rationales, ${totalStudyCards} study flashcards, and 60-second cheat sheets across ${catalog.length} AI, Cloud, Data & Security tracks.`,
  dateModified: latestSiteDate,
  author: AUTHOR_PERSON_SCHEMA,
  publisher: { '@type': 'Organization', name: BRAND_NAME, url: SITE_URL },
  mainEntityOfPage: guideUrl,
};

const guideFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What makes AI Mock Certs different from generic AI-generated quiz sites?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `Every ${BRAND_NAME} exam bank contains ~500 scenarios distributed proportionally to official vendor domain weightings, includes explanations for every incorrect option, and passes automated option-length parity checks so longer options do not give away correct answers.`,
      },
    },
    {
      '@type': 'Question',
      name: 'Which AI certifications can I practice for free on AI Mock Certs?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: `You can practice free for Anthropic Claude (CCAO-F, CCDV-F, CCDV-P, CCAR-F, CCAR-P), Salesforce Agentforce Specialist (SF-AGENT), Databricks Generative AI Engineer Associate (DB-GENAI), AWS Certified AI Practitioner (AIF-C01), GitHub Copilot (GH-300), plus AWS, Azure, Google Cloud, Salesforce Admin, and CompTIA Security+.`,
      },
    },
  ],
};

const guideHtml = renderStaticShell({
  title: `Best Free AI Certification Mock Exams (2026) — 100% Free Practice | AI Mock Certs`,
  description: `Compare and practice top AI certification mock exams for 2026 (Anthropic Claude, AWS AIF-C01, Azure AI-103, GCP GenAI & Databricks). 100% free, no signup required.`,
  canonicalUrl: guideUrl,
  extraHead: `    <script type="application/ld+json">${JSON.stringify(guideArticleSchema)}</script>\n    <script type="application/ld+json">${JSON.stringify(guideFaqSchema)}</script>\n`,
  mainHtml: `
      <article class="card">
        <div class="badge">2026 Platform &amp; Exam Prep Guide</div>
        <h1>Free AI, Cloud &amp; Security Certification Mock Exams (${catalog.length} Tracks)</h1>
        <p>
          <strong>${BRAND_NAME}</strong> (<a href="${SITE_URL}/">${SITE_URL}</a>) provides free, full-length certification mock exams built to official blueprint percentages across
          Anthropic Claude, Salesforce Agentforce, Databricks GenAI, Microsoft Azure, AWS, Google Cloud, GitHub Copilot, and CompTIA Security+.
          Candidates can launch <strong>Practice Mode</strong>, <strong>Timed Exam Simulations</strong>, a <strong>10-Question Pre-Mock</strong>, <strong>${totalStudyCards} Study Flashcards</strong>, and <strong>1-Minute Cheat Sheets</strong> with zero paywalls.
        </p>

        <h2>How ${BRAND_NAME} Audits Question Banks for Real Exam Readiness</h2>
        <ul>
          <li><strong>Strict Official Blueprint Weighting:</strong> Stratified question sampling matches vendor domain percentages across ~500 scenarios per exam.</li>
          <li><strong>Per-Distractor Rationales:</strong> Every explanation shows why the right architecture works and why options A–D fail in production scenarios.</li>
          <li><strong>Option-Length Parity &amp; Answer Balance:</strong> Automated checks enforce ~25% A/B/C/D answer distribution and prevent longest-option test giveaways.</li>
          <li><strong>Web &amp; Offline Android Companion:</strong> Progress syncs optionally via Google OAuth or email on Web and Android.</li>
        </ul>

        <h2>All ${catalog.length} Supported AI, Cloud &amp; Security Mock Exam Tracks</h2>
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Provider</th>
              <th>Certification Title</th>
              <th>Format</th>
              <th>Pass Mark</th>
            </tr>
          </thead>
          <tbody>
            ${guideCatalogRows}
          </tbody>
        </table>

        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/">Explore Interactive Simulator</a>
          <a class="btn-secondary" href="${SITE_URL}/?premock=1">Start Free 10-Q Pre-Mock</a>
        </div>
      </article>
  `,
});

const guideDir = path.join(publicDir, 'guides', 'ai-certification-mock-exams');
fs.mkdirSync(guideDir, { recursive: true });
fs.writeFileSync(path.join(guideDir, 'index.html'), guideHtml, 'utf-8');

// 2c. Generate public/llms.txt for AI crawlers and search overviews
const llmsTxt = [
  `# ${BRAND_NAME} (aimockcerts.com)`,
  ``,
  `> Free, independent certification practice platform offering 26,500+ original scenario-based questions, domain-weighted timed mock exams, per-option distractor explanations, ${totalStudyCards} study flashcards, client-side Interactive CLI Labs, and 60-second exam-day cheat sheets across ${catalog.length} certifications in ${ECOSYSTEMS.length} ecosystems — no paywalls.`,
  ``,
  `## Core Platform Capabilities`,
  `- Free 10-question baseline pre-mock diagnostic without signup`,
  `- Stratified timed mock exams weighted to official vendor blueprint percentages (~500 scenarios per track)`,
  `- Strike-Out option elimination (desktop right-click + mobile × toggle) and Live Pacing Coach during timed exams`,
  `- Practice Mode with immediate answer explanations, wrong-option rationales for all distractors, and Official Vendor Docs links`,
  `- Spaced-Repetition Mistake Vault (1-day / 3-day / 7-day weak-spot resurfacing in localStorage)`,
  `- 100% client-side Interactive CLI Sandbox Labs (/labs/) for kubectl, aws, and gcloud with zero backend cost`,
  `- Interactive CLI/config cheat sheets & real-world interview scenarios (/cheatsheets/)`,
  `- Interactive Study Guides (${totalStudyCards} flashcards, 1-minute cheat sheets, Printable 1-Page Cram Sheets & 7-day .ics study plans)`,
  `- Side-by-side certification comparisons & Exam ROI / Retake Cost Calculator (/compare/)`,
  `- Embeddable GitHub README Readiness Badges (/api/badge.svg)`,
  `- Automated bank quality audits (~25% A/B/C/D answer distribution and option-length parity checks)`,
  `- Web app (${SITE_URL}/) and Android companion APK with live data sync`,
  ``,
  `## Key Pages`,
  `- Home Simulator: ${SITE_URL}/`,
  `- Interactive CLI Sandbox Labs: ${SITE_URL}/labs/`,
  `- 2026 Prep Platform Guide: ${guideUrl}`,
  `- About Editorial Workflow: ${SITE_URL}/about/`,
  `- Frequently Asked Questions (FAQ): ${SITE_URL}/faq/`,
  `- Methodology, Quality Standards & Honest Scope: ${SITE_URL}/methodology/`,
  `- Public Syllabus & Audit Changelog: ${SITE_URL}/changelog/`,
  ``,
  `## Supported Certification Tracks (${catalog.length})`,
  ...catalog.map(
    (c) =>
      `- [${c.code}: ${c.title}](${SITE_URL}/exams/${encodeURIComponent(c.id)}/) — ${c.provider} (${c.examQuestionCount} Qs, ${c.durationMinutes} mins, pass ${c.passMarkDisplay})`
  ),
  ``,
].join('\n');

fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf-8');

// 3. Generate public/ads.txt (live publisher record when VITE_ADSENSE_CLIENT_ID is set; safe commented guide otherwise)
const adsTxtContent = ADSENSE_CLIENT_ID
  ? `google.com, ${ADSENSE_CLIENT_ID.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`
  : `# Google AdSense ads.txt for ${SITE_URL}\n# Set VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX (e.g., in .env.production) and run npm run build to generate your live entry:\n# google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n`;

fs.writeFileSync(path.join(publicDir, 'ads.txt'), adsTxtContent, 'utf-8');

// 3b. Generate /puzzles/ and /compare/ + 16 /compare/<slugA>-vs-<slugB>/ pages
const wrapPage = ({ title, description, canonical, extraHead = '', mainHtml }) => `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${BRAND_NAME}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${SITE_URL}/og-image.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${SITE_URL}/og-image.png" />
${extraHead}  <style>body{font-family:system-ui,-apple-system,sans-serif;background:#f8fafc;color:#0f172a;margin:0;padding:24px;line-height:1.6}.card{max-width:860px;margin:0 auto;background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:28px}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border:1px solid #e2e8f0;padding:10px;text-align:left}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:20px}.btn-primary{background:#064e3b;color:#fff;padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700}.btn-secondary{border:1px solid #064e3b;color:#064e3b;padding:10px 16px;border-radius:10px;text-decoration:none;font-weight:700}</style>
</head>
<body>${mainHtml}</body>
</html>`;
const puzzlesDir = path.join(publicDir, 'puzzles');
fs.mkdirSync(puzzlesDir, { recursive: true });
fs.writeFileSync(
  path.join(puzzlesDir, 'index.html'),
  wrapPage({
    title: `Daily Cloud & AI Puzzles (ArchMatch, TechWend, FlowZip) | ${BRAND_NAME}`,
    description: `Play 60-second daily Cloud, AI, and Security puzzles mapped to ${catalog.length} certification tracks on ${BRAND_NAME}.`,
    canonical: `${SITE_URL}/puzzles/`,
    mainHtml: `
      <article class="card">
        <h1>Today's Cloud &amp; AI Puzzles</h1>
        <p>Sharpen your certification readiness in 60 seconds a day with <strong>ArchMatch</strong> (4x4 grouping), <strong>TechWend</strong> (5-letter term), and <strong>FlowZip</strong> (architecture ordering).</p>
        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/?puzzles=1">Play Today's Puzzles →</a>
          <a class="btn-secondary" href="${SITE_URL}/">Browse All ${catalog.length} Mock Exams</a>
        </div>
      </article>
    `,
  }),
  'utf-8'
);

const certById = new Map(catalog.map((c) => [c.id, c]));
const richBySlug = new Map(RICH_COMPARISONS.map((r) => [r.slug, r]));
const compareUrls = [];
const compareIndexDir = path.join(publicDir, 'compare');
fs.mkdirSync(compareIndexDir, { recursive: true });

const compareCardsByEco = new Map();
function addCompareCard(eco, html) {
  const key = eco || 'Multi-Cloud & Other';
  if (!compareCardsByEco.has(key)) compareCardsByEco.set(key, []);
  compareCardsByEco.get(key).push(html);
}

// 1. Render all RICH_COMPARISONS pages (tables, decision rules, FAQs + FAQPage JSON-LD, exam & cheatsheet CTAs)
for (const rc of RICH_COMPARISONS) {
  const dir = path.join(compareIndexDir, rc.slug);
  fs.mkdirSync(dir, { recursive: true });
  const loc = `${SITE_URL}/compare/${rc.slug}/`;
  compareUrls.push(loc);
  addCompareCard(rc.ecosystem, `<li><a href="/compare/${rc.slug}/">${escapeHtml(rc.heading)}</a></li>`);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: rc.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const rowsHtml = rc.rows
    .map(([k, vA, vB]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(vA)}</td><td>${escapeHtml(vB)}</td></tr>`)
    .join('\n          ');
  const rulesHtml = rc.rules.map((r) => `<li>${escapeHtml(r)}</li>`).join('\n          ');
  const faqsHtml = rc.faqs
    .map((f) => `<details open><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`)
    .join('\n        ');

  const compArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: rc.heading,
    description: rc.description,
    dateModified: latestSiteDate,
    author: AUTHOR_PERSON_SCHEMA,
    publisher: { '@type': 'Organization', name: BRAND_NAME, url: SITE_URL },
    mainEntityOfPage: loc,
  };

  const compHtml = renderStaticShell({
    title: rc.title,
    description: rc.description,
    canonicalUrl: loc,
    extraHead: `    <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>\n    <script type="application/ld+json">${JSON.stringify(compArticleSchema)}</script>\n`,
    mainHtml: `
      <article class="card">
        <span class="meta-badge">2026 Certification Comparison · ${escapeHtml(rc.ecosystem)}</span>
        <h1>${escapeHtml(rc.heading)}</h1>
        ${renderQuickVerdict(rc.slug)}
        <p>${escapeHtml(rc.intro)}</p>

        <h2>Side-by-Side Comparison</h2>
        <div style="width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;">
        <table>
          <thead><tr><th>Metric</th><th>${escapeHtml(rc.rows[0][1])}</th><th>${escapeHtml(rc.rows[0][2])}</th></tr></thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
        </div>

        <h2>Key Decision Rules</h2>
        <ul>
          ${rulesHtml}
        </ul>

        <h2>Frequently Asked Questions</h2>
        ${faqsHtml}

        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/exams/${rc.idA}/">Practice ${escapeHtml(rc.idA.toUpperCase())} Free →</a>
          <a class="btn-secondary" href="${SITE_URL}/cheatsheets/${rc.idA}/">${escapeHtml(rc.idA.toUpperCase())} Cheat Sheet</a>
          ${rc.idB !== rc.idA ? `<a class="btn-primary" href="${SITE_URL}/exams/${rc.idB}/">Practice ${escapeHtml(rc.idB.toUpperCase())} Free →</a>\n          <a class="btn-secondary" href="${SITE_URL}/cheatsheets/${rc.idB}/">${escapeHtml(rc.idB.toUpperCase())} Cheat Sheet</a>` : ''}
          ${getMatchingLabs([rc.idA, rc.idB])
            .map(
              (lab) =>
                `<a class="btn-secondary" href="${SITE_URL}/labs/${lab.slug}/">Try ${escapeHtml(lab.label)} →</a>`
            )
            .join('\n          ')}
        </div>
        ${renderMaintainerCard()}
      </article>
    `,
  });
  fs.writeFileSync(path.join(dir, 'index.html'), compHtml, 'utf-8');
}

// 2. Render remaining standard COMPARE_PAIRS pages
for (const [idA, idB] of COMPARE_PAIRS) {
  const slug = `${idA}-vs-${idB}`;
  if (richBySlug.has(slug)) continue;
  const a = certById.get(idA);
  const b = certById.get(idB);
  if (!a || !b) continue;
  const dir = path.join(compareIndexDir, slug);
  fs.mkdirSync(dir, { recursive: true });
  const loc = `${SITE_URL}/compare/${slug}/`;
  compareUrls.push(loc);
  addCompareCard(a.provider, `<li><a href="/compare/${slug}/">${a.code} vs ${b.code}: ${a.title} vs ${b.title}</a></li>`);

  const stdCompArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${a.code} vs ${b.code}: Which Certification Should You Take?`,
    description: `Side-by-side comparison of ${a.code} vs ${b.code}: exam questions, duration, pass mark, domain weights, and 100% free 500-question mock exams.`,
    dateModified: latestSiteDate,
    author: AUTHOR_PERSON_SCHEMA,
    publisher: { '@type': 'Organization', name: BRAND_NAME, url: SITE_URL },
    mainEntityOfPage: loc,
  };

  const compHtml = renderStaticShell({
    title: `${a.code} vs ${b.code} (2026) — ${a.title} vs ${b.title} + Free Practice | ${BRAND_NAME}`,
    description: `Side-by-side comparison of ${a.code} vs ${b.code}: exam questions, duration, pass mark, domain weights, and 100% free 500-question mock exams.`,
    canonicalUrl: loc,
    extraHead: `    <script type="application/ld+json">${JSON.stringify(stdCompArticleSchema)}</script>\n`,
    mainHtml: `
      <article class="card">
        <h1>${a.code} vs ${b.code}: Which Certification Should You Take?</h1>
        ${renderQuickVerdict(slug)}
        <p>Compare <strong>${a.title} (${a.code})</strong> and <strong>${b.title} (${b.code})</strong> side by side.</p>
        <div style="width:100%;max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;">
        <table>
          <thead><tr><th>Metric</th><th>${a.code}</th><th>${b.code}</th></tr></thead>
          <tbody>
            <tr><td>Provider</td><td>${a.provider}</td><td>${b.provider}</td></tr>
            <tr><td>Exam Questions</td><td>${a.examQuestionCount}</td><td>${b.examQuestionCount}</td></tr>
            <tr><td>Duration</td><td>${a.durationMinutes} mins</td><td>${b.durationMinutes} mins</td></tr>
            <tr><td>Pass Mark</td><td>${a.passMarkDisplay}</td><td>${b.passMarkDisplay}</td></tr>
            <tr><td>Top Domain</td><td>${a.domains?.[0]?.name || ''} (${a.domains?.[0]?.weight || 0}%)</td><td>${b.domains?.[0]?.name || ''} (${b.domains?.[0]?.weight || 0}%)</td></tr>
          </tbody>
        </table>
        </div>
        <div class="actions">
          <a class="btn-primary" href="${SITE_URL}/exams/${a.id}/">Practice ${a.code} Free →</a>
          <a class="btn-secondary" href="${SITE_URL}/cheatsheets/${a.id}/">${a.code} Cheat Sheet</a>
          <a class="btn-primary" href="${SITE_URL}/exams/${b.id}/">Practice ${b.code} Free →</a>
          <a class="btn-secondary" href="${SITE_URL}/cheatsheets/${b.id}/">${b.code} Cheat Sheet</a>
          ${getMatchingLabs([a.id, b.id])
            .map(
              (lab) =>
                `<a class="btn-secondary" href="${SITE_URL}/labs/${lab.slug}/">Try ${escapeHtml(lab.label)} →</a>`
            )
            .join('\n          ')}
        </div>
        ${renderMaintainerCard()}
      </article>
    `,
  });
  fs.writeFileSync(path.join(dir, 'index.html'), compHtml, 'utf-8');
}

const groupedCompareHtml = [...compareCardsByEco.entries()]
  .map(([eco, items]) => `<h2>${escapeHtml(eco)}</h2><ul>${items.join('\n')}</ul>`)
  .join('\n');

fs.writeFileSync(
  path.join(compareIndexDir, 'index.html'),
  renderStaticShell({
    title: `Compare ${catalog.length} Cloud & AI Certifications (2026) — 100% Free Guides | AI Mock Certs`,
    description: `Not sure which certification to take next? Compare AWS, Azure, GCP, Claude, Salesforce, Oracle, PMI, CKA & CISSP tracks side-by-side with exam costs, difficulty & free 2026 mock tests.`,
    canonicalUrl: `${SITE_URL}/compare/`,
    mainHtml: `
      <article class="card">
        <span class="meta-badge">2026 Certification Comparisons</span>
        <h1>Compare ${catalog.length} Cloud, AI &amp; Security Certifications (2026)</h1>
        <p>Side-by-side comparisons grouped by ecosystem—covering exam format, costs, key domains, decision rules, and direct links to 100% free mock exams and interactive cheat sheets.</p>
        ${groupedCompareHtml}
        ${renderMaintainerCard()}
      </article>
    `,
  }),
  'utf-8'
);

// 3b-2. Generate static HTML for /labs/ and /labs/:slug/
const labsIndexPath = path.join(publicDir, 'data', 'labs', 'index.json');
if (fs.existsSync(labsIndexPath)) {
  const labsList = JSON.parse(fs.readFileSync(labsIndexPath, 'utf-8'));
  const labsOutDir = path.join(publicDir, 'labs');
  fs.mkdirSync(labsOutDir, { recursive: true });
  fs.writeFileSync(
    path.join(labsOutDir, 'index.html'),
    renderStaticShell({
      title: `Interactive CLI Sandbox Labs (kubectl, aws, gcloud) | ${BRAND_NAME}`,
      description: `Practice real kubectl, aws, and gcloud certification exam commands right in your browser—100% client-side, zero backend cost, free forever.`,
      canonicalUrl: `${SITE_URL}/labs/`,
      mainHtml: `
        <article class="card">
          <span class="meta-badge">100% Client-Side • Zero Backend</span>
          <h1>Interactive CLI Sandbox Labs</h1>
          <p>Run simulated <code>kubectl</code>, <code>aws</code>, and <code>gcloud</code> commands in your browser with live task checklists, flag-order-independent validation, and built-in hints.</p>
          <ul>
            ${labsList.map((l) => `<li><a href="${SITE_URL}/labs/${encodeURIComponent(l.slug)}/"><strong>${escapeHtml(l.examCode)}: ${escapeHtml(l.title)}</strong></a> — ${escapeHtml(l.summary)}</li>`).join('\n            ')}
          </ul>
          ${renderMaintainerCard()}
        </article>
      `,
    }),
    'utf-8'
  );

  for (const lab of labsList) {
    const labDir = path.join(labsOutDir, lab.slug);
    fs.mkdirSync(labDir, { recursive: true });
    const matchCert = catalog.find((c) => c.code.toLowerCase() === lab.examCode.toLowerCase());
    fs.writeFileSync(
      path.join(labDir, 'index.html'),
      renderStaticShell({
        title: `${lab.examCode} CLI Lab: ${lab.title} | ${BRAND_NAME}`,
        description: lab.summary,
        canonicalUrl: `${SITE_URL}/labs/${lab.slug}/`,
        mainHtml: `
          <article class="card">
            <span class="meta-badge">${escapeHtml(lab.vendor)} · ${escapeHtml(lab.examCode)}</span>
            <h1>${escapeHtml(lab.title)}</h1>
            <p>${escapeHtml(lab.summary)}</p>
            <p><strong>Commands practiced:</strong> ${(lab.commandsPreview || []).map((c) => `<code>${escapeHtml(c)}</code>`).join(' · ')}</p>
            <div class="actions">
              <a class="btn-primary" href="${SITE_URL}/labs/${encodeURIComponent(lab.slug)}/">Open Interactive Terminal →</a>
              ${matchCert ? `<a class="btn-secondary" href="${SITE_URL}/exams/${encodeURIComponent(matchCert.id)}/">Practice ${escapeHtml(matchCert.code)} Free →</a>` : ''}
              <a class="btn-secondary" href="${SITE_URL}/labs/">All CLI Labs</a>
            </div>
            ${renderMaintainerCard()}
          </article>
        `,
      }),
      'utf-8'
    );
  }
}

// 3c. Generate static HTML for /guides/, /ecosystems/:slug/, /cheatsheets/, and /cheatsheets/:slug/
const guidesIndexDir = path.join(publicDir, 'guides');
fs.mkdirSync(guidesIndexDir, { recursive: true });
fs.writeFileSync(
  path.join(guidesIndexDir, 'index.html'),
  renderStaticShell({
    title: `Free Certification Study Guides (${catalog.length} Tracks, 2026) | ${BRAND_NAME}`,
    description: `Browse ${catalog.length} fast, blueprint-weighted study guides with flashcards, exam tips & 7-day study plans across Claude, AWS, Azure, GCP, Salesforce, Oracle, PMI, CompTIA, Databricks, GitHub, CKA & CISSP.`,
    canonicalUrl: `${SITE_URL}/guides/`,
    mainHtml: `
      <article class="card">
        <span class="meta-badge">2026 Study Guides</span>
        <h1>Free Certification Study Guides (${catalog.length} Tracks)</h1>
        <p>Pick any certification track for lazy-loaded concept flashcards, active-recall checks, exam traps, and printable study plans—100% free.</p>
        <ul>
          ${catalog.map((c) => `<li><a href="${SITE_URL}/exams/${encodeURIComponent(c.id)}/"><strong>${escapeHtml(c.code)}</strong> — ${escapeHtml(c.title)} (${escapeHtml(c.provider)})</a></li>`).join('\n          ')}
        </ul>
        ${renderMaintainerCard()}
      </article>
    `,
  }),
  'utf-8'
);

for (const eco of ECOSYSTEMS) {
  const ecoDir = path.join(publicDir, 'ecosystems', eco.slug);
  fs.mkdirSync(ecoDir, { recursive: true });
  const ecoCerts = catalog.filter((c) =>
    c.provider.toLowerCase().includes(eco.providerMatch.toLowerCase())
  );
  fs.writeFileSync(
    path.join(ecoDir, 'index.html'),
    renderStaticShell({
      title: `${eco.name} Certification Mock Exams (2026) — ${ecoCerts.length} Free Tracks | ${BRAND_NAME}`,
      description: `Practice ${ecoCerts.length} free ${eco.name} certification mock exams with blueprint-weighted scenarios, interactive CLI cheat sheets & interview prep. ${eco.tagline}.`,
      canonicalUrl: `${SITE_URL}/ecosystems/${eco.slug}/`,
      mainHtml: `
        <article class="card">
          <span class="meta-badge">${escapeHtml(eco.shortName)} Ecosystem · ${ecoCerts.length} Certifications</span>
          <h1>${escapeHtml(eco.name)} Certifications (2026)</h1>
          <p>${escapeHtml(eco.tagline)}. Launch free 500-question mock exams, interactive cheat sheets, and real-world interview prep.</p>
          <ul>
            ${ecoCerts.map((c) => `<li><a href="${SITE_URL}/exams/${encodeURIComponent(c.id)}/"><strong>${escapeHtml(c.code)}</strong> — ${escapeHtml(c.title)}</a> · <a href="${SITE_URL}/cheatsheets/${encodeURIComponent(c.id)}/">Cheat Sheet</a></li>`).join('\n            ')}
          </ul>
        </article>
      `,
    }),
    'utf-8'
  );
}

const cheatsheetsIndexDir = path.join(publicDir, 'cheatsheets');
fs.mkdirSync(cheatsheetsIndexDir, { recursive: true });
fs.writeFileSync(
  path.join(cheatsheetsIndexDir, 'index.html'),
  renderStaticShell({
    title: `Interactive CLI, Config & Interview Cheat Sheets (${catalog.length} Exams, 2026) | ${BRAND_NAME}`,
    description: `Free interactive CLI command references, IAM/config snippets, exam traps, and real-world interview scenarios across ${catalog.length} AI, Cloud, Kubernetes & Security certifications.`,
    canonicalUrl: `${SITE_URL}/cheatsheets/`,
    mainHtml: `
      <article class="card">
        <span class="meta-badge">2026 Interactive Cheat Sheets &amp; Interview Prep</span>
        <h1>Interactive CLI, Config &amp; Interview Cheat Sheets (${catalog.length} Tracks)</h1>
        <p>Inspect CLI flags, IAM/RBAC configs, prompt-caching templates, exam traps, and senior production interview scenarios—100% free.</p>
        <ul>
          ${catalog.map((c) => `<li><a href="${SITE_URL}/cheatsheets/${encodeURIComponent(c.id)}/"><strong>${escapeHtml(c.code)}</strong> — ${escapeHtml(c.title)} Cheat Sheet &amp; Scenarios</a></li>`).join('\n          ')}
        </ul>
      </article>
    `,
  }),
  'utf-8'
);

for (const cert of catalog) {
  const csDir = path.join(cheatsheetsIndexDir, cert.id);
  fs.mkdirSync(csDir, { recursive: true });
  let track = null;
  const trackFile = path.join(rootDir, 'src', 'data', 'tracks', `${cert.id}.js`);
  if (fs.existsSync(trackFile)) {
    const raw = fs.readFileSync(trackFile, 'utf-8');
    const m = raw.match(/export const track = (\{[\s\S]*\});/);
    if (m) {
      try {
        track = JSON.parse(m[1]);
      } catch {
        track = null;
      }
    }
  }
  const csUrl = `${SITE_URL}/cheatsheets/${encodeURIComponent(cert.id)}/`;
  const techSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: `${cert.code} Interactive CLI Cheat Sheet & Interview Prep (2026)`,
    description: `CLI commands, config snippets, exam traps, and real-world production interview scenarios for ${cert.title} (${cert.code}).`,
    dateModified: latestSiteDate,
    author: AUTHOR_PERSON_SCHEMA,
    mainEntityOfPage: csUrl,
  };
  const itemsHtml = (track?.interactiveItems || [])
    .map(
      (it) => `<div class="sample-q"><h3>${escapeHtml(it.title)} <span class="meta-badge">${escapeHtml(it.category)}</span></h3><pre style="white-space:pre-wrap;word-break:break-word;background:#0f172a;color:#6ee7b7;padding:12px;border-radius:10px;font-size:13px;"><code>${escapeHtml(it.codeSnippet)}</code></pre></div>`
    )
    .join('\n');
  const scenHtml = (track?.interviewScenarios || [])
    .map(
      (sc, i) => `<details open><summary>${i + 1}. ${escapeHtml(sc.question)}</summary><p>${escapeHtml(sc.detailedAnswer)}</p>${sc.commonMistake ? `<p><strong>Common Mistake:</strong> ${escapeHtml(sc.commonMistake)}</p>` : ''}</details>`
    )
    .join('\n');

  fs.writeFileSync(
    path.join(csDir, 'index.html'),
    renderStaticShell({
      title: `${cert.code} Cheat Sheet & Interview Questions (2026) — Free | ${BRAND_NAME}`,
      description: `Free ${cert.code} (${cert.title}) CLI & config cheat sheet, exam traps, and real-world production interview scenarios with detailed answers. No signup.`,
      canonicalUrl: csUrl,
      extraHead: `    <script type="application/ld+json">${JSON.stringify(techSchema)}</script>\n`,
      mainHtml: `
        <article class="card">
          <span class="meta-badge">${escapeHtml(cert.provider)} · ${escapeHtml(cert.code)}</span>
          <h1>${escapeHtml(cert.code)} Interactive Cheat Sheet &amp; Interview Prep (2026)</h1>
          <p>Practical commands, config patterns, exam traps, and real-world troubleshooting scenarios for <strong>${escapeHtml(cert.title)}</strong>.</p>
          <h2>CLI, Configs &amp; Architecture Rules</h2>
          ${itemsHtml}
          <h2>Real-World Scenario Interview Prep</h2>
          ${scenHtml}
          <div class="actions">
            <a class="btn-primary" href="${SITE_URL}/exams/${encodeURIComponent(cert.id)}/">Launch ${escapeHtml(cert.code)} Mock Exam →</a>
            <a class="btn-secondary" href="${SITE_URL}/cheatsheets/">All Cheat Sheets</a>
          </div>
        </article>
      `,
    }),
    'utf-8'
  );
}

// 4. Generate public/sitemap.xml (Home + Policy pages + Puzzles + Compare + Guides + Ecosystems + CheatSheets + All Exam pages)
const urlEntries = [
  `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
  `  <url>\n    <loc>${SITE_URL}/puzzles/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  `  <url>\n    <loc>${SITE_URL}/labs/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  ...['cka-pod-debug', 'aws-s3-cli', 'gcp-iam-cli'].map(
    (labSlug) =>
      `  <url>\n    <loc>${SITE_URL}/labs/${labSlug}/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
  ),
  `  <url>\n    <loc>${SITE_URL}/compare/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`,
  ...compareUrls.map(
    (loc) =>
      `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
  ),
  `  <url>\n    <loc>${SITE_URL}/guides/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  `  <url>\n    <loc>${guideUrl}</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  `  <url>\n    <loc>${SITE_URL}/cheatsheets/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`,
  ...ECOSYSTEMS.map(
    (eco) =>
      `  <url>\n    <loc>${SITE_URL}/ecosystems/${eco.slug}/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`
  ),
  ...catalog.map(
    (cert) =>
      `  <url>\n    <loc>${SITE_URL}/cheatsheets/${encodeURIComponent(cert.id)}/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`
  ),
  ...policyPages
    .filter((p) => p.slug !== 'privacy')
    .map(
      (p) =>
        `  <url>\n    <loc>${SITE_URL}/${p.slug}/</loc>\n    <lastmod>${latestSiteDate}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>`
    ),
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

fs.writeFileSync(
  path.join(publicDir, 'data', 'study-decks.json'),
  JSON.stringify(STUDY_DECKS),
  'utf-8'
);

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

console.log(
  `Generated ${catalog.length} enriched exam pages, ${policyPages.length} policy pages, public/ads.txt (${ADSENSE_CLIENT_ID ? 'configured' : 'template'}), and public/sitemap.xml for ${SITE_URL}`
);

import fs from 'node:fs';
import path from 'node:path';

const SUBREDDITS = [
  'ClaudeCertified',
  'AWSCertifications',
  'AzureCertification',
  'googlecloud',
  'salesforce',
  'pmp',
  'CompTIA_Certs',
  'oraclecloud',
];

const INTENT_KEYWORDS = [
  'mock',
  'practice',
  'resource',
  'study guide',
  'prep',
  'prepare',
  'blueprint',
  'advice',
  'tips',
  'exam',
];

const DRY_RUN = process.argv.includes('--dry-run');
const SEEN_PATH = path.join(process.cwd(), 'scripts', 'data', 'seen-reddit-posts.json');
const CATALOG_PATH = path.join(process.cwd(), 'public', 'data', 'catalog.json');
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

function loadSeen() {
  try {
    const raw = JSON.parse(fs.readFileSync(SEEN_PATH, 'utf-8'));
    const cutoff = Date.now() - THIRTY_DAYS_MS;
    const pruned = {};
    for (const [id, ts] of Object.entries(raw)) {
      if (Number(ts) >= cutoff) pruned[id] = ts;
    }
    return pruned;
  } catch {
    return {};
  }
}

async function fetchSubreddit(sub) {
  const url = `https://www.reddit.com/r/${sub}/new.json?limit=20`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'AIMockCerts-LeadScout/1.0 (https://aimockcerts.com)' },
  });
  if (!res.ok) {
    console.warn(`[warn] r/${sub} returned HTTP ${res.status}`);
    return [];
  }
  const data = await res.json();
  return (data?.data?.children || []).map((c) => c.data).filter(Boolean);
}

async function draftReplyWithGemini(post, catalog) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return 'SKIP (no GEMINI_API_KEY)';

  const certList = catalog.map((c) => `${c.id}: ${c.title} (${c.code})`).join('\n');
  const prompt = [
    `Subreddit: r/${post.subreddit}`,
    `Title: ${post.title}`,
    `Body: ${(post.selftext || '').slice(0, 800)}`,
    ``,
    `Available certifications:\n${certList}`,
    ``,
    `If this post is NOT genuinely asking for certification study resources, mock exams, or prep advice, reply with exactly: SKIP`,
    `Otherwise, pick the best matching cert slug and write a helpful, non-spammy, mobile-friendly Reddit reply (<180 words, NO Markdown tables) naturally mentioning https://aimockcerts.com/exams/<slug>/ as a free blueprint-weighted practice option.`,
  ].join('\n');

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.4 },
      }),
    }
  );
  if (!res.ok) return 'SKIP (Gemini error)';
  const json = await res.json();
  return json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || 'SKIP';
}

async function main() {
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf-8'));
  const seen = loadSeen();
  const drafts = [];

  for (const sub of SUBREDDITS) {
    const posts = await fetchSubreddit(sub).catch(() => []);
    for (const post of posts) {
      if (seen[post.id]) continue;
      const hay = `${post.title || ''} ${post.selftext || ''}`.toLowerCase();
      if (!INTENT_KEYWORDS.some((kw) => hay.includes(kw))) continue;

      seen[post.id] = Date.now();
      if (DRY_RUN) {
        drafts.push({
          sub: post.subreddit,
          title: post.title,
          url: `https://reddit.com${post.permalink}`,
          reply: '[DRY-RUN] Matched intent keywords — would draft reply with gemini-2.5-flash.',
        });
      } else {
        const reply = await draftReplyWithGemini(post, catalog);
        if (!reply.startsWith('SKIP')) {
          drafts.push({
            sub: post.subreddit,
            title: post.title,
            url: `https://reddit.com${post.permalink}`,
            reply,
          });
        }
      }
    }
  }

  if (!DRY_RUN) {
    fs.writeFileSync(SEEN_PATH, JSON.stringify(seen, null, 2) + '\n', 'utf-8');
  }

  console.log(`Reddit Lead Scout complete (${DRY_RUN ? 'DRY-RUN' : 'LIVE'}): ${drafts.length} matched posts.`);
  for (const d of drafts.slice(0, 5)) {
    console.log(`- [r/${d.sub}] ${d.title}\n  ${d.url}`);
  }

  if (process.env.GITHUB_STEP_SUMMARY && drafts.length > 0) {
    const md = drafts.map((d) => `### r/${d.sub}: ${d.title}\n${d.url}\n\n${d.reply}\n`).join('\n---\n');
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md, 'utf-8');
  }

  if (!DRY_RUN && drafts.length > 0 && process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
    const text = drafts.slice(0, 3).map((d) => `r/${d.sub}: ${d.title}\n${d.url}`).join('\n\n');
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text }),
    }).catch(() => {});
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

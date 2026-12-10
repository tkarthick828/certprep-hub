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
  'study',
  'prep',
  'prepare',
  'blueprint',
  'advice',
  'tips',
  'exam',
  'test',
  'cert',
  'certification',
  'course',
  'udemy',
  'score',
  'domain',
  'scenario',
  'how to',
  'recommend',
  'worth it',
  'ccdv',
  'ccar',
  'saa-c03',
  'sap-c02',
  'dva-c02',
  'clf-c02',
  'az-104',
  'az-305',
  'az-900',
  'ai-102',
  'gcp',
  'pmp',
  'sy0-701',
  'oci',
];

const DRY_RUN = process.argv.includes('--dry-run');
const TEST_TELEGRAM = process.argv.includes('--test-telegram');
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

async function getRedditOAuthToken() {
  const id = process.env.REDDIT_CLIENT_ID;
  const secret = process.env.REDDIT_CLIENT_SECRET;
  if (!id || !secret) return null;
  const auth = Buffer.from(`${id}:${secret}`).toString('base64');
  const res = await fetch('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'AIMockCerts-LeadScout/1.0 (https://aimockcerts.com)',
    },
    body: 'grant_type=client_credentials',
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json?.access_token || null;
}

async function fetchArcticShift(sub) {
  const url = `https://arctic-shift.photon-reddit.com/api/posts/search?subreddit=${encodeURIComponent(sub)}&limit=25&sort=desc&fields=id,title,selftext,permalink,subreddit,created_utc`;
  const headers = { 'User-Agent': 'aimockcerts-lead-scout/1.0 (+https://aimockcerts.com)' };
  const backoffs = [4000, 8000];
  let lastErr;

  for (let attempt = 0; attempt <= backoffs.length; attempt++) {
    try {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
      if (res.ok) {
        const json = await res.json();
        const rows = Array.isArray(json?.data) ? json.data : [];
        return rows.map((p) => ({
          id: p.id,
          title: p.title || '',
          selftext: p.selftext || '',
          permalink: p.permalink || `/r/${sub}/comments/${p.id}/`,
          subreddit: p.subreddit || sub,
          created_utc: p.created_utc || 0,
        }));
      }
      lastErr = new Error(`HTTP ${res.status}`);
      if (attempt < backoffs.length && (res.status === 422 || res.status === 429 || res.status >= 500)) {
        await new Promise((r) => setTimeout(r, backoffs[attempt]));
        continue;
      }
      throw lastErr;
    } catch (err) {
      lastErr = err;
      if (attempt < backoffs.length) {
        await new Promise((r) => setTimeout(r, backoffs[attempt]));
        continue;
      }
      throw lastErr;
    }
  }
}

async function fetchOAuthSubreddit(sub, token) {
  const res = await fetch(`https://oauth.reddit.com/r/${sub}/new?limit=25`, {
    headers: {
      Authorization: `Bearer ${token}`,
      'User-Agent': 'AIMockCerts-LeadScout/1.0 (https://aimockcerts.com)',
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data?.data?.children || []).map((c) => c.data).filter(Boolean);
}

async function fetchRssSubreddit(sub) {
  const res = await fetch(`https://www.reddit.com/r/${sub}/new/.rss?limit=25`, {
    headers: { 'User-Agent': 'AIMockCerts-LeadScout/1.0 (https://aimockcerts.com)' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
  return entries.map((m) => {
    const block = m[1];
    const id = (block.match(/<id>t3_([^<]+)<\/id>/) || [])[1] || (block.match(/<id>([^<]+)<\/id>/) || [])[1] || '';
    const title = (block.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
    const link = (block.match(/<link[^>]+href="([^"]+)"/) || [])[1] || '';
    const content = (block.match(/<content[^>]*>([\s\S]*?)<\/content>/) || [])[1] || '';
    return {
      id,
      title,
      selftext: content.replace(/<[^>]+>/g, ' '),
      permalink: link.replace(/^https?:\/\/www\.reddit\.com/, ''),
      subreddit: sub,
      created_utc: 0,
    };
  });
}

async function fetchSubredditResilient(sub, oauthToken) {
  try {
    const posts = await fetchArcticShift(sub);
    console.log(`[r/${sub}] arctic-shift: ${posts.length} posts`);
    return { source: 'arctic-shift', posts };
  } catch (err) {
    if (oauthToken) {
      try {
        const posts = await fetchOAuthSubreddit(sub, oauthToken);
        console.log(`[r/${sub}] oauth: ${posts.length} posts`);
        return { source: 'oauth', posts };
      } catch {
        // fall through to RSS
      }
    }
    try {
      const posts = await fetchRssSubreddit(sub);
      console.log(`[r/${sub}] rss: ${posts.length} posts`);
      return { source: 'rss', posts };
    } catch (rssErr) {
      console.warn(`[warn] r/${sub} failed all sources (${err.message} / ${rssErr.message})`);
      return { source: 'failed', posts: [] };
    }
  }
}

async function sendTelegramPlain(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.log('[telegram] Skipped (TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not set).');
    return;
  }
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  const body = await res.text().catch(() => '');
  console.log(`[telegram] HTTP ${res.status}: ${body.slice(0, 200)}`);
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
  if (TEST_TELEGRAM) {
    await sendTelegramPlain('AI Mock Certs Reddit Scout connected!');
    return;
  }

  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf-8'));
  const seen = loadSeen();
  const oauthToken = await getRedditOAuthToken().catch(() => null);
  const drafts = [];
  const summaryRows = [];

  for (let i = 0; i < SUBREDDITS.length; i++) {
    const sub = SUBREDDITS[i];
    if (i > 0) await new Promise((r) => setTimeout(r, 2000));
    const { source, posts } = await fetchSubredditResilient(sub, oauthToken);
    let skipped = 0;
    let matched = 0;

    for (const post of posts) {
      if (!post.id || seen[post.id]) {
        skipped++;
        continue;
      }
      const hay = `${post.title || ''} ${post.selftext || ''}`.toLowerCase();
      if (!INTENT_KEYWORDS.some((kw) => hay.includes(kw))) {
        skipped++;
        continue;
      }

      seen[post.id] = Date.now();
      if (DRY_RUN) {
        matched++;
        drafts.push({
          sub: post.subreddit,
          title: post.title,
          url: `https://reddit.com${post.permalink}`,
          reply: '[DRY-RUN] Matched intent keywords — would draft reply with gemini-2.5-flash.',
        });
      } else {
        const reply = await draftReplyWithGemini(post, catalog);
        if (!reply.startsWith('SKIP')) {
          matched++;
          drafts.push({
            sub: post.subreddit,
            title: post.title,
            url: `https://reddit.com${post.permalink}`,
            reply,
          });
        }
      }
    }

    summaryRows.push(`| r/${sub} | ${source} | ${posts.length} | ${skipped} | ${matched} |`);
  }

  if (!DRY_RUN) {
    fs.writeFileSync(SEEN_PATH, JSON.stringify(seen, null, 2) + '\n', 'utf-8');
  }

  console.log(`Reddit Lead Scout complete (${DRY_RUN ? 'DRY-RUN' : 'LIVE'}): ${drafts.length} matched posts.`);

  if (process.env.GITHUB_STEP_SUMMARY) {
    const table = [
      `## Reddit Lead Scout Summary (${DRY_RUN ? 'DRY-RUN' : 'LIVE'})`,
      `| Subreddit | Source | Fetched | Skipped | Matched |`,
      `| :--- | :--- | :---: | :---: | :---: |`,
      ...summaryRows,
      ``,
    ].join('\n');
    const draftsMd = drafts.length
      ? drafts.map((d) => `### r/${d.sub}: ${d.title}\n${d.url}\n\n${d.reply}\n`).join('\n---\n')
      : '_No new matching leads this run._\n';
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${table}\n${draftsMd}`, 'utf-8');
  }

  if (!DRY_RUN) {
    const text =
      drafts.length > 0
        ? drafts
            .slice(0, 3)
            .map((d) => `[r/${d.sub}] ${d.title}\n${d.url}`)
            .join('\n\n')
        : 'AI Mock Certs Reddit Scout: 0 new matching leads this run.';
    await sendTelegramPlain(text);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

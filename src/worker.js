import { onRequestPost as notifyPost } from '../functions/api/notify.js';
import { onRequest as geoVisitHandler } from '../functions/api/geo-visit.js';

const API_CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, HEAD, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'no-store',
};

function getCacheControlForPath(pathname) {
  if (pathname.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (pathname.startsWith('/data/')) {
    return 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800';
  }
  if (
    /^\/(favicon\.ico|favicon\.svg|favicon-\d+x\d+\.png|logo-\d+\.png|apple-touch-icon\.png|og-image\.png|site\.webmanifest|robots\.txt|sitemap\.xml|ads\.txt)$/.test(
      pathname
    )
  ) {
    return 'public, max-age=86400, s-maxage=604800';
  }
  if (
    pathname === '/' ||
    pathname.startsWith('/exams/') ||
    pathname.startsWith('/guides/') ||
    pathname.startsWith('/compare/') ||
    pathname.startsWith('/cheatsheets/') ||
    pathname.startsWith('/ecosystems/') ||
    pathname.startsWith('/puzzles/')
  ) {
    return 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400';
  }
  return null;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/api/badge.svg') {
      const rawCert = url.searchParams.get('cert') || url.searchParams.get('exam') || 'CERT';
      const cert = rawCert.replace(/[^a-zA-Z0-9\-_+ ]/g, '').slice(0, 18);
      const status = (url.searchParams.get('status') || 'Exam Ready').replace(/[^a-zA-Z0-9 %\-+]/g, '').slice(0, 20);
      const scoreRaw = Number(url.searchParams.get('score'));
      const rightText = Number.isFinite(scoreRaw) && scoreRaw > 0 && scoreRaw <= 100
        ? `${status} · ${Math.round(scoreRaw)}%`
        : status;
      const leftText = `aimockcerts · ${cert}`;
      const lw = Math.max(96, leftText.length * 6.8 + 16);
      const rw = Math.max(82, rightText.length * 6.8 + 16);
      const total = lw + rw;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${total}" height="20" role="img" aria-label="${leftText}: ${rightText}">
  <linearGradient id="s" x2="0" y2="100%"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-opacity=".1"/></linearGradient>
  <clipPath id="r"><rect width="${total}" height="20" rx="3" fill="#fff"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="${lw}" height="20" fill="#064e3b"/>
    <rect x="${lw}" width="${rw}" height="20" fill="#059669"/>
    <rect width="${total}" height="20" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11">
    <text x="${lw / 2}" y="14">${leftText}</text>
    <text x="${lw + rw / 2}" y="14" font-weight="bold">${rightText}</text>
  </g>
</svg>`;
      return new Response(svg, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Cache-Control': 'public, max-age=3600, s-maxage=86400',
          'Access-Control-Allow-Origin': '*',
        },
      });
    }

    if (pathname === '/api/pdf-stats' || pathname === '/api/pdf-stats/') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: API_CORS_HEADERS });
      }
      if (request.method === 'HEAD') {
        return new Response(null, { status: 200, headers: API_CORS_HEADERS });
      }

      const kv = env && env.PDF_STATS ? env.PDF_STATS : null;
      const KEYS = [
        'total_exports',
        'total_pages',
        'scanner_exports',
        'scanner_pages',
        'redactor_exports',
        'redactor_pages',
        'stamper_exports',
        'stamper_pages',
      ];

      if (request.method === 'GET') {
        const counts = {};
        for (const k of KEYS) {
          if (kv) {
            try {
              counts[k] = Number(await kv.get(k)) || 0;
            } catch {
              counts[k] = 0;
            }
          } else {
            counts[k] = 0;
          }
        }
        return new Response(
          JSON.stringify({ ok: true, kvConfigured: Boolean(kv), ...counts }),
          {
            status: 200,
            headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
          }
        );
      }

      if (request.method === 'POST') {
        let body;
        try {
          body = await request.json();
        } catch {
          return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
            status: 400,
            headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
          });
        }

        const tab = String(body?.tab || '').trim().toLowerCase();
        const pagesRaw = Number(body?.pages);
        const validTab = tab === 'scanner' || tab === 'redactor' || tab === 'stamper';
        const validPages = Number.isInteger(pagesRaw) && pagesRaw >= 1 && pagesRaw <= 500;

        if (!validTab || !validPages) {
          return new Response(
            JSON.stringify({ error: 'Invalid payload: tab must be scanner|redactor|stamper and pages an integer 1..500' }),
            {
              status: 400,
              headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
            }
          );
        }

        if (kv) {
          const updates = [
            ['total_exports', 1],
            ['total_pages', pagesRaw],
            [`${tab}_exports`, 1],
            [`${tab}_pages`, pagesRaw],
          ];
          await Promise.all(
            updates.map(async ([key, delta]) => {
              const cur = Number(await kv.get(key)) || 0;
              await kv.put(key, String(cur + delta));
            })
          );
        }

        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
        });
      }

      return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
        status: 405,
        headers: {
          ...API_CORS_HEADERS,
          Allow: 'GET, POST, HEAD, OPTIONS',
          'Content-Type': 'application/json',
        },
      });
    }

    if (pathname === '/api/calibration' || pathname === '/api/calibration/') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: API_CORS_HEADERS });
      }
      if (request.method === 'HEAD') {
        return new Response(null, { status: 200, headers: API_CORS_HEADERS });
      }

      const kv = env && env.CALIBRATION_KV ? env.CALIBRATION_KV : null;
      const KV_KEY = 'calibration:stats:v1';

      if (request.method === 'GET') {
        let stats = { total: 0, passed: 0, studying: 0, byExam: {} };
        if (kv) {
          try {
            const raw = await kv.get(KV_KEY, 'json');
            if (raw && typeof raw === 'object') {
              stats = {
                total: Number(raw.total) || 0,
                passed: Number(raw.passed) || 0,
                studying: Number(raw.studying) || 0,
                byExam: raw.byExam && typeof raw.byExam === 'object' ? raw.byExam : {},
              };
            }
          } catch {
            // Fall back to empty stats
          }
        }
        return new Response(
          JSON.stringify({
            ok: true,
            minDisplayThreshold: 5,
            kvConfigured: Boolean(kv),
            ...stats,
          }),
          {
            status: 200,
            headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
          }
        );
      }

      if (request.method === 'POST') {
        // Basic Origin check to reduce cross-site spam
        const origin = request.headers.get('Origin') || '';
        if (origin) {
          try {
            const host = new URL(origin).hostname;
            const allowed =
              host === 'aimockcerts.com' ||
              host.endsWith('.aimockcerts.com') ||
              host.endsWith('.pages.dev') ||
              host === 'localhost' ||
              host === '127.0.0.1';
            if (!allowed) {
              return new Response(JSON.stringify({ error: 'Forbidden origin' }), {
                status: 403,
                headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
              });
            }
          } catch {
            return new Response(JSON.stringify({ error: 'Invalid origin' }), {
              status: 403,
              headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
            });
          }
        }

        // Lightweight per-isolate rate limit (no raw IP stored anywhere)
        if (!globalThis.__calRateMap) globalThis.__calRateMap = new Map();
        const ip = request.headers.get('CF-Connecting-IP') || 'anon';
        const ipKey = ip.slice(0, 12);
        const now = Date.now();
        const last = globalThis.__calRateMap.get(ipKey) || 0;
        if (now - last < 5000) {
          return new Response(JSON.stringify({ error: 'Too many requests' }), {
            status: 429,
            headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
          });
        }
        globalThis.__calRateMap.set(ipKey, now);
        if (globalThis.__calRateMap.size > 500) {
          globalThis.__calRateMap.clear();
        }

        let body;
        try {
          body = await request.json();
        } catch {
          return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
            status: 400,
            headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
          });
        }

        const exam = String(body?.exam || '').trim().toLowerCase();
        const outcome = String(body?.outcome || '').trim().toLowerCase();
        const scoreBucket = String(body?.scoreBucket || 'none').trim();

        const validExam = /^[a-z0-9-]{2,32}$/.test(exam);
        const validOutcome = outcome === 'passed' || outcome === 'studying';
        const validBucket = ['<60%', '60-74%', '75-84%', '85%+', 'none'].includes(scoreBucket);

        if (!validExam || !validOutcome || !validBucket) {
          return new Response(JSON.stringify({ error: 'Invalid payload' }), {
            status: 400,
            headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
          });
        }

        let stats = { total: 0, passed: 0, studying: 0, byExam: {} };
        if (kv) {
          try {
            const existing = await kv.get(KV_KEY, 'json');
            if (existing && typeof existing === 'object') {
              stats = {
                total: Number(existing.total) || 0,
                passed: Number(existing.passed) || 0,
                studying: Number(existing.studying) || 0,
                byExam: existing.byExam && typeof existing.byExam === 'object' ? existing.byExam : {},
              };
            }
          } catch {
            // start fresh
          }

          stats.total += 1;
          stats[outcome] += 1;
          if (!stats.byExam[exam]) {
            stats.byExam[exam] = { total: 0, passed: 0, studying: 0, buckets: {} };
          }
          stats.byExam[exam].total += 1;
          stats.byExam[exam][outcome] += 1;
          if (scoreBucket !== 'none') {
            stats.byExam[exam].buckets[scoreBucket] =
              (Number(stats.byExam[exam].buckets[scoreBucket]) || 0) + 1;
          }

          await kv.put(KV_KEY, JSON.stringify(stats));
        }

        return new Response(
          JSON.stringify({
            ok: true,
            storedInKv: Boolean(kv),
            total: stats.total,
            examTotal: stats.byExam[exam]?.total || 0,
          }),
          {
            status: 200,
            headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
          }
        );
      }

      return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
        status: 405,
        headers: {
          ...API_CORS_HEADERS,
          Allow: 'GET, POST, HEAD, OPTIONS',
          'Content-Type': 'application/json',
        },
      });
    }

    if (pathname === '/api/geo-visit' || pathname === '/api/geo-visit/') {
      return geoVisitHandler({ request, env, ctx });
    }

    if (pathname === '/api/notify' || pathname === '/api/notify/') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: API_CORS_HEADERS });
      }
      if (request.method === 'HEAD') {
        return new Response(null, { status: 200, headers: API_CORS_HEADERS });
      }
      if (request.method === 'GET') {
        return new Response(JSON.stringify({ ok: true, endpoint: '/api/notify' }), {
          status: 200,
          headers: { ...API_CORS_HEADERS, 'Content-Type': 'application/json' },
        });
      }
      if (request.method === 'POST') {
        const res = await notifyPost({ request, env, ctx });
        const headers = new Headers(res.headers);
        headers.set('Cache-Control', 'no-store');
        return new Response(res.body, {
          status: res.status,
          statusText: res.statusText,
          headers,
        });
      }
      return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
        status: 405,
        headers: {
          ...API_CORS_HEADERS,
          Allow: 'GET, POST, HEAD, OPTIONS',
          'Content-Type': 'application/json',
        },
      });
    }

    const response = await env.ASSETS.fetch(request);
    const cacheControl = getCacheControlForPath(pathname);
    if (cacheControl && response.ok) {
      const headers = new Headers(response.headers);
      headers.set('Cache-Control', cacheControl);
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }
    return response;
  },
};

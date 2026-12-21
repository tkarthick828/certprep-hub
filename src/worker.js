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
      const cert = (url.searchParams.get('cert') || 'CERT').replace(/[^a-zA-Z0-9\-_+ ]/g, '').slice(0, 18);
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

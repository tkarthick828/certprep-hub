import { onRequestPost as notifyPost } from '../functions/api/notify.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/notify' && request.method === 'POST') {
      return notifyPost({ request, env, ctx });
    }
    // Redirect /privacy-policy -> /privacy-policy/ or serve static assets cleanly
    const response = await env.ASSETS.fetch(request);
    if (url.pathname.startsWith('/assets/')) {
      const headers = new Headers(response.headers);
      headers.set('Cache-Control', 'public, max-age=3600, s-maxage=86400');
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }
    return response;
  },
};

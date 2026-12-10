import { onRequestPost as notifyPost } from '../functions/api/notify.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/notify' && request.method === 'POST') {
      return notifyPost({ request, env, ctx });
    }
    return env.ASSETS.fetch(request);
  },
};

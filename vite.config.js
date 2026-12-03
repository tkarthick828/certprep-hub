import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function adsenseMetaPlugin(adsenseId) {
  const client = String(adsenseId || '').trim();
  const normalizedClient = client && /^ca-pub-\d+$/.test(client) ? client : '';

  return {
    name: 'adsense-head-injection',
    transformIndexHtml(html) {
      if (!normalizedClient) return html;
      const snippet = [
        `<meta name="google-adsense-account" content="${normalizedClient}" />`,
        `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${normalizedClient}" crossorigin="anonymous"></script>`,
      ].join('\n    ');
      return html.replace('</head>', `    ${snippet}\n  </head>`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const isCapacitorBuild =
    env.VITE_CAPACITOR_BUILD === 'true' || process.env.VITE_CAPACITOR_BUILD === 'true';

  return {
    plugins: [
      react(),
      tailwindcss(),
      adsenseMetaPlugin(
        isCapacitorBuild ? '' : env.VITE_ADSENSE_CLIENT_ID || process.env.VITE_ADSENSE_CLIENT_ID
      ),
    ],
  };
});

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { STUDY_DECKS } from '../src/studyDecksData.js';

// Keep live manifest JSON in sync for Capacitor remote updates
fs.writeFileSync(
  path.join(process.cwd(), 'public', 'data', 'study-decks.json'),
  JSON.stringify(STUDY_DECKS),
  'utf-8'
);

// Build Vite bundle for Capacitor Android with AdSense disabled so WebView stays policy-safe
execSync('npx vite build', {
  stdio: 'inherit',
  env: {
    ...process.env,
    VITE_CAPACITOR_BUILD: 'true',
  },
});

const distDir = path.join(process.cwd(), 'dist');

function stripAdsenseFromDistHtml(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      stripAdsenseFromDistHtml(fullPath);
    } else if (entry.name.endsWith('.html')) {
      const html = fs.readFileSync(fullPath, 'utf-8');
      const cleaned = html
        .replace(/^\s*<meta\s+name="google-adsense-account"[^>]*>\r?\n?/gm, '')
        .replace(/^\s*<script\s+async\s+src="https:\/\/pagead2\.googlesyndication\.com\/[^"]*"[^>]*><\/script>\r?\n?/gm, '');
      if (cleaned !== html) {
        fs.writeFileSync(fullPath, cleaned, 'utf-8');
      }
    }
  }
}

stripAdsenseFromDistHtml(distDir);
console.log('Built AdSense-free Capacitor web bundle into dist/.');

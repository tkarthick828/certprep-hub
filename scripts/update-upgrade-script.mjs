import fs from 'fs';
let s = fs.readFileSync('scripts/gemini-upgrade-banks.mjs', 'utf8');
s = s.replace(
  /const MODELS = \[[^\]]+\];/,
  "const MODELS = ['gemini-3.1-flash-lite', 'gemma-4-31b-it', 'gemini-3-flash-preview', 'gemma-4-26b-a4b-it', 'gemini-3.1-pro-preview', 'gemini-flash-latest', 'gemini-3.8-flash'];"
);
s = s.replace('attempt <= 6', 'attempt <= 8');
s = s.replace('6 retries', '8 retries');
s = s.replace('/6 (', '/8 (');
fs.writeFileSync('scripts/gemini-upgrade-banks.mjs', s, 'utf8');
console.log('✓ Added Gemma 4 31B/26B failover clusters to MODELS');

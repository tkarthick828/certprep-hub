import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

// Match the <span> wrapping {cert.provider} · {cert.code} regardless of class order and force whitespace-nowrap shrink-0
src = src.replace(
  /(<span\s+className=\{`[^`]*?)(`\}>[\s\r\n]*\{cert\.provider\}\s*·\s*\{cert\.code\})/,
  (match, p1, p2) => {
    const cleanP1 = p1.includes('whitespace-nowrap') ? p1 : `${p1} whitespace-nowrap shrink-0`;
    return `${cleanP1}${p2}`;
  }
);

// Also allow #AzureFundamentals hashtag to truncate gracefully if narrow so the pill never wraps
src = src.replace(
  'className={`text-[11px] font-mono font-semibold ${theme.hashtag}`}',
  'className={`text-[11px] font-mono font-semibold truncate min-w-0 ${theme.hashtag}`}'
);

fs.writeFileSync(filePath, src, 'utf8');
console.log('✓ Forced whitespace-nowrap on {cert.provider} · {cert.code} pill');

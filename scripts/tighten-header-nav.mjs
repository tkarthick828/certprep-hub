import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

// 1. Keep PICK CERT on a single line
src = src.replace(
  /PICK CERT/g,
  'PICK CERT'
);
src = src.replace(
  'className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/90 hover:bg-emerald-900 border border-emerald-800 text-emerald-100 text-[11px] font-bold tracking-wider uppercase transition cursor-pointer"',
  'className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/90 hover:bg-emerald-900 border border-emerald-800 text-emerald-100 text-[11px] font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition cursor-pointer"'
);

// 2. Make navTabClass slightly more compact on lg/xl screens so all 6 tabs fit comfortably
src = src.replace(
  "px-3 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer",
  "px-2 xl:px-2.5 py-1.5 rounded-lg flex items-center gap-1 xl:gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer"
);

// 3. Show header Pre-Mock CTA at 2xl (1536px+) so 1366px laptop screens never clip My Profile
src = src.replace(
  'className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold whitespace-nowrap transition shadow-2xs shrink-0 cursor-pointer"',
  'className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-extrabold whitespace-nowrap transition shadow-2xs shrink-0 cursor-pointer"'
);

fs.writeFileSync(filePath, src, 'utf8');
console.log('✓ Adjusted header spacing so My Profile fits cleanly on 1366px laptop screens');

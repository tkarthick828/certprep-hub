import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

// 1. Keep Microsoft Azure · AZ-900 badge on a single line on catalog cards & blueprint header
src = src.replace(
  '{cert.provider} â€¢ {cert.code}',
  '{cert.provider} · {cert.code}'
);
src = src.replace(
  '<span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-amber-300 border border-emerald-700">',
  '<span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-amber-300 border border-emerald-700 whitespace-nowrap shrink-0">'
);
src = src.replace(
  'className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${theme.badge}`}',
  'className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${theme.badge}`}'
);

// 2. Keep desktop header nav tabs on a single crisp row without wrapping or scrollbar
src = src.replace(
  '<nav className="flex flex-wrap items-center gap-0.5 max-w-full min-w-0 bg-emerald-950/90 border border-emerald-900 p-1 rounded-xl text-xs font-medium">',
  '<nav className="flex flex-wrap lg:flex-nowrap items-center gap-0.5 max-w-full min-w-0 bg-emerald-950/90 border border-emerald-900 p-1 rounded-xl text-[11px] xl:text-xs font-medium">'
);

// Replace any remaining mojibake middle-dots
src = src.replaceAll('â€¢', '·');

fs.writeFileSync(filePath, src, 'utf8');
console.log('✓ Fixed Microsoft Azure · AZ-900 badge single-line wrap & desktop nav row');

import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

// 1. Add quizFontSize state if missing
if (!src.includes('certprep_quiz_font_size')) {
  const anchor1 = /const \[copiedScore,\s*setCopiedScore\]\s*=\s*useState\(false\);/;
  if (anchor1.test(src)) {
    src = src.replace(
      anchor1,
      `const [copiedScore, setCopiedScore] = useState(false);
  const [quizFontSize, setQuizFontSize] = useState(() => {
    try {
      const saved = localStorage.getItem('certprep_quiz_font_size');
      return saved === 'sm' || saved === 'lg' ? saved : 'md';
    } catch {
      return 'md';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('certprep_quiz_font_size', quizFontSize);
    } catch {}
  }, [quizFontSize]);`
    );
    console.log('✓ Added quizFontSize state');
  } else {
    console.log('✗ Anchor 1 (copiedScore) not found');
  }
}

// 2. Add Active Exam Title Header right above <div className="p-5">\n                      {/* Top Session Bar
if (!src.includes('Active Exam Title Header')) {
  const anchor2 = /(\s*)<div className="p-5">\s*\{\/\*\s*Top Session Bar/;
  if (anchor2.test(src)) {
    src = src.replace(
      anchor2,
      `$1{/* Active Exam Title Header */}
$1{selectedCert && (
$1  <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
$1    <div className="flex items-center gap-2 min-w-0">
$1      <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-700 text-white text-[11px] font-bold tracking-wide shrink-0">
$1        {selectedCert.code}
$1      </span>
$1      <span className="text-xs font-bold text-slate-900 truncate">
$1        {selectedCert.title}
$1      </span>
$1    </div>
$1    <span className="text-[11px] font-semibold text-slate-500 shrink-0">
$1      {mode === 'exam' ? 'Timed Mock Exam' : 'Practice Mode'}
$1    </span>
$1  </div>
$1)}
$1<div className="p-5 min-w-0">
$1  {/* Top Session Bar`
    );
    console.log('✓ Added Active Exam Title Header');
  } else {
    console.log('✗ Anchor 2 (Top Session Bar) not found');
  }
}

// 3. Add A- / A / A+ font size toggle right before toggleBookmark button
if (!src.includes('Quiz Font Size Toggle')) {
  const anchor3 = /(\s*)<button\s+onClick=\{\(\) => toggleBookmark\(selectedCert\.id,\s*q,\s*currentIndex\)\}/;
  if (anchor3.test(src)) {
    src = src.replace(
      anchor3,
      `$1{/* Quiz Font Size Toggle (A- / A / A+) */}
$1<div
$1  className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 shrink-0"
$1  role="group"
$1  aria-label="Quiz text size"
$1>
$1  {[
$1    { id: 'sm', label: 'A-', title: 'Compact text' },
$1    { id: 'md', label: 'A', title: 'Default text' },
$1    { id: 'lg', label: 'A+', title: 'Large text' },
$1  ].map((sz) => (
$1    <button
$1      key={sz.id}
$1      type="button"
$1      onClick={() => setQuizFontSize(sz.id)}
$1      title={sz.title}
$1      className={\`px-1.5 py-0.5 rounded text-[11px] font-bold transition \${
$1        quizFontSize === sz.id
$1          ? 'bg-emerald-700 text-white'
$1          : 'text-slate-600 hover:text-slate-900'
$1      }\`}
$1    >
$1      {sz.label}
$1    </button>
$1  ))}
$1</div>
$1<button onClick={() => toggleBookmark(selectedCert.id, q, currentIndex)}`
    );
    console.log('✓ Added A- / A / A+ font toggle');
  } else {
    console.log('✗ Anchor 3 (toggleBookmark button) not found');
  }
}

// 4. Scale question stem, option buttons, and explanation text
src = src
  .replaceAll(
    'className="text-sm font-medium text-slate-900 leading-relaxed mb-5 min-w-0 break-words"',
    'className={`${quizFontSize === \'lg\' ? \'text-base sm:text-lg\' : quizFontSize === \'sm\' ? \'text-xs sm:text-sm\' : \'text-sm sm:text-base\'} font-medium text-slate-900 leading-relaxed mb-5 min-w-0 break-words`}'
  )
  .replaceAll(
    'className={`w-full min-w-0 text-left p-3.5 rounded-xl border text-xs leading-relaxed transition flex items-start gap-3 ${cardStyle}`}',
    'className={`w-full min-w-0 text-left p-3.5 rounded-xl border ${quizFontSize === \'lg\' ? \'text-sm sm:text-base\' : quizFontSize === \'sm\' ? \'text-xs\' : \'text-xs sm:text-sm\'} leading-relaxed transition flex items-start gap-3 ${cardStyle}`}'
  )
  .replaceAll(
    'className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5 text-xs space-y-2"',
    'className={`bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5 ${quizFontSize === \'lg\' ? \'text-sm\' : \'text-xs\'} space-y-2`}'
  );

// 5. Fix navbar overflow & mojibake bullet
src = src.replace(
  '<nav className="flex max-w-full overflow-x-auto min-w-0 bg-emerald-950/90 border border-emerald-900 p-1 rounded-xl text-xs font-medium">',
  '<nav className="flex flex-wrap items-center gap-0.5 max-w-full min-w-0 bg-emerald-950/90 border border-emerald-900 p-1 rounded-xl text-xs font-medium">'
);
src = src.replaceAll(' â€¢ ', ' · ');

fs.writeFileSync(filePath, src, 'utf8');
console.log('✓ Saved src/App.jsx');

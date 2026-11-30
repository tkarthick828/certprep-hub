import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

// 1. Quiz font size state persisted in localStorage
if (!src.includes('certprep_quiz_font_size')) {
  src = src.replace(
    'const [copiedScore, setCopiedScore] = useState(false);',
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
}

// 2. Active Exam Title Header at top of active quiz card
if (!src.includes('Active Exam Title Header')) {
  src = src.replace(
    `                    <div className="p-5">
                      {/* Top Session Bar with Midway Finish Test Button */}`,
    `                    {/* Active Exam Title Header */}
                    {selectedCert && (
                      <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-700 text-white text-[11px] font-bold tracking-wide shrink-0">
                            {selectedCert.code}
                          </span>
                          <span className="text-xs font-bold text-slate-900 truncate">
                            {selectedCert.title}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500 shrink-0">
                          {mode === 'exam' ? 'Timed Mock Exam' : 'Practice Mode'}
                        </span>
                      </div>
                    )}

                    <div className="p-5 min-w-0">
                      {/* Top Session Bar with Midway Finish Test Button */}`
  );
}

// 3. A- / A / A+ font size toggle buttons beside Bookmark & Flag
if (!src.includes('Quiz Font Size Toggle')) {
  src = src.replace(
    `                          <button
                            onClick={() => toggleBookmark(selectedCert.id, q, currentIndex)}`,
    `                          {/* Quiz Font Size Toggle (A- / A / A+) */}
                          <div
                            className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 shrink-0"
                            role="group"
                            aria-label="Quiz text size"
                          >
                            {[
                              { id: 'sm', label: 'A-', title: 'Compact text' },
                              { id: 'md', label: 'A', title: 'Default text' },
                              { id: 'lg', label: 'A+', title: 'Large text' },
                            ].map((sz) => (
                              <button
                                key={sz.id}
                                type="button"
                                onClick={() => setQuizFontSize(sz.id)}
                                title={sz.title}
                                className={\`px-1.5 py-0.5 rounded text-[11px] font-bold transition \${
                                  quizFontSize === sz.id
                                    ? 'bg-emerald-700 text-white'
                                    : 'text-slate-600 hover:text-slate-900'
                                }\`}
                              >
                                {sz.label}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={() => toggleBookmark(selectedCert.id, q, currentIndex)}`
  );
}

// 4. Scale question stem, option buttons, and explanation text with quizFontSize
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

// 5. Fix desktop top nav horizontal scrollbar cutting off My Profile & clean up mojibake bullet
src = src.replace(
  '<nav className="flex max-w-full overflow-x-auto min-w-0 bg-emerald-950/90 border border-emerald-900 p-1 rounded-xl text-xs font-medium">',
  '<nav className="flex flex-wrap items-center gap-0.5 max-w-full min-w-0 bg-emerald-950/90 border border-emerald-900 p-1 rounded-xl text-xs font-medium">'
);
src = src.replaceAll(' â€¢ ', ' · ');

fs.writeFileSync(filePath, src, 'utf8');
console.log('Successfully applied exam title header, A-/A/A+ toggle, font scaling, and navbar layout fix.');

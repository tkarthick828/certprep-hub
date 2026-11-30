import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8');

// 1. Add quizFontSize state persisted in localStorage right after copiedScore state
const stateAnchor = '  const [copiedScore, setCopiedScore] = useState(false);';
const fontSizeState = `  const [copiedScore, setCopiedScore] = useState(false);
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
    } catch {
      // Ignore storage errors
    }
  }, [quizFontSize]);`;

if (!src.includes('certprep_quiz_font_size')) {
  if (!src.includes(stateAnchor)) {
    throw new Error('Could not find copiedScore state anchor');
  }
  src = src.replace(stateAnchor, fontSizeState);
}

// 2. Add Active Exam Header banner + A- / A / A+ font size toggle inside the quiz card
const cardHeaderAnchor = `                    <div className="p-5">
                      {/* Top Session Bar with Midway Finish Test Button */}`;

const newCardHeader = `                    {/* Active Exam Title Header */}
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

                    <div className="p-5">
                      {/* Top Session Bar with Midway Finish Test Button */}`;

if (!src.includes('Active Exam Title Header')) {
  if (!src.includes(cardHeaderAnchor)) {
    throw new Error('Could not find quiz card header anchor');
  }
  src = src.replace(cardHeaderAnchor, newCardHeader);
}

// 3. Add A- / A / A+ toggle buttons next to Bookmark & Flag in the top session bar
const bookmarkAnchor = `                          <button
                            onClick={() => toggleBookmark(selectedCert.id, q, currentIndex)}`;

const fontToggleControls = `                          {/* Quiz Font Size Toggle (A- / A / A+) */}
                          <div
                            className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5"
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
                                    ? 'bg-emerald-700 text-white shadow-2xs'
                                    : 'text-slate-600 hover:text-slate-900'
                                }\`}
                              >
                                {sz.label}
                              </button>
                            ))}
                          </div>

                          <button
                            onClick={() => toggleBookmark(selectedCert.id, q, currentIndex)}`;

if (!src.includes('Quiz Font Size Toggle')) {
  if (!src.includes(bookmarkAnchor)) {
    throw new Error('Could not find bookmark button anchor');
  }
  src = src.replace(bookmarkAnchor, fontToggleControls);
}

// 4. Scale question stem, option buttons, and explanation block according to quizFontSize
src = src
  .replace(
    '<p className="text-sm font-medium text-slate-900 leading-relaxed mb-5 min-w-0 break-words">',
    '<p className={`${quizFontSize === \'lg\' ? \'text-base sm:text-lg\' : quizFontSize === \'sm\' ? \'text-xs sm:text-sm\' : \'text-sm sm:text-base\'} font-medium text-slate-900 leading-relaxed mb-5 min-w-0 break-words`}>'
  )
  .replace(
    'className={`w-full min-w-0 text-left p-3.5 rounded-xl border text-xs leading-relaxed transition flex items-start gap-3 ${cardStyle}`}',
    'className={`w-full min-w-0 text-left p-3.5 rounded-xl border ${quizFontSize === \'lg\' ? \'text-sm sm:text-base\' : quizFontSize === \'sm\' ? \'text-xs\' : \'text-xs sm:text-sm\'} leading-relaxed transition flex items-start gap-3 ${cardStyle}`}'
  )
  .replace(
    '<div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5 text-xs space-y-2">',
    '<div className={`bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5 ${quizFontSize === \'lg\' ? \'text-sm\' : \'text-xs\'} space-y-2`}>'
  );

fs.writeFileSync(filePath, src, 'utf8');
console.log('Added active exam title header and A- / A / A+ font size toggle to src/App.jsx');

import fs from 'fs';

const filePath = 'src/App.jsx';
let src = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');

// 0. Clean residual mojibake characters in App.jsx
src = src
  .replace(/100â€“1000/g, '100–1000')
  .replace(/100â€“900/g, '100–900')
  .replace(/â€”/g, '—')
  .replace(/â€¢/g, '•');

// 1. Add active-quiz exit confirmation helper + beforeunload + popstate guard
const quizGuardHelper = `  const isQuizActive = mode === 'practice' || mode === 'exam';

  const confirmLeaveActiveQuiz = () => {
    if (!isQuizActive) return true;
    return window.confirm(
      'You have an active quiz in progress. Leave now and discard your current session?'
    );
  };

  useEffect(() => {
    if (!isQuizActive) return undefined;
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isQuizActive]);

  useEffect(() => {
    const handlePopState = () => {
      if ((mode === 'practice' || mode === 'exam') && !window.confirm('You have an active quiz in progress. Leave now and discard your current session?')) {
        window.history.pushState(null, '', window.location.href);
        return;
      }
      isPopStateRef.current = true;`;

if (!src.includes('confirmLeaveActiveQuiz')) {
  src = src.replace(
    `  useEffect(() => {\n    const handlePopState = () => {\n      isPopStateRef.current = true;`,
    quizGuardHelper
  );
}

// 2. Allow Guest Mode for Practice Quizzes while requiring auth for Timed Exam
src = src.replace(
  `  const startSession = (chosenMode, overrideFilter = null) => {\n    requireAuth(() => launchSession(chosenMode, overrideFilter));\n  };`,
  `  const startSession = (chosenMode, overrideFilter = null) => {\n    if (chosenMode === 'practice') {\n      launchSession(chosenMode, overrideFilter);\n      return;\n    }\n    requireAuth(() => launchSession(chosenMode, overrideFilter));\n  };`
);

// 3. Guard Logo & Top Nav Tabs against accidental quiz exit
src = src.replace(
  `            <div\n              onClick={() => {\n                setSelectedCert(null);\n                setMode(null);\n                setSelectedVendor('All');\n                setActiveTab('certs');\n              }}`,
  `            <div\n              onClick={() => {\n                if (!confirmLeaveActiveQuiz()) return;\n                setSelectedCert(null);\n                setMode(null);\n                setSelectedVendor('All');\n                setActiveTab('certs');\n              }}`
);

for (const tab of ['certs', 'guides', 'compare', 'testimonials', 'forum', 'profile']) {
  const re = new RegExp(
    `(<button\\s+onClick=\\{\\(\\) => \\{\\s*)(setActiveTab\\('${tab}'\\);\\s*setSelectedCert\\(null\\);\\s*setMode\\(null\\);)`,
    'g'
  );
  src = src.replace(re, `$1if (!confirmLeaveActiveQuiz()) return;\n                  $2`);
}

// Remove redundant top-header Pre-Mock CTA pill so My Profile never clips
src = src.replace(
  /\s*\{\/\* Primary Pre-Mock CTA Pill in Header \*\/\}\s*<button[\s\S]*?<span>Pre-Mock Test<\/span>\s*<\/button>/,
  ''
);

// 4. Handle expired Exam Target & Goal dates cleanly (daysLeft <= 0)
src = src.replace(
  `                                  {dailyMetrics.daysLeft !== null && (\n                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-full">\n                                      <Calendar className="w-3 h-3" /> {dailyMetrics.daysLeft}d left\n                                    </span>\n                                  )}`,
  `                                  {dailyMetrics.daysLeft !== null && (\n                                    dailyMetrics.daysLeft > 0 ? (\n                                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-200/80 px-2 py-0.5 rounded-full">\n                                        <Calendar className="w-3 h-3" /> {dailyMetrics.daysLeft}d left\n                                      </span>\n                                    ) : (\n                                      <button\n                                        type="button"\n                                        onClick={() => setEditingGoal(true)}\n                                        className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-900 bg-rose-100 hover:bg-rose-200 px-2 py-0.5 rounded-full transition cursor-pointer"\n                                      >\n                                        <Calendar className="w-3 h-3" /> Target date passed — Set next goal\n                                      </button>\n                                    )\n                                  )}`
);

// 5. Prevent Microsoft Azure · AZ-900 badge from wrapping onto two lines
src = src.replace(
  /className=\{`text-\[11px\] font-bold px-2\.5 py-0\.5 rounded-md \$\{theme\.badge\}`\}\s*>\s*\{cert\.provider\}[^<]*\{cert\.code\}/,
  `className={\`text-[11px] font-bold px-2.5 py-0.5 rounded-md whitespace-nowrap shrink-0 \${theme.badge}\`}\n                              >\n                                {cert.provider} · {cert.code}`
);

fs.writeFileSync(filePath, src, 'utf8');
console.log('✓ Batch 1 written');

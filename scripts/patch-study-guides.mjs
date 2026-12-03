import fs from 'fs';

const file = 'src/StudyGuidesTab.jsx';
let src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

src = src
  .replace(/â€“/g, '–')
  .replace(/â€”/g, '—')
  .replace(/â†’/g, '→')
  .replace(/â€¢/g, '•');

src = src.replace(
  `  LayoutGrid, Presentation, Lightbulb, HelpCircle, CheckCircle2\n} from 'lucide-react';`,
  `  LayoutGrid, Presentation, Lightbulb, HelpCircle, CheckCircle2, Zap, Clock\n} from 'lucide-react';`
);

src = src.replace(
  `  const [viewMode, setViewMode] = useState('deck'); // 'deck' | 'grid'`,
  `  const [viewMode, setViewMode] = useState('deck'); // 'deck' | 'grid' | 'recap'\n  const [recapsMap, setRecapsMap] = useState({});\n\n  useEffect(() => {\n    fetch('/data/recaps.json')\n      .then((r) => (r.ok ? r.json() : {}))\n      .then((d) => setRecapsMap(d || {}))\n      .catch(() => {});\n  }, []);`
);

src = src.replace(
  `            <button\n              type="button"\n              onClick={() => setViewMode('grid')}\n              className={\`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition \${\n                viewMode === 'grid'\n                  ? 'bg-white text-emerald-950 shadow-xs'\n                  : 'text-emerald-100 hover:text-white'\n              }\`}\n            >\n              <LayoutGrid className="w-3.5 h-3.5" />\n              <span>All Postcards</span>\n            </button>\n          </div>`,
  `            <button\n              type="button"\n              onClick={() => setViewMode('grid')}\n              className={\`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition \${\n                viewMode === 'grid'\n                  ? 'bg-white text-emerald-950 shadow-xs'\n                  : 'text-emerald-100 hover:text-white'\n              }\`}\n            >\n              <LayoutGrid className="w-3.5 h-3.5" />\n              <span>All Postcards</span>\n            </button>\n            <button\n              type="button"\n              onClick={() => setViewMode('recap')}\n              className={\`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition \${\n                viewMode === 'recap'\n                  ? 'bg-amber-300 text-emerald-950 font-bold shadow-xs'\n                  : 'text-amber-200 hover:text-white'\n              }\`}\n            >\n              <Zap className="w-3.5 h-3.5" />\n              <span>1-Min Cheat Sheet</span>\n            </button>\n          </div>`
);

const recapViewBlock = `      {/* 1-Minute Last-Minute Exam Cheat Sheet View */}
      {viewMode === 'recap' && (() => {
        const recap = recapsMap[activeDeck.id];
        if (!recap) {
          return (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-sm text-slate-600">
              Loading 1-Minute Exam Cheat Sheet for {activeDeck.code}...
            </div>
          );
        }
        return (
          <div className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white border border-emerald-200 rounded-2xl p-4 shadow-2xs">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-emerald-800 mb-2.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>0–20s • Core Rules</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                  {(recap.seconds0to20 || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-rose-200 rounded-2xl p-4 shadow-2xs">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-rose-800 mb-2.5">
                  <Clock className="w-3.5 h-3.5 text-rose-600" />
                  <span>20–40s • Exam Traps</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                  {(recap.seconds20to40 || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-rose-600 font-bold mt-0.5">!</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-amber-200 rounded-2xl p-4 shadow-2xs">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-amber-900 mb-2.5">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>40–60s • Fast Elimination</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                  {(recap.seconds40to60 || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
              <div className="bg-emerald-950 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
                <span>Scenario → Winning Architecture Decision Matrix</span>
                <span className="font-mono text-amber-300">{activeDeck.code}</span>
              </div>
              <div className="divide-y divide-slate-200">
                {(recap.decisionMatrix || []).map((row, idx) => (
                  <div key={idx} className="p-3.5 grid sm:grid-cols-2 gap-2 text-xs">
                    <div className="font-medium text-slate-800">{row.scenario}</div>
                    <div className="font-semibold text-emerald-900 bg-emerald-50 border border-emerald-200/80 rounded-lg px-2.5 py-1.5">
                      → {row.choice}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })()}

      {/* Filter & Progress Controls */}`;

src = src.replace(`      {/* Filter & Progress Controls */}`, recapViewBlock);
src = src.replace(
  `      {viewMode === 'deck' ? (`,
  `      {viewMode === 'recap' ? null : viewMode === 'deck' ? (`
);

fs.writeFileSync(file, src, 'utf8');
console.log('✓ Patched src/StudyGuidesTab.jsx with 1-Min Exam Cheat Sheets');

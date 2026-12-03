import fs from 'fs';
let sg = fs.readFileSync('src/StudyGuidesTab.jsx', 'utf8').replace(/\r\n/g, '\n')
  .replace(/â€“/g, '–').replace(/â€”/g, '—').replace(/â†’/g, '→').replace(/â€¢/g, '•');
sg = sg.replace('LayoutGrid, Presentation, Lightbulb, HelpCircle, CheckCircle2', 'LayoutGrid, Presentation, Lightbulb, HelpCircle, CheckCircle2, Zap, Clock');
sg = sg.replace("const [viewMode, setViewMode] = useState('deck'); // 'deck' | 'grid'", "const [viewMode, setViewMode] = useState('deck');\n  const [recapsMap, setRecapsMap] = useState({});\n  useEffect(() => { fetch('/data/recaps.json').then(r => r.ok ? r.json() : {}).then(d => setRecapsMap(d || {})).catch(() => {}); }, []);");
sg = sg.replace('<span>All Postcards</span>\n            </button>\n          </div>', '<span>All Postcards</span></button><button type="button" onClick={() => setViewMode(\'recap\')} className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition ${viewMode === \'recap\' ? \'bg-amber-300 text-emerald-950 font-bold shadow-xs\' : \'text-amber-200 hover:text-white\'}`}><Zap className="w-3.5 h-3.5" /><span>1-Min Cheat Sheet</span></button></div>');
const ui = `{viewMode === 'recap' && (() => {
  const r = recapsMap[activeDeck.id];
  if (!r) return <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-sm">Loading Cheat Sheet...</div>;
  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white border border-emerald-200 rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-emerald-800 mb-2"><Clock className="w-3.5 h-3.5" /><span>0-20s Core Rules</span></div>
          <ul className="space-y-1.5 text-xs text-slate-700">{(r.seconds0to20 || []).map((t, i) => <li key={i}>• {t}</li>)}</ul>
        </div>
        <div className="bg-white border border-rose-200 rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-rose-800 mb-2"><Clock className="w-3.5 h-3.5" /><span>20-40s Exam Traps</span></div>
          <ul className="space-y-1.5 text-xs text-slate-700">{(r.seconds20to40 || []).map((t, i) => <li key={i}>! {t}</li>)}</ul>
        </div>
        <div className="bg-white border border-amber-200 rounded-2xl p-4">
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-amber-900 mb-2"><Clock className="w-3.5 h-3.5" /><span>40-60s Fast Elimination</span></div>
          <ul className="space-y-1.5 text-xs text-slate-700">{(r.seconds40to60 || []).map((t, i) => <li key={i}>✓ {t}</li>)}</ul>
        </div>
      </div>
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="bg-emerald-950 text-white px-4 py-2 text-xs font-bold uppercase">Scenario Decision Matrix ({activeDeck.code})</div>
        <div className="divide-y divide-slate-200">{(r.decisionMatrix || []).map((x, i) => <div key={i} className="p-3 grid sm:grid-cols-2 gap-2 text-xs"><div className="font-medium text-slate-800">{x.scenario}</div><div className="font-semibold text-emerald-900 bg-emerald-50 rounded-lg px-2.5 py-1">→ {x.choice}</div></div>)}</div>
      </div>
    </div>
  );
})()}
      {/* Filter & Progress Controls */}`;
sg = sg.replace('{/* Filter & Progress Controls */}', ui).replace("{viewMode === 'deck' ? (", "{viewMode === 'recap' ? null : viewMode === 'deck' ? (");
fs.writeFileSync('src/StudyGuidesTab.jsx', sg, 'utf8');
console.log('✓ StudyGuidesTab.jsx patched');

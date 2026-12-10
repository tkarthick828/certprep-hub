import { useEffect, useMemo, useState } from 'react';
import { Flame, CheckCircle2, Share2, Shuffle, ArrowUp, ArrowDown, ArrowRight, RotateCcw } from 'lucide-react';
import { getTodaysPuzzles, shuffleWithSeed } from './data/dailyPuzzles';

const STORAGE_KEY = 'cph_daily_puzzles_v1';

function loadPuzzleProgress(dateStr) {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      streak: raw.streak || 0,
      lastSolvedDate: raw.lastSolvedDate || null,
      days: raw.days || {},
      today: raw.days?.[dateStr] || {},
    };
  } catch {
    return { streak: 0, lastSolvedDate: null, days: {}, today: {} };
  }
}

function savePuzzleSolved(dateStr, gameKey, meta = {}) {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const days = raw.days || {};
    const today = { ...(days[dateStr] || {}), [gameKey]: { solved: true, ...meta } };
    days[dateStr] = today;

    let streak = raw.streak || 0;
    let lastSolvedDate = raw.lastSolvedDate || null;
    if (lastSolvedDate !== dateStr) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      streak = lastSolvedDate === yesterday ? streak + 1 : 1;
      lastSolvedDate = dateStr;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ streak, lastSolvedDate, days }));
    return { streak, lastSolvedDate, today };
  } catch {
    return null;
  }
}

export default function PuzzlesHub({ onBackHome }) {
  const { puzzleNumber, dateStr, arch, wend, flow } = useMemo(() => getTodaysPuzzles(), []);
  const [activeGame, setActiveGame] = useState('arch');
  const [progress, setProgress] = useState(() => loadPuzzleProgress(dateStr));
  const [copied, setCopied] = useState(false);

  // ArchMatch state
  const [archTiles, setArchTiles] = useState(() =>
    shuffleWithSeed(
      arch.groups.flatMap((g, gIdx) => g.items.map((label) => ({ label, groupIdx: gIdx }))),
      puzzleNumber * 101
    )
  );
  const [selectedLabels, setSelectedLabels] = useState([]);
  const [solvedGroups, setSolvedGroups] = useState([]);
  const [archMistakes, setArchMistakes] = useState(0);
  const [archMsg, setArchMsg] = useState('');

  // TechWend state
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [wendStatus, setWendStatus] = useState('playing'); // playing | won | lost

  // FlowZip state
  const [flowSteps, setFlowSteps] = useState(() => shuffleWithSeed(flow.steps, puzzleNumber * 303));
  const [flowSeconds, setFlowSeconds] = useState(0);
  const [flowSolved, setFlowSolved] = useState(false);
  const [flowMsg, setFlowMsg] = useState('');

  useEffect(() => {
    if (activeGame !== 'flow' || flowSolved) return;
    const t = setInterval(() => setFlowSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [activeGame, flowSolved]);

  // Physical keyboard for TechWend
  useEffect(() => {
    if (activeGame !== 'wend' || wendStatus !== 'playing') return;
    const onKey = (e) => {
      if (e.key === 'Enter') submitWendGuess();
      else if (e.key === 'Backspace') setCurrentGuess((g) => g.slice(0, -1));
      else if (/^[a-zA-Z]$/.test(e.key) && currentGuess.length < 5) {
        setCurrentGuess((g) => (g + e.key.toUpperCase()).slice(0, 5));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const markSolved = (gameKey, meta) => {
    const updated = savePuzzleSolved(dateStr, gameKey, meta);
    if (updated) setProgress((p) => ({ ...p, ...updated }));
  };

  // ArchMatch handlers
  const toggleTile = (label) => {
    if (solvedGroups.length >= 4 || archMistakes >= 3) return;
    setSelectedLabels((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : prev.length < 4 ? [...prev, label] : prev
    );
    setArchMsg('');
  };

  const submitArchGroup = () => {
    if (selectedLabels.length !== 4) return;
    const chosen = archTiles.filter((t) => selectedLabels.includes(t.label));
    const gIdx = chosen[0].groupIdx;
    if (chosen.every((t) => t.groupIdx === gIdx)) {
      const nextSolved = [...solvedGroups, gIdx];
      setSolvedGroups(nextSolved);
      setArchTiles((prev) => prev.filter((t) => t.groupIdx !== gIdx));
      setSelectedLabels([]);
      setArchMsg(`Matched: ${arch.groups[gIdx].title}!`);
      if (nextSolved.length === 4) markSolved('arch', { mistakes: archMistakes });
    } else {
      const nextM = archMistakes + 1;
      setArchMistakes(nextM);
      setSelectedLabels([]);
      setArchMsg(nextM >= 3 ? 'Out of mistakes! Review the groups below.' : 'Not a group — try again.');
    }
  };

  // TechWend handlers
  const submitWendGuess = () => {
    if (currentGuess.length !== 5 || wendStatus !== 'playing') return;
    const next = [...guesses, currentGuess];
    setGuesses(next);
    setCurrentGuess('');
    if (currentGuess === wend.word) {
      setWendStatus('won');
      markSolved('wend', { attempts: next.length });
    } else if (next.length >= 5) {
      setWendStatus('lost');
    }
  };

  // FlowZip handlers
  const moveStep = (idx, dir) => {
    if (flowSolved) return;
    const target = idx + dir;
    if (target < 0 || target >= flowSteps.length) return;
    const copy = [...flowSteps];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setFlowSteps(copy);
    setFlowMsg('');
  };

  const checkFlowOrder = () => {
    const isCorrect = flowSteps.every((step, idx) => step === flow.steps[idx]);
    if (isCorrect) {
      setFlowSolved(true);
      setFlowMsg(`Solved in ${flowSeconds}s!`);
      markSolved('flow', { seconds: flowSeconds });
    } else {
      setFlowMsg('Not quite in execution order yet — check the sequence.');
    }
  };

  const solvedCount = ['arch', 'wend', 'flow'].filter((k) => progress.today?.[k]?.solved).length;

  const copyShareResult = () => {
    const a = progress.today?.arch?.solved ? '🟩' : '⬜';
    const w = progress.today?.wend?.solved ? '🟩' : '⬜';
    const f = progress.today?.flow?.solved ? '🟩' : '⬜';
    const txt = `AI Mock Certs Daily Puzzles #${puzzleNumber} (${solvedCount}/3)\nArchMatch ${a} | TechWend ${w} | FlowZip ${f}\n🔥 ${progress.streak} day streak\nhttps://aimockcerts.com/puzzles/`;
    navigator.clipboard?.writeText(txt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const currentExam = activeGame === 'arch' ? arch : activeGame === 'wend' ? wend : flow;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
      {/* Header */}
      <div className="rounded-2xl bg-emerald-950 text-white p-5 border border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-300 font-bold uppercase tracking-wider">
            <span>Daily Cloud &amp; AI Puzzles • #{puzzleNumber}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold mt-1">Today&apos;s 60-Second Cert Puzzles</h1>
          <p className="text-xs text-emerald-200 mt-0.5">Sharpen architecture, terminology, and protocol order every day.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-900 border border-emerald-700 text-xs font-bold text-amber-300">
            <Flame className="w-3.5 h-3.5" />
            {progress.streak} day streak
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-900 border border-emerald-700 text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            {solvedCount}/3 solved
          </span>
          <button
            type="button"
            onClick={copyShareResult}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            {copied ? 'Copied!' : 'Copy Share Result'}
          </button>
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="px-3 py-1.5 rounded-xl border border-emerald-700 text-xs font-semibold text-emerald-100 hover:bg-emerald-900 cursor-pointer"
            >
              ← All Exams
            </button>
          )}
        </div>
      </div>

      {/* Game Switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'arch', label: `ArchMatch #${puzzleNumber}`, sub: '4×4 Grouping', done: progress.today?.arch?.solved },
          { key: 'wend', label: `TechWend #${puzzleNumber}`, sub: '5-Letter Term', done: progress.today?.wend?.solved },
          { key: 'flow', label: `FlowZip #${puzzleNumber}`, sub: 'Order Steps', done: progress.today?.flow?.solved },
        ].map((g) => (
          <button
            key={g.key}
            type="button"
            onClick={() => setActiveGame(g.key)}
            className={`flex-1 min-w-[140px] px-4 py-2.5 rounded-xl border text-left transition cursor-pointer ${
              activeGame === g.key
                ? 'bg-emerald-950 text-white border-emerald-800 shadow-xs'
                : 'bg-white dark:bg-emerald-950/50 text-stone-800 dark:text-emerald-100 border-stone-200 dark:border-emerald-800 hover:border-emerald-500'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">{g.label}</span>
              {g.done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
            </div>
            <div className="text-[11px] opacity-75">{g.sub}</div>
          </button>
        ))}
      </div>

      {/* Active Game Area */}
      <div className="rounded-2xl bg-white dark:bg-emerald-950/60 border border-stone-200 dark:border-emerald-800 p-5 space-y-4">
        {activeGame === 'arch' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-stone-600 dark:text-emerald-200">
                Group 16 terms into 4 hidden categories • Mistakes: {archMistakes}/3
              </p>
              <button
                type="button"
                onClick={() => setArchTiles((t) => shuffleWithSeed(t, Date.now()))}
                className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border border-stone-300 dark:border-emerald-700 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" /> Shuffle
              </button>
            </div>

            {solvedGroups.map((gIdx) => (
              <div key={gIdx} className="rounded-xl bg-emerald-900 text-white p-3 space-y-1">
                <div className="text-xs font-bold text-amber-300">{arch.groups[gIdx].title}</div>
                <div className="text-xs font-mono">{arch.groups[gIdx].items.join(' • ')}</div>
                <div className="text-[11px] text-emerald-200">{arch.groups[gIdx].takeaway}</div>
              </div>
            ))}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {archTiles.map((tile) => {
                const isSel = selectedLabels.includes(tile.label);
                return (
                  <button
                    key={tile.label}
                    type="button"
                    onClick={() => toggleTile(tile.label)}
                    className={`px-3 py-3 rounded-xl border text-xs font-bold text-center transition cursor-pointer ${
                      isSel
                        ? 'bg-emerald-800 text-white border-emerald-700'
                        : 'bg-stone-50 dark:bg-emerald-900/40 text-stone-900 dark:text-emerald-100 border-stone-200 dark:border-emerald-800 hover:border-emerald-500'
                    }`}
                  >
                    {tile.label}
                  </button>
                );
              })}
            </div>

            {archMsg && <p className="text-xs font-semibold text-emerald-700 dark:text-amber-300">{archMsg}</p>}
            <button
              type="button"
              disabled={selectedLabels.length !== 4}
              onClick={submitArchGroup}
              className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
            >
              Submit Group ({selectedLabels.length}/4)
            </button>
          </div>
        )}

        {activeGame === 'wend' && (
          <div className="space-y-4 max-w-md mx-auto">
            <p className="text-xs text-center text-stone-600 dark:text-emerald-200">
              Guess the 5-letter Cloud/AI/Security term in 5 tries.
            </p>
            {guesses.length >= 2 && (
              <div className="text-xs text-center bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-xl px-3 py-2 text-amber-900 dark:text-amber-200">
                <strong>Domain Hint:</strong> {wend.hint}
              </div>
            )}

            <div className="space-y-1.5">
              {[0, 1, 2, 3, 4].map((rowIdx) => {
                const guess = guesses[rowIdx] || (rowIdx === guesses.length ? currentGuess : '');
                const isSubmitted = rowIdx < guesses.length;
                return (
                  <div key={rowIdx} className="grid grid-cols-5 gap-1.5">
                    {[0, 1, 2, 3, 4].map((colIdx) => {
                      const ch = guess[colIdx] || '';
                      let cls = 'bg-stone-50 dark:bg-emerald-900/40 border-stone-300 dark:border-emerald-700 text-stone-900 dark:text-white';
                      if (isSubmitted) {
                        if (wend.word[colIdx] === ch) cls = 'bg-emerald-600 border-emerald-600 text-white';
                        else if (wend.word.includes(ch)) cls = 'bg-amber-500 border-amber-500 text-white';
                        else cls = 'bg-stone-500 border-stone-500 text-white';
                      }
                      return (
                        <div key={colIdx} className={`h-11 rounded-lg border-2 flex items-center justify-center font-mono font-extrabold text-base ${cls}`}>
                          {ch}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {wendStatus !== 'playing' && (
              <p className="text-xs text-center font-bold text-emerald-700 dark:text-amber-300">
                {wendStatus === 'won' ? `Solved! Term: ${wend.word}` : `Answer: ${wend.word}`}
              </p>
            )}

            {/* Mobile On-Screen Keyboard */}
            <div className="space-y-1 pt-2">
              {['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map((row, rIdx) => (
                <div key={rIdx} className="flex justify-center gap-1">
                  {rIdx === 2 && (
                    <button
                      type="button"
                      onClick={submitWendGuess}
                      className="px-2.5 py-2 rounded-lg bg-emerald-700 text-white text-[11px] font-bold cursor-pointer"
                    >
                      ENTER
                    </button>
                  )}
                  {row.split('').map((letter) => (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => wendStatus === 'playing' && currentGuess.length < 5 && setCurrentGuess((g) => g + letter)}
                      className="w-7 sm:w-8 py-2 rounded-lg bg-stone-200 dark:bg-emerald-900 text-stone-900 dark:text-white text-xs font-bold cursor-pointer"
                    >
                      {letter}
                    </button>
                  ))}
                  {rIdx === 2 && (
                    <button
                      type="button"
                      onClick={() => setCurrentGuess((g) => g.slice(0, -1))}
                      className="px-2.5 py-2 rounded-lg bg-stone-300 dark:bg-emerald-800 text-stone-900 dark:text-white text-[11px] font-bold cursor-pointer"
                    >
                      DEL
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeGame === 'flow' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-stone-900 dark:text-white">{flow.title}</h3>
                <p className="text-xs text-stone-500 dark:text-emerald-300">Arrange steps in exact execution order</p>
              </div>
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-950 text-amber-300">
                ⏱ {flowSeconds}s
              </span>
            </div>

            <div className="space-y-2">
              {flowSteps.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl border border-stone-200 dark:border-emerald-800 bg-stone-50 dark:bg-emerald-900/30"
                >
                  <span className="text-xs font-medium text-stone-800 dark:text-emerald-100">
                    <strong className="font-mono text-emerald-700 dark:text-amber-300 mr-2">{idx + 1}.</strong>
                    {step}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveStep(idx, -1)}
                      disabled={idx === 0 || flowSolved}
                      className="p-1.5 rounded-lg border border-stone-300 dark:border-emerald-700 disabled:opacity-30 cursor-pointer"
                      aria-label="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveStep(idx, 1)}
                      disabled={idx === flowSteps.length - 1 || flowSolved}
                      className="p-1.5 rounded-lg border border-stone-300 dark:border-emerald-700 disabled:opacity-30 cursor-pointer"
                      aria-label="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {flowMsg && <p className="text-xs font-bold text-emerald-700 dark:text-amber-300">{flowMsg}</p>}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={checkFlowOrder}
                disabled={flowSolved}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
              >
                Check Order
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlowSteps(shuffleWithSeed(flow.steps, Date.now()));
                  setFlowSolved(false);
                  setFlowMsg('');
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-700 text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>
        )}

        {/* Exam Takeaway + CTA */}
        <div className="pt-3 border-t border-stone-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-stone-600 dark:text-emerald-200">
            <strong>Exam Takeaway:</strong> {currentExam.examTakeaway}
          </p>
          <a
            href={`/exams/${currentExam.relatedExamSlug}/`}
            className="inline-flex items-center gap-1.5 shrink-0 px-3.5 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-amber-300 text-xs font-bold"
          >
            <span>Practice {currentExam.relatedExamSlug.toUpperCase()}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent } from 'react';
import {
  Terminal,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
  Circle,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { evaluateCommand, type LabSpec, type LabState } from '../lib/cliEngine';

interface TerminalEntry {
  id: number;
  kind: 'command' | 'stdout' | 'stderr' | 'system';
  text: string;
}

interface CliSandboxProps {
  lab: LabSpec;
  onComplete?: () => void;
}

export default function CliSandbox({ lab, onComplete }: CliSandboxProps) {
  const [state, setState] = useState<LabState>(() => ({ ...lab.initialState }));
  const [completedStepIds, setCompletedStepIds] = useState<string[]>([]);
  const [entries, setEntries] = useState<TerminalEntry[]>(() =>
    lab.welcomeBanner.map((line, i) => ({ id: i + 1, kind: 'system', text: line }))
  );
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [showHint, setShowHint] = useState(false);

  const nextIdRef = useRef(lab.welcomeBanner.length + 1);
  const outputRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Reset internal state whenever a different lab is loaded
  useEffect(() => {
    setState({ ...lab.initialState });
    setCompletedStepIds([]);
    setEntries(lab.welcomeBanner.map((line, i) => ({ id: i + 1, kind: 'system', text: line })));
    nextIdRef.current = lab.welcomeBanner.length + 1;
    setInput('');
    setHistory([]);
    setHistoryIdx(-1);
    setShowHint(false);
  }, [lab]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  const allComplete = lab.steps.length > 0 && completedStepIds.length === lab.steps.length;
  const nextStep = lab.steps.find((s) => !completedStepIds.includes(s.id));

  const appendEntries = (items: Array<{ kind: TerminalEntry['kind']; text: string }>) => {
    setEntries((prev) => {
      const additions: TerminalEntry[] = items
        .filter((it) => it.text.length > 0 || it.kind === 'command')
        .map((it) => {
          const id = nextIdRef.current;
          nextIdRef.current += 1;
          return { id, kind: it.kind, text: it.text };
        });
      return [...prev, ...additions];
    });
  };

  const handleReset = () => {
    setState({ ...lab.initialState });
    setCompletedStepIds([]);
    setEntries([
      ...lab.welcomeBanner.map((line, i) => ({ id: i + 1, kind: 'system' as const, text: line })),
      { id: lab.welcomeBanner.length + 1, kind: 'system' as const, text: 'Lab reset to initial state.' },
    ]);
    nextIdRef.current = lab.welcomeBanner.length + 2;
    setInput('');
    setHistoryIdx(-1);
    setShowHint(false);
    inputRef.current?.focus();
  };

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIdx(-1);
    setInput('');

    const result = evaluateCommand(trimmed, lab, state, completedStepIds);

    if (result.action === 'clear') {
      setEntries([]);
      return;
    }

    if (result.action === 'reset') {
      handleReset();
      return;
    }

    setState(result.nextState);
    setCompletedStepIds(result.completedStepIds);

    const newLines: Array<{ kind: TerminalEntry['kind']; text: string }> = [
      { kind: 'command', text: `${lab.prompt} ${trimmed}` },
    ];
    if (result.stdout) newLines.push({ kind: 'stdout', text: result.stdout });
    if (result.stderr) newLines.push({ kind: 'stderr', text: result.stderr });
    if (
      result.matchedStepId &&
      result.completedStepIds.length === lab.steps.length &&
      completedStepIds.length < lab.steps.length
    ) {
      newLines.push({
        kind: 'system',
        text: `All ${lab.steps.length} tasks completed! Great job.`,
      });
      onComplete?.();
    }
    appendEntries(newLines);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx === -1) return;
      const nextIdx = historyIdx + 1;
      if (nextIdx >= history.length) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx] ?? '');
      }
    }
  };

  const handleInsertChip = (chip: string) => {
    setInput((prev) => {
      if (!prev.trim()) return chip;
      return prev.endsWith(' ') ? `${prev}${chip}` : `${prev} ${chip}`;
    });
    inputRef.current?.focus();
  };

  return (
    <div className="w-full max-w-full min-w-0 grid lg:grid-cols-12 gap-5 items-start">
      {/* Task Checklist Column */}
      <aside className="lg:col-span-4 w-full max-w-full min-w-0 rounded-2xl border border-stone-200 dark:border-emerald-800/80 bg-white dark:bg-[#0B1F17] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-[10px] font-mono font-bold text-emerald-800 dark:text-emerald-300">
              {lab.vendor} • {lab.examCode}
            </span>
            <h2 className="mt-1.5 text-base font-extrabold text-stone-900 dark:text-white break-words">
              {lab.title}
            </h2>
          </div>
          <span className="shrink-0 text-xs font-mono font-bold text-emerald-700 dark:text-amber-300">
            {completedStepIds.length}/{lab.steps.length}
          </span>
        </div>

        <p className="text-xs text-stone-600 dark:text-emerald-100/80 leading-relaxed break-words">
          {lab.summary}
        </p>

        {/* Progress Bar */}
        <div className="h-2 w-full rounded-full bg-stone-100 dark:bg-emerald-950 overflow-hidden">
          <div
            className="h-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-300"
            style={{
              width: `${lab.steps.length ? Math.round((completedStepIds.length / lab.steps.length) * 100) : 0}%`,
            }}
          />
        </div>

        {/* Checklist Items */}
        <ul className="space-y-2.5">
          {lab.steps.map((step, idx) => {
            const done = completedStepIds.includes(step.id);
            const isCurrent = !done && nextStep?.id === step.id;
            return (
              <li
                key={step.id}
                className={`rounded-xl border p-3 transition min-w-0 ${
                  done
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700'
                    : isCurrent
                    ? 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-300 dark:border-amber-700/70'
                    : 'bg-stone-50/60 dark:bg-[#081711] border-stone-200 dark:border-emerald-900'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-stone-400 dark:text-emerald-700 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 space-y-1">
                    <div
                      className={`text-xs font-bold break-words ${
                        done
                          ? 'text-emerald-900 dark:text-emerald-200 line-through decoration-emerald-500/60'
                          : 'text-stone-900 dark:text-white'
                      }`}
                    >
                      {idx + 1}. {step.title}
                    </div>
                    <p className="text-[11px] text-stone-600 dark:text-emerald-100/75 leading-snug break-words">
                      {step.instruction}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Hint Toggle */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-3 py-1.5 text-xs font-bold text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </button>
          <button
            type="button"
            onClick={() => runCommand('help')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 dark:border-emerald-800 bg-white dark:bg-[#081711] px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-emerald-200 hover:border-emerald-400 transition cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 shrink-0" />
            help
          </button>
        </div>

        {showHint && nextStep && (
          <div className="rounded-xl border border-amber-300/80 dark:border-amber-700/70 bg-amber-50/90 dark:bg-amber-950/30 p-3 text-xs space-y-1.5 min-w-0">
            <div className="font-bold text-amber-900 dark:text-amber-300">
              Hint: {nextStep.title}
            </div>
            <p className="text-amber-950/85 dark:text-amber-100/90 break-words">{nextStep.hint}</p>
            <button
              type="button"
              onClick={() => {
                setInput(nextStep.exampleCommand);
                inputRef.current?.focus();
              }}
              className="mt-1 inline-block text-left font-mono text-[11px] bg-stone-900 text-emerald-300 px-2.5 py-1.5 rounded-lg break-all whitespace-pre-wrap w-full hover:bg-stone-800 cursor-pointer"
            >
              {nextStep.exampleCommand}
            </button>
            <span className="block text-[10px] text-amber-800/80 dark:text-amber-200/70">
              Tap the command above to load it into the terminal.
            </span>
          </div>
        )}

        {allComplete && (
          <div className="rounded-xl border border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-950/80 p-3.5 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-emerald-700 dark:text-amber-300 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1 min-w-0">
              <div className="font-extrabold text-emerald-900 dark:text-emerald-200">
                Lab Complete!
              </div>
              <p className="text-emerald-800/90 dark:text-emerald-100/80">
                You completed every task in this simulated environment. Hit Reset Lab to practice again without hints.
              </p>
            </div>
          </div>
        )}
      </aside>

      {/* Dark Terminal Column */}
      <section
        className="lg:col-span-8 w-full max-w-full min-w-0 rounded-2xl border border-emerald-800 bg-[#05120D] shadow-lg overflow-hidden flex flex-col"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Terminal Top Bar */}
        <div className="bg-[#0B1F17] border-b border-emerald-900 px-3.5 sm:px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </span>
            <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0 hidden sm:inline" />
            <span className="font-mono text-xs text-emerald-100 truncate">
              {lab.slug} — client-side sandbox ($0 backend)
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleReset();
            }}
            className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-emerald-700 bg-emerald-950 hover:bg-emerald-900 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 transition cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset Lab
          </button>
        </div>

        {/* Scrollable Terminal Output */}
        <div
          ref={outputRef}
          role="log"
          aria-live="polite"
          className="p-3.5 sm:p-4 font-mono text-xs leading-relaxed h-[320px] sm:h-[380px] overflow-y-auto overflow-x-hidden space-y-2"
        >
          {entries.map((entry) => (
            <pre
              key={entry.id}
              className={`font-mono whitespace-pre-wrap break-words m-0 ${
                entry.kind === 'command'
                  ? 'text-white font-semibold'
                  : entry.kind === 'stderr'
                  ? 'text-rose-400'
                  : entry.kind === 'system'
                  ? 'text-amber-300'
                  : 'text-emerald-200'
              }`}
            >
              {entry.text}
            </pre>
          ))}
        </div>

        {/* Quick-Insert Chips (always visible on mobile, also handy on desktop) */}
        {lab.quickChips && lab.quickChips.length > 0 && (
          <div className="border-t border-emerald-900/80 bg-[#081711] px-3 py-2 flex flex-wrap gap-1.5">
            {lab.quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleInsertChip(chip);
                }}
                className="rounded-md border border-emerald-800 bg-[#0B1F17] hover:bg-emerald-900/70 px-2 py-1 font-mono text-[11px] text-emerald-200 transition cursor-pointer break-all text-left"
              >
                + {chip}
              </button>
            ))}
          </div>
        )}

        {/* Command Input Row */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-emerald-900 bg-[#0B1F17] px-3.5 py-2.5 flex items-center gap-2 min-w-0"
        >
          <span className="font-mono text-xs font-bold text-emerald-400 shrink-0 hidden sm:inline">
            {lab.prompt}
          </span>
          <span className="font-mono text-xs font-bold text-emerald-400 shrink-0 sm:hidden">
            $
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g., help) and press Enter"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            aria-label="CLI command input"
            className="flex-1 min-w-0 bg-transparent font-mono text-xs text-white placeholder:text-emerald-200/40 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-lg bg-emerald-500 hover:bg-emerald-400 px-3 py-1 font-mono text-[11px] font-bold text-emerald-950 transition cursor-pointer"
          >
            Run
          </button>
        </form>
      </section>
    </div>
  );
}

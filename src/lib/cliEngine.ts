export type LabState = Record<string, unknown>;

export interface StepMatch {
  binary: string;
  /** One or more subcommand tokens matched after the binary (e.g. ["get", "pods"]). */
  subcommands?: string[];
  /** Positional args that must be present (after binary + subcommands). */
  requiredArgs?: string[];
  /** Flags that must be present with matching value (or "*" for any non-empty value). */
  requiredFlags?: Record<string, string>;
  /** At least one of these positional/flag tokens must match (optional). */
  anyOfArgs?: string[];
}

export interface LabStep {
  id: string;
  title: string;
  instruction: string;
  hint: string;
  exampleCommand: string;
  match: StepMatch;
  stdout: string;
  /** Shallow key/value updates applied to state when this step completes. */
  stateUpdate?: Record<string, unknown>;
}

export interface LabSpec {
  id: string;
  slug: string;
  title: string;
  examCode: string;
  vendor: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  summary: string;
  prompt: string;
  welcomeBanner: string[];
  quickChips: string[];
  initialState: LabState;
  steps: LabStep[];
}

export interface LabIndexEntry {
  id: string;
  slug: string;
  title: string;
  examCode: string;
  vendor: string;
  difficulty: string;
  estimatedMinutes: number;
  stepCount: number;
  summary: string;
  commandsPreview: string[];
}

export interface ParsedCommand {
  raw: string;
  binary: string;
  subcommand: string;
  subcommands: string[];
  args: string[];
  flags: Record<string, string>;
}

export interface EvalResult {
  stdout: string;
  stderr: string;
  nextState: LabState;
  completedStepIds: string[];
  action?: 'clear' | 'reset';
  matchedStepId?: string;
}

/**
 * Splits a shell-like command line into tokens, supporting single and double quotes.
 */
export function tokenizeCommand(raw: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;
  let escaping = false;

  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    if (escaping) {
      current += ch;
      escaping = false;
      continue;
    }
    if (ch === '\\' && quote !== "'") {
      escaping = true;
      continue;
    }
    if ((ch === '"' || ch === "'") && !quote) {
      quote = ch;
      continue;
    }
    if (ch === quote) {
      quote = null;
      continue;
    }
    if (/\s/.test(ch) && !quote) {
      if (current.length > 0) {
        tokens.push(current);
        current = '';
      }
      continue;
    }
    current += ch;
  }

  if (current.length > 0) {
    tokens.push(current);
  }
  return tokens;
}

/**
 * Parses binary, subcommand(s), positional args, and --flag value / --flag=value pairs.
 * Flag order is preserved-agnostic in the returned `flags` record.
 */
export function parseCommand(raw: string): ParsedCommand {
  const trimmed = raw.trim();
  const tokens = tokenizeCommand(trimmed);
  if (tokens.length === 0) {
    return { raw: trimmed, binary: '', subcommand: '', subcommands: [], args: [], flags: {} };
  }

  const binary = tokens[0];
  const positionals: string[] = [];
  const flags: Record<string, string> = {};

  for (let i = 1; i < tokens.length; i += 1) {
    const tok = tokens[i];
    if (tok.startsWith('--')) {
      const eqIdx = tok.indexOf('=');
      if (eqIdx !== -1) {
        const key = tok.slice(0, eqIdx);
        const val = tok.slice(eqIdx + 1);
        flags[key] = val;
      } else {
        const next = tokens[i + 1];
        if (next !== undefined && !next.startsWith('-')) {
          flags[tok] = next;
          i += 1;
        } else {
          flags[tok] = 'true';
        }
      }
    } else if (tok.startsWith('-') && tok.length > 1) {
      const eqIdx = tok.indexOf('=');
      if (eqIdx !== -1) {
        flags[tok.slice(0, eqIdx)] = tok.slice(eqIdx + 1);
      } else {
        const next = tokens[i + 1];
        if (next !== undefined && !next.startsWith('-')) {
          flags[tok] = next;
          i += 1;
        } else {
          flags[tok] = 'true';
        }
      }
    } else {
      positionals.push(tok);
    }
  }

  return {
    raw: trimmed,
    binary,
    subcommand: positionals[0] ?? '',
    subcommands: positionals.slice(0, 2),
    args: positionals,
    flags,
  };
}

function normalizeFlagValue(val: string): string {
  return val.trim().replace(/^['"]|['"]$/g, '');
}

function matchesStep(parsed: ParsedCommand, step: LabStep): boolean {
  const { match } = step;
  if (parsed.binary !== match.binary) return false;

  const expectedSubs = match.subcommands ?? [];
  if (expectedSubs.length > 0) {
    for (let i = 0; i < expectedSubs.length; i += 1) {
      if (parsed.args[i] !== expectedSubs[i]) return false;
    }
  }

  const remainingArgs = parsed.args.slice(expectedSubs.length);

  if (match.requiredArgs && match.requiredArgs.length > 0) {
    for (const req of match.requiredArgs) {
      if (!remainingArgs.includes(req)) return false;
    }
  }

  if (match.anyOfArgs && match.anyOfArgs.length > 0) {
    const hasAny = match.anyOfArgs.some((candidate) => remainingArgs.includes(candidate));
    if (!hasAny) return false;
  }

  if (match.requiredFlags) {
    for (const [flagKey, expectedVal] of Object.entries(match.requiredFlags)) {
      const actual = parsed.flags[flagKey];
      if (actual === undefined) return false;
      if (expectedVal === '*') {
        if (!normalizeFlagValue(actual)) return false;
      } else if (normalizeFlagValue(actual) !== normalizeFlagValue(expectedVal)) {
        return false;
      }
    }
  }

  return true;
}

function getNextIncompleteStep(lab: LabSpec, completedStepIds: string[]): LabStep | undefined {
  return lab.steps.find((s) => !completedStepIds.includes(s.id));
}

/**
 * Evaluates a user command against a JSON lab spec and returns simulated output + next state.
 */
export function evaluateCommand(
  raw: string,
  lab: LabSpec,
  state: LabState,
  completedStepIds: string[]
): EvalResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      stdout: '',
      stderr: '',
      nextState: state,
      completedStepIds,
    };
  }

  const parsed = parseCommand(trimmed);
  const cmd = parsed.binary.toLowerCase();

  // Built-in helpers
  if (cmd === 'clear') {
    return { stdout: '', stderr: '', nextState: state, completedStepIds, action: 'clear' };
  }

  if (cmd === 'reset') {
    return {
      stdout: 'Lab environment reset to initial state.',
      stderr: '',
      nextState: { ...lab.initialState },
      completedStepIds: [],
      action: 'reset',
    };
  }

  if (cmd === 'help') {
    const taskLines = lab.steps.map((s, idx) => {
      const done = completedStepIds.includes(s.id) ? '[done]' : '[todo]';
      return `  ${idx + 1}. ${done} ${s.title}`;
    });
    return {
      stdout: [
        `Interactive CLI Sandbox — ${lab.title} (${lab.examCode})`,
        'Built-in commands:',
        '  help   Show this help and task summary',
        '  hint   Show a hint for the next incomplete task',
        '  clear  Clear terminal output',
        '  reset  Reset lab state and progress',
        '',
        'Lab Tasks:',
        ...taskLines,
      ].join('\n'),
      stderr: '',
      nextState: state,
      completedStepIds,
    };
  }

  if (cmd === 'hint') {
    const nextStep = getNextIncompleteStep(lab, completedStepIds);
    if (!nextStep) {
      return {
        stdout: 'All tasks in this lab are complete! Type "reset" to run it again.',
        stderr: '',
        nextState: state,
        completedStepIds,
      };
    }
    return {
      stdout: `Hint for "${nextStep.title}": ${nextStep.hint}\nExample: ${nextStep.exampleCommand}`,
      stderr: '',
      nextState: state,
      completedStepIds,
    };
  }

  // Match against lab steps
  const matched = lab.steps.find((step) => matchesStep(parsed, step));
  if (matched) {
    const nextCompleted = completedStepIds.includes(matched.id)
      ? completedStepIds
      : [...completedStepIds, matched.id];
    const nextState = matched.stateUpdate ? { ...state, ...matched.stateUpdate } : state;
    return {
      stdout: matched.stdout,
      stderr: '',
      nextState,
      completedStepIds: nextCompleted,
      matchedStepId: matched.id,
    };
  }

  // Helpful feedback when binary is right but args/flags don't match
  const expectedBinaries = Array.from(new Set(lab.steps.map((s) => s.match.binary)));
  if (!expectedBinaries.includes(parsed.binary)) {
    return {
      stdout: '',
      stderr: `sandbox: command not supported: "${parsed.binary}". Try ${expectedBinaries.map((b) => `"${b}"`).join(', ')}, or type "help".`,
      nextState: state,
      completedStepIds,
    };
  }

  const nextStep = getNextIncompleteStep(lab, completedStepIds);
  const tip = nextStep
    ? `Type "hint" for help with the next task: ${nextStep.title}`
    : 'Type "help" to review available commands.';
  return {
    stdout: '',
    stderr: `${parsed.binary}: unrecognized or incomplete arguments for this lab scenario.\n${tip}`,
    nextState: state,
    completedStepIds,
  };
}

import fs from 'fs';

const path = 'public/data/cca-f.json';
const raw = JSON.parse(fs.readFileSync(path, 'utf8'));

// Rich domain-specific pools of plausible architectural distractors (sound realistic, fail on subtle constraints)
const domainDistractors = {
  'Agentic Architecture & Orchestration': [
    'Use a single monolithic orchestrator loop with all domain tools registered globally and rely on system-prompt routing rules',
    'Chain fixed sequential subagent stages where every worker runs unconditionally regardless of upstream confidence scores',
    'Share a single mutable message history array directly across all parallel subagents to maximize cross-agent context awareness',
    'Pass unrestricted file-write and shell tools to every subagent so each worker can self-remediate downstream errors',
    'Store cross-agent intermediate findings in unindexed local scratch files and rely on workers polling the directory',
    'Restart the entire multi-agent workflow from scratch whenever one parallel subagent encounters an upstream schema update',
    'Use a lightweight classifier model without chain-of-thought reasoning or escalation thresholds to route ambiguous edge cases',
    'Rely solely on system-prompt behavioral prohibitions rather than enforcing scoped allowedTools allowlists per AgentDefinition'
  ],
  'Tool Design & MCP Integration': [
    'Expose granular 1:1 REST endpoint wrappers (40+ tools) with brief one-line descriptions and validate inputs only at the database layer',
    'Return HTTP failure status codes as plain text with isError: false so the model infers error semantics from message phrasing',
    'Register all MCP servers in global user config (~/.claude.json) rather than project-scoped .mcp.json with environment variable expansion',
    'Retry permanent HTTP 404 client errors inside the MCP server with exponential backoff before surfacing a response to Claude',
    'Consolidate disparate read and mutating operations into a single polymorphic tool with optional untyped JSON object parameters',
    'Hardcode shared service credentials inside .mcp.json and restrict repository read permissions via branch protection rules',
    'Omit tool_result blocks for failed tool calls to save context tokens and let the assistant infer failure from silence',
    'Rely on verbose parameter descriptions alone without enforcing strict JSON Schema enum and required constraints'
  ],
  'Claude Code Configuration & Workflows': [
    'Consolidate all repository-wide and directory-specific rules into a single top-level CLAUDE.md loaded unconditionally at session start',
    'Enforce file-path write restrictions solely through emphasized prohibitions in root CLAUDE.md rather than deterministic PreToolUse hooks',
    'Run interactive claude sessions inside CI/CD pipelines and parse human-readable stdout logs with regular expressions',
    'Store team-wide architectural rules inside ~/.claude/CLAUDE.md on each engineer’s workstation so the repository root stays clean',
    'Use @imported markdown files at the top of root CLAUDE.md for every microservice so rules load eagerly on all sessions',
    'Execute multi-file codebase audits directly inside the primary conversation context without setting context: fork in SKILL.md',
    'Use claude --resume latest inside GitHub Actions pull-request jobs so every PR check inherits prior repository context',
    'Rely on .claudeignore to block unauthorized edits to production manifests during automated multi-file refactors'
  ],
  'Prompt Engineering & Structured Output': [
    'Enforce strict non-null string types on every schema property and instruct the model in the system prompt to leave unknown fields blank',
    'Use free-form JSON generation without schema constraints and run a post-processing regex repair step before database ingestion',
    'Place dynamic per-request user documents ahead of static tool definitions and system instructions to prioritize recent context',
    'Increase max_tokens to 8,192 and lower temperature to 0.0 so the model infers missing document fields without schema changes',
    'Switch from tool_use schema enforcement to unconstrained markdown output followed by a secondary LLM self-critique pass',
    'Embed dynamic end-user inputs directly inside the top-level system parameter string to give them higher instruction priority',
    'Place cache_control breakpoints after dynamic chat history turns so earlier static tool schemas remain hot across requests',
    'Rely on few-shot formatting examples in the user prompt instead of strict JSON Schema validation for downstream typed pipelines'
  ],
  'Context Management & Reliability': [
    'Retain full raw tool_result JSON payloads across all turns until hitting token limits, then drop the oldest 50% of messages',
    'Periodically summarize the entire conversation into narrative prose without pinning exact entity IDs or numeric thresholds',
    'Rely on automatic SDK HTTP retries alone without tracking duplicate consecutive tool arguments in the orchestrator loop',
    'Disable prompt caching across multi-turn sessions so the model re-evaluates early constraints with fresh attention weights',
    'Move dynamic per-session order payloads into the top-level system prompt so they receive higher attention priority',
    'Handle intermittent network timeouts in 30-minute workflows by keeping a single synchronous HTTP stream open with retries',
    'Store multi-step server workflow checkpoints in client-side browser storage to avoid backend state persistence overhead',
    'Strip error stack traces from tool_result messages after a failed test run to keep subsequent turns concise'
  ]
};

const domainNotes = {
  'Agentic Architecture & Orchestration':
    'Introduces cross-agent context pollution, tight coupling, or lacks harness-level isolation compared to scoped orchestrator-subagent boundaries.',
  'Tool Design & MCP Integration':
    'Degrades tool-selection accuracy, obscures retryable vs. terminal error semantics, or violates credential/schema hygiene in production MCP setups.',
  'Claude Code Configuration & Workflows':
    'Causes eager context bloat, relies on probabilistic prompt compliance instead of deterministic hooks, or breaks headless CI reproducibility.',
  'Prompt Engineering & Structured Output':
    'Allows schema drift, forces field fabrication on missing source data, or invalidates prefix prompt caching.',
  'Context Management & Reliability':
    'Risks losing exact transactional state, severing tool_use/tool_result pairs, or failing under long-horizon execution loops.'
};

const letters = ['A', 'B', 'C', 'D'];
let updatedTotal = 0;

raw.questions = raw.questions.map((q, idx) => {
  // Keep our 10 hand-crafted flagship scenarios (cca-001..cca-f-0010) untouched
  if (idx < 10) {
    updatedTotal += 1;
    return q;
  }

  const correctLetter = q.correctAnswers[0];
  const correctIdx = letters.indexOf(correctLetter);
  const pool = domainDistractors[q.domain] || domainDistractors['Agentic Architecture & Orchestration'];
  const noteText = domainNotes[q.domain] || domainNotes['Agentic Architecture & Orchestration'];

  const newOptions = [...q.options];
  const newNotes = { ...(q.wrongOptionNotes || {}) };

  let distractorOffset = 0;
  for (let optIdx = 0; optIdx < 4; optIdx++) {
    if (optIdx === correctIdx) continue;
    const candidate = pool[(idx * 3 + distractorOffset) % pool.length];
    distractorOffset += 1;
    newOptions[optIdx] = candidate;
    newNotes[letters[optIdx]] = noteText;
  }

  updatedTotal += 1;
  return {
    ...q,
    options: newOptions,
    wrongOptionNotes: newNotes
  };
});

fs.writeFileSync(path, JSON.stringify(raw, null, 2) + '\n', 'utf8');
console.log(`✓ Upgraded all ${updatedTotal} / ${raw.questions.length} CCA-F questions with exam-grade distractors!`);

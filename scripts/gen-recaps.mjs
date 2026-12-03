import fs from 'fs';

const catalog = JSON.parse(fs.readFileSync('public/data/catalog.json', 'utf8'));

const customRecaps = {
  'ccdv-f': {
    seconds0to20: [
      'Prompt Cache Order: Tools -> System -> Reference Docs -> Chat History (1,024 tok min Sonnet/Opus; 2,048 Haiku).',
      'Tool Use Loop: Every assistant tool_use block MUST be followed immediately by a user role message containing tool_result with matching tool_use_id.',
      'Message Batches API: 50% cost discount for async workloads completing within 24 hours; ideal for offline evals and bulk tagging.'
    ],
    seconds20to40: [
      'Trap: Putting dynamic per-user JSON inside the system prompt -> invalidates prefix cache across requests.',
      'Trap: Using tool_choice: {"type": "any"} when you want Claude to answer directly without tools -> forces a tool call every turn.',
      'Trap: Concatenating untrusted user text into system string -> wrap untrusted text in XML tags inside user messages.'
    ],
    seconds40to60: [
      'Need 100% deterministic JSON schema -> Structured Outputs / strict tool input_schema.',
      'Need multi-step internal reasoning before answering -> Extended Thinking (budget_tokens < max_tokens).',
      'Passing score benchmark: 700 / 1000.'
    ],
    decisionMatrix: [
      { scenario: '1,800-token static JSON schema reused across 10,000 calls', choice: 'Place in system block with cache_control: {"type": "ephemeral"}' },
      { scenario: 'External API returns transient 429 inside tool execution', choice: 'Return tool_result with is_error: true and retry guidance' },
      { scenario: 'Nightly evaluation of 5,000 support transcripts', choice: 'Anthropic Message Batches API (50% cost savings)' },
      { scenario: 'Force Claude to invoke a specific extractor tool', choice: 'tool_choice: {"type": "tool", "name": "extract_invoice"}' }
    ]
  },
  'cca-f': {
    seconds0to20: [
      'Subagent Isolation: Subagents do NOT inherit coordinator context or tools; scope each via AgentDefinition allowedTools.',
      'Claude Code Rules: Root CLAUDE.md = repo-wide commands; .claude/rules/*.md with YAML paths globs = directory-scoped rules.',
      'Headless CI/CD: claude -p "<prompt>" --output-format json --json-schema "<schema>" for deterministic pipeline checks.'
    ],
    seconds20to40: [
      'Trap: Relying on CLAUDE.md prose to block edits to prod/ -> use deterministic PreToolUse hooks on Edit/Write.',
      'Trap: Running heavy 25-file audit skills in main session -> set context: fork in SKILL.md frontmatter.',
      'Trap: Non-null string schema for optional dates -> forces hallucinated dates; use type: ["string", "null"].'
    ],
    seconds40to60: [
      'Team MCP servers -> commit .mcp.json using ${ENV_VAR} syntax; never commit raw tokens.',
      'Steer active subagent mid-run -> SendMessage instead of mutating history or restarting.',
      'Long-horizon loops -> trim verbose tool_result payloads while pinning verified IDs/totals in structured state.'
    ],
    decisionMatrix: [
      { scenario: 'Prevent Verification subagent from editing source files', choice: 'AgentDefinition with read/test-only allowedTools allowlist' },
      { scenario: 'Terraform rules should load only when editing infra/**', choice: '.claude/rules/terraform.md with YAML paths: ["infra/**"]' },
      { scenario: 'Upstream API returns 429 vs 404 inside MCP server', choice: 'Return isError: true with structured isRetryable metadata' },
      { scenario: 'Hard block writes to deploy/prod/** even in auto-edit', choice: 'PreToolUse hook inspecting target file path and exiting non-zero' }
    ]
  }
};

const recaps = {};
for (const cert of catalog) {
  if (customRecaps[cert.id]) {
    recaps[cert.id] = { code: cert.code, title: cert.title, ...customRecaps[cert.id] };
    continue;
  }
  const domains = (cert.domains || []).map((d) => `${d.name} (${d.weight}%)`);
  recaps[cert.id] = {
    code: cert.code,
    title: cert.title,
    seconds0to20: [
      `Exam Format: ${cert.examQuestionCount} questions in${cert.durationMinutes} minutes • Pass Mark: ${cert.passMarkDisplay}.`,
      `Highest-Weight Domains: ${domains.slice(0, 2).join(' • ') || 'Core Architecture & Security'}.`,
      `Always apply Least Privilege, Managed Services over self-hosted toil, and Encryption in transit + at rest.`
    ],
    seconds20to40: [
      `Trap: Choosing over-engineered custom scripts when ${cert.provider} offers a native managed service.`,
      `Trap: Ignoring cost-optimization or serverless scaling cues when the scenario specifies bursty/unpredictable traffic.`,
      `Trap: Granting wildcard permissions (*) instead of scoped role-based policies.`
    ],
    seconds40to60: [
      `Remaining Domains: ${domains.slice(2).join(' • ') || 'Monitoring, Governance & Troubleshooting'}.`,
      `Eliminate options that violate compliance/HA requirements first, then pick the lowest operational overhead.`,
      `Target 80%+ in Timed Exam Mode before sitting the live ${cert.code} exam.`
    ],
    decisionMatrix: (cert.domains || []).slice(0, 4).map((d) => ({
      scenario: `High-priority scenario testing ${d.name} (${d.weight}% weight)`,
      choice: `Select the native ${cert.provider} managed architecture enforcing least privilege & automated resilience`
    }))
  };
}

fs.writeFileSync('public/data/recaps.json', JSON.stringify(recaps, null, 2) + '\n', 'utf8');
console.log(`✓ Generated public/data/recaps.json for ${Object.keys(recaps).length} certifications`);

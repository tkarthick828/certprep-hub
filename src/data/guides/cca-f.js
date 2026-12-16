export const guide = {
  "id": "cca-f",
  "code": "CCAR-F",
  "title": "Claude Certified Architect – Foundations",
  "provider": "Anthropic",
  "topics": [
    {
      "id": "cca-01",
      "domain": "Agentic Architecture & Orchestration",
      "title": "Orchestrator–Subagent Context Isolation",
      "definition": "A multi-agent architecture where a lead orchestrator delegates verbose subtasks to isolated subagents that return concise structured summaries.",
      "characteristics": [
        "Keeps raw test logs, stack traces, and multi-file searches out of the lead orchestrator’s context window.",
        "Each subagent receives only the minimal tool set and instructions required for its scoped subtask.",
        "Independent subtasks (e.g., auditing 4 microservices) can execute in parallel subagents."
      ],
      "examTip": "Spawn a subagent whenever a subtask produces thousands of tokens of intermediate noise.",
      "quickCheck": {
        "question": "Why does a single monolithic agent degrade after running 15 verbose pytest suites in one loop?",
        "answer": "Context rot/bloat from accumulated stack traces crowds out key instructions; isolate test runs inside a subagent."
      },
      "commonTrap": "Assuming a spawned subagent automatically reads the parent agent’s prior tool results and memory."
    },
    {
      "id": "cca-02",
      "domain": "Claude Code Configuration & Workflows",
      "title": "Deterministic Hooks vs. CLAUDE.md Guidance",
      "definition": "CLAUDE.md supplies probabilistic project conventions, whereas PreToolUse and PostToolUse hooks run deterministic shell scripts around tool execution.",
      "characteristics": [
        "Put build commands, repo conventions, and coding style in hierarchical CLAUDE.md files (enterprise → user → project).",
        "Use PreToolUse hooks (exit code 2 to block) for non-negotiable security guardrails like blocking edits to .env or production configs.",
        "Use PostToolUse hooks to automatically run linters, type-checkers, or formatters after every file write."
      ],
      "examTip": "Whenever a requirement says \"must NEVER happen\" or \"must ALWAYS execute\", choose a deterministic Hook over CLAUDE.md text.",
      "quickCheck": {
        "question": "An agent occasionally edits migration files despite a rule in CLAUDE.md. How do you enforce a hard block?",
        "answer": "Configure a PreToolUse hook that inspects the target file path and blocks writes to migrations/ with exit code 2."
      },
      "commonTrap": "Using advisory CLAUDE.md prose as a security boundary instead of deterministic PreToolUse hooks."
    },
    {
      "id": "cca-03",
      "domain": "Tool Design & MCP Integration",
      "title": "MCP Server Transports (stdio vs. Streamable HTTP)",
      "definition": "Model Context Protocol (MCP) connects Claude to external tools and resources using either local process pipes or remote HTTP.",
      "characteristics": [
        "Use stdio transport for local developer workstation servers accessing local files, git, or local databases.",
        "Use Streamable HTTP transport with scoped OAuth 2.1 tokens for centralized, multi-user enterprise MCP servers.",
        "Expose read-only reference data via MCP Resources and side-effecting operations via MCP Tools."
      ],
      "examTip": "Never share stdio servers across remote network users—use Streamable HTTP with per-user OAuth.",
      "quickCheck": {
        "question": "Which MCP transport should a shared internal Jira/Confluence MCP server deployed on Kubernetes use?",
        "answer": "Streamable HTTP transport authenticated with per-user OAuth tokens."
      },
      "commonTrap": "Deploying local stdio MCP transports onto shared remote servers or committing literal API keys into .mcp.json."
    },
    {
      "id": "cca-04",
      "domain": "Tool Design & MCP Integration",
      "title": "Tool Consolidation & Schema Ergonomics",
      "definition": "Well-designed agent toolsets minimize overlapping tool definitions and use self-documenting schemas to prevent tool-selection confusion.",
      "characteristics": [
        "Consolidate fragmented CRUD endpoints (e.g., 8 separate search variants) into cohesive tools with clear enum parameters.",
        "Write detailed parameter descriptions explaining valid formats, units, and edge cases.",
        "Scope available tools per workflow stage rather than exposing 40+ tools simultaneously."
      ],
      "examTip": "Too many similar tools increase input token overhead and cause the model to pick the wrong tool.",
      "quickCheck": {
        "question": "An agent frequently confuses get_user_by_email, get_user_by_id, and lookup_account. What is the architectural fix?",
        "answer": "Consolidate them into a single lookup_user tool with an explicit identifier_type enum parameter."
      },
      "commonTrap": "Exposing 30 overlapping micro-tools balloons token usage and degrades model selection precision."
    },
    {
      "id": "cca-05",
      "domain": "Context Management & Reliability",
      "title": "Structured Error Payloads & Self-Correction Loops",
      "definition": "Returning actionable, structured error messages from tools enables autonomous agents to recover without human intervention.",
      "characteristics": [
        "Return is_error: true with specific remediation hints (e.g., \"Invalid date format; expected YYYY-MM-DD\") instead of raw 500 stack traces.",
        "Distinguish transient retryable errors (network timeout) from permanent business errors (insufficient balance).",
        "Enforce a hard max_iterations loop counter to prevent infinite retry loops on persistent failures."
      ],
      "examTip": "Opaque errors (\"Error: failed\") cause agents to repeat the exact same failing call.",
      "quickCheck": {
        "question": "What should a tool return when a user queries a non-existent order ID?",
        "answer": "A structured error payload stating the order ID was not found and suggesting searching by customer email instead."
      },
      "commonTrap": "Returning generic \"Request failed\" strings causes the agent to retry the exact broken input repeatedly."
    },
    {
      "id": "cca-06",
      "domain": "Context Management & Reliability",
      "title": "Context Compaction & Structured Checkpoints",
      "definition": "Long-horizon agents preserve reasoning quality by summarizing completed milestones into compact state objects and pruning raw tool logs.",
      "characteristics": [
        "Persist verified decisions, file paths, and open TODOs into a structured checkpoint file or memory block.",
        "Clear bulky intermediate tool outputs once distilled into the checkpoint.",
        "Place critical invariants at the top and bottom of the prompt to avoid \"lost-in-the-middle\" degradation."
      ],
      "examTip": "Never rely on raw unbounded conversation history for multi-hour coding or research workflows.",
      "quickCheck": {
        "question": "How should an agent preserve findings across a 50-step repository migration without exceeding context limits?",
        "answer": "Write structured milestone summaries to a checkpoint artifact and compact older raw file-read turns."
      },
      "commonTrap": "Passing unbounded raw JSON file dumps across 40 turns causes context dilution and lost constraints."
    },
    {
      "id": "cca-07",
      "domain": "Agentic Architecture & Orchestration",
      "title": "Blast-Radius Control & Approval Gates",
      "definition": "Production agents classify actions by reversibility and require explicit human approval before executing high-impact mutations.",
      "characteristics": [
        "Allow read-only queries and reversible local edits to run autonomously.",
        "Pause execution and surface a structured diff/preview before destructive actions (DB drops, prod deploys, external emails).",
        "Apply least-privilege RBAC tokens scoped to the invoking user—never run agents with global super-admin credentials."
      ],
      "examTip": "Always enforce permission checks in the tool/hook layer, not merely by asking the LLM to \"be careful\".",
      "quickCheck": {
        "question": "A support agent can issue refunds up to $50 automatically, but refunds >$50 need manager sign-off. Where should the $50 limit be enforced?",
        "answer": "In the backend tool handler / PreToolUse hook, returning an approval-required status when amount > 50."
      },
      "commonTrap": "Asking the LLM politely to double-check dangerous database writes instead of gating them in tool/hook code."
    },
    {
      "id": "cca-08",
      "domain": "Prompt Engineering & Structured Output",
      "title": "Trajectory Evals & LLM-as-a-Judge",
      "definition": "Evaluating agentic architectures requires grading both the final output and the intermediate sequence of tool calls (trajectory).",
      "characteristics": [
        "Trajectory checks verify the agent called the expected tools in a valid order without redundant loops.",
        "Use deterministic assertions (schema validity, unit tests) first, and rubric-based LLM-as-a-Judge for open-ended quality.",
        "Capture OpenTelemetry traces across orchestrator and subagent spans to measure token cost and latency per step."
      ],
      "examTip": "An agent that gets the right answer by calling 12 unnecessary tools fails a production trajectory eval.",
      "quickCheck": {
        "question": "Why are final-answer-only benchmarks insufficient for evaluating multi-step tool agents?",
        "answer": "They miss inefficient tool loops, near-miss policy violations, and excessive token/latency regressions."
      },
      "commonTrap": "Only scoring final answers in CI hides runaway 15-call latency regressions and unnecessary cost."
    },
    {
      "id": "cca-09",
      "domain": "Claude Code Configuration & Workflows",
      "title": "Path-Scoped .claude/rules & Headless CI Execution",
      "definition": "Modular Claude Code teams avoid monolithic instructions by placing repo commands in root `CLAUDE.md`, language-specific rules in `.claude/rules/*.md` with `paths` globs, and CI checks in headless mode.",
      "characteristics": [
        "Use YAML frontmatter `paths: [\"infra/**\"]` inside `.claude/rules/*.md` so domain rules load strictly when touching matching files.",
        "Reserve `~/.claude/CLAUDE.md` for personal developer preferences and root `CLAUDE.md` for shared team architecture/commands.",
        "Automate PR linting & audit pipelines via `claude -p \"...\" --output-format json --json-schema ...`."
      ],
      "examTip": "When a question says \"rules for Go files shouldn’t bloat frontend React sessions,\" pick `.claude/rules/*.md` with YAML `paths` globs.",
      "commonTrap": "Pasting every team’s 3,000-word framework manual into root `CLAUDE.md`, diluting agent attention everywhere.",
      "quickCheck": {
        "question": "Where should SQL migration conventions live so they automatically activate ONLY when developers edit files under `db/migrations/`?",
        "answer": "In `.claude/rules/migrations.md` with YAML frontmatter `paths: [\"db/migrations/**\"]`."
      }
    },
    {
      "id": "cca-10",
      "domain": "Prompt Engineering & Structured Output",
      "title": "Nullable JSON Schemas, Enum Constraints & Anti-Hallucination",
      "definition": "Architecting reliable structured extraction pipelines combines constrained JSON Schema (`type: [\"string\", \"null\"]`, explicit `enum` values) with calibrated few-shot examples.",
      "characteristics": [
        "Declare optional fields as nullable (`[\"string\", \"null\"]`) so Claude emits `null` when evidence is absent instead of inventing placeholders.",
        "Include an `\"unclear\"` or `\"other\"` escape-hatch enum value alongside detail fields for messy real-world inputs.",
        "Combine strict schema enforcement with `tool_choice` or Structured Outputs rather than prose formatting requests."
      ],
      "examTip": "If optional fields keep getting populated with \"Unknown\" or fabricated dates, make the field nullable (`[\"string\", \"null\"]`) in the JSON Schema.",
      "commonTrap": "Requiring every extracted metadata field as non-null `required` strings inside strict schemas.",
      "quickCheck": {
        "question": "A contract-extraction tool fabricates fake expiration dates when contracts lack one. Which schema change eliminates hallucinations?",
        "answer": "Change `expiration_date` type from `\"string\"` to `[\"string\", \"null\"]` and instruct the model to return `null` when omitted."
      }
    }
  ]
};
export default guide;

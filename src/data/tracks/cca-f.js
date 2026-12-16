export const track = {
  "id": "cca-f",
  "slug": "cca-f",
  "code": "CCAR-F",
  "title": "Claude Certified Architect – Foundations",
  "provider": "Anthropic",
  "interactiveItems": [
    {
      "id": "cca-f-cli-1",
      "title": "Tool Allowlist Flag",
      "category": "Prompt / Config",
      "codeSnippet": "claude --model claude-sonnet-4-20250514 -p \"Analyze src/\" --allowedTools \"Read,Grep\"",
      "tokens": [
        {
          "fragment": "--allowedTools",
          "label": "Tool Allowlist Flag",
          "explanation": "Restricts Claude Code to read-only tools in headless CI/CD runs.",
          "examTrap": "Omitting --allowedTools in CI causes interactive permission prompts to hang."
        }
      ],
      "relatedDomain": "Agentic Architecture & Orchestration"
    },
    {
      "id": "cca-f-cli-2",
      "title": "Prompt Cache Breakpoint",
      "category": "Prompt / Config",
      "codeSnippet": "{\"type\": \"ephemeral\", \"ttl\": \"5m\"}",
      "tokens": [
        {
          "fragment": "ephemeral",
          "label": "Prompt Cache Breakpoint",
          "explanation": "Caches static system prompt and tool definitions for 90% input token savings.",
          "examTrap": "Placing dynamic timestamps before the cache_control breakpoint busts the cache."
        }
      ],
      "relatedDomain": "Claude Code Configuration & Workflows"
    },
    {
      "id": "cca-f-cli-3",
      "title": "Message Batches Endpoint",
      "category": "CLI",
      "codeSnippet": "curl https://api.anthropic.com/v1/messages/batches -H \"x-api-key: $ANTHROPIC_API_KEY\"",
      "tokens": [
        {
          "fragment": "/v1/messages/batches",
          "label": "Message Batches Endpoint",
          "explanation": "Processes asynchronous bulk workloads at 50% cost with separate rate limits.",
          "examTrap": "Using synchronous /v1/messages for overnight batch jobs hits ITPM 429 limits."
        }
      ],
      "relatedDomain": "Tool Design & MCP Integration"
    },
    {
      "id": "cca-f-rule-1",
      "title": "Orchestrator–Subagent Context Isolation",
      "category": "Architecture Rule",
      "codeSnippet": "A multi-agent architecture where a lead orchestrator delegates verbose subtasks to isolated subagents that return concise structured summaries.",
      "tokens": [
        {
          "fragment": "Agentic Architecture & Orchestration",
          "label": "Orchestrator–Subagent Context Isolation",
          "explanation": "Keeps raw test logs, stack traces, and multi-file searches out of the lead orchestrator’s context window.",
          "examTrap": "Assuming a spawned subagent automatically reads the parent agent’s prior tool results and memory."
        }
      ],
      "relatedDomain": "Agentic Architecture & Orchestration"
    },
    {
      "id": "cca-f-rule-2",
      "title": "Deterministic Hooks vs. CLAUDE.md Guidance",
      "category": "Architecture Rule",
      "codeSnippet": "CLAUDE.md supplies probabilistic project conventions, whereas PreToolUse and PostToolUse hooks run deterministic shell scripts around tool execution.",
      "tokens": [
        {
          "fragment": "Claude Code Configuration & Workflows",
          "label": "Deterministic Hooks vs. CLAUDE.md Guidance",
          "explanation": "Put build commands, repo conventions, and coding style in hierarchical CLAUDE.md files (enterprise → user → project).",
          "examTrap": "Using advisory CLAUDE.md prose as a security boundary instead of deterministic PreToolUse hooks."
        }
      ],
      "relatedDomain": "Claude Code Configuration & Workflows"
    },
    {
      "id": "cca-f-rule-3",
      "title": "MCP Server Transports (stdio vs. Streamable HTTP)",
      "category": "Architecture Rule",
      "codeSnippet": "Model Context Protocol (MCP) connects Claude to external tools and resources using either local process pipes or remote HTTP.",
      "tokens": [
        {
          "fragment": "Tool Design & MCP Integration",
          "label": "MCP Server Transports (stdio vs. Streamable HTTP)",
          "explanation": "Use stdio transport for local developer workstation servers accessing local files, git, or local databases.",
          "examTrap": "Deploying local stdio MCP transports onto shared remote servers or committing literal API keys into .mcp.json."
        }
      ],
      "relatedDomain": "Tool Design & MCP Integration"
    },
    {
      "id": "cca-f-rule-4",
      "title": "Tool Consolidation & Schema Ergonomics",
      "category": "Architecture Rule",
      "codeSnippet": "Well-designed agent toolsets minimize overlapping tool definitions and use self-documenting schemas to prevent tool-selection confusion.",
      "tokens": [
        {
          "fragment": "Tool Design & MCP Integration",
          "label": "Tool Consolidation & Schema Ergonomics",
          "explanation": "Consolidate fragmented CRUD endpoints (e.g., 8 separate search variants) into cohesive tools with clear enum parameters.",
          "examTrap": "Exposing 30 overlapping micro-tools balloons token usage and degrades model selection precision."
        }
      ],
      "relatedDomain": "Tool Design & MCP Integration"
    },
    {
      "id": "cca-f-rule-5",
      "title": "Structured Error Payloads & Self-Correction Loops",
      "category": "Architecture Rule",
      "codeSnippet": "Returning actionable, structured error messages from tools enables autonomous agents to recover without human intervention.",
      "tokens": [
        {
          "fragment": "Context Management & Reliability",
          "label": "Structured Error Payloads & Self-Correction Loops",
          "explanation": "Return is_error: true with specific remediation hints (e.g., \"Invalid date format; expected YYYY-MM-DD\") instead of raw 500 stack traces.",
          "examTrap": "Returning generic \"Request failed\" strings causes the agent to retry the exact broken input repeatedly."
        }
      ],
      "relatedDomain": "Context Management & Reliability"
    }
  ],
  "interviewScenarios": [
    {
      "id": "cca-f-sc-1",
      "question": "Why does a single monolithic agent degrade after running 15 verbose pytest suites in one loop?",
      "contextTags": [
        "CCAR-F",
        "Agentic Architecture & Orchestration"
      ],
      "keySignals": [
        "Keeps raw test logs, stack traces, and multi-file searches out of",
        "Each subagent receives only the minimal tool set and instructions"
      ],
      "detailedAnswer": "Context rot/bloat from accumulated stack traces crowds out key instructions; isolate test runs inside a subagent. A multi-agent architecture where a lead orchestrator delegates verbose subtasks to isolated subagents that return concise structured summaries.",
      "commonMistake": "Assuming a spawned subagent automatically reads the parent agent’s prior tool results and memory."
    },
    {
      "id": "cca-f-sc-2",
      "question": "An agent occasionally edits migration files despite a rule in CLAUDE.md. How do you enforce a hard block?",
      "contextTags": [
        "CCAR-F",
        "Claude Code Configuration & Workflows"
      ],
      "keySignals": [
        "Put build commands, repo conventions, and coding style in hierarc",
        "Use PreToolUse hooks (exit code 2 to block) for non-negotiable se"
      ],
      "detailedAnswer": "Configure a PreToolUse hook that inspects the target file path and blocks writes to migrations/ with exit code 2. CLAUDE.md supplies probabilistic project conventions, whereas PreToolUse and PostToolUse hooks run deterministic shell scripts around tool execution.",
      "commonMistake": "Using advisory CLAUDE.md prose as a security boundary instead of deterministic PreToolUse hooks."
    },
    {
      "id": "cca-f-sc-3",
      "question": "Which MCP transport should a shared internal Jira/Confluence MCP server deployed on Kubernetes use?",
      "contextTags": [
        "CCAR-F",
        "Tool Design & MCP Integration"
      ],
      "keySignals": [
        "Use stdio transport for local developer workstation servers acces",
        "Use Streamable HTTP transport with scoped OAuth 2"
      ],
      "detailedAnswer": "Streamable HTTP transport authenticated with per-user OAuth tokens. Model Context Protocol (MCP) connects Claude to external tools and resources using either local process pipes or remote HTTP.",
      "commonMistake": "Deploying local stdio MCP transports onto shared remote servers or committing literal API keys into .mcp.json."
    },
    {
      "id": "cca-f-sc-4",
      "question": "An agent frequently confuses get_user_by_email, get_user_by_id, and lookup_account. What is the architectural fix?",
      "contextTags": [
        "CCAR-F",
        "Tool Design & MCP Integration"
      ],
      "keySignals": [
        "Consolidate fragmented CRUD endpoints (e",
        "Write detailed parameter descriptions explaining valid formats, u"
      ],
      "detailedAnswer": "Consolidate them into a single lookup_user tool with an explicit identifier_type enum parameter. Well-designed agent toolsets minimize overlapping tool definitions and use self-documenting schemas to prevent tool-selection confusion.",
      "commonMistake": "Exposing 30 overlapping micro-tools balloons token usage and degrades model selection precision."
    },
    {
      "id": "cca-f-sc-5",
      "question": "What should a tool return when a user queries a non-existent order ID?",
      "contextTags": [
        "CCAR-F",
        "Context Management & Reliability"
      ],
      "keySignals": [
        "Return is_error: true with specific remediation hints (e",
        "Distinguish transient retryable errors (network timeout) from per"
      ],
      "detailedAnswer": "A structured error payload stating the order ID was not found and suggesting searching by customer email instead. Returning actionable, structured error messages from tools enables autonomous agents to recover without human intervention.",
      "commonMistake": "Returning generic \"Request failed\" strings causes the agent to retry the exact broken input repeatedly."
    },
    {
      "id": "cca-f-sc-6",
      "question": "How should an agent preserve findings across a 50-step repository migration without exceeding context limits?",
      "contextTags": [
        "CCAR-F",
        "Context Management & Reliability"
      ],
      "keySignals": [
        "Persist verified decisions, file paths, and open TODOs into a str",
        "Clear bulky intermediate tool outputs once distilled into the che"
      ],
      "detailedAnswer": "Write structured milestone summaries to a checkpoint artifact and compact older raw file-read turns. Long-horizon agents preserve reasoning quality by summarizing completed milestones into compact state objects and pruning raw tool logs.",
      "commonMistake": "Passing unbounded raw JSON file dumps across 40 turns causes context dilution and lost constraints."
    }
  ]
};
export default track;

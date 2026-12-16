export const track = {
  "id": "ccdv-f",
  "slug": "ccdv-f",
  "code": "CCDV-F",
  "title": "Claude Certified Developer – Foundations",
  "provider": "Anthropic",
  "interactiveItems": [
    {
      "id": "ccdv-f-cli-1",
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
      "relatedDomain": "Prompt and Context Engineering"
    },
    {
      "id": "ccdv-f-cli-2",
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
      "relatedDomain": "Model Selection and Optimization"
    },
    {
      "id": "ccdv-f-cli-3",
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
      "relatedDomain": "Tools and MCP"
    },
    {
      "id": "ccdv-f-rule-1",
      "title": "System Prompt vs. User Prompt Separation",
      "category": "Architecture Rule",
      "codeSnippet": "The top-level system parameter defines persistent role, behavioral guardrails, and output schemas across the entire session, whereas user messages deliver turn-specific instructions and untrusted runtime data.",
      "tokens": [
        {
          "fragment": "Prompt and Context Engineering",
          "label": "System Prompt vs. User Prompt Separation",
          "explanation": "System prompts take precedence over conflicting conversational phrasing in user turns.",
          "examTrap": "Interpolating untrusted form fields directly inside the system string lets users override instructions."
        }
      ],
      "relatedDomain": "Prompt and Context Engineering"
    },
    {
      "id": "ccdv-f-rule-2",
      "title": "Prompt Caching Breakpoints & Prefix Matching",
      "category": "Architecture Rule",
      "codeSnippet": "Prompt caching stores the KV-cache of repeated prompt prefixes on Anthropic servers so subsequent requests skip redundant input token computation.",
      "tokens": [
        {
          "fragment": "Model Selection and Optimization",
          "label": "Prompt Caching Breakpoints & Prefix Matching",
          "explanation": "Requires a 100% identical byte-for-byte prefix from the beginning of the request up to the cache_control: {\"type\": \"ephemeral\"} block.",
          "examTrap": "Putting dynamic user timestamps or per-request IDs before cache_control busts cache hits across calls."
        }
      ],
      "relatedDomain": "Model Selection and Optimization"
    },
    {
      "id": "ccdv-f-rule-3",
      "title": "Deterministic Tool Use & tool_choice Modes",
      "category": "Architecture Rule",
      "codeSnippet": "Tool use lets Claude emit structured JSON tool_use blocks to invoke external APIs, governed by the tool_choice parameter.",
      "tokens": [
        {
          "fragment": "Tools and MCP",
          "label": "Deterministic Tool Use & tool_choice Modes",
          "explanation": "tool_choice: {\"type\": \"auto\"} (default) lets Claude decide whether to call a tool or respond in plain text.",
          "examTrap": "Using tool_choice: {\"type\": \"any\"} blocks Claude from replying directly when no tool is needed."
        }
      ],
      "relatedDomain": "Tools and MCP"
    },
    {
      "id": "ccdv-f-rule-4",
      "title": "Parallel Tool Calls & tool_result Formatting",
      "category": "Architecture Rule",
      "codeSnippet": "Claude can emit multiple tool_use blocks in a single assistant response, and every tool_use_id must receive a matching tool_result block in the very next user message.",
      "tokens": [
        {
          "fragment": "Applications and Integration",
          "label": "Parallel Tool Calls & tool_result Formatting",
          "explanation": "Set disable_parallel_tool_use: true inside tool_choice when downstream workflows require strictly sequential single-step calls.",
          "examTrap": "Splitting parallel tool_result blocks into separate user messages or skipping an error result throws HTTP 400."
        }
      ],
      "relatedDomain": "Applications and Integration"
    },
    {
      "id": "ccdv-f-rule-5",
      "title": "Message Batches API vs. Synchronous Messages",
      "category": "Architecture Rule",
      "codeSnippet": "The Message Batches API processes thousands of independent requests asynchronously within 24 hours at a 50% input and output token discount.",
      "tokens": [
        {
          "fragment": "Agents and Workflows",
          "label": "Message Batches API vs. Synchronous Messages",
          "explanation": "Ideal for overnight contract classification, catalog tagging, bulk summarization, and offline evals.",
          "examTrap": "Running 50,000 nightly evals synchronously burns real-time RPM quotas and forfeits the 50% Batch discount."
        }
      ],
      "relatedDomain": "Agents and Workflows"
    }
  ],
  "interviewScenarios": [
    {
      "id": "ccdv-f-sc-1",
      "question": "Where should you place a 1,500-token JSON output schema used on every API call?",
      "contextTags": [
        "CCDV-F",
        "Prompt and Context Engineering"
      ],
      "keySignals": [
        "System prompts take precedence over conflicting conversational ph",
        "Keep static instructions and JSON/XML schemas in the system promp"
      ],
      "detailedAnswer": "In the top-level system parameter with a cache_control breakpoint—not repeated inside each user turn. The top-level system parameter defines persistent role, behavioral guardrails, and output schemas across the entire session, whereas user messages deliver turn-specific instructions and untrusted runtime data.",
      "commonMistake": "Interpolating untrusted form fields directly inside the system string lets users override instructions."
    },
    {
      "id": "ccdv-f-sc-2",
      "question": "Why did a 900-token system prompt fail to register cache hits despite cache_control being set?",
      "contextTags": [
        "CCDV-F",
        "Model Selection and Optimization"
      ],
      "keySignals": [
        "Requires a 100% identical byte-for-byte prefix from the beginning",
        "Minimum cacheable prefix length is 1,024 tokens for Claude Sonnet"
      ],
      "detailedAnswer": "It is below the minimum cacheable token threshold (1,024 tokens for Sonnet/Opus; 2,048 tokens for Haiku). Prompt caching stores the KV-cache of repeated prompt prefixes on Anthropic servers so subsequent requests skip redundant input token computation.",
      "commonMistake": "Putting dynamic user timestamps or per-request IDs before cache_control busts cache hits across calls."
    },
    {
      "id": "ccdv-f-sc-3",
      "question": "How do you guarantee Claude always returns structured JSON matching a single schema without conversational filler?",
      "contextTags": [
        "CCDV-F",
        "Tools and MCP"
      ],
      "keySignals": [
        "tool_choice: {\"type\": \"auto\"} (default) lets Claude decide whethe",
        "tool_choice: {\"type\": \"any\"} forces Claude to invoke at least one"
      ],
      "detailedAnswer": "Define a tool with that JSON input_schema and set tool_choice: {\"type\": \"tool\", \"name\": \"<tool_name>\"}. Tool use lets Claude emit structured JSON tool_use blocks to invoke external APIs, governed by the tool_choice parameter.",
      "commonMistake": "Using tool_choice: {\"type\": \"any\"} blocks Claude from replying directly when no tool is needed."
    },
    {
      "id": "ccdv-f-sc-4",
      "question": "Claude emits 3 tool_use blocks in one turn. How must the application return the results?",
      "contextTags": [
        "CCDV-F",
        "Applications and Integration"
      ],
      "keySignals": [
        "Set disable_parallel_tool_use: true inside tool_choice when downs",
        "Every tool_result block must appear at the start of the next user"
      ],
      "detailedAnswer": "Send a single user message containing all 3 corresponding tool_result blocks matched by tool_use_id. Claude can emit multiple tool_use blocks in a single assistant response, and every tool_use_id must receive a matching tool_result block in the very next user message.",
      "commonMistake": "Splitting parallel tool_result blocks into separate user messages or skipping an error result throws HTTP 400."
    },
    {
      "id": "ccdv-f-sc-5",
      "question": "In what order are results returned when polling a completed Message Batch?",
      "contextTags": [
        "CCDV-F",
        "Agents and Workflows"
      ],
      "keySignals": [
        "Ideal for overnight contract classification, catalog tagging, bul",
        "Never use Batches for interactive user chat or workflows requirin"
      ],
      "detailedAnswer": "Out of submission order—applications must correlate outputs using each item’s custom_id. The Message Batches API processes thousands of independent requests asynchronously within 24 hours at a 50% input and output token discount.",
      "commonMistake": "Running 50,000 nightly evals synchronously burns real-time RPM quotas and forfeits the 50% Batch discount."
    },
    {
      "id": "ccdv-f-sc-6",
      "question": "A pipeline classifies 500,000 support tickets per day into 6 categories. Which model tier fits best?",
      "contextTags": [
        "CCDV-F",
        "Model Selection and Optimization"
      ],
      "keySignals": [
        "Claude Haiku: lowest cost and fastest TTFT—best for high-volume c",
        "Claude Sonnet: balanced intelligence and speed—best for productio"
      ],
      "detailedAnswer": "Claude Haiku (optionally paired with Message Batches API for an additional 50% discount). Routing requests across Claude model tiers balances intelligence, latency, and token cost per workload.",
      "commonMistake": "Routing every simple intent classification to Opus blows budgets and misses sub-second latency SLAs."
    }
  ]
};
export default track;

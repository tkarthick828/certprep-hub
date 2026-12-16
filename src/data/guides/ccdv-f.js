export const guide = {
  "id": "ccdv-f",
  "code": "CCDV-F",
  "title": "Claude Certified Developer – Foundations",
  "provider": "Anthropic",
  "topics": [
    {
      "id": "ccdv-01",
      "domain": "Prompt and Context Engineering",
      "title": "System Prompt vs. User Prompt Separation",
      "definition": "The top-level system parameter defines persistent role, behavioral guardrails, and output schemas across the entire session, whereas user messages deliver turn-specific instructions and untrusted runtime data.",
      "characteristics": [
        "System prompts take precedence over conflicting conversational phrasing in user turns.",
        "Keep static instructions and JSON/XML schemas in the system prompt to maximize prompt cache reuse.",
        "Wrap dynamic end-user inputs in explicit XML tags (e.g., <user_input>) inside the user turn to mitigate prompt injection."
      ],
      "examTip": "Never concatenate untrusted user text directly into the system parameter string.",
      "quickCheck": {
        "question": "Where should you place a 1,500-token JSON output schema used on every API call?",
        "answer": "In the top-level system parameter with a cache_control breakpoint—not repeated inside each user turn."
      },
      "commonTrap": "Interpolating untrusted form fields directly inside the system string lets users override instructions."
    },
    {
      "id": "ccdv-02",
      "domain": "Model Selection and Optimization",
      "title": "Prompt Caching Breakpoints & Prefix Matching",
      "definition": "Prompt caching stores the KV-cache of repeated prompt prefixes on Anthropic servers so subsequent requests skip redundant input token computation.",
      "characteristics": [
        "Requires a 100% identical byte-for-byte prefix from the beginning of the request up to the cache_control: {\"type\": \"ephemeral\"} block.",
        "Minimum cacheable prefix length is 1,024 tokens for Claude Sonnet/Opus and 2,048 tokens for Claude Haiku.",
        "Always order prompt blocks from static to dynamic: Tools → System Prompt → Reference Documents → Chat History."
      ],
      "examTip": "Changing even one character in a tool definition invalidates cached system and document blocks placed after it.",
      "quickCheck": {
        "question": "Why did a 900-token system prompt fail to register cache hits despite cache_control being set?",
        "answer": "It is below the minimum cacheable token threshold (1,024 tokens for Sonnet/Opus; 2,048 tokens for Haiku)."
      },
      "commonTrap": "Putting dynamic user timestamps or per-request IDs before cache_control busts cache hits across calls."
    },
    {
      "id": "ccdv-03",
      "domain": "Tools and MCP",
      "title": "Deterministic Tool Use & tool_choice Modes",
      "definition": "Tool use lets Claude emit structured JSON tool_use blocks to invoke external APIs, governed by the tool_choice parameter.",
      "characteristics": [
        "tool_choice: {\"type\": \"auto\"} (default) lets Claude decide whether to call a tool or respond in plain text.",
        "tool_choice: {\"type\": \"any\"} forces Claude to invoke at least one registered tool—ideal for intent routing.",
        "tool_choice: {\"type\": \"tool\", \"name\": \"extract_invoice\"} forces a specific tool call, guaranteeing schema-compliant JSON output."
      ],
      "examTip": "When Extended Thinking is enabled, only tool_choice \"auto\" or \"none\" is supported—forced tool_choice is disallowed.",
      "quickCheck": {
        "question": "How do you guarantee Claude always returns structured JSON matching a single schema without conversational filler?",
        "answer": "Define a tool with that JSON input_schema and set tool_choice: {\"type\": \"tool\", \"name\": \"<tool_name>\"}."
      },
      "commonTrap": "Using tool_choice: {\"type\": \"any\"} blocks Claude from replying directly when no tool is needed."
    },
    {
      "id": "ccdv-04",
      "domain": "Applications and Integration",
      "title": "Parallel Tool Calls & tool_result Formatting",
      "definition": "Claude can emit multiple tool_use blocks in a single assistant response, and every tool_use_id must receive a matching tool_result block in the very next user message.",
      "characteristics": [
        "Set disable_parallel_tool_use: true inside tool_choice when downstream workflows require strictly sequential single-step calls.",
        "Every tool_result block must appear at the start of the next user turn before any follow-up text blocks.",
        "Return is_error: true inside tool_result with a clear recovery hint so Claude can self-correct invalid arguments."
      ],
      "examTip": "Omitting even one tool_result for a parallel tool_use batch causes a 400 invalid_request_error.",
      "quickCheck": {
        "question": "Claude emits 3 tool_use blocks in one turn. How must the application return the results?",
        "answer": "Send a single user message containing all 3 corresponding tool_result blocks matched by tool_use_id."
      },
      "commonTrap": "Splitting parallel tool_result blocks into separate user messages or skipping an error result throws HTTP 400."
    },
    {
      "id": "ccdv-05",
      "domain": "Agents and Workflows",
      "title": "Message Batches API vs. Synchronous Messages",
      "definition": "The Message Batches API processes thousands of independent requests asynchronously within 24 hours at a 50% input and output token discount.",
      "characteristics": [
        "Ideal for overnight contract classification, catalog tagging, bulk summarization, and offline evals.",
        "Never use Batches for interactive user chat or workflows requiring sub-minute SLAs.",
        "Tag each batch item with a unique custom_id because results complete out of submission order."
      ],
      "examTip": "If a scenario mentions \"weekend/overnight processing\" + \"hitting HTTP 429 rate limits\" + \"budget constraint\", pick Message Batches API.",
      "quickCheck": {
        "question": "In what order are results returned when polling a completed Message Batch?",
        "answer": "Out of submission order—applications must correlate outputs using each item’s custom_id."
      },
      "commonTrap": "Running 50,000 nightly evals synchronously burns real-time RPM quotas and forfeits the 50% Batch discount."
    },
    {
      "id": "ccdv-06",
      "domain": "Model Selection and Optimization",
      "title": "Model Tier Routing (Haiku vs. Sonnet vs. Opus)",
      "definition": "Routing requests across Claude model tiers balances intelligence, latency, and token cost per workload.",
      "characteristics": [
        "Claude Haiku: lowest cost and fastest TTFT—best for high-volume classification, routing, and simple field extraction.",
        "Claude Sonnet: balanced intelligence and speed—best for production coding, RAG synthesis, and multi-step tool agents.",
        "Claude Opus: frontier reasoning—best for complex architectural planning, deep root-cause debugging, and nuanced synthesis."
      ],
      "examTip": "Use a cascade pattern: classify/filter with Haiku first, escalating only ambiguous or complex cases to Sonnet/Opus.",
      "quickCheck": {
        "question": "A pipeline classifies 500,000 support tickets per day into 6 categories. Which model tier fits best?",
        "answer": "Claude Haiku (optionally paired with Message Batches API for an additional 50% discount)."
      },
      "commonTrap": "Routing every simple intent classification to Opus blows budgets and misses sub-second latency SLAs."
    },
    {
      "id": "ccdv-07",
      "domain": "Model Selection and Optimization",
      "title": "Extended Thinking & budget_tokens",
      "definition": "Extended Thinking allocates an internal reasoning scratchpad before Claude emits its final answer, bounded by budget_tokens.",
      "characteristics": [
        "Best for multi-constraint optimization, complex SQL/code debugging, and mathematical proofs.",
        "budget_tokens must be at least 1,024 and strictly less than max_tokens.",
        "Thinking tokens are billed as output tokens; preserve thinking blocks across multi-turn tool loops when required."
      ],
      "examTip": "Do not enable Extended Thinking on simple extraction or low-latency routing—it adds latency and output token cost.",
      "quickCheck": {
        "question": "What happens if max_tokens is set to 2,000 and thinking.budget_tokens is set to 2,500?",
        "answer": "The API rejects the request with a validation error because budget_tokens must be less than max_tokens."
      },
      "commonTrap": "Forcing a specific tool while Extended Thinking is enabled triggers an API validation error."
    },
    {
      "id": "ccdv-08",
      "domain": "Prompt and Context Engineering",
      "title": "XML Delimiters & Multishot Few-Shot Prompting",
      "definition": "Structuring prompts with semantic XML tags and concrete input/output examples eliminates ambiguity and stabilizes edge-case formatting.",
      "characteristics": [
        "Separate instructions, reference context (<documents>), and examples (<examples>) using clear XML tags.",
        "Provide 2–4 diverse few-shot examples covering tricky edge cases (e.g., missing fields, null values, ambiguous dates).",
        "Explicitly instruct Claude when to abstain (\"If the answer is not in <documents>, output INSUFFICIENT_DATA\")."
      ],
      "examTip": "Few-shot examples are faster and cheaper to iterate on than fine-tuning when fixing formatting drift.",
      "quickCheck": {
        "question": "Claude occasionally invents dates when a contract omits an expiration clause. What is the cleanest prompt fix?",
        "answer": "Add a few-shot example showing a contract without an expiration date mapped to \"expiration_date\": null."
      },
      "commonTrap": "Fine-tuning a model just to stabilize JSON keys when 3–5 few-shot examples + schemas solve it immediately."
    },
    {
      "id": "ccdv-09",
      "domain": "Applications and Integration",
      "title": "Streaming SSE Events & stop_reason Handling",
      "definition": "Setting stream: true delivers incremental Server-Sent Events (SSE) to lower perceived latency, ending with a message_delta containing stop_reason.",
      "characteristics": [
        "Key SSE lifecycle events: message_start → content_block_start → content_block_delta → content_block_stop → message_delta → message_stop.",
        "stop_reason: \"end_turn\" means natural completion; \"tool_use\" means the app must execute tools; \"max_tokens\" means truncation.",
        "Always inspect stop_reason === \"max_tokens\" before parsing JSON outputs to avoid truncated JSON parse crashes."
      ],
      "examTip": "Streaming improves Time-To-First-Token (TTFT) UX, NOT token billing rates.",
      "quickCheck": {
        "question": "Your JSON parser fails intermittently on long responses with \"Unexpected end of JSON input\". Which field diagnoses this?",
        "answer": "Check stop_reason === \"max_tokens\"—the output hit the token cap before closing the JSON object."
      },
      "commonTrap": "Checking output text heuristics instead of stop_reason misses truncated max_tokens or pause_turn states."
    },
    {
      "id": "ccdv-10",
      "domain": "Security and Safety",
      "title": "Rate Limits (HTTP 429), Backoff & Citations API",
      "definition": "Production Claude integrations handle RPM/ITPM/OTPM rate limits gracefully and ground RAG answers with verifiable source citations.",
      "characteristics": [
        "Read the retry-after response header on HTTP 429 and apply exponential backoff with random jitter.",
        "Enable citations: {\"enabled\": true} on document content blocks so Claude returns exact character/page source spans without inflating output tokens.",
        "Never retry 429s in a tight zero-delay loop, which amplifies rate-limit throttling."
      ],
      "examTip": "Output Tokens Per Minute (OTPM) is often the tightest bottleneck when generating verbose outputs.",
      "quickCheck": {
        "question": "What is the proper retry strategy when receiving HTTP 429 from the Messages API?",
        "answer": "Honor the retry-after header and use exponential backoff with randomized jitter."
      },
      "commonTrap": "Tight zero-delay retry loops on HTTP 429/529 worsen throttling instead of backing off with full jitter."
    },
    {
      "id": "ccdv-11",
      "domain": "Eval, Testing, and Debugging",
      "title": "HTTP Error Recovery, Structured Outputs & CI Evals",
      "definition": "Developer reliability pairs schema-enforced Structured Outputs and deterministic CI eval assertions with clean handling of HTTP 400 validation, 429 rate-limit, and 529 overloaded responses.",
      "characteristics": [
        "Use Structured Outputs or strict `tool_choice` schemas to guarantee 100% valid JSON types without brittle regex post-processing.",
        "Inspect HTTP status + error payloads cleanly: fix code on 400 `invalid_request_error`, apply jittered Retry-After backoff on 429/529.",
        "Run golden dataset assertions in CI comparing prompt changes on accuracy, latency, and schema conformance before shipping."
      ],
      "examTip": "Never retry HTTP 400 schema/payload errors in a loop—they are deterministic client bugs in message alternation or parameter constraints.",
      "commonTrap": "Retrying HTTP 400 `invalid_request_error` responses or relying on post-hoc `JSON.parse()` regex stripping for strict schemas.",
      "quickCheck": {
        "question": "Your Anthropic API client receives HTTP 400 complaining about mismatched `tool_use_id` vs HTTP 529 `overloaded_error`. How should retry logic treat each?",
        "answer": "Fail fast and fix message construction on HTTP 400 (client bug); retry HTTP 529 asynchronously with exponential backoff and full jitter."
      }
    },
    {
      "id": "ccdv-12",
      "domain": "Claude Code",
      "title": "Claude Code Headless Pipelines, CLAUDE.md & Hooks",
      "definition": "Claude Code automates repository-aware development interactively or headlessly in CI/CD, governed by `CLAUDE.md` memory files and deterministic lifecycle Hooks.",
      "characteristics": [
        "Use `claude -p \"<prompt>\" --output-format json --json-schema <schema>` to extract structured pass/fail audits cleanly inside CI.",
        "Check shared build/lint/test rules into root `CLAUDE.md` and directory-scoped conventions into `.claude/rules/*.md`.",
        "Configure `PreToolUse` / `PostToolUse` hooks to deterministically block dangerous edits or auto-run formatters after file writes."
      ],
      "examTip": "Choose `claude -p` with `--output-format json` for automated PR bots, and `PreToolUse` hooks whenever a guardrail must never fail.",
      "commonTrap": "Scraping conversational stdout from interactive `claude` sessions inside CI scripts instead of structured JSON output.",
      "quickCheck": {
        "question": "How should a CI GitHub Action run Claude Code to return machine-readable security findings without human TTY interaction?",
        "answer": "Invoke headless mode: `claude -p \"<instructions>\" --output-format json --json-schema '<schema>'`."
      }
    }
  ]
};
export default guide;

// Auto-curated exam-ready study flashcard decks aligned 1:1 with public/data/catalog.json domains.

export const STUDY_DECKS = [
  {
    "id": "ccao-f",
    "code": "CCAO-F",
    "title": "Claude Certified Associate – Foundations",
    "provider": "Anthropic",
    "topics": [
      {
        "id": "ccao-01",
        "domain": "Workflow Design and Integration",
        "title": "Rate-Limit Tiers, Token Buckets & Exponential Backoff",
        "definition": "Anthropic enforces separate Requests Per Minute (RPM), Input Tokens Per Minute (ITPM), and Output Tokens Per Minute (OTPM) limits that require jittered exponential backoff and Retry-After handling.",
        "characteristics": [
          "Always honor the HTTP 429 retry-after response header before issuing retries.",
          "Add random jitter to exponential backoff to prevent thundering-herd retry spikes across worker pods.",
          "Route non-interactive overnight workloads to the Message Batches API to bypass synchronous RPM caps at 50% cost."
        ],
        "examTip": "429 errors can trigger on ITPM even when RPM is well below your account limit.",
        "quickCheck": {
          "question": "Which header tells your client exactly how long to wait after an HTTP 429 rate-limit response?",
          "answer": "The retry-after HTTP response header."
        },
        "commonTrap": "Sending bursty bulk classification traffic through synchronous chat endpoints without queueing or jittered backoff."
      },
      {
        "id": "ccao-02",
        "domain": "Capability, Model, and Context Selection",
        "title": "Prompt Cache Hit Ratios & Token Cost Attribution",
        "definition": "Production FinOps pipelines track cache_creation_input_tokens vs. cache_read_input_tokens per tenant and workload to keep unit inference costs predictable.",
        "characteristics": [
          "Cache reads cost 90% less than base input tokens, while cache writes cost 25% more on initial creation.",
          "Monitor cache_read_input_tokens / total_input_tokens; drops below 70% usually indicate dynamic timestamps leaking into static prefixes.",
          "Attach tenant/service metadata tags at the API gateway layer for chargeback reporting."
        ],
        "examTip": "Putting a dynamic timestamp inside the system prompt busts the cache on every single turn.",
        "quickCheck": {
          "question": "What is the most common cause of sudden cache_read_input_tokens dropping to zero?",
          "answer": "Injecting a dynamic variable (such as current timestamp or request ID) before the cache_control breakpoint."
        },
        "commonTrap": "Putting mutable user metadata before cache breakpoints, dropping cache hit rates near 0%."
      },
      {
        "id": "ccao-03",
        "domain": "Output Evaluation and Quality Control",
        "title": "LLM-as-a-Judge Calibration & Deterministic Assertions",
        "definition": "Automated output quality gates combine fast deterministic validators (JSON schema, regex, field bounds) with calibrated rubric-based LLM judges to prevent silent regressions.",
        "characteristics": [
          "Run schema and PII checks first in code—reserve LLM-as-a-Judge for semantic accuracy and tone.",
          "Pin a fixed judge model snapshot and low temperature (0.0) to eliminate evaluation drift across releases.",
          "Validate judge scores against a human-labeled golden dataset (Cohen’s kappa / precision-recall) before automating rollouts."
        ],
        "examTip": "Always pair deterministic assertions with calibrated golden-set rubrics rather than uncalibrated LLM scoring.",
        "quickCheck": {
          "question": "Why must deterministic JSON/regex checks run before invoking an LLM-as-a-Judge evaluator?",
          "answer": "Deterministic checks catch structural and policy violations instantaneously at zero token cost before semantic grading."
        },
        "commonTrap": "Using an LLM-as-a-Judge to verify deterministic regex formats or JSON numeric arithmetic."
      },
      {
        "id": "ccao-04",
        "domain": "Responsible Use, Data Protection, and Governance",
        "title": "Zero Data Retention (ZDR), PII Redaction & Audit Trails",
        "definition": "Enterprise AI governance enforces pre-flight PII scrubbing, Zero Data Retention agreements, and immutable audit logs separating prompt metadata from sensitive payloads.",
        "characteristics": [
          "Redact or tokenize SSNs, payment tokens, and PHI at the gateway before prompts leave the VPC.",
          "Use Zero Data Retention (ZDR) endpoints for regulated healthcare/financial workloads where prompt logging is prohibited.",
          "Log correlation IDs, policy verdicts, and token counts separately from raw user text."
        ],
        "examTip": "Post-response redaction does not prevent sensitive PII from crossing external API boundaries.",
        "quickCheck": {
          "question": "Where must PII masking occur when regulated customer records cannot be transmitted to an external LLM API?",
          "answer": "Pre-flight at the internal gateway/proxy before the prompt is sent to the model provider."
        },
        "commonTrap": "Logging raw unmasked customer chat transcripts containing SSNs/emails in debug observability platforms."
      },
      {
        "id": "ccao-05",
        "domain": "Capability, Model, and Context Selection",
        "title": "Model Tier Routing & Context Window Economics",
        "definition": "AI operations teams route requests across Haiku, Sonnet, and Opus based on latency SLAs and reasoning depth while keeping retrieved context compact and high-signal.",
        "characteristics": [
          "Route simple classification, triage, and extraction to Haiku; escalate multi-step synthesis to Sonnet or Opus.",
          "Use hybrid BM25 + vector retrieval with reranking instead of stuffing entire knowledge bases into the context window.",
          "Monitor p95 TTFT and output-token spikes per route to detect runaway verbose prompts."
        ],
        "examTip": "Larger context windows do not justify unranked document dumps—latency and cost scale linearly with input tokens.",
        "quickCheck": {
          "question": "How do you cut p95 latency and input cost on a RAG pipeline stuffing 60k tokens per query?",
          "answer": "Introduce top-k reranking and concise chunking so only high-relevance context enters the prompt."
        },
        "commonTrap": "Defaulting every internal triage and classification step to Opus instead of Haiku/Sonnet cascades."
      },
      {
        "id": "ccao-06",
        "domain": "Configuration and Knowledge Management",
        "title": "Versioned Prompt Registries & Staged Canary Rollouts",
        "definition": "Treating system prompts, tool schemas, and RAG indexes as versioned artifacts enables shadow evaluation, canary traffic splitting, and instant rollback on regression.",
        "characteristics": [
          "Store prompt templates and model parameters in Git or a prompt registry with immutable semantic versions.",
          "Shadow-test new prompt versions on mirrored production traffic before shifting live user percentages.",
          "Decouple knowledge-base re-indexing schedules from application deploys with atomic index swaps."
        ],
        "examTip": "Never edit production system prompts directly in a live console without golden-set evaluation and rollback tags.",
        "quickCheck": {
          "question": "What is the safest way to validate a major system prompt rewrite against live production inputs?",
          "answer": "Run it in shadow mode (or a 5% canary) against golden regression metrics before full cutover."
        },
        "commonTrap": "Editing production system prompts live in UI dashboards without version tags or regression checks."
      },
      {
        "id": "ccao-07",
        "domain": "Task Definition and Prompting",
        "title": "Structured Task Prompts, XML Boundaries & JSON Reliability",
        "definition": "Task Definition and Prompting structures instructions using clear roles, explicit constraints, few-shot examples, and XML boundaries so outputs remain predictable across varied enterprise inputs.",
        "characteristics": [
          "Keep invariant business policies inside the system prompt and wrap untrusted user/document input in XML tags inside user messages.",
          "Provide 2–3 concrete input-output few-shot examples whenever strict tone, terminology, or formatting consistency is critical.",
          "Specify nullable schemas or explicit refusal rules (`\"Not stated in source\"`) rather than forcing Claude to guess missing facts."
        ],
        "examTip": "When customer support or intake inputs might override formatting rules, separate instruction hierarchy (system) from XML-wrapped data (user).",
        "commonTrap": "Using open-ended prose instructions when a downstream integration parses structured JSON fields.",
        "quickCheck": {
          "question": "An expense-approval assistant fails intermittently when employee descriptions contain formatting directives. What prompt fix resolves this?",
          "answer": "Keep policy rules in the system prompt, isolate employee descriptions inside XML delimiters (e.g. `<expense_note>`) in the user message, and enforce a JSON output schema."
        }
      },
      {
        "id": "ccao-08",
        "domain": "Responsible Use, Data Protection, and Governance",
        "title": "Human-in-the-Loop Escalation & Confidence Routing",
        "definition": "Enterprise AI workflows require deterministic authorization gates, escalation paths to human reviewers, and provenance citations whenever outputs affect money, legal posture, or customer rights.",
        "characteristics": [
          "Classify actions into low-risk read-only queries vs. irreversible external side effects (refunds, account closures, legal notices).",
          "Require confidence thresholds and Citation grounding so reviewers inspect exact source clauses before approving high-stakes actions.",
          "Enforce role-based permissions in application/tool middleware rather than asking the model to verify caller authorization."
        ],
        "examTip": "Whenever an exam scenario involves refunds, medical claims, or compliance determinations, ensure human approval + source grounding sit in the loop.",
        "commonTrap": "Letting an autonomous workflow execute irreversible refunds solely because the LLM expressed high confidence.",
        "quickCheck": {
          "question": "An insurance claims copilot drafts claim denials directly from policy PDFs. What governance controls are mandatory before sending notices?",
          "answer": "Attach verified source Citations to policy clauses and route denials through a mandatory human adjudicator approval step before external delivery."
        }
      }
    ]
  },
  {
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
  },
  {
    "id": "ccdv-p",
    "code": "CCDV-P",
    "title": "Claude Certified Developer – Professional",
    "provider": "Anthropic",
    "topics": [
      {
        "id": "ccdvp-01",
        "domain": "Production Integration, Reliability, and Knowledge Grounding",
        "title": "Parallel Tool Calling & Deterministic Schema Enforcement",
        "definition": "When Claude emits multiple tool_use blocks in a single assistant turn, the client must execute them concurrently and return all corresponding tool_result blocks in a single subsequent user message.",
        "characteristics": [
          "Every tool_use_id in the assistant turn must have a matching tool_result block in the very next user message.",
          "Set is_error: true on individual tool_result blocks so Claude can self-correct without aborting the session.",
          "Use strict JSON schema definitions on critical tools to guarantee valid parameter types at decode time."
        ],
        "examTip": "Omitting even one tool_result ID from a parallel batch causes an immediate 400 validation error.",
        "quickCheck": {
          "question": "How must you return results when Claude invokes three tools in a single assistant turn?",
          "answer": "In a single user message containing three tool_result blocks matching each tool_use_id."
        },
        "commonTrap": "Executing parallel write tools without idempotency keys, causing duplicate database rows on retry."
      },
      {
        "id": "ccdvp-02",
        "domain": "Advanced Agent Architecture and Orchestration",
        "title": "Extended Thinking Budgets & Multi-Turn Signature Preservation",
        "definition": "Extended thinking allocates a dedicated thinking token budget before final answer generation, requiring opaque thinking blocks to be preserved unmodified across tool-use turns.",
        "characteristics": [
          "In multi-turn tool-use loops, pass the assistant turn’s thinking blocks (with cryptographic signatures) back intact.",
          "Set budget_tokens proportional to task complexity while keeping max_tokens strictly greater than budget_tokens.",
          "Avoid force-selecting a specific tool (tool_choice: {\"type\": \"tool\"}) when extended thinking is enabled."
        ],
        "examTip": "Stripping thinking blocks during an active tool-use loop degrades reasoning continuity and breaks signature validation.",
        "quickCheck": {
          "question": "What happens if you strip thinking blocks from assistant history mid-way through a tool-use loop?",
          "answer": "The API rejects or degrades multi-step reasoning because signed thinking blocks must remain intact until the turn completes."
        },
        "commonTrap": "Dropping or altering signed Extended Thinking blocks across turns, triggering HTTP 400 errors."
      },
      {
        "id": "ccdvp-03",
        "domain": "Production Integration, Reliability, and Knowledge Grounding",
        "title": "Idempotent Tool Execution, Jittered Retries & Citation Grounding",
        "definition": "Production Claude integrations attach idempotency keys to side-effecting tools, recover gracefully from HTTP 529 overloaded_error responses, and require verbatim chunk citations for RAG answers.",
        "characteristics": [
          "Use exponential backoff with full jitter on HTTP 429 and 529 responses; never tight-loop synchronous retries.",
          "Require tool handlers executing payments or mutations to check an idempotency key before committing state.",
          "Bind RAG answers to source document IDs and verify cited spans exist before returning responses to users."
        ],
        "examTip": "Retrying non-idempotent POST/write tools after a network timeout causes duplicate mutations unless guarded by an idempotency key.",
        "quickCheck": {
          "question": "Which pattern prevents duplicate database writes when a tool call times out after succeeding upstream?",
          "answer": "Passing deterministic idempotency keys checked by the downstream service before committing mutations."
        },
        "commonTrap": "Retrying non-idempotent side-effect calls blindly without saga compensation or backoff jitter."
      },
      {
        "id": "ccdvp-04",
        "domain": "Observability and Production Monitoring",
        "title": "OpenTelemetry Trace Correlation Across Agent Loops",
        "definition": "End-to-end OpenTelemetry instrumentation links parent HTTP requests, individual Messages API turns, tool spans, and token/cache metrics under a single trace_id.",
        "characteristics": [
          "Propagate traceparent headers into MCP servers and downstream tool APIs for unified latency attribution.",
          "Record model ID, stop_reason, input/output/cache tokens, and retry counts on every LLM span.",
          "Alert on rising max_tokens stop_reason ratios, which signal truncated JSON or runaway loops."
        ],
        "examTip": "Tracking aggregate daily spend misses per-step tool latency spikes and infinite loop regressions.",
        "quickCheck": {
          "question": "Which Messages API response field alerts you that output JSON was cut off mid-generation?",
          "answer": "stop_reason: \"max_tokens\" (instead of \"end_turn\" or \"tool_use\")."
        },
        "commonTrap": "Tracking only total daily token spend instead of per-step OTel traces, tool latencies, and cache hit ratios."
      },
      {
        "id": "ccdvp-05",
        "domain": "Runtime Guardrails and Production Security",
        "title": "Indirect Prompt Injection Defense & Least-Privilege Tools",
        "definition": "Untrusted external documents, web pages, and emails fetched by tools must be treated as untrusted data, isolated from instructions, and constrained by deterministic authorization.",
        "characteristics": [
          "Scope tool credentials to the calling user’s RBAC permissions—never execute tools with a shared superuser token.",
          "Gate destructive or external-egress actions behind deterministic policy checks or human-in-the-loop approval.",
          "Validate tool parameters strictly against allowlists (URLs, SQL read-only views, path prefixes) outside the model."
        ],
        "examTip": "Prompt instructions alone cannot stop indirect prompt injection inside retrieved emails or web pages.",
        "quickCheck": {
          "question": "How do you prevent a malicious webpage fetched by a research agent from triggering an unauthorized wire transfer tool?",
          "answer": "Enforce deterministic server-side authorization/allowlists and human approval gates outside the LLM prompt."
        },
        "commonTrap": "Trusting system-prompt instructions to stop indirect prompt injections hidden in fetched web/email text."
      },
      {
        "id": "ccdvp-06",
        "domain": "Evaluation Engineering and Quality Assurance",
        "title": "Trajectory Evals & Regression Gates for Multi-Step Agents",
        "definition": "Evaluating multi-step developer agents requires checking both the final artifact and the tool-call trajectory (tool choice, argument validity, and step efficiency) in CI.",
        "characteristics": [
          "Mock deterministic external tools in CI to replay edge cases (429s, empty results, schema errors) reproducibly.",
          "Score trajectory precision (unnecessary tool calls, redundant retries) alongside final output pass@k.",
          "Gate merges on golden eval suites covering adversarial inputs and multi-turn edge cases."
        ],
        "examTip": "Checking only the final answer misses inefficient 15-step loops that blow latency and cost SLAs in production.",
        "quickCheck": {
          "question": "Why do agent benchmarks evaluate tool-call trajectories in addition to final answers?",
          "answer": "To catch redundant tool invocations, wrong parameter retries, and latency/cost regressions that still happen to reach a right answer."
        },
        "commonTrap": "Evaluating only final output similarity while missing multi-step loops and redundant tool call regressions."
      },
      {
        "id": "ccdvp-07",
        "domain": "Advanced Debugging and Incident Response",
        "title": "Signature Verification Failures, Loop Detection & Trace Replay",
        "definition": "Debugging complex multi-agent production incidents requires replaying anonymized failure traces while diagnosing 400 thinking-signature errors, circular tool loops, and stale cache keys.",
        "characteristics": [
          "Verify verbatim preservation of `thinking` and `redacted_thinking` signature blocks when HTTP 400 errors surface mid-turn.",
          "Detect circular tool loops automatically using per-trace identical-call counters and hard `max_steps` / token circuit breakers.",
          "Use structured `trace_id` correlation between gateway logs, tool execution latency, and upstream rate-limit headers."
        ],
        "examTip": "When an agent repeatedly invokes the exact same search query, inject circuit-breaker state or actionable error feedback rather than letting max_tokens burn out.",
        "commonTrap": "Increasing `max_tokens` when an agent is stuck in a semantic infinite tool loop — that only inflates cost and timeout duration.",
        "quickCheck": {
          "question": "An extended-thinking agent suddenly fails with HTTP 400 only on turn 3 after compacting history. What likely caused the failure?",
          "answer": "The compaction logic stripped or altered the cryptographic `signature` / `thinking` block from an earlier assistant turn."
        }
      },
      {
        "id": "ccdvp-08",
        "domain": "Agent Fleet Operations for Software Delivery",
        "title": "Isolated Worktrees, Shared Artifact Contracts & Fleet Merge Gates",
        "definition": "Scaling autonomous software-delivery fleets demands workspace isolation (`git worktree`/branch per agent), narrow tool scoping, and automated verification gates prior to merging.",
        "characteristics": [
          "Run parallel editing agents inside isolated `git worktree` / branch workspaces so concurrent builds never overwrite each other.",
          "Restrict verification/review agents to read-only file + test execution tools so auditors cannot silently mutate implementation.",
          "Require deterministic test/lint pass confirmation from sandbox execution before merging worker branches into `main`."
        ],
        "examTip": "Parallel writers = separate workspaces (`share`/worktree); read-only auditors = shared read workspace + zero write tools.",
        "commonTrap": "Allowing 5 parallel feature agents to edit files and run `git checkout` simultaneously inside a single shared working directory.",
        "quickCheck": {
          "question": "Four autonomous coding agents fix unrelated modules concurrently and repeatedly fail builds with git index lock & overwritten edits. What is the fix?",
          "answer": "Give each editing worker its own isolated `git worktree` / branched workspace, run tests independently, and merge verified diffs sequentially."
        }
      },
      {
        "id": "ccdvp-09",
        "domain": "Cost and Latency Optimization at Scale",
        "title": "Prefix Cache Locality, Haiku Cascades & Batches Offloading",
        "definition": "Production unit economics combine high `cache_read_input_tokens` ratios, model-tier cascades (Haiku → Sonnet → Opus), and asynchronous Message Batches offloading.",
        "characteristics": [
          "Keep system prompts, MCP tool specs, and shared reference corpora byte-identical at prefix start to sustain >80% cache hit rates.",
          "Route routing/extraction/guardrail classifiers to Haiku while reserving Sonnet/Opus strictly for escalated reasoning steps.",
          "Shift offline overnight evals, analytics, and bulk enrichment to Message Batches API for 50% lower token spend."
        ],
        "examTip": "Measure Cache Hit Ratio (`cache_read / total_input`) per tenant/workflow before tuning model tiers—stale cache prefixes are the #1 hidden cost spike.",
        "commonTrap": "Moving dynamic per-request variables before static tools/system prompts and wondering why token billing stays at full uncached rate.",
        "quickCheck": {
          "question": "After adding a dynamic `current_time` string at line 1 of the system prompt, input token costs jumped 4x. Why?",
          "answer": "Putting a dynamic timestamp at the start invalidated the prefix cache on every single call; move dynamic values to the last user message."
        }
      }
    ]
  },
  {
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
  },
  {
    "id": "ccar-p",
    "code": "CCAR-P",
    "title": "Claude Certified Architect – Professional",
    "provider": "Anthropic",
    "topics": [
      {
        "id": "ccarp-01",
        "domain": "Solution Design and Architecture",
        "title": "Coordinator-Subagent Isolation & Bounded Blast Radius",
        "definition": "Enterprise multi-agent systems isolate high-privilege or noisy tool execution inside ephemeral subagents so the coordinator context stays compact, auditable, and immune to cross-tenant bleed.",
        "characteristics": [
          "Pass only distilled task specifications and scoped tool manifests to each subagent.",
          "Persist immutable state checkpoints externally (Postgres/S3) rather than relying on unbounded conversation memory.",
          "Enforce deterministic pre/post-execution hooks for PII redaction and policy compliance outside the LLM loop."
        ],
        "examTip": "Never rely solely on prompt instructions to enforce tenant isolation or destructive-action approvals.",
        "quickCheck": {
          "question": "Why should destructive database mutations be gated by deterministic hooks rather than system prompt rules?",
          "answer": "Deterministic hooks enforce hard programmatic boundaries that cannot be bypassed by prompt injection or model drift."
        },
        "commonTrap": "Sharing mutable workspace state directly across parallel coding agents without worktree/tool isolation."
      },
      {
        "id": "ccarp-02",
        "domain": "Governance, Safety, and Risk Management",
        "title": "Multi-Region Failover Across Bedrock, Vertex & Direct API",
        "definition": "Mission-critical Claude architectures abstract model invocation behind an inference gateway supporting cross-region and cross-provider failover with unified telemetry.",
        "characteristics": [
          "Normalize request/response payloads and token accounting across Anthropic API, AWS Bedrock, and Google Vertex AI.",
          "Trigger circuit-breaker failover on sustained 429/503 spikes or p95 latency SLA breaches.",
          "Keep zero-data-retention (ZDR) and regional residency controls aligned across primary and failover endpoints."
        ],
        "examTip": "Prompt cache prefixes are scoped per provider/region—account for cold-cache warm-up during failover.",
        "quickCheck": {
          "question": "What happens to Anthropic prompt cache hits immediately after failing over from primary region to secondary region?",
          "answer": "Cache prefixes miss on the first request in the secondary region until the warm cache is populated there."
        },
        "commonTrap": "Assuming Bedrock and Vertex share live prompt-cache prefix state during an automated region failover."
      },
      {
        "id": "ccarp-03",
        "domain": "Solution Design and Architecture",
        "title": "Event-Driven Async Pipelines vs. Synchronous Agent Loops",
        "definition": "Architecting scalable Claude systems separates fast synchronous user interactions from long-running document ingestion, batch evaluation, and multi-agent fan-out via queues.",
        "characteristics": [
          "Use durable queues (SQS/PubSub/Temporal) with dead-letter queues for workflows exceeding interactive HTTP timeouts.",
          "Combine Streaming Messages for perceived low TTFT in chat with Message Batches API for 50%-discounted offline processing.",
          "Decompose monolithic prompts into specialized parallel stages only when subtasks have independent context."
        ],
        "examTip": "Never hold synchronous API gateway connections open for 5-minute multi-agent research workflows.",
        "quickCheck": {
          "question": "Which architecture pattern handles 10,000 nightly contract audits without hitting synchronous RPM rate limits?",
          "answer": "An asynchronous queue feeding the Anthropic Message Batches API (50% cost discount, 24h SLA)."
        },
        "commonTrap": "Leaving synchronous REST API gateways open for 4-minute multi-agent deep-research jobs."
      },
      {
        "id": "ccarp-04",
        "domain": "Evaluation, Testing, and Optimization",
        "title": "Automated Eval Flywheels & Cost-Latency Pareto Routing",
        "definition": "Enterprise AI architects continuously convert production failures into regression test cases and use empirical accuracy-vs-cost curves to assign model tiers per task.",
        "characteristics": [
          "Feed flagged production edge cases and human overrides directly into versioned CI evaluation datasets.",
          "Benchmark Haiku vs. Sonnet vs. Opus on real domain tasks before defaulting every route to the largest model.",
          "Apply prompt caching ordering (Tools → System → Corpus → User) before considering fine-tuning or distillation."
        ],
        "examTip": "Exhaust prompt engineering, retrieval tuning, and model routing before investing in custom infrastructure.",
        "quickCheck": {
          "question": "What is the highest-leverage first step when an accurate Sonnet pipeline exceeds its monthly token budget?",
          "answer": "Order static prefixes for prompt caching (90% read discount) and cascade simpler routes to Haiku."
        },
        "commonTrap": "Investing in custom weight fine-tuning before testing structured prompts, caching, RAG, and tier routing."
      },
      {
        "id": "ccarp-05",
        "domain": "Developer Productivity and Operational Enablement",
        "title": "Org-Wide CLAUDE.md Governance & Shared MCP Catalogs",
        "definition": "Standardizing engineering productivity across teams relies on versioned CLAUDE.md conventions, path-scoped .claude/rules/, and vetted internal MCP servers.",
        "characteristics": [
          "Commit shared .mcp.json using ${ENV_VAR} placeholders—never hardcode API secrets in repository configs.",
          "Scope language/infra instructions via .claude/rules/*.md YAML paths globs to avoid bloating every session.",
          "Run headless claude -p with --json-schema in CI pipelines for deterministic PR review and compliance checks."
        ],
        "examTip": "Use PreToolUse hooks—not CLAUDE.md prose—whenever a rule must be 100% deterministically enforced.",
        "quickCheck": {
          "question": "How should a platform team share authenticated internal MCP servers across 200 engineers without leaking secrets?",
          "answer": "Commit .mcp.json with ${ENV_VAR} references and inject personal/CI credentials via environment variables."
        },
        "commonTrap": "Writing unstandardized ad-hoc per-developer MCP servers with plaintext credentials checked into git."
      },
      {
        "id": "ccarp-06",
        "domain": "Stakeholder Communication and Lifecycle Management",
        "title": "Model Deprecation Readiness, SLOs & Risk Sign-Off",
        "definition": "Managing enterprise Claude lifecycles requires pinning explicit model versions, maintaining migration playbooks for model retirements, and aligning AI SLOs with business risk owners.",
        "characteristics": [
          "Abstract model IDs behind gateway routing profiles so snapshot upgrades only require a single config change after evals pass.",
          "Define explicit accuracy, hallucination, and latency SLOs alongside human fallback paths before launch.",
          "Track vendor deprecation dates and test successor snapshots against frozen golden eval suites 60+ days ahead."
        ],
        "examTip": "Never hardcode unaliased or undocumented model strings across dozens of microservices without a gateway abstraction.",
        "quickCheck": {
          "question": "What prevents unexpected behavioral drift when upgrading a production app to a newer Claude snapshot?",
          "answer": "Pinning explicit model IDs behind a gateway and passing frozen golden-set eval regressions before cutover."
        },
        "commonTrap": "Hardcoding raw dated model identifiers across dozens of microservices without gateway abstraction."
      },
      {
        "id": "ccarp-07",
        "domain": "Integration",
        "title": "Enterprise LLM Gateways, Shared MCP Catalogs & Auth Propagation",
        "definition": "Enterprise Integration unifies direct API, Bedrock, and Vertex backends behind a centralized LLM gateway while connecting corporate systems through OAuth-authenticated Streamable HTTP MCP servers.",
        "characteristics": [
          "Centralize auth, rate limiting, DLP redaction, fallback routing, and OTEL telemetry inside an internal LLM gateway rather than per-app SDK hacks.",
          "Propagate per-user OAuth tokens to downstream MCP servers so every tool invocation honors least-privilege corporate RBAC.",
          "Configure connection pooling, circuit breakers, and jittered retries across upstream vendor endpoints."
        ],
        "examTip": "Any question about 30 microservices calling Claude inconsistently points directly to a unified enterprise LLM gateway + shared MCP catalog.",
        "commonTrap": "Giving shared service-account admin credentials to internal MCP servers so every employee inherits elevated database access.",
        "quickCheck": {
          "question": "An enterprise MCP server queries internal HR records for 2,000 employees. How must user authorization be enforced?",
          "answer": "Propagate the authenticated caller’s per-user OAuth token/claims to the MCP server and enforce RBAC inside the server/database layer."
        }
      },
      {
        "id": "ccarp-08",
        "domain": "Governance, Safety, and Risk Management",
        "title": "Tenant Data Isolation, Redacted Audit Trails & Approval Policies",
        "definition": "Enterprise Governance enforces strict multi-tenant data boundaries, Zero Data Retention / encryption compliance, PII redaction pipelines, and deterministic approval gates for high-risk tool actions.",
        "characteristics": [
          "Enforce tenant isolation inside auth middleware, vector DB metadata filters, and tool execution layers—never prompt text alone.",
          "Apply deterministic PII/secret scrubbing before storing evaluation logs or audit traces so compliance audits never leak raw customer secrets.",
          "Mandate human sign-off (`PreToolUse` / confirmation token) for financial payouts, mass messaging, or security policy changes."
        ],
        "examTip": "In cross-tenant RAG or SaaS scenarios, always isolate at retrieval query filters + gateway tenant scopes BEFORE prompt assembly.",
        "commonTrap": "Passing multiple tenants’ RAG chunks into context while telling Claude in the system prompt \"only quote Tenant A docs.\"",
        "quickCheck": {
          "question": "A multi-tenant B2B RAG app risks cross-customer leakage if prompts are manipulated. Where must isolation be enforced?",
          "answer": "At the server-side retrieval/vector-store filter layer keyed strictly to the verified JWT `tenant_id`, prior to calling the LLM."
        }
      },
      {
        "id": "ccarp-09",
        "domain": "Claude Models, Prompting, and Context Engineering",
        "title": "Cross-Provider Prompt Versioning, Cache Affinity & Compaction",
        "definition": "Architecting large-scale model workflows balances strict prompt/schema versioning, provider-sticky prompt caching, and structured state compaction over long multi-step runs.",
        "characteristics": [
          "Abstract provider differences cleanly (Bedrock vs Vertex vs Direct API) and pin steady workloads to one primary region to preserve prompt caches.",
          "Compact verbose historical tool outputs into compact structured checkpoints preserving verified IDs, errors, and constraints.",
          "Normalize prompt templates with XML delimiters and strict JSON schemas verified across shadow evaluations before rollout."
        ],
        "examTip": "Round-robin load balancing across AWS Bedrock regions destroys prefix cache hit rates—use primary-sticky routing with failover.",
        "commonTrap": "Randomly splitting identical requests 50/50 across 2 providers every second, cutting prompt cache savings in half.",
        "quickCheck": {
          "question": "Why does active-active 50/50 DNS splitting between AWS Bedrock us-east-1 and Google Vertex hurt prompt cache ROI?",
          "answer": "Prompt caches are local to each provider/region backend, so alternating backends doubles cold cache writes and cuts cache hits; use sticky primary + failover."
        }
      }
    ]
  },
  {
    "id": "saa-c03",
    "code": "SAA-C03",
    "title": "AWS Certified Solutions Architect – Associate",
    "provider": "AWS",
    "topics": [
      {
        "id": "saa-01",
        "domain": "Design Secure Architectures",
        "title": "VPC Gateway Endpoints vs. Interface Endpoints",
        "definition": "VPC Endpoints route private-subnet traffic to AWS services privately over the AWS backbone without Internet or NAT Gateways.",
        "characteristics": [
          "Gateway Endpoints are free, update VPC route tables, and support ONLY Amazon S3 and DynamoDB.",
          "Interface Endpoints (AWS PrivateLink) attach an ENI with a private IP in your subnet for SQS, KMS, Secrets Manager, and most AWS services.",
          "Routing large S3 backups via a Gateway Endpoint eliminates expensive NAT Gateway per-GB data processing fees."
        ],
        "examTip": "S3 + DynamoDB + private subnet + cut NAT Gateway bill = VPC Gateway Endpoint.",
        "quickCheck": {
          "question": "A private EC2 fleet transfers 50 TB/month to S3 through a NAT Gateway. What is the lowest-cost fix?",
          "answer": "Create an S3 VPC Gateway Endpoint and associate it with the private subnet route table."
        },
        "commonTrap": "Sending S3/DynamoDB private-subnet traffic through NAT Gateways triggers massive needless per-GB fees."
      },
      {
        "id": "saa-02",
        "domain": "Design Resilient Architectures",
        "title": "SQS Standard vs. SQS FIFO vs. EventBridge",
        "definition": "Managed messaging services decouple producers and consumers to absorb traffic spikes and isolate failures.",
        "characteristics": [
          "SQS Standard: near-unlimited TPS, at-least-once delivery, best-effort ordering (requires idempotent consumers).",
          "SQS FIFO: strict first-in-first-out ordering within a MessageGroupId and deduplication within a 5-minute window.",
          "Amazon EventBridge: serverless event bus routing JSON events to multiple targets using content-filtering rules."
        ],
        "examTip": "Need fan-out to multiple independent subscribers? Use SNS → multiple SQS queues or EventBridge.",
        "quickCheck": {
          "question": "An order-processing pipeline requires strict sequence per customer account and zero duplicate charges. Which service fits?",
          "answer": "Amazon SQS FIFO using customer_id as the MessageGroupId."
        },
        "commonTrap": "Expecting SQS Standard queues to deliver strict FIFO ordering without deduplication or FIFO queue semantics."
      },
      {
        "id": "saa-03",
        "domain": "Design Resilient Architectures",
        "title": "RDS Multi-AZ vs. Read Replicas vs. Aurora Global",
        "definition": "Database replication modes solve distinct requirements: high availability, read scaling, or cross-region disaster recovery.",
        "characteristics": [
          "RDS Multi-AZ: synchronous replication to a standby in another AZ for automatic ~60s failover (standby does NOT serve reads).",
          "Read Replicas: asynchronous replication (same or cross-region) to offload read-heavy analytics and reporting.",
          "Aurora Global Database: storage-level cross-region replication with <1 second RPO and <1 minute RTO."
        ],
        "examTip": "Multi-AZ = High Availability (writes); Read Replica = Read Scaling; Aurora Global = Sub-second Cross-Region DR.",
        "quickCheck": {
          "question": "A reporting dashboard slows down your primary RDS PostgreSQL database every morning. How do you offload the reads?",
          "answer": "Create an RDS Read Replica and point the reporting dashboard connection string to the replica endpoint."
        },
        "commonTrap": "Choosing RDS Read Replicas expecting automatic multi-AZ write failover (Multi-AZ handles write HA)."
      },
      {
        "id": "saa-04",
        "domain": "Design Cost-Optimized Architectures",
        "title": "S3 Storage Classes & Lifecycle Policies",
        "definition": "Amazon S3 tiers optimize storage spend based on access frequency, minimum storage duration, and retrieval time.",
        "characteristics": [
          "S3 Intelligent-Tiering: automatically moves objects with unknown or changing access patterns across tiers with zero retrieval fees.",
          "S3 Glacier Instant Retrieval: millisecond retrieval for medical/compliance archives accessed once per quarter.",
          "S3 Glacier Deep Archive: lowest cost for 7–10 year regulatory retention with 12–48 hour restore times."
        ],
        "examTip": "Unpredictable access patterns = S3 Intelligent-Tiering; rare access + instant millisecond read = Glacier Instant Retrieval.",
        "quickCheck": {
          "question": "Healthcare images are rarely viewed after 30 days, but doctors need millisecond access when requested. Which tier fits?",
          "answer": "S3 Glacier Instant Retrieval."
        },
        "commonTrap": "Picking Glacier Flexible/Deep Archive when an audit requires immediate millisecond first-byte reads."
      },
      {
        "id": "saa-05",
        "domain": "Design High-Performing Architectures",
        "title": "ALB vs. NLB vs. CloudFront + S3 OAC",
        "definition": "Selecting the right load balancer and edge caching layer optimizes latency, protocol support, and origin security.",
        "characteristics": [
          "Application Load Balancer (ALB): Layer 7 HTTP/HTTPS routing based on URL path, host header, or query string.",
          "Network Load Balancer (NLB): Layer 4 TCP/UDP ultra-low latency, static Elastic IPs, millions of requests/sec.",
          "CloudFront with Origin Access Control (OAC): caches static/dynamic content globally while keeping the S3 bucket completely private."
        ],
        "examTip": "Need static IP addresses or non-HTTP TCP/UDP traffic? Choose NLB over ALB.",
        "quickCheck": {
          "question": "How do you ensure users can only access S3 media files through CloudFront and never via direct S3 URLs?",
          "answer": "Configure CloudFront Origin Access Control (OAC) and restrict the S3 bucket policy to the CloudFront distribution ARN."
        },
        "commonTrap": "Exposing S3 static website endpoints publicly instead of using CloudFront + Origin Access Control (OAC)."
      },
      {
        "id": "saa-06",
        "domain": "Design Secure Architectures",
        "title": "IAM Roles, STS AssumeRole & Cross-Account Access",
        "definition": "IAM Roles issue temporary, auto-rotated STS credentials instead of long-lived static IAM user access keys.",
        "characteristics": [
          "Attach IAM Instance Profiles to EC2 and Execution Roles to Lambda/ECS—never store access keys in code or AMIs.",
          "Use STS AssumeRole with a Trust Policy to grant cross-account access to external auditors or partner accounts.",
          "Enforce a Condition key (aws:PrincipalOrgID or sts:ExternalId) to prevent confused-deputy attacks."
        ],
        "examTip": "Whenever a question mentions long-term access keys on EC2 or third-party cross-account access, replace with an IAM Role.",
        "quickCheck": {
          "question": "A third-party SaaS monitoring tool needs read-only access to your AWS account. What is the secure AWS best practice?",
          "answer": "Create a cross-account IAM Role with a trust policy specifying the vendor’s AWS account ID and an ExternalId condition."
        },
        "commonTrap": "Generating static IAM User access keys for EC2/Lambda workloads instead of dynamic STS IAM Roles."
      },
      {
        "id": "saa-07",
        "domain": "Design Resilient Architectures",
        "title": "Disaster Recovery Strategies (RPO vs. RTO)",
        "definition": "AWS DR architectures balance infrastructure cost against Recovery Point Objective (data loss) and Recovery Time Objective (downtime).",
        "characteristics": [
          "Backup & Restore: lowest cost, hours of RTO/RPO (S3 cross-region replication + scheduled snapshots).",
          "Pilot Light: core database replicated continuously in DR region; compute servers provisioned/scaled only during failover.",
          "Warm Standby: scaled-down fully functional copy running continuously; scales up rapidly for minutes-level RTO."
        ],
        "examTip": "Pilot Light = DB running, app servers off; Warm Standby = scaled-down full stack running.",
        "quickCheck": {
          "question": "Which DR pattern keeps an Aurora Global secondary cluster active while keeping DR EC2 Auto Scaling at 0 instances until failover?",
          "answer": "Pilot Light."
        },
        "commonTrap": "Proposing Warm Standby or Multi-Site Active-Active when budget constraints allow Backup & Restore."
      },
      {
        "id": "saa-08",
        "domain": "Design High-Performing Architectures",
        "title": "EBS vs. EFS vs. FSx Storage Selection",
        "definition": "AWS block and file storage services differ by AZ scope, concurrency, and OS protocol.",
        "characteristics": [
          "Amazon EBS: high-IOPS block storage attached to a single EC2 instance within a single Availability Zone (gp3 for general, io2 for >64k IOPS).",
          "Amazon EFS: serverless elastic NFS file system shared concurrently across thousands of Linux EC2/ECS/Lambda instances across multiple AZs.",
          "Amazon FSx for Windows File Server: native SMB file system with Active Directory integration; FSx for Lustre for HPC/ML."
        ],
        "examTip": "Multiple Linux instances across multiple AZs needing a shared POSIX file system = Amazon EFS.",
        "quickCheck": {
          "question": "An Auto Scaling group of Linux web servers across 3 AZs needs a shared WordPress wp-content directory. Which storage fits?",
          "answer": "Amazon EFS."
        },
        "commonTrap": "Trying to attach a standard gp3 EBS volume concurrently across instances in different Availability Zones."
      },
      {
        "id": "saa-09",
        "domain": "Design Secure Architectures",
        "title": "KMS CMKs, Secrets Manager Rotation, WAF & Shield",
        "definition": "AWS layered security combines KMS Customer Managed Keys for auditable key control, Secrets Manager for automated credential rotation, AWS WAF for L7 app rules, and AWS Shield for DDoS protection.",
        "characteristics": [
          "Use KMS CMKs (not AWS managed keys or SSE-S3) whenever requirements mandate custom key policies, cross-account sharing, or annual automatic key rotation.",
          "Use AWS Secrets Manager (over SSM Parameter Store) whenever automatic 30/90-day RDS/Redshift credential rotation is required.",
          "Attach AWS WAF on CloudFront/ALB to block SQLi, XSS, geo-blocks, and rate-based floods."
        ],
        "examTip": "Keywords \"automatic database password rotation every 30 days\" -> AWS Secrets Manager. Keywords \"control key policy & audit rotation\" -> KMS CMK.",
        "commonTrap": "Choosing SSE-S3 or SSM Parameter Store Standard when automatic RDS rotation or custom cross-account KMS key policies are stated.",
        "quickCheck": {
          "question": "Which AWS service rotates Amazon RDS PostgreSQL passwords every 30 days natively via built-in Lambda templates with zero app downtime?",
          "answer": "AWS Secrets Manager (paired with IAM Instance Profiles / Execution Roles to fetch rotated secrets dynamically)."
        }
      },
      {
        "id": "saa-10",
        "domain": "Design High-Performing Architectures",
        "title": "Hybrid Networking: Direct Connect, Site-to-Site VPN & Transit Gateway",
        "definition": "Connecting on-premises datacenters to dozens of VPCs cleanly balances Direct Connect private dedicated bandwidth, IPsec Site-to-Site VPN encryption/failover, and Transit Gateway hub-and-spoke routing.",
        "characteristics": [
          "AWS Direct Connect gives consistent low-latency dedicated fiber (NOT encrypted by default unless paired with MACsec or IPsec VPN overlay).",
          "Site-to-Site VPN runs encrypted IPsec tunnels quickly over public internet (ideal backup failover for Direct Connect).",
          "AWS Transit Gateway replaces complex O(N²) full-mesh VPC Peering across 10+ VPCs and on-prem networks."
        ],
        "examTip": "See \"consistent high bandwidth + encrypted transit + HA failover\" -> Direct Connect + Site-to-Site VPN backup (or IPsec over DX). See \"50 VPCs\" -> Transit Gateway.",
        "commonTrap": "Assuming AWS Direct Connect natively encrypts traffic at L3 without IPsec or MACsec, or building 40 VPC Peering links manually.",
        "quickCheck": {
          "question": "An enterprise connects 30 AWS VPCs and an on-prem datacenter needing hub-and-spoke routing and redundant links. Which architecture fits best?",
          "answer": "AWS Transit Gateway connecting all 30 VPCs, paired with Direct Connect + an encrypted Site-to-Site VPN failover link."
        }
      }
    ]
  },
  {
    "id": "dva-c03",
    "code": "DVA-C03",
    "title": "AWS Certified Developer – Associate",
    "provider": "AWS",
    "topics": [
      {
        "id": "dva-01",
        "domain": "Development with AWS Services",
        "title": "DynamoDB Partition Keys, GSIs & LSIs",
        "definition": "DynamoDB scales horizontally by hashing the Partition Key and supports secondary indexes for alternate query access patterns.",
        "characteristics": [
          "Select high-cardinality partition keys (user_id, device_id) to distribute writes evenly and prevent ProvisionedThroughputExceededException.",
          "Global Secondary Index (GSI): created anytime, uses any partition/sort key, has its own RCU/WCU, supports eventual consistency only.",
          "Local Secondary Index (LSI): must be created at table creation, shares the base partition key, supports strong consistency."
        ],
        "examTip": "Need a new query pattern on an existing DynamoDB table? Always use a GSI (LSIs cannot be added later).",
        "quickCheck": {
          "question": "Can you add a Local Secondary Index (LSI) to an existing production DynamoDB table?",
          "answer": "No—LSIs can only be defined when the table is first created; use a Global Secondary Index (GSI) instead."
        },
        "commonTrap": "Trying to add a Local Secondary Index after table creation (only GSIs can be added post-creation)."
      },
      {
        "id": "dva-02",
        "domain": "Security",
        "title": "Secrets Manager vs. SSM Parameter Store",
        "definition": "Both services decouple sensitive credentials from application code, differing in built-in rotation and cost.",
        "characteristics": [
          "AWS Secrets Manager: natively rotates RDS, Redshift, and DocumentDB passwords on a schedule using Lambda.",
          "SSM Parameter Store: free Standard tier for hierarchical app config (/prod/app/url) and KMS-encrypted SecureStrings.",
          "Cache fetched secrets in Lambda global execution scope with a TTL to reduce API calls and cold-start latency."
        ],
        "examTip": "Automatic 30-day database password rotation = AWS Secrets Manager.",
        "quickCheck": {
          "question": "An auditor requires RDS MySQL credentials to rotate automatically every 30 days with zero custom rotation scripts. Which service?",
          "answer": "AWS Secrets Manager."
        },
        "commonTrap": "Storing DB credentials in plain SSM String parameters when the exam requires automatic 30-day rotation."
      },
      {
        "id": "dva-03",
        "domain": "Deployment",
        "title": "CodeDeploy Canary & Linear Traffic Shifting",
        "definition": "AWS CodeDeploy shifts traffic progressively to new Lambda alias versions or ECS task sets with automated CloudWatch alarm rollbacks.",
        "characteristics": [
          "Canary (e.g., Canary10Percent5Minutes): shifts 10% immediately, waits 5 minutes, then shifts the remaining 90%.",
          "Linear (e.g., Linear10PercentEvery1Minute): shifts 10% every minute until reaching 100%.",
          "Associate CloudWatch alarms (e.g., Lambda Errors > 0) to trigger automatic instant rollback to the prior version."
        ],
        "examTip": "Lambda aliases + weighted traffic shifting + CloudWatch alarm rollback = AWS CodeDeploy.",
        "quickCheck": {
          "question": "How does CodeDeploy know when to abort a Lambda canary rollout and revert traffic automatically?",
          "answer": "When any CloudWatch alarm configured in the deployment group enters the ALARM state."
        },
        "commonTrap": "Shifting 100% traffic immediately (`AllAtOnce`) on stateful production APIs with strict rollback needs."
      },
      {
        "id": "dva-04",
        "domain": "Development with AWS Services",
        "title": "Lambda Execution Context, Layers & Concurrency",
        "definition": "Optimizing AWS Lambda involves reusing warm execution environments, packaging shared dependencies, and controlling concurrency.",
        "characteristics": [
          "Initialize SDK clients and DB connections outside the handler function so warm invocations reuse them.",
          "Use Lambda Layers to share common libraries/runtimes across multiple functions and shrink deployment zip sizes.",
          "Reserved Concurrency caps max scale (protecting downstream RDS); Provisioned Concurrency eliminates cold starts."
        ],
        "examTip": "Reserved Concurrency = throttle cap; Provisioned Concurrency = pre-warmed zero cold starts.",
        "quickCheck": {
          "question": "A sudden Lambda spike overwhelms a downstream RDS database connection limit. Which Lambda setting protects RDS?",
          "answer": "Set Reserved Concurrency on the Lambda function to cap its maximum simultaneous executions (or add RDS Proxy)."
        },
        "commonTrap": "Opening a brand-new database TCP connection inside the Lambda handler on every invocation."
      },
      {
        "id": "dva-05",
        "domain": "Troubleshooting and Optimization",
        "title": "AWS X-Ray Tracing & Annotations vs. Metadata",
        "definition": "AWS X-Ray traces end-to-end requests across API Gateway, Lambda, SQS, and DynamoDB to isolate latency bottlenecks.",
        "characteristics": [
          "Enable Active Tracing on Lambda and API Gateway and instrument downstream AWS SDK calls with the X-Ray SDK.",
          "Annotations are indexed key-value pairs (e.g., customer_tier) usable in X-Ray filter expressions.",
          "Metadata is unindexed arbitrary JSON payloads stored for debugging but not searchable in filters."
        ],
        "examTip": "Need to filter X-Ray traces by tenant_id or order_status? Use Annotations, not Metadata.",
        "quickCheck": {
          "question": "What is the difference between X-Ray Annotations and X-Ray Metadata?",
          "answer": "Annotations are indexed for search/filtering traces; Metadata is unindexed debug data."
        },
        "commonTrap": "Logging searchable correlation IDs in X-Ray Metadata instead of indexed Annotations."
      },
      {
        "id": "dva-06",
        "domain": "Development with AWS Services",
        "title": "API Gateway Authorizers & Caching",
        "definition": "Amazon API Gateway secures REST/HTTP endpoints and caches backend responses to reduce Lambda/backend load.",
        "characteristics": [
          "Cognito User Pool Authorizer validates JWT identity tokens natively with zero custom code.",
          "Lambda Authorizer executes custom bearer-token/OAuth validation and returns an IAM policy cached by TTL.",
          "Enable API Gateway Stage Caching with a TTL to serve repeated GET responses directly from the edge."
        ],
        "examTip": "Clients can bypass API Gateway cache by sending Cache-Control: max-age=0 unless blocked by IAM.",
        "quickCheck": {
          "question": "Which API Gateway authorizer requires no custom code to authenticate users signing in via Amazon Cognito?",
          "answer": "Cognito User Pool Authorizer."
        },
        "commonTrap": "Enabling API Gateway stage caching on personalized per-user Authorization headers without cache keys."
      },
      {
        "id": "dva-07",
        "domain": "Development with AWS Services",
        "title": "DynamoDB Streams + Lambda Event Source Mapping",
        "definition": "DynamoDB Streams capture an ordered sequence of item-level changes (INSERT, MODIFY, REMOVE) for 24 hours to trigger event-driven workflows.",
        "characteristics": [
          "Stream view types: KEYS_ONLY, NEW_IMAGE, OLD_IMAGE, and NEW_AND_OLD_IMAGES.",
          "Lambda polls DynamoDB Streams synchronously; configure On-Failure destination (SQS/SNS) and BisectBatchOnFunctionError to isolate poison-pill records.",
          "Ideal for real-time audit logs, materialized aggregations, and OpenSearch index synchronization."
        ],
        "examTip": "Enable BisectBatchOnFunctionError so one malformed record does not block an entire DynamoDB Stream shard.",
        "quickCheck": {
          "question": "How do you prevent a single corrupt record in a DynamoDB Stream batch from stalling Lambda retries?",
          "answer": "Enable BisectBatchOnFunctionError and configure an SQS/SNS dead-letter On-Failure destination."
        },
        "commonTrap": "Assuming DynamoDB Streams retain records forever (retention is strictly 24 hours)."
      },
      {
        "id": "dva-08",
        "domain": "Security",
        "title": "KMS Envelope Encryption & Data Keys",
        "definition": "AWS KMS uses envelope encryption to protect large payloads locally without sending entire files over the network to KMS.",
        "characteristics": [
          "Call kms:GenerateDataKey to receive a plaintext data key (to encrypt data locally via AES-256) and an encrypted data key (stored alongside ciphertext).",
          "Discard the plaintext data key from memory immediately after encrypting the payload.",
          "KMS Direct Encrypt API is limited to 4 KB payloads—use Envelope Encryption for anything larger."
        ],
        "examTip": "Payload > 4 KB = kms:GenerateDataKey (Envelope Encryption).",
        "quickCheck": {
          "question": "Why does kms:Encrypt fail on a 50 KB JSON document?",
          "answer": "Direct KMS Encrypt supports a maximum of 4 KB; use kms:GenerateDataKey for envelope encryption."
        },
        "commonTrap": "Calling KMS `Encrypt` directly on payloads larger than 4 KB instead of `GenerateDataKey` envelope encryption."
      },
      {
        "id": "dva-09",
        "domain": "Development with AWS Services",
        "title": "Step Functions (Standard vs. Express) & SQS Dead-Letter Queues",
        "definition": "Orchestrating serverless microservices reliably pairs AWS Step Functions workflows (for branching retries & saga compensation) with SQS Dead-Letter Queues (DLQs) to isolate poison messages.",
        "characteristics": [
          "Standard Workflows: up to 1-year duration, visual audit history, exact-once step execution (ideal for payments/orders).",
          "Express Workflows: >100,000 events/sec, max 5-minute duration, at-least-once/at-most-once high-volume IoT/streaming.",
          "Attach SQS Redrive Policies (`maxReceiveCount`) to move repeated failing messages cleanly into a DLQ for inspection."
        ],
        "examTip": "Need exact-once multi-day human approval or payment workflow? Standard Step Functions. Need 50,000/sec IoT ingestion <5m? Express Workflows.",
        "commonTrap": "Leaving failed SQS messages in the main queue without a DLQ—causes endless Lambda retry loops until messages expire silently.",
        "quickCheck": {
          "question": "A workflow takes up to 3 days waiting on manual compliance verification and cannot double-execute a payment step. Which Step Functions type should you pick?",
          "answer": "AWS Step Functions Standard Workflow (supports up to 1 year and exactly-once workflow execution)."
        }
      }
    ]
  },
  {
    "id": "aif-c01",
    "code": "AIF-C01",
    "title": "AWS Certified AI Practitioner",
    "provider": "AWS",
    "topics": [
      {
        "id": "aif-01",
        "domain": "Applications of Foundation Models",
        "title": "RAG vs. Fine-Tuning vs. Continued Pre-Training",
        "definition": "Customizing foundation models depends on whether the gap is fresh factual knowledge, task behavior, or domain vocabulary.",
        "characteristics": [
          "RAG (Amazon Bedrock Knowledge Bases): injects up-to-date private documents at query time with source citations.",
          "Supervised Fine-Tuning: trains on labeled prompt-response pairs to adopt specialized tone, structure, or classification style.",
          "Continued Pre-Training: trains on unlabeled domain text (e.g., legal/medical corpora) to deepen domain vocabulary."
        ],
        "examTip": "Frequently changing facts + source citations + lowest cost = RAG (never fine-tuning).",
        "quickCheck": {
          "question": "A company updates its HR policy PDFs weekly and needs accurate answers with document citations. Which approach fits?",
          "answer": "Retrieval-Augmented Generation (RAG) using Amazon Bedrock Knowledge Bases."
        },
        "commonTrap": "Selecting expensive fine-tuning when simply connecting fresh PDFs via Bedrock Knowledge Bases (RAG) solves it."
      },
      {
        "id": "aif-02",
        "domain": "Security, Compliance, and Governance for AI Solutions",
        "title": "Amazon Bedrock Guardrails & Hallucination Mitigation",
        "definition": "Amazon Bedrock Guardrails apply uniform safety, PII redaction, and factual grounding checks across any Bedrock foundation model.",
        "characteristics": [
          "Blocks denied topics, filters harmful content categories, and masks/redacts PII (SSNs, emails, phone numbers).",
          "Contextual Grounding checks verify responses are supported by retrieved RAG source context to block hallucinations.",
          "Word filters block custom profanity or competitor names."
        ],
        "examTip": "Need cross-model PII redaction + RAG hallucination detection on AWS = Amazon Bedrock Guardrails.",
        "quickCheck": {
          "question": "Which Bedrock Guardrails feature detects when a RAG answer contradicts or invents facts outside the retrieved source chunks?",
          "answer": "Contextual Grounding check."
        },
        "commonTrap": "Relying only on \"do not hallucinate\" prompt phrasing instead of Bedrock Guardrails contextual grounding checks."
      },
      {
        "id": "aif-03",
        "domain": "Fundamentals of Generative AI",
        "title": "Inference Parameters (Temperature, Top-P, Top-K)",
        "definition": "Sampling parameters control randomness and token diversity when a foundation model predicts the next token.",
        "characteristics": [
          "Temperature (0.0–1.0+): lower values (0.0–0.2) make outputs deterministic for extraction/code; higher values increase creativity.",
          "Top-P (Nucleus Sampling): restricts token selection to the smallest vocabulary subset whose cumulative probability reaches P.",
          "Top-K: restricts candidate selection to the K highest-probability next tokens."
        ],
        "examTip": "Deterministic SQL/JSON extraction = set Temperature near 0.",
        "quickCheck": {
          "question": "An insurance extraction pipeline produces inconsistent JSON keys across identical runs. Which parameter should you lower?",
          "answer": "Lower Temperature toward 0.0."
        },
        "commonTrap": "Setting Temperature = 1.0 for deterministic SQL/JSON generation pipelines."
      },
      {
        "id": "aif-04",
        "domain": "Applications of Foundation Models",
        "title": "Embeddings, Vector Databases & Chunking Strategy",
        "definition": "Embedding models convert text/images into dense numerical vectors so semantic similarity search retrieves relevant context for RAG.",
        "characteristics": [
          "Amazon Titan Text Embeddings and Cohere Embed generate vector representations stored in OpenSearch Serverless, Aurora pgvector, or Pinecone.",
          "Smaller chunks (256–512 tokens) improve retrieval precision; larger chunks preserve broader narrative context.",
          "Include 10–20% chunk overlap so sentences split across chunk boundaries retain context."
        ],
        "examTip": "Semantic search finds conceptually related passages even when exact keywords do not match.",
        "quickCheck": {
          "question": "Why do RAG pipelines include a 15% token overlap between adjacent document chunks?",
          "answer": "To prevent facts spanning a chunk boundary from being severed and missed during retrieval."
        },
        "commonTrap": "Choosing huge fixed 4,000-token chunks without overlap, diluting embedding precision & wasting context."
      },
      {
        "id": "aif-05",
        "domain": "Guidelines for Responsible AI",
        "title": "Model Evaluation Metrics (ROUGE, BLEU, BERTScore, F1)",
        "definition": "Evaluating AI systems requires matching quantitative metrics to the task type (summarization, translation, or classification).",
        "characteristics": [
          "ROUGE: measures n-gram recall overlap against reference summaries (text summarization).",
          "BLEU: measures n-gram precision against reference translations (machine translation).",
          "BERTScore: uses contextual embeddings to measure semantic similarity even when synonyms are used."
        ],
        "examTip": "Summarization = ROUGE; Translation = BLEU; Imbalanced binary classification = Precision, Recall, and F1-Score.",
        "quickCheck": {
          "question": "Which automated metric is standard for evaluating foundation model text summarization quality?",
          "answer": "ROUGE (e.g., ROUGE-1, ROUGE-2, ROUGE-L)."
        },
        "commonTrap": "Evaluating generative summarization accuracy using classification Accuracy or numeric RMSE."
      },
      {
        "id": "aif-06",
        "domain": "Fundamentals of AI and ML",
        "title": "Supervised vs. Unsupervised vs. Reinforcement Learning",
        "definition": "Classical ML paradigms differ by whether training data contains ground-truth labels or environment reward signals.",
        "characteristics": [
          "Supervised Learning: learns from labeled input-output pairs (fraud detection, house price regression).",
          "Unsupervised Learning: discovers hidden patterns in unlabeled data (K-Means customer segmentation, anomaly detection).",
          "Reinforcement Learning (RL / RLHF): an agent learns optimal actions by maximizing cumulative reward signals."
        ],
        "examTip": "Predicting a continuous number = Regression; predicting discrete categories = Classification; grouping unlabeled users = Clustering.",
        "quickCheck": {
          "question": "A retailer wants to group 2 million shoppers into behavioral segments without predefined labels. Which ML paradigm applies?",
          "answer": "Unsupervised Learning (Clustering)."
        },
        "commonTrap": "Selecting supervised classification when training data has zero labels (unsupervised clustering/anomaly fits)."
      },
      {
        "id": "aif-07",
        "domain": "Guidelines for Responsible AI",
        "title": "Bias, Fairness, Explainability & SageMaker Clarify",
        "definition": "Responsible AI governance detects training data bias, explains model predictions, and documents model lineage.",
        "characteristics": [
          "Amazon SageMaker Clarify detects pre-training data bias and post-training prediction bias across demographic groups.",
          "SHAP (SHapley Additive exPlanations) values quantify how much each input feature contributed to a prediction.",
          "AWS AI Service Cards and SageMaker Model Cards document intended use cases, limitations, and benchmark metrics."
        ],
        "examTip": "Bias detection + feature attribution explainability on AWS = Amazon SageMaker Clarify.",
        "quickCheck": {
          "question": "Which AWS tool detects class imbalance bias before training and explains individual model predictions using SHAP values?",
          "answer": "Amazon SageMaker Clarify."
        },
        "commonTrap": "Expecting explainability tooling alone to fix severely imbalanced training datasets."
      },
      {
        "id": "aif-08",
        "domain": "Security, Compliance, and Governance for AI Solutions",
        "title": "Amazon Bedrock Data Privacy & Provisioned Throughput",
        "definition": "Amazon Bedrock isolates customer prompts/responses and offers flexible inference pricing tiers.",
        "characteristics": [
          "Customer prompts and completions are encrypted in transit/at rest and are NEVER used to train base foundation models.",
          "On-Demand pricing charges per input/output token with no commitment—best for variable traffic.",
          "Provisioned Throughput reserves dedicated model units for predictable high-volume workloads or custom fine-tuned models."
        ],
        "examTip": "Custom fine-tuned models on Amazon Bedrock require Provisioned Throughput for inference.",
        "quickCheck": {
          "question": "Which Bedrock pricing model is required to host and invoke a custom fine-tuned model?",
          "answer": "Provisioned Throughput."
        },
        "commonTrap": "Buying Provisioned Throughput for sporadic low-volume experimentation (use On-Demand inference)."
      },
      {
        "id": "aif-09",
        "domain": "Applications of Foundation Models",
        "title": "Purpose-Built AWS AI Services vs. Amazon Bedrock / SageMaker",
        "definition": "AWS AI Practitioner consistently rewards picking the simplest turnkey managed AI service (Textract, Comprehend, Transcribe, Polly, Translate, Rekognition) over custom training whenever a specialized API fits.",
        "characteristics": [
          "Amazon Textract = OCR forms/tables from scanned PDFs; Amazon Comprehend = NLP sentiment/entities/PII; Amazon Kendra = intelligent enterprise search.",
          "Amazon Transcribe = speech-to-text; Amazon Polly = text-to-speech lifelike audio; Amazon Translate = neural translation; Rekognition = image/video vision.",
          "Reserve Amazon Bedrock for generative synthesis/RAG/Agents, and Amazon SageMaker when full custom ML model training/hosting control is required."
        ],
        "examTip": "Never build a custom SageMaker model or fine-tuned LLM just to extract receipt tables (Textract), transcribe calls (Transcribe), or detect sentiment (Comprehend).",
        "commonTrap": "Selecting SageMaker custom vision training to detect unsafe images or faces when Amazon Rekognition does it via a single API call.",
        "quickCheck": {
          "question": "A hospital needs to convert 10,000 audio doctor notes into redacted text transcripts identifying medical entities with zero ML team. Which AWS services fit?",
          "answer": "Amazon Transcribe Medical (speech-to-text) paired with Amazon Comprehend Medical (clinical entity & PHI extraction)."
        }
      }
    ]
  },
  {
    "id": "gcp-ace",
    "code": "GCP-ACE",
    "title": "Google Cloud Associate Cloud Engineer",
    "provider": "Google Cloud",
    "topics": [
      {
        "id": "gcp-01",
        "domain": "Configuring access and security",
        "title": "IAM Resource Hierarchy & Service Accounts",
        "definition": "Google Cloud IAM binds principals to roles at Organization, Folder, Project, or Resource levels, inheriting allow permissions downward.",
        "characteristics": [
          "Prefer Predefined or Custom IAM roles over Basic roles (Owner, Editor, Viewer) to enforce least privilege.",
          "Attach Service Accounts directly to Compute Engine VMs and Cloud Run services instead of downloading JSON key files.",
          "IAM Deny policies evaluated at Organization/Folder/Project levels override any inherited Allow policies."
        ],
        "examTip": "Downloading service account JSON keys is an anti-pattern—always attach the service account to the workload.",
        "quickCheck": {
          "question": "A Compute Engine VM needs to write objects to a Cloud Storage bucket. What is the recommended GCP IAM approach?",
          "answer": "Attach a dedicated Service Account with roles/storage.objectCreator directly to the VM."
        },
        "commonTrap": "Assigning primitive `roles/owner` or exporting long-lived JSON Service Account keys to laptops/VMs."
      },
      {
        "id": "gcp-02",
        "domain": "Planning and configuring a cloud solution",
        "title": "Global VPC Networks & Regional Subnets",
        "definition": "A Google Cloud VPC is a global resource spanning all regions, while its subnets are regional IP ranges.",
        "characteristics": [
          "VMs in us-central1 and europe-west1 inside the same VPC communicate over private internal IPs without VPN or peering.",
          "VPC firewall rules are stateful and can target VMs using network tags or attached service accounts.",
          "Use Cloud NAT to provide outbound internet access for private VMs without external IP addresses."
        ],
        "examTip": "Target firewall rules by Service Account rather than network tags when strict IAM control is required.",
        "quickCheck": {
          "question": "Do you need VPC Network Peering for a VM in Tokyo to reach a VM in Iowa inside the same Google Cloud VPC?",
          "answer": "No—Google Cloud VPCs are global, so subnets across all regions route privately by default."
        },
        "commonTrap": "Configuring custom subnets with overlapping CIDR blocks across VPC-peered networks."
      },
      {
        "id": "gcp-03",
        "domain": "Deploying and implementing a cloud solution",
        "title": "Cloud Run vs. GKE Autopilot vs. Compute Engine",
        "definition": "Google Cloud compute platforms range from full OS virtual machines to managed Kubernetes and serverless containers.",
        "characteristics": [
          "Cloud Run: serverless stateless containers handling HTTP/Pub/Sub events, scaling automatically from 0 to N.",
          "GKE Autopilot: fully managed Kubernetes where Google provisions nodes, autoscaling, and security patches.",
          "Compute Engine: custom virtual machines for stateful legacy apps, custom kernels, or local SSD workloads."
        ],
        "examTip": "Stateless container + scale to zero = Cloud Run; full Kubernetes manifests/sidecars = GKE.",
        "quickCheck": {
          "question": "A team has a containerized REST API with sporadic traffic that should cost $0 when idle. Which GCP compute service fits?",
          "answer": "Cloud Run."
        },
        "commonTrap": "Spinning up full GKE Standard node clusters for a simple stateless container webhook that runs 2 hours/day."
      },
      {
        "id": "gcp-04",
        "domain": "Ensuring successful operation of a cloud solution",
        "title": "Cloud Storage Classes & Object Lifecycle Rules",
        "definition": "Google Cloud Storage offers four storage classes with the same millisecond latency and unified API, differing in minimum storage duration.",
        "characteristics": [
          "Standard: hot data with no minimum storage duration or retrieval fees.",
          "Nearline (30-day min): backups and data accessed less than once per month.",
          "Coldline (90-day min) and Archive (365-day min): disaster recovery and multi-year regulatory compliance."
        ],
        "examTip": "Unlike AWS Glacier, GCP Coldline and Archive still offer millisecond first-byte latency—the tradeoff is minimum storage days and retrieval fees.",
        "quickCheck": {
          "question": "Which Cloud Storage class is best for compliance records accessed once a year and retained for 7 years?",
          "answer": "Archive Storage (365-day minimum duration)."
        },
        "commonTrap": "Storing temporary 7-day scratch artifacts in Archive (365d min duration) and paying early-deletion penalties."
      },
      {
        "id": "gcp-05",
        "domain": "Setting up a cloud solution environment",
        "title": "gcloud CLI Configuration & Project Context",
        "definition": "The gcloud CLI manages Google Cloud resources using named configurations for accounts, default projects, and compute zones.",
        "characteristics": [
          "Use gcloud config configurations create/activate to switch cleanly between dev, staging, and prod projects.",
          "Pass --project=<PROJECT_ID> on individual commands to override the active configuration safely.",
          "Enable required service APIs per project using gcloud services enable <api>.googleapis.com."
        ],
        "examTip": "Always verify gcloud config list before running destructive resource commands.",
        "quickCheck": {
          "question": "Which gcloud command creates a separate named profile for switching between production and staging projects?",
          "answer": "gcloud config configurations create <name>"
        },
        "commonTrap": "Running production gcloud deployments without verifying `gcloud config list` project/region defaults."
      },
      {
        "id": "gcp-06",
        "domain": "Deploying and implementing a cloud solution",
        "title": "Cloud SQL vs. Cloud Spanner vs. Firestore vs. BigQuery",
        "definition": "Choosing the right GCP database depends on relational transactions, global horizontal scale, document model, or analytics.",
        "characteristics": [
          "Cloud SQL: managed MySQL, PostgreSQL, and SQL Server for regional relational workloads up to 64 TB.",
          "Cloud Spanner: globally distributed, strongly consistent relational SQL database with 99.999% SLA.",
          "BigQuery: serverless petabyte-scale SQL data warehouse for OLAP analytics (never for low-latency OLTP transactions)."
        ],
        "examTip": "Global relational transactions + strong consistency = Cloud Spanner; petabyte analytics = BigQuery.",
        "quickCheck": {
          "question": "A global banking ledger requires strongly consistent SQL transactions across 3 continents with 99.999% availability. Which database?",
          "answer": "Cloud Spanner."
        },
        "commonTrap": "Using Cloud Spanner for small single-region relational apps or BigQuery for high-QPS row-level OLTP updates."
      },
      {
        "id": "gcp-07",
        "domain": "Ensuring successful operation of a cloud solution",
        "title": "Cloud Audit Logs & Cloud Monitoring Alerts",
        "definition": "Cloud Logging and Cloud Monitoring provide tamper-evident audit trails and metric-based alerting across GCP projects.",
        "characteristics": [
          "Admin Activity logs record resource creation/IAM changes, are enabled by default, and cannot be disabled.",
          "Data Access logs record read/write operations on user data (e.g., GCS object reads) and must be explicitly enabled.",
          "Export logs long-term to Cloud Storage or BigQuery using Log Router Sinks."
        ],
        "examTip": "Admin Activity logs are always on and free; Data Access logs are off by default (except BigQuery) to control log volume.",
        "quickCheck": {
          "question": "Which Cloud Audit Log category records who modified an IAM policy or deleted a VM instance?",
          "answer": "Admin Activity Audit Logs."
        },
        "commonTrap": "Checking only Pod stdout without exporting VPC Flow Logs or Cloud Audit Logs for compliance retention."
      },
      {
        "id": "gcp-08",
        "domain": "Deploying and implementing a cloud solution",
        "title": "Managed Instance Groups (MIGs) & Global HTTP(S) Load Balancing",
        "definition": "Managed Instance Groups autoscale identical Compute Engine VMs behind a single anycast global IP address.",
        "characteristics": [
          "Regional MIGs spread VMs across multiple zones in a region for automatic zonal failover and autohealing.",
          "Global External Application Load Balancer uses a single anycast IPv4/IPv6 address and routes traffic to the closest healthy region.",
          "Perform zero-downtime rolling updates or canary rollouts via MIG instance templates."
        ],
        "examTip": "One global anycast IP routing users to the nearest GCP region = Global External Application Load Balancer.",
        "quickCheck": {
          "question": "How do you automatically recreate an unresponsive VM inside a Managed Instance Group?",
          "answer": "Configure an HTTP/HTTPS health check for MIG Autohealing."
        },
        "commonTrap": "Putting stateful local disk uploads inside ephemeral MIG instances instead of Cloud Storage."
      },
      {
        "id": "gcp-09",
        "domain": "Setting up a cloud solution environment",
        "title": "Cloud Billing Exports, Budget Alerts & Resource Quotas",
        "definition": "GCP environment setup establishes Organization/Folder hierarchy, links Cloud Billing accounts with BigQuery billing exports, and configures Budget Alerts + IAM service/quota limits.",
        "characteristics": [
          "Export Cloud Billing data to BigQuery for granular SQL cost breakdowns by project, label, and SKU (and visualize in Looker Studio).",
          "Budget Alerts notify via email/Slack or publish to a Pub/Sub topic to trigger programmatic Cloud Run safeguards—budgets alone do NOT stop spending.",
          "Manage per-region API/CPU quotas in Cloud Console IAM & Admin → Quotas before scaling Compute Engine MIGs or GKE clusters."
        ],
        "examTip": "Important GCP rule: Budget Alerts notify only; to automatically cap/disable runaway dev spending you must link Budget → Pub/Sub → Cloud Run Function.",
        "commonTrap": "Assuming setting a $500 GCP Budget Alert automatically shuts down running VMs when $500 is reached.",
        "quickCheck": {
          "question": "A finance team wants SQL-queryable daily cost breakdowns by `env` label across 25 GCP projects. What should you enable?",
          "answer": "Enable Cloud Billing Export to BigQuery (Standard/Detailed usage cost data) and query by `labels.key = \"env\"`."
        }
      }
    ]
  },
  {
    "id": "az-900",
    "code": "AZ-900",
    "title": "Microsoft Certified: Azure Fundamentals",
    "provider": "Microsoft Azure",
    "topics": [
      {
        "id": "az-01",
        "domain": "Describe Azure architecture and services",
        "title": "Azure Governance Scope Hierarchy",
        "definition": "Azure organizes cloud resources in a four-level hierarchy where RBAC roles and Azure Policies inherit downward.",
        "characteristics": [
          "Exact order: Management Groups → Subscriptions → Resource Groups → Individual Resources.",
          "A resource belongs to only one Resource Group, but resources inside the same group can live in different Azure regions.",
          "Resource Locks (CanNotDelete or ReadOnly) block deletion/modification even for users with Owner RBAC permissions."
        ],
        "examTip": "Deleting a Resource Group deletes EVERY resource inside it simultaneously.",
        "quickCheck": {
          "question": "Can an Azure Resource Group in East US contain a Virtual Machine deployed in West Europe?",
          "answer": "Yes—Resource Groups store metadata in their home region but can contain resources from any region."
        },
        "commonTrap": "Assuming deleting a Resource Group leaves contained resources running (deleting an RG deletes everything inside)."
      },
      {
        "id": "az-02",
        "domain": "Describe Azure architecture and services",
        "title": "Availability Zones vs. Region Pairs",
        "definition": "Azure isolates physical infrastructure failures both inside a single region and across geographic regions.",
        "characteristics": [
          "Availability Zones are physically separate datacenters within an Azure region with independent power, cooling, and networking.",
          "Region Pairs link two regions at least 300 miles apart within the same geography for sequential updates and GRS storage replication.",
          "Deploying VMs across 2+ Availability Zones raises Azure SLA uptime to 99.99%."
        ],
        "examTip": "Availability Zones protect against datacenter failure; Region Pairs protect against regional natural disasters.",
        "quickCheck": {
          "question": "Which Azure resilience feature protects an application if an entire datacenter loses power within a single region?",
          "answer": "Availability Zones."
        },
        "commonTrap": "Placing single-datacenter Availability Sets as protection against an entire datacenter power/flood event."
      },
      {
        "id": "az-03",
        "domain": "Describe cloud concepts",
        "title": "CapEx vs. OpEx & Shared Responsibility Model",
        "definition": "Cloud migration shifts upfront Capital Expenditure (CapEx) to pay-as-you-go Operational Expenditure (OpEx) while splitting security duties.",
        "characteristics": [
          "Physical datacenter, host network, and hypervisor security are ALWAYS Microsoft’s responsibility.",
          "Customer data, accounts/identities, and endpoints are ALWAYS the customer’s responsibility.",
          "In IaaS (Azure VMs), the customer patches the guest OS; in PaaS (App Service) and SaaS (M365), Microsoft patches the OS."
        ],
        "examTip": "Under IaaS, OS patching is YOUR job; under PaaS/SaaS, OS patching is MICROSOFT’s job.",
        "quickCheck": {
          "question": "Who is responsible for patching the Windows Server OS on an Azure Virtual Machine (IaaS)?",
          "answer": "The customer."
        },
        "commonTrap": "Assuming Microsoft patches OS packages inside an IaaS Virtual Machine (OS patching is the customer’s job)."
      },
      {
        "id": "az-04",
        "domain": "Describe Azure management and governance",
        "title": "Azure Policy vs. Role-Based Access Control (RBAC)",
        "definition": "RBAC controls WHO can perform actions on resources, while Azure Policy enforces WHAT properties resources must comply with.",
        "characteristics": [
          "Use RBAC to grant a developer Contributor access to a specific Resource Group.",
          "Use Azure Policy to enforce allowed VM SKUs, require cost-center tags, or restrict deployments to approved regions.",
          "Non-compliant existing resources are flagged in the Azure Policy compliance dashboard and can be auto-remediated."
        ],
        "examTip": "Who can do what = RBAC; Which regions/SKUs/tags are allowed = Azure Policy.",
        "quickCheck": {
          "question": "How do you prevent even Subscription Owners from deploying expensive GPU VMs in unauthorized regions?",
          "answer": "Assign an Azure Policy restricting allowed VM SKUs and allowed locations."
        },
        "commonTrap": "Expecting RBAC roles to stop developers from provisioning forbidden GPU VM SKUs (Azure Policy handles governance)."
      },
      {
        "id": "az-05",
        "domain": "Describe Azure architecture and services",
        "title": "Microsoft Entra ID, MFA & Conditional Access",
        "definition": "Microsoft Entra ID (formerly Azure AD) is Azure’s cloud identity provider enforcing Zero Trust authentication.",
        "characteristics": [
          "Single Sign-On (SSO) lets users authenticate once to access Azure, Microsoft 365, and third-party SaaS apps.",
          "Multi-Factor Authentication (MFA) requires two or more verification factors (password + authenticator app/biometric).",
          "Conditional Access evaluates signals (user risk, device compliance, IP location) to allow, require MFA, or block sign-in."
        ],
        "examTip": "Conditional Access = \"If signing in from an unmanaged device or unfamiliar country, require MFA or block\".",
        "quickCheck": {
          "question": "Which Entra ID feature blocks sign-ins from non-compliant devices outside corporate IP ranges?",
          "answer": "Conditional Access."
        },
        "commonTrap": "Disabling MFA during off-site logins instead of enforcing Risk-Based Conditional Access policies."
      },
      {
        "id": "az-06",
        "domain": "Describe Azure management and governance",
        "title": "Azure Pricing Calculator vs. TCO Calculator",
        "definition": "Azure provides distinct cost-planning tools for estimating new cloud builds versus comparing on-premises migrations.",
        "characteristics": [
          "Azure Pricing Calculator estimates monthly OpEx for specific configured Azure services (VMs, Storage, Bandwidth).",
          "Total Cost of Ownership (TCO) Calculator compares existing on-premises datacenter costs (power, cooling, hardware, IT labor) against Azure.",
          "Azure Reservations (1 or 3 years) and Azure Hybrid Benefit (reusing Windows/SQL licenses) lower ongoing compute costs."
        ],
        "examTip": "Compare on-prem vs. Azure = TCO Calculator; Estimate cost of new Azure VMs = Pricing Calculator.",
        "quickCheck": {
          "question": "A CFO wants to see 5-year savings of shutting down an on-premises datacenter and moving to Azure. Which tool do you use?",
          "answer": "Azure Total Cost of Ownership (TCO) Calculator."
        },
        "commonTrap": "Using the Pricing Calculator to model existing on-premises datacenter electricity/hardware savings (use TCO Calculator)."
      },
      {
        "id": "az-07",
        "domain": "Describe Azure architecture and services",
        "title": "Azure Storage Redundancy (LRS, ZRS, GRS, GZRS)",
        "definition": "Azure Storage replicates data synchronously locally and optionally asynchronously to a paired secondary region.",
        "characteristics": [
          "LRS (Locally Redundant): 3 synchronous copies inside a single datacenter (lowest cost, no AZ protection).",
          "ZRS (Zone-Redundant): 3 synchronous copies across 3 Availability Zones in the primary region.",
          "GRS / GZRS: replicates to a paired region 300+ miles away; add RA-GRS for read access to the secondary region."
        ],
        "examTip": "Minimum durability in a single datacenter = LRS; survive full region outage = GRS or GZRS.",
        "quickCheck": {
          "question": "Which Azure Storage redundancy option keeps 3 synchronous copies across separate Availability Zones in one region?",
          "answer": "Zone-Redundant Storage (ZRS)."
        },
        "commonTrap": "Expecting standard GRS to allow live application reads from the secondary region prior to Microsoft/user failover."
      },
      {
        "id": "az-08",
        "domain": "Describe Azure management and governance",
        "title": "Azure Portal, CLI, PowerShell & ARM / Bicep",
        "definition": "Azure Resource Manager (ARM) is the unified deployment layer behind every portal click, CLI command, and IaC template.",
        "characteristics": [
          "Azure CLI (bash) and Azure PowerShell automate cross-platform administration tasks.",
          "ARM Templates (JSON) and Azure Bicep provide declarative Infrastructure as Code (IaC) for repeatable deployments.",
          "Azure Arc extends Azure governance, Policy, and Defender management to on-premises and multi-cloud servers."
        ],
        "examTip": "Manage on-premises or AWS servers from the Azure control plane = Azure Arc.",
        "quickCheck": {
          "question": "Which Azure service lets you apply Azure Policy and monitoring to Windows/Linux servers running in your on-premises datacenter?",
          "answer": "Azure Arc."
        },
        "commonTrap": "Writing manual Portal click checklists for repeatable multi-environment deployments instead of Bicep/ARM IaC."
      },
      {
        "id": "az-09",
        "domain": "Describe cloud concepts",
        "title": "Azure Networking Basics: VNet Peering, VPN Gateway & ExpressRoute",
        "definition": "Azure networking connects cloud workloads via Virtual Networks (VNets), private VNet Peering across regions, encrypted public-internet VPN Gateways, and private dedicated ExpressRoute circuits.",
        "characteristics": [
          "Azure ExpressRoute provides dedicated private fiber WAN connectivity between on-prem and Azure datacenters — never traverses public internet.",
          "Azure VPN Gateway sends encrypted IPsec/IKE traffic securely across the public internet at lower cost.",
          "Network Security Groups (NSGs) act as stateful L3/L4 port/IP allow/deny rules on subnets or VM NICs."
        ],
        "examTip": "See \"private dedicated connection NOT over public internet + predictable high SLA\" -> Azure ExpressRoute. See \"encrypted tunnel over internet\" -> VPN Gateway.",
        "commonTrap": "Confusing Azure ExpressRoute (private dedicated WAN link) with Site-to-Site VPN Gateway (encrypted public internet).",
        "quickCheck": {
          "question": "A bank requires a hybrid connection from its datacenter to Azure that guarantees strict bandwidth SLAs and NEVER traverses the public internet. Which service meets this?",
          "answer": "Azure ExpressRoute (private Layer 3 connectivity through a connectivity provider)."
        }
      }
    ]
  },
  {
    "id": "gh-300",
    "code": "GH-300",
    "title": "GitHub Copilot Certification",
    "provider": "GitHub",
    "topics": [
      {
        "id": "gh-01",
        "domain": "How GitHub Copilot works and handles data",
        "title": "How Copilot Builds Prompt Context",
        "definition": "GitHub Copilot constructs prompts dynamically from the cursor location, open editor tabs, neighboring files, and chat context.",
        "characteristics": [
          "Keep related interface definitions, type schemas, and sample tests open in adjacent editor tabs.",
          "Write clear function names, type annotations, and descriptive docstrings before generating implementations.",
          "Provide concrete input/output examples in comments (few-shot prompting) for complex regex or data transformations."
        ],
        "examTip": "Closing irrelevant tabs and opening the target interface file immediately improves inline completion relevance.",
        "quickCheck": {
          "question": "How does Copilot discover custom TypeScript interfaces defined in another file of your repo?",
          "answer": "By prioritizing open editor tabs and semantically related neighboring files in the workspace."
        },
        "commonTrap": "Expecting inline autocomplete to read 5,000 closed files across the repo instead of open editor tabs."
      },
      {
        "id": "gh-02",
        "domain": "Prompt crafting and prompt engineering",
        "title": "Repository Custom Instructions (.github/copilot-instructions.md)",
        "definition": "Repository-level custom instructions automatically prepend team coding standards and tech stack rules to Copilot Chat prompts.",
        "characteristics": [
          "Store team-wide guidelines in .github/copilot-instructions.md at the root of the repository.",
          "Specify preferred test frameworks (e.g., Vitest vs. Jest), error-handling conventions, and API patterns.",
          "Use prompt files (.github/prompts/*.prompt.md) for reusable task-specific workflows like PR checklists."
        ],
        "examTip": "Custom instructions apply automatically to Copilot Chat in that repo without repeating rules in every prompt.",
        "quickCheck": {
          "question": "Where should you commit team-wide Copilot Chat conventions so every contributor inherits them automatically?",
          "answer": ".github/copilot-instructions.md"
        },
        "commonTrap": "Leaving coding standards inside Chat prompts every morning instead of committing `.github/copilot-instructions.md`."
      },
      {
        "id": "gh-03",
        "domain": "Developer use cases for AI",
        "title": "Copilot Chat Participants & Slash Commands",
        "definition": "Chat participants (@workspace, @terminal, @vscode) and slash commands (/tests, /fix, /explain, /doc) scope Copilot Chat to specific contexts.",
        "characteristics": [
          "@workspace indexes the full repository to answer multi-file architecture and cross-module questions.",
          "/tests generates unit tests matching existing test patterns; /fix proposes patches for compiler/runtime errors.",
          "@terminal inspects shell commands and diagnoses CLI error output."
        ],
        "examTip": "Use @workspace when a question spans multiple files rather than just the active selection.",
        "quickCheck": {
          "question": "Which chat participant should you invoke to ask where authentication middleware is wired across the entire repository?",
          "answer": "@workspace"
        },
        "commonTrap": "Expecting slash commands like `/tests` alone to cover undocumented business invariants without explicit edge cases."
      },
      {
        "id": "gh-04",
        "domain": "Privacy fundamentals and context exclusions",
        "title": "Content Exclusions & Public Code Matching Filter",
        "definition": "GitHub Copilot Business and Enterprise offer administrative controls to protect confidential files and prevent public code duplication.",
        "characteristics": [
          "Content Exclusions block Copilot from reading or suggesting code in specified file paths (e.g., secrets/**, *.env, keys/*).",
          "Public code matching filter suppresses suggestions that verbatim match ~150+ characters of public GitHub repositories.",
          "Business and Enterprise tiers exclude customer prompts and suggestions from training GitHub’s base models."
        ],
        "examTip": "Content Exclusions configured at the Organization level cannot be overridden by individual repository admins.",
        "quickCheck": {
          "question": "How do you prevent Copilot from indexing or suggesting completions inside a repository’s /compliance-secrets folder?",
          "answer": "Configure Content Exclusions in repository or organization Copilot settings."
        },
        "commonTrap": "Treating Content Exclusions as replacement for secret scanning/gitignore on sensitive `.env` files."
      },
      {
        "id": "gh-05",
        "domain": "Responsible AI",
        "title": "Copilot Code Review, Autofix & Limitations",
        "definition": "AI-generated code accelerates development but requires human verification, security scanning, and test validation.",
        "characteristics": [
          "Copilot can hallucinate deprecated library APIs or subtle edge-case bugs if prompts lack version context.",
          "Pair Copilot with GitHub Advanced Security (CodeQL + Secret Scanning) to catch vulnerabilities before merge.",
          "Copilot Autofix suggests targeted remediation patches for CodeQL security alerts in pull requests."
        ],
        "examTip": "Developers remain accountable for reviewing, testing, and licensing compliance of all Copilot-assisted code.",
        "quickCheck": {
          "question": "Which GitHub feature automatically generates remediation suggestions for CodeQL security alerts on a Pull Request?",
          "answer": "GitHub Copilot Autofix."
        },
        "commonTrap": "Merging Copilot Autofix or suggested snippets straight to production without running unit tests & SAST review."
      },
      {
        "id": "gh-06",
        "domain": "GitHub Copilot plans and features",
        "title": "Copilot Individual vs. Business vs. Enterprise",
        "definition": "GitHub Copilot tiers differ in centralized policy governance, audit logging, and organization-wide knowledge bases.",
        "characteristics": [
          "Copilot Business adds org-wide policy management, Content Exclusions, audit logs, and IP indemnity.",
          "Copilot Enterprise adds organization Knowledge Bases (indexing internal docs/Markdown) and PR summary generation.",
          "Usage Metrics API tracks seat adoption, acceptance rates, and language breakdowns across teams."
        ],
        "examTip": "Need Copilot Chat grounded in internal Markdown documentation sets across multiple repos? Choose Copilot Enterprise.",
        "quickCheck": {
          "question": "Which Copilot plan introduces custom organization Knowledge Bases for indexing internal engineering documentation?",
          "answer": "GitHub Copilot Enterprise."
        },
        "commonTrap": "Expecting GitHub Copilot Business to include GitHub.com Repository Knowledge Bases (Enterprise-only)."
      },
      {
        "id": "gh-07",
        "domain": "Testing with GitHub Copilot",
        "title": "Unit Testing Workflows with `/tests`, Fixtures & Edge-Case Prompts",
        "definition": "Effective testing with GitHub Copilot pairs contextual scoping (`@workspace`, active implementation tab open) with explicit assertions, mocking rules, and `/tests` generation.",
        "characteristics": [
          "Keep the source module open AND mention your target framework (`Vitest`, `Jest`, `Pytest`, `JUnit`) + mocking style (`vi.mock`, `unittest.mock`) cleanly in prompts.",
          "Select a specific function and run `/tests` in Inline Chat / Copilot Chat to scaffold happy-path, null/boundary, and exception-throwing tests.",
          "Specify repo-wide testing standards inside `.github/copilot-instructions.md` so Copilot stops defaulting to legacy test runners."
        ],
        "examTip": "Copilot generates weak \"happy path only\" tests unless you explicitly prompt for boundary inputs, error branches, and framework conventions.",
        "commonTrap": "Blindly trusting generated assertions without running the test suite — Copilot can mock away the real bug or assert incorrect expected values.",
        "quickCheck": {
          "question": "A team uses Pytest with `pytest-mock`, yet `/tests` keeps generating standard `unittest.TestCase` classes. How do you fix this repo-wide?",
          "answer": "Document Pytest + `pytest-mock` conventions inside `.github/copilot-instructions.md` and mention edge-case inputs in the prompt."
        }
      },
      {
        "id": "gh-08",
        "domain": "Developer use cases for AI",
        "title": "Enterprise Workflows: Copilot Knowledge Bases, PR Summaries & CLI",
        "definition": "Beyond IDE autocomplete, Copilot accelerates code reviews, automated pull request summaries, terminal commands (`gh copilot suggest/explain`), and multi-repo Knowledge Base Q&A.",
        "characteristics": [
          "Copilot Enterprise enables Organization Knowledge Bases—indexing curated Markdown docs across multiple GitHub repos for grounded Chat.",
          "Pull Request Summaries in Copilot Enterprise generate change overviews and highlight affected files directly inside GitHub PR descriptions.",
          "GitHub Copilot in the CLI (`gh copilot suggest` / `gh copilot explain`) translates natural language into shell/git/gh commands safely before execution."
        ],
        "examTip": "Remember: Knowledge Bases and GitHub.com Pull Request Summaries require **Copilot Enterprise** (not Copilot Business or Individual).",
        "commonTrap": "Assuming Copilot Business includes GitHub.com Knowledge Bases indexing internal Markdown wikis across repositories.",
        "quickCheck": {
          "question": "Which GitHub Copilot tier is required so developers can chat on GitHub.com grounded in cross-repository internal Markdown Knowledge Bases?",
          "answer": "GitHub Copilot Enterprise."
        }
      }
    ]
  },
  {
    "id": "sy0-701",
    "code": "SY0-701",
    "title": "CompTIA Security+ (SY0-701)",
    "provider": "CompTIA",
    "topics": [
      {
        "id": "sec-01",
        "domain": "Security Operations",
        "title": "NIST Incident Response Lifecycle Phases",
        "definition": "A structured four-phase incident response framework ensures breaches are contained, eradicated, and documented while preserving forensic integrity.",
        "characteristics": [
          "Exact sequence: 1. Preparation → 2. Detection & Analysis → 3. Containment, Eradication & Recovery → 4. Post-Incident Activity.",
          "Contain compromised hosts (VLAN isolation/firewall block) BEFORE wiping or re-imaging during Eradication.",
          "Conduct a Lessons Learned meeting in Post-Incident Activity to update playbooks and detection rules."
        ],
        "examTip": "Never skip Containment to jump straight to Eradication—wiping a live host destroys volatile RAM forensics.",
        "quickCheck": {
          "question": "An analyst confirms ransomware is actively encrypting a workstation. What is the immediate next step after Detection & Analysis?",
          "answer": "Containment (isolate the host from the network immediately)."
        },
        "commonTrap": "Wiping and re-imaging an actively compromised server before isolating it and capturing volatile memory."
      },
      {
        "id": "sec-02",
        "domain": "General Security Concepts",
        "title": "Symmetric vs. Asymmetric Encryption & Hashing",
        "definition": "Cryptographic primitives protect confidentiality, integrity, authentication, and non-repudiation across networks and storage.",
        "characteristics": [
          "Symmetric (AES-256, ChaCha20): single shared secret key; ultra-fast for bulk disk/TLS data encryption.",
          "Asymmetric (RSA, ECC): public/private key pair; used for key exchange, TLS certificates, and digital signatures (non-repudiation).",
          "Hashing (SHA-256, SHA-3): one-way fixed-length digest verifying file integrity (cannot be decrypted)."
        ],
        "examTip": "Digital signatures encrypt a hash with the SENDER’s private key and verify with the SENDER’s public key.",
        "quickCheck": {
          "question": "Which cryptographic property proves a sender cannot deny having signed a contract?",
          "answer": "Non-repudiation (via asymmetric digital signatures)."
        },
        "commonTrap": "Using symmetric AES alone for non-repudiation or confusing hashing (one-way) with encryption (reversible)."
      },
      {
        "id": "sec-03",
        "domain": "Security Architecture",
        "title": "Zero Trust Architecture (Control Plane vs. Data Plane)",
        "definition": "Zero Trust removes implicit network-location trust, verifying identity, device health, and least-privilege context on every request.",
        "characteristics": [
          "Control Plane: Policy Engine (PE) and Policy Administrator (PA) evaluate trust signals and make access decisions.",
          "Data Plane: Policy Enforcement Point (PEP) enables, monitors, and terminates the actual user-to-resource session.",
          "Microsegmentation isolates workloads east-west inside VPCs/datacenters so a single breach cannot move laterally."
        ],
        "examTip": "Zero Trust assumes the internal corporate network is already compromised (\"never trust, always verify\").",
        "quickCheck": {
          "question": "In NIST Zero Trust architecture, which component enforces the allow/deny decision directly in the traffic path?",
          "answer": "Policy Enforcement Point (PEP) in the Data Plane."
        },
        "commonTrap": "Granting standing implicit trust once a user connects inside a corporate VPN perimeter."
      },
      {
        "id": "sec-04",
        "domain": "Threats, Vulnerabilities, and Mitigations",
        "title": "Social Engineering & Application Attack Vectors",
        "definition": "Recognizing attack signatures allows security engineers to deploy targeted technical and administrative controls.",
        "characteristics": [
          "SQL Injection (SQLi): attacker injects SQL syntax into unvalidated inputs; mitigated by parameterized queries / prepared statements.",
          "Cross-Site Scripting (XSS): malicious JavaScript executes in a victim’s browser; mitigated by context-aware output encoding and CSP headers.",
          "Spear Phishing / Whaling / Business Email Compromise (BEC): targeted impersonation mitigated by DMARC/DKIM/SPF and out-of-band verification."
        ],
        "examTip": "Parameterized queries / prepared statements are the #1 defense against SQL Injection.",
        "quickCheck": {
          "question": "Which coding practice permanently eliminates SQL Injection vulnerabilities in web applications?",
          "answer": "Parameterized queries (prepared statements)."
        },
        "commonTrap": "Concatenating user inputs into SQL strings alongside client-side JavaScript validation only."
      },
      {
        "id": "sec-05",
        "domain": "Security Operations",
        "title": "Identity, PAM, Federation & Kerberos / SAML / OIDC",
        "definition": "Enterprise identity architectures centralize authentication and restrict privileged administrative access.",
        "characteristics": [
          "Privileged Access Management (PAM): enforces Just-In-Time (JIT) elevation, password vaulting, and session recording for admins.",
          "SAML 2.0: XML-based enterprise web SSO between an Identity Provider (IdP) and Service Provider (SP).",
          "OAuth 2.0 handles delegated authorization (scoped tokens), while OpenID Connect (OIDC) adds JSON-based user authentication."
        ],
        "examTip": "OAuth 2.0 = Authorization (\"what apps can access\"); OIDC / SAML = Authentication (\"who you are\").",
        "quickCheck": {
          "question": "Which PAM capability grants temporary administrator privileges only for a 2-hour maintenance window and revokes them automatically?",
          "answer": "Just-In-Time (JIT) privileged access."
        },
        "commonTrap": "Allowing NTP clock drift (>5 mins) between domain controllers, breaking Kerberos TGT validation."
      },
      {
        "id": "sec-06",
        "domain": "Security Program Management and Oversight",
        "title": "Risk Management, BIA (RTO, RPO, MTTR, MTBF) & Agreements",
        "definition": "Quantitative and qualitative risk analysis aligns security investments and business continuity targets with business impact.",
        "characteristics": [
          "ALE = SLE × ARO (Annualized Loss Expectancy = Single Loss Expectancy × Annualized Rate of Occurrence).",
          "RPO = maximum acceptable data loss (determines backup frequency); RTO = maximum tolerable downtime.",
          "MTBF = average uptime between hardware failures; MTTR = average time to repair a failed component."
        ],
        "examTip": "Backups run every 4 hours = 4-hour RPO.",
        "quickCheck": {
          "question": "A server asset worth $100,000 suffers a 30% exposure factor once every 2 years (ARO = 0.5). What is the ALE?",
          "answer": "$15,000 (SLE = $30,000 × ARO 0.5 = $15,000)."
        },
        "commonTrap": "Confusing RAID redundancy (hardware fault tolerance) with an immutable 3-2-1 disaster recovery backup."
      },
      {
        "id": "sec-07",
        "domain": "Threats, Vulnerabilities, and Mitigations",
        "title": "Vulnerability Scanning vs. Penetration Testing",
        "definition": "Continuous vulnerability assessment identifies known weaknesses, while penetration testing simulates active adversarial exploitation.",
        "characteristics": [
          "Credentialed scans log into hosts to inspect missing OS patches and registry/config flaws with far fewer false negatives.",
          "Non-credentialed scans probe external ports/services from an attacker’s unauthenticated perspective.",
          "Penetration tests require signed Rules of Engagement (RoE) defining scope, allowed exploits, and emergency contacts."
        ],
        "examTip": "CVSS measures technical vulnerability severity (0.0–10.0), not business asset criticality.",
        "quickCheck": {
          "question": "Why do security teams run credentialed vulnerability scans alongside external unauthenticated scans?",
          "answer": "Credentialed scans detect internal missing patches and misconfigurations invisible from external port probes."
        },
        "commonTrap": "Confusing passive/credentialed vulnerability scans with active exploitation during a penetration test."
      },
      {
        "id": "sec-08",
        "domain": "Security Architecture",
        "title": "Network Security Controls (NAC, WAF, IDS/IPS, VPN)",
        "definition": "Layered network defenses inspect traffic at the perimeter, application layer, and endpoint admission boundary.",
        "characteristics": [
          "802.1X Network Access Control (NAC): verifies device certificates and posture health before admitting endpoints onto the LAN/Wi-Fi.",
          "Web Application Firewall (WAF): inspects Layer 7 HTTP traffic to block SQLi, XSS, and OWASP Top 10 attacks.",
          "IPS sits inline to actively drop malicious packets; IDS passively alerts on mirrored traffic."
        ],
        "examTip": "Quarantining a laptop with an outdated antivirus signature onto a remediation VLAN = NAC.",
        "quickCheck": {
          "question": "Which control inspects endpoint patch/antivirus posture before allowing a laptop onto the corporate network?",
          "answer": "Network Access Control (NAC) using IEEE 802.1X."
        },
        "commonTrap": "Running permissive allow-any ingress firewall rules relying solely on host OS firewalls."
      },
      {
        "id": "sec-09",
        "domain": "Security Operations",
        "title": "SIEM, SOAR, EDR/XDR & DLP Detection-to-Response Stack",
        "definition": "Modern Security Operations combine SIEM log correlation, automated SOAR playbooks, EDR/XDR host containment, and DLP egress enforcement to shrink Mean Time to Detect (MTTD) and Mean Time to Respond (MTTR).",
        "characteristics": [
          "SIEM collects, normalizes, and correlates logs across firewalls, AD, endpoints, and cloud APIs to fire prioritized alerts.",
          "SOAR executes automated incident playbooks (enrich IP reputation, isolate endpoint via EDR, open ticket, notify SOC).",
          "DLP blocks sensitive patterns (SSNs, credit cards, private keys) from leaving via email, USB, or web uploads."
        ],
        "examTip": "Need log aggregation + correlation? SIEM. Need automated playbook orchestration cutting MTTR? SOAR. Need endpoint process rollback/isolation? EDR.",
        "commonTrap": "Confusing SIEM (passive log aggregation & correlation) with SOAR (automated multi-tool response orchestration) or DLP (data egress prevention).",
        "quickCheck": {
          "question": "A SOC wants high-severity alerts to automatically query threat intel, disable the AD account, and quarantine the laptop without manual steps. Which platform performs this?",
          "answer": "SOAR (Security Orchestration, Automation, and Response) executing automated playbooks."
        }
      },
      {
        "id": "sec-10",
        "domain": "Security Program Management and Oversight",
        "title": "Control Categories, 3-2-1 Backups & Quantitative Risk Formulas",
        "definition": "Security Program Management classifies controls by function (Preventive, Detective, Corrective, Deterrent, Compensating) and measures business exposure via SLE/ARO/ALE and BIA metrics.",
        "characteristics": [
          "Compensating Control = alternative mitigation when a legacy/medical device cannot accept patches or standard agents (e.g., strict VLAN micro-segmentation).",
          "3-2-1 Backup Strategy (3 copies, 2 media types, 1 offsite/immutable) guarantees ransomware recovery — RAID is hardware availability, NOT a backup.",
          "SLE = Asset Value × Exposure Factor; ALE = Single Loss Expectancy × Annualized Rate of Occurrence (ARO)."
        ],
        "examTip": "Legacy system can’t be patched (`Windows XP` / medical IoT)? Compensating controls (network segmentation + IPS). Quantitative loss? SLE = AV×EF, ALE = SLE×ARO.",
        "commonTrap": "Treating RAID mirroring as a ransomware disaster-recovery backup or multiplying Asset Value directly by ARO without Exposure Factor.",
        "quickCheck": {
          "question": "A $100,000 server suffers a 40% loss factor from hardware theft occurring once every 2 years (ARO = 0.5). What is the Annualized Loss Expectancy (ALE)?",
          "answer": "SLE = $100,000 × 0.40 = $40,000; ALE = $40,000 × 0.5 = $20,000 per year."
        }
      }
    ]
  },
  {
    "id": "sf-agentforce",
    "code": "SF-AGENT",
    "title": "Salesforce Certified Agentforce Specialist",
    "provider": "Salesforce",
    "topics": [
      {
        "id": "sfa-01",
        "domain": "AI Agents",
        "title": "Atlas Reasoning Engine, Topics & Actions Architecture",
        "definition": "The Atlas Reasoning Engine powers Agentforce by matching user utterances to a single active Topic and dynamically planning and executing linked Actions (Flows, Invocable Apex, Prompt Templates).",
        "characteristics": [
          "Topics group related instructions, scope boundaries, classification descriptions, and eligible Actions so the reasoning engine stays focused.",
          "Write mutually exclusive Classification Descriptions across Topics to prevent ambiguous routing between Sales, Service, and Order topics.",
          "Each Action defines structured input/output schema hints so the planner passes valid parameters deterministically."
        ],
        "examTip": "When an agent selects the wrong action or asks irrelevant clarifying questions, refine the Topic Classification Description & Topic Instructions first.",
        "commonTrap": "Creating one giant catch-all Topic with 25 unrelated Actions, causing planner misrouting and context bloat.",
        "quickCheck": {
          "question": "An Agentforce agent confuses \"Return Damaged Item\" requests with \"Track Order Status\" requests. What should an Admin update first?",
          "answer": "Refine the Classification Description and Scope on both Topics so their routing boundaries are distinct and non-overlapping."
        }
      },
      {
        "id": "sfa-02",
        "domain": "AI Agents",
        "title": "Service Agent vs. Employee Agent & Running User Security",
        "definition": "Agentforce Service Agents serve external customers across digital channels under a dedicated Agent User profile, whereas Employee Agents assist internal CRM users while respecting each caller’s CRUD, FLS, and Sharing Rules.",
        "characteristics": [
          "Assign strict least-privilege Permission Sets to an Agentforce Service Agent User—never grant Modify All Data on unrelated objects.",
          "Employee Agents inherit the logged-in Salesforce user permissions automatically so confidential records stay protected per role.",
          "Standard System Actions can be cloned and customized or combined cleanly with Autolaunched Flows."
        ],
        "examTip": "Customer-facing external chat -> Agentforce Service Agent with dedicated Agent User permissions. Internal rep copilot -> Employee Agent honoring user sharing.",
        "commonTrap": "Granting System Administrator profile permissions to an external Service Agent User for convenience during debugging.",
        "quickCheck": {
          "question": "How does an internal Agentforce Employee Agent ensure a junior sales rep cannot read executive compensation records?",
          "answer": "It executes inside the logged-in user’s security context, enforcing their native Salesforce OWD, Sharing Rules, CRUD, and Field-Level Security."
        }
      },
      {
        "id": "sfa-03",
        "domain": "Prompt Engineering",
        "title": "Prompt Builder Template Types: Sales Email, Field Gen, Flex & Summary",
        "definition": "Prompt Builder offers four specialized template types mapped to exact Salesforce UI triggers and data-grounding patterns.",
        "characteristics": [
          "Sales Email Templates draft personalized outreach using Lead/Contact merge fields; Field Generation fills a single Lightning Record Page field.",
          "Flex Prompt Templates accept up to 5 unrelated objects or external Flow/Apex JSON inputs and run from Flows, Apex, or APIs.",
          "Record Summary Templates synthesize Account/Case/Opportunity context cleanly into structured highlights."
        ],
        "examTip": "Combine multiple unrelated objects or invoke inside an Autolaunched Flow? Pick a Flex Prompt Template.",
        "commonTrap": "Trying to build a multi-object custom workflow prompt inside a Sales Email or Field Generation template.",
        "quickCheck": {
          "question": "Which Prompt Builder template type should an architect use to combine Opportunity history, Invoice records, and custom ERP data inside a Flow?",
          "answer": "Flex Prompt Template (supports arbitrary multi-source inputs and Flow invocation)."
        }
      },
      {
        "id": "sfa-04",
        "domain": "Prompt Engineering",
        "title": "Dynamic Grounding: Merge Fields, Flows & Record Snapshots",
        "definition": "Prompt Templates ground LLM completions accurately using live CRM Merge Fields, Related Lists, Flow-assembled summaries, and Data Cloud Retrievers without manual copy-paste.",
        "characteristics": [
          "Always verify the invoking user or Agent User has Field-Level Security read access to every Merge Field referenced in the template.",
          "Use Record-Triggered Flows with Flex/Field Generation templates to stamp AI classifications cleanly onto fields at save time.",
          "Constrain outputs using explicit instructions (\"Return bullet JSON only; say Not Available if field is blank\") to prevent hallucinated values."
        ],
        "examTip": "Blank or skipped merge fields in Prompt Builder outputs are almost always caused by missing FLS permissions or wrong input API names.",
        "commonTrap": "Assuming Prompt Builder bypasses Salesforce Field-Level Security when resolving CRM Merge Fields.",
        "quickCheck": {
          "question": "A user runs a Field Generation prompt, but confidential custom object notes are silently omitted from the AI output. Why?",
          "answer": "Prompt Builder enforces the running user’s Field-Level Security and object permissions; grant Read access to those fields."
        }
      },
      {
        "id": "sfa-05",
        "domain": "Data 360 Fundamentals",
        "title": "Data 360 (Data Cloud) Unstructured Data, Search Indexes & Retrievers",
        "definition": "Agentforce grounds answers in enterprise PDFs, policies, and Knowledge Articles through Data 360 (Data Cloud) Search Indexes and Prompt Retrievers.",
        "characteristics": [
          "Ingest unstructured files (S3, Google Drive, Knowledge, SharePoint) into Data Cloud Unstructured Data Model Objects (UDMOs).",
          "Build a Search Index configuring chunking strategy + hybrid vector/keyword search, then wrap it inside a Retriever.",
          "Attach the Data 360 Retriever directly inside Prompt Builder or Agent Actions so responses include verified factual grounding."
        ],
        "examTip": "See \"ground Agentforce in external SharePoint/S3 product PDFs without writing RAG code\" -> Data 360 Search Index + Retriever.",
        "commonTrap": "Hardcoding static policy manuals directly inside a Prompt Template text box instead of using a Data 360 Search Index + Retriever.",
        "quickCheck": {
          "question": "What sequence enables Prompt Builder to retrieve relevant passages from 500 PDF service manuals stored in Amazon S3?",
          "answer": "Ingest PDFs into Data 360 (Data Cloud) -> create a Search Index -> configure a Retriever -> bind the Retriever inside the Prompt Template."
        }
      },
      {
        "id": "sfa-06",
        "domain": "Data 360 Fundamentals",
        "title": "Unified Individual Data Graphs & Zero-Copy Grounding",
        "definition": "Data 360 unifies customer profiles from CRM, billing, and external warehouses into Unified Individuals and Data Graphs for sub-second Agentforce context retrieval.",
        "characteristics": [
          "Identity Resolution rulesets match CRM Contacts with external billing/web IDs into one Unified Individual record.",
          "Zero-Copy integrations query Snowflake, BigQuery, or Databricks directly without duplicating massive tables.",
          "Data Graphs pre-assemble related attributes (orders, support tickets, loyalty tier) for fast real-time consumption in Agent Builder & Prompts."
        ],
        "examTip": "Real-time low-latency cross-object customer snapshot for Agentforce -> Data Graph powered by Data Cloud Unified Individuals.",
        "commonTrap": "Running massive multi-table ETL batch exports nightly into standard Salesforce Custom Objects just to show external order status.",
        "quickCheck": {
          "question": "How does an Agentforce agent look up a caller’s unified cross-system profile and recent purchases in milliseconds without heavy ETL copies?",
          "answer": "Query a Data 360 Data Graph built on Unified Individual profiles with Zero-Copy federation."
        }
      },
      {
        "id": "sfa-07",
        "domain": "Testing, Deployment, and Maintenance",
        "title": "Agentforce Testing Center & Sandbox-to-Production Lifecycle",
        "definition": "Agentforce Testing Center automates batch regression verification of Topic routing, Action invocations, and expected responses prior to promoting Agents via Change Sets or DevOps Center.",
        "characteristics": [
          "Upload CSV suites or generate synthetic utterances checking Expected Topic, Expected Action(s), and Expected Outcome.",
          "Validate Agents inside a Sandbox populated with realistic masked test records & Knowledge articles before production release.",
          "Deploy metadata cleanly (GenAiPlanner, GenAiPlugin, GenAiFunction, Prompt Templates) via DevOps Center or Change Sets."
        ],
        "examTip": "Always choose Agentforce Testing Center when asked how to verify accuracy across 100 utterances after modifying Topic instructions.",
        "commonTrap": "Editing live production Topic Instructions directly and manually typing 3 test messages inside Agent Builder Preview.",
        "quickCheck": {
          "question": "Before deploying an updated Agentforce Service Agent to production, an admin wants automated pass/fail verification on 150 sample customer prompts. Which tool fits?",
          "answer": "Agentforce Testing Center (tests Topic matching, Action execution, and responses in bulk)."
        }
      },
      {
        "id": "sfa-08",
        "domain": "Governance and Observability",
        "title": "Einstein Trust Layer: Data Masking, Zero Data Retention & Audit Logs",
        "definition": "The Einstein Trust Layer sits between Salesforce and LLMs to mask PII/PCI data, guarantee Zero Data Retention, filter toxicity, and record compliance audit logs inside Data Cloud.",
        "characteristics": [
          "Data Masking replaces recognized SSNs, emails, and names with placeholders before LLM inference and demasks responses cleanly.",
          "Zero Data Retention (ZDR) agreements ensure partner LLMs never log prompts/completions or train foundation models on org data.",
          "Trust Layer Audit Data stores prompts, toxicity scores, masked flags, and feedback signals in Data Cloud for compliance reporting."
        ],
        "examTip": "Privacy/compliance questions mentioning SSN exposure to OpenAI/Anthropic models -> Einstein Trust Layer Data Masking + Zero Data Retention.",
        "commonTrap": "Turning off Audit Trail logging inside Data Cloud to protect PII instead of enabling Einstein Trust Layer Data Masking.",
        "quickCheck": {
          "question": "How does Agentforce allow external LLMs to draft replies referencing customer names and emails without storing PII on LLM vendor servers?",
          "answer": "The Einstein Trust Layer masks PII with placeholder tokens before LLM inference, demasks the reply, and enforces Zero Data Retention."
        }
      },
      {
        "id": "sfa-09",
        "domain": "Multi-Agent Orchestration",
        "title": "Multi-Agent Handoffs, Escalation Rules & Open Channels",
        "definition": "Enterprise Agentforce architectures coordinate specialized agents, human Service Cloud Omni-Channel escalations, and multi-channel deployment across Web, Slack, and Messaging.",
        "characteristics": [
          "Define explicit Escalation Instructions inside Topics so sensitive billing disputes or repeated failures transfer seamlessly to a live human via Omni-Channel Flow.",
          "Use Agent-to-Agent / API integrations for specialized domain tasks rather than stuffing conflicting instructions into one agent.",
          "Monitor containment rates, escalations, and latency dashboards cleanly post-launch."
        ],
        "examTip": "When an Agentforce Service Agent encounters angry fraud disputes or billing exceptions, route via Escalate action + Omni-Channel Flow to human queues.",
        "commonTrap": "Forcing an AI agent to resolve unauthenticated high-risk fraud refunds without a clear human Omni-Channel escalation path.",
        "quickCheck": {
          "question": "A customer asks for an immediate fraud chargeback that requires human supervisor review. How should Agentforce handle this smoothly?",
          "answer": "Trigger the Topic’s Escalate transition routed through an Omni-Channel Flow passing conversation context directly to a live agent queue."
        }
      }
    ]
  },
  {
    "id": "az-104",
    "code": "AZ-104",
    "title": "Microsoft Certified: Azure Administrator Associate",
    "provider": "Microsoft Azure",
    "topics": [
      {
        "id": "az104-01",
        "domain": "Manage Azure identities and governance",
        "title": "Microsoft Entra ID Roles vs. Azure RBAC & Scope Inheritance",
        "definition": "Microsoft Entra ID roles govern directory identities (users, groups, MFA, SSPR, app registrations), while Azure RBAC custom/built-in roles govern Azure infrastructure scopes (Management Group → Subscription → Resource Group → Resource).",
        "characteristics": [
          "Assign Entra roles inside Administrative Units (AUs) to delegate user/password administration for a single department without org-wide tenant access.",
          "Azure RBAC permissions are additive and flow top-down from Management Groups to child Resource Groups.",
          "Use Custom RBAC JSON (`Actions`, `NotActions`, `AssignableScopes`) when built-in Reader/Contributor/Owner roles are too broad."
        ],
        "examTip": "Directory password resets for one department = Microsoft Entra ID Administrative Unit. Infrastructure VM restart in one project = Azure RBAC on Resource Group.",
        "commonTrap": "Assigning Subscription Contributor RBAC expecting an engineer to manage Microsoft Entra user password resets.",
        "quickCheck": {
          "question": "How do you allow a regional IT lead to manage password resets ONLY for members of the EMEA Sales team in Microsoft Entra ID?",
          "answer": "Create a Microsoft Entra ID Administrative Unit containing EMEA Sales users and assign the Password Administrator role scoped to that AU."
        }
      },
      {
        "id": "az104-02",
        "domain": "Manage Azure identities and governance",
        "title": "Azure Policy Enforcement, Resource Locks & Cost Governance",
        "definition": "Azure Policy guarantees resource compliance regardless of RBAC Contributor access, while Resource Locks (`CanNotDelete`, `ReadOnly`) protect critical infrastructure against accidental changes.",
        "characteristics": [
          "Azure Policy `Deny`, `Append`, `Modify`, and `DeployIfNotExists` effects control allowed regions, VM SKUs, required tags, and diagnostic settings.",
          "Resource Locks override EVEN Subscription Owners—you must explicitly remove the lock before deleting or modifying locked resources.",
          "Combine Azure Budgets with Action Groups to alert or invoke Azure Automation/Functions when spend exceeds monthly thresholds."
        ],
        "examTip": "Remember: Locks block deletion even by Subscription Owners; Azure Policy stops non-compliant SKU/location deployments.",
        "commonTrap": "Relying on RBAC Contributor limits alone to stop engineers from accidentally deleting production Storage Accounts.",
        "quickCheck": {
          "question": "An owner of a subscription tries to delete a critical Storage Account inside a locked Resource Group and gets blocked. Why?",
          "answer": "A CanNotDelete (or ReadOnly) Resource Lock overrides all RBAC permissions, including Owner, until the lock itself is removed."
        }
      },
      {
        "id": "az104-03",
        "domain": "Implement and manage storage",
        "title": "Storage Security: Private Endpoints, SAS Tokens & Stored Access Policies",
        "definition": "Securing Azure Storage replaces shared account keys with Entra ID RBAC, time-limited Shared Access Signatures (SAS), Stored Access Policies (revocable), and Azure Private Endpoints.",
        "characteristics": [
          "Prefer User Delegation SAS (signed via Microsoft Entra ID credentials) over Account/Service SAS signed with shared storage account keys.",
          "Associate a Service SAS with a Stored Access Policy so admins can revoke or extend expiration dates immediately without rotating storage keys.",
          "Configure Azure Private Endpoint + Private DNS Zone (`privatelink.blob.core.windows.net`) whenever public network access must be completely disabled."
        ],
        "examTip": "Need revocable Blob SAS access? Stored Access Policy. Need zero public internet exposure? Private Endpoint. Need Entra-backed SAS? User Delegation SAS.",
        "commonTrap": "Issuing ad-hoc 1-year Service SAS URLs without a Stored Access Policy—impossible to revoke early without rotating account keys and breaking other apps.",
        "quickCheck": {
          "question": "Security mandates disabling public network access to Blob Storage while letting VMs inside `VNet-Prod` read blobs over a private IP. What should you deploy?",
          "answer": "An Azure Private Endpoint on the Storage Account linked to a Private DNS Zone."
        }
      },
      {
        "id": "az104-04",
        "domain": "Implement and manage storage",
        "title": "Azure Files, Blob Lifecycle Management & Storage Redundancy",
        "definition": "Azure Storage services split between object Blobs (Hot/Cool/Cold/Archive lifecycle tiers) and managed SMB/NFS File Shares (Azure Files + Azure File Sync for hybrid Windows servers).",
        "characteristics": [
          "Blob Lifecycle Management automatically moves aged blobs from Hot → Cool (30d min) → Cold (90d min) → Archive (180d min; requires rehydration before reading!).",
          "Azure File Sync caches hot SMB shares on local Windows servers while tiering cold files cleanly to Azure.",
          "Pick ZRS (3 AZs in 1 region, 12 9s), GRS (paired region failover), or GZRS/RA-GZRS (zone + geo redundancy + secondary reads)."
        ],
        "examTip": "Archive tier blobs CANNOT be read directly—they must be rehydrated first (Standard takes up to 15 hours; High priority under 1 hour).",
        "commonTrap": "Moving actively queried compliance logs directly into Blob Archive expecting instant millisecond downloads without rehydration.",
        "quickCheck": {
          "question": "A developer tries to download an audit report moved to Azure Blob Archive tier and receives a BlobArchived error. What is required?",
          "answer": "Rehydrate the blob back to the Hot or Cool tier before reading."
        }
      },
      {
        "id": "az104-05",
        "domain": "Deploy and manage Azure compute resources",
        "title": "Azure VMs: Availability Zones, VMSS & Encryption / Extensions",
        "definition": "Highly available Azure compute separates VMs across physically independent Availability Zones (99.99% SLA), autoscales via Virtual Machine Scale Sets (VMSS), and automates setup via Bicep & Extensions.",
        "characteristics": [
          "Availability Zones protect against datacenter-level power/cooling failures (99.99% SLA); Availability Sets protect only within one datacenter across fault/update domains (99.95% SLA).",
          "Virtual Machine Scale Sets (Uniform or Flexible orchestration) scale identical VM instances automatically based on CPU/queue metrics.",
          "Use Custom Script Extensions or `cloud-init` for bootstrap scripts and Bicep / ARM templates for repeatable resource deployments."
        ],
        "examTip": "99.99% VM SLA requires deploying >=2 VMs across Availability Zones—never Availability Sets.",
        "commonTrap": "Putting two web VMs inside a single Availability Set when the requirement explicitly demands 99.99% uptime SLA.",
        "quickCheck": {
          "question": "Which compute high-availability option provides a 99.99% VM uptime SLA by isolating instances across physically separate Azure datacenters?",
          "answer": "Deploying at least two VMs across separate Azure Availability Zones in the same region."
        }
      },
      {
        "id": "az104-06",
        "domain": "Deploy and manage Azure compute resources",
        "title": "Azure App Service Plans, Deployment Slots & Containers (ACI / Container Apps / AKS)",
        "definition": "PaaS compute on Azure spans App Service (with zero-downtime staging slots), serverless Azure Container Instances (ACI), Container Apps, and full Kubernetes orchestration via AKS.",
        "characteristics": [
          "App Service Deployment Slots (available on Standard/Premium/Isolated tiers) allow staging validation and instant zero-downtime swap + rollback to Production.",
          "App Service custom TLS domains and VNet integration require Basic/Standard+ SKUs (check Free/Shared limits!).",
          "Azure Container Instances = rapid single-pod serverless bursts; AKS = full multi-node Kubernetes control with VNet CNI & scaling."
        ],
        "examTip": "See \"zero-downtime web app release + instant rollback\" -> App Service Deployment Slots on Standard/Premium plan.",
        "commonTrap": "Trying to configure Deployment Slots or auto-scale rules on a Free (`F1`) or Basic (`B1`) App Service Plan.",
        "quickCheck": {
          "question": "A team runs an App Service on the Basic (`B1`) tier and wants staging Deployment Slots with instant production swap. What must they do first?",
          "answer": "Scale up the App Service Plan to at least the Standard (`S1`) or Premium tier."
        }
      },
      {
        "id": "az104-07",
        "domain": "Implement and manage virtual networking",
        "title": "VNet Subnets, NSGs, ASGs & Custom Routing (UDRs)",
        "definition": "Azure Virtual Networks isolate subnets while enforcing stateful L3/L4 traffic filtering through Network Security Groups (NSGs), logical Application Security Groups (ASGs), and User Defined Routes (UDRs).",
        "characteristics": [
          "NSG rules execute by ascending Priority number (`100` beats `200`, up to `4096`); inbound traffic is checked at subnet NSG first, then NIC NSG.",
          "Use Application Security Groups (ASGs) to reference VMs dynamically by role (`WebServers` -> `SqlServers`) instead of brittle IP lists.",
          "Assign User Defined Routes (UDRs with `NextHopType = VirtualAppliance` and IP forwarding enabled!) to force traffic through Azure Firewall / NVAs."
        ],
        "examTip": "Remember: Both Subnet NSG AND NIC NSG must allow traffic for a packet to reach an inbound VM!",
        "commonTrap": "Forgetting to enable **IP Forwarding** on a Linux NVA virtual machine NIC when routing UDR traffic through it.",
        "quickCheck": {
          "question": "A subnet NSG allows TCP 443 at priority 150, while a VM NIC NSG denies TCP 443 at priority 120. Will HTTPS traffic reach the VM?",
          "answer": "No. Inbound packets must be allowed by BOTH the subnet NSG and the NIC NSG independently."
        }
      },
      {
        "id": "az104-08",
        "domain": "Implement and manage virtual networking",
        "title": "VNet Peering, Azure Bastion & Load Balancer vs. Application Gateway",
        "definition": "Hybrid and multi-VNet traffic engineering uses non-transitive VNet Peering, browser-based RDP/SSH via Azure Bastion (zero public VM IPs), L4 Load Balancers, and L7 Application Gateways.",
        "characteristics": [
          "VNet Peering is NON-transitive (A<->B and B<->C does not allow A<->C) unless hub B uses Gateway Transit / NVA routing.",
          "Azure Bastion sits in dedicated `AzureBastionSubnet` (`>= /26`) providing TLS browser SSH/RDP without exposing public IPs on VMs.",
          "Standard Load Balancer (L4 TCP/UDP, closed by default until NSG allows!) vs Application Gateway (L7 path/host routing + WAF + TLS termination)."
        ],
        "examTip": "Standard Azure Load Balancer blocks all inbound traffic by default unless you attach an explicit Allow NSG rule on the backend pool subnet/NICs!",
        "commonTrap": "Assuming `AzureBastionSubnet` works with a tiny `/29` CIDR or upgrading from Basic to Standard Load Balancer without adding an NSG Allow rule.",
        "quickCheck": {
          "question": "Which subnet naming and minimum CIDR size are mandatory when deploying Azure Bastion into a Virtual Network?",
          "answer": "The subnet must be named exactly `AzureBastionSubnet` with a prefix size of `/26` or larger."
        }
      },
      {
        "id": "az104-09",
        "domain": "Monitor and maintain Azure resources",
        "title": "Azure Monitor, Log Analytics KQL, Action Groups & Network Watcher",
        "definition": "Operational observability centralizes metrics and guest logs into Log Analytics workspaces queried with KQL, triggers Action Group notifications/webhooks, and diagnoses packet drops via Network Watcher.",
        "characteristics": [
          "Metric Alerts evaluate near-real-time numeric time-series (<1 min); Log Search Alerts run KQL queries across diagnostic/VM logs.",
          "Action Groups define reusable targets (Email, SMS, Webhook, Logic App, Azure Function) attached across Alert Rules.",
          "Network Watcher IP Flow Verify checks NSG block reasons instantly; Next Hop & Connection Troubleshoot isolate asymmetric routing bugs."
        ],
        "examTip": "Need to immediately prove WHICH NSG rule is blocking port 1433 on VM-DB? Use Azure Network Watcher → IP Flow Verify.",
        "commonTrap": "Enabling Boot Diagnostics alone when trying to trace live packet filtering between two subnets (use Network Watcher IP Flow Verify / NSG Flow Logs).",
        "quickCheck": {
          "question": "An admin suspects an NSG rule is dropping packets between two VMs on port 8080. Which Network Watcher tool identifies the exact rule blocking traffic?",
          "answer": "IP Flow Verify (simulates a packet and names the exact security rule allowing or denying it)."
        }
      },
      {
        "id": "az104-10",
        "domain": "Monitor and maintain Azure resources",
        "title": "Azure Backup (MARS / Vault) vs. Azure Site Recovery (ASR)",
        "definition": "Azure separates point-in-time data recovery (Azure Backup in Recovery Services Vaults) from automated cross-region VM failover orchestration (Azure Site Recovery).",
        "characteristics": [
          "Azure Backup protects VMs, Azure Files, and SQL databases with soft-delete (14-day safety window) and immutable retention vaults.",
          "Use MARS agent for direct file/folder backups from on-premises Windows machines without deploying a full DPM/MABS server.",
          "Azure Site Recovery (ASR) replicates live VM disks across Azure regions with Recovery Plans for automated multi-tier region failover."
        ],
        "examTip": "Restore accidentally deleted files or DB point-in-time? Azure Backup. Automated regional DR failover in minutes? Azure Site Recovery.",
        "commonTrap": "Deploying Azure Site Recovery when the requirement only calls for retaining daily VM snapshots for 90 days in a vault.",
        "quickCheck": {
          "question": "A company needs automated orchestrated failover of 20 multi-tier VMs from East US to West US during a region outage with RPO < 15 minutes. Which service meets this?",
          "answer": "Azure Site Recovery (ASR) with Recovery Plans."
        }
      }
    ]
  },
  {
    "id": "sf-admin",
    "code": "SF-ADMIN",
    "title": "Salesforce Certified Platform Administrator",
    "provider": "Salesforce",
    "topics": [
      {
        "id": "sfadm-01",
        "domain": "Configuration and Setup",
        "title": "Salesforce Security Layers: OWD, Role Hierarchy, Sharing & Profiles",
        "definition": "Record visibility in Salesforce always starts restrictive via Org-Wide Defaults (OWD) and opens upward via Role Hierarchy, Sharing Rules, Teams, and Manual Sharing, while Profiles & Permission Sets govern Object/Field/Feature access.",
        "characteristics": [
          "Set OWD to Private for sensitive objects, then widen access cleanly with Role Hierarchy (managers see subordinates) and Criteria/Owner Sharing Rules.",
          "Use Profiles for baseline login hours, IP restrictions, and default apps; layer modular Permission Sets & Permission Set Groups for additive privileges.",
          "Field-Level Security (FLS) controls read/edit visibility globally across UI, Reports, Search, and APIs—stronger than Page Layouts."
        ],
        "examTip": "Profiles/Permission Sets CANNOT restrict record access below OWD! To hide records from peers, set OWD = Private.",
        "commonTrap": "Attempting to hide confidential Opportunities from specific users by setting OWD = Public Read Only and tweaking Page Layouts.",
        "quickCheck": {
          "question": "Sales reps must see only their own Opportunities, while their VP must see all reps’ Opportunities, and Compliance needs read-only access to Deals > $500k. How do you configure this?",
          "answer": "Set Opportunity OWD to Private (Role Hierarchy auto-grants VP upward view) and add a Criteria-Based Sharing Rule sharing Deals > $500k Read-Only with the Compliance public group."
        }
      },
      {
        "id": "sfadm-02",
        "domain": "Configuration and Setup",
        "title": "User Management, Login IP Ranges, Trusted IPs & Audit Setup",
        "definition": "Configuring org access secures authentication via Organization Login IP Ranges, Profile Login IP Ranges / Hours, Session Settings, MFA enforcement, and Setup Audit Trail tracking.",
        "characteristics": [
          "Profile Login IP Ranges strictly BLOCK logins outside approved CIDRs immediately, whereas Org Network Access Trusted IPs skip 2FA/verification codes for known CIDRs.",
          "Deactivate users (never delete!) so audit ownership history, created records, and closed opportunities remain intact.",
          "Inspect Setup Audit Trail (6 months inline, unlimited CSV retention) whenever admins need to see who changed permissions or configuration."
        ],
        "examTip": "Notice the subtle trap: Org Trusted IP Ranges do NOT block external IPs—Profile Login IP Ranges are what hard-block external access!",
        "commonTrap": "Putting corporate VPN CIDRs under Company Network Access expecting logins from home Wi-Fi to be blocked entirely.",
        "quickCheck": {
          "question": "A security mandate requires blocking Support users from logging in outside corporate office IPs altogether. Where must those IPs be set?",
          "answer": "On the Support User Profile’s Login IP Ranges (NOT Organization Trusted IP Ranges, which only exempt activation/verification prompts)."
        }
      },
      {
        "id": "sfadm-03",
        "domain": "Object Manager and Lightning App Builder",
        "title": "Master-Detail vs. Lookup, Junction Objects & Roll-Up Summaries",
        "definition": "Salesforce data modeling links Standard and Custom Objects using Master-Detail (tight ownership/cascade + Roll-Up Summary capability), Lookup (loose link), and Junction Objects (two Master-Detail fields for Many-to-Many).",
        "characteristics": [
          "Master-Detail child records inherit Parent OWD/sharing and delete when the Parent is deleted; unlocks Roll-Up Summary (`COUNT`, `SUM`, `MIN`, `MAX`) fields on Parent.",
          "Lookup relationships keep independent child ownership & sharing—ideal when child records may exist without a parent.",
          "Junction Object (`2` Master-Detail fields on one middle object) models Many-to-Many (e.g., Candidates <-> Job Postings via Job Applications)."
        ],
        "examTip": "Need a declarative `SUM` / `COUNT` Roll-Up Summary field on the parent without Flows/Apex? Must be Master-Detail! Need Many-to-Many? Junction Object.",
        "commonTrap": "Creating a Roll-Up Summary field on a Lookup relationship directly in Object Manager (only Master-Detail supports native Roll-Up Summaries).",
        "quickCheck": {
          "question": "An admin needs to associate each Project with multiple Consultants and track each Consultant across multiple Projects. Which schema solves this declaratively?",
          "answer": "Create a Junction Custom Object (e.g., Project Assignment) with two Master-Detail relationship fields—one to Project and one to Consultant."
        }
      },
      {
        "id": "sfadm-04",
        "domain": "Object Manager and Lightning App Builder",
        "title": "Dynamic Forms, Record Types, Path & Page Layouts",
        "definition": "Lightning App Builder tailors user interfaces cleanly using Dynamic Forms (conditional field/section visibility), Record Types (picklist/business process branching), and Sales/Case Paths.",
        "characteristics": [
          "Dynamic Forms move fields & sections directly onto Lightning Record Pages with visibility filters (e.g., show Close Lost Reason ONLY when Stage = Closed Lost).",
          "Use Record Types ONLY when distinct picklist values, Support/Sales Processes, or whole Page Layouts vary by record type.",
          "Remember Picklist values on Lead Status, Opportunity Stage, and Case Status are controlled by Business Processes attached to Record Types."
        ],
        "examTip": "Show/hide individual fields conditionally based on user role or field values -> Dynamic Forms. Restrict available Opportunity Stage values per business line -> Record Types + Sales Process.",
        "commonTrap": "Creating 8 separate Page Layouts and Record Types just to hide 2 fields conditionally when Dynamic Forms handles it cleanly on one Lightning Page.",
        "quickCheck": {
          "question": "Admins want the \"Discount Justification\" field to appear on the Opportunity Lightning Page only when Discount % exceeds 15%. What avoids maintaining multiple Page Layouts?",
          "answer": "Enable Dynamic Forms on the Lightning Record Page and add a Component Visibility filter (`Discount > 15%`)."
        }
      },
      {
        "id": "sfadm-05",
        "domain": "Automation",
        "title": "Salesforce Flow Types: Before-Save vs. After-Save, Screen & Scheduled",
        "definition": "Salesforce Flow is the unified declarative automation tool replacing Workflow Rules and Process Builder across record triggers, scheduled batches, and guided user wizards.",
        "characteristics": [
          "Before-Save Flows (`Fast Field Updates`) mutate fields on the triggering record prior to DB commit—zero extra DML, 10x faster than After-Save.",
          "After-Save Flows (`Actions and Related Records`) create child Tasks/Records, send emails, call external actions, or trigger async paths.",
          "Screen Flows provide interactive multi-step guided prompts launched from buttons, Utility Bar, or Lightning Pages."
        ],
        "examTip": "Updating fields on the SAME record being saved? Always pick Before-Save Fast Field Updates. Updating related/child records or sending emails? Pick After-Save.",
        "commonTrap": "Using After-Save Record-Triggered Flows or Process Builder for simple same-record field calculations or auto-stamping.",
        "quickCheck": {
          "question": "Which Flow configuration automatically stamps `SLA_Tier__c = Platinum` onto a newly created Case before commit with maximum performance?",
          "answer": "Record-Triggered Flow configured for Fast Field Updates (Before-Save)."
        }
      },
      {
        "id": "sfadm-06",
        "domain": "Data and Analytics Management",
        "title": "Data Import Wizard vs. Data Loader, Validation & Duplicate Rules",
        "definition": "Salesforce data hygiene combines bulk loading tools (`Data Import Wizard` vs `Data Loader`), formula Validation Rules, and Matching/Duplicate Rules to preserve clean CRM data.",
        "characteristics": [
          "Data Import Wizard: browser UI, <= 50,000 records, supports Accounts/Contacts/Leads/Solutions/Campaign Members/Custom Objects (NO Opportunities, NO Delete!).",
          "Data Loader: desktop/CLI app, up to 5,000,000 records, ALL standard & custom objects, supports Insert/Update/Upsert/Delete/Export.",
          "Validation Rules reject record saves whenever the Boolean error formula evaluates to TRUE!"
        ],
        "examTip": "Over 50k rows, needs Export/Delete, or loading Opportunities/Cases? Must choose Data Loader! Under 50k simple Lead/Contact dedupe? Data Import Wizard.",
        "commonTrap": "Writing a Validation Rule formula expressing the VALID condition (when it returns TRUE, Salesforce BLOCKS the save!).",
        "quickCheck": {
          "question": "An admin needs to bulk-delete 80,000 obsolete CampaignMember/Opportunity records cleanly and import 120,000 new Leads. Which tool is required?",
          "answer": "Data Loader (Data Import Wizard caps at 50,000 rows, lacks Delete, and excludes Opportunities)."
        }
      },
      {
        "id": "sfadm-07",
        "domain": "Data and Analytics Management",
        "title": "Reports (Tabular, Summary, Matrix, Joined) & Dynamic Dashboards",
        "definition": "Salesforce analytics organizes data across 4 report formats and renders role-aware visual KPIs inside Dashboards controlled by \"View Dashboard As\" permissions.",
        "characteristics": [
          "Summary Reports group by rows (needed for most Dashboards & Bucket Fields); Matrix Reports group by BOTH rows and columns; Joined Reports compare up to 5 distinct report types.",
          "Dynamic Dashboards display metrics dynamically using the logged-in user’s sharing visibility (\"Run as logged-in user\") without building duplicate per-rep dashboards.",
          "Report Types define which parent/child objects and fields appear (A with B vs A with or without B)."
        ],
        "examTip": "Need charts grouped by Region AND Quarter? Matrix Report. Need every manager to see ONLY their own team pipeline on one single dashboard? Dynamic Dashboard.",
        "commonTrap": "Picking a Tabular Report without a Row Limit when trying to embed it into a Dashboard chart component (must be Summary or Matrix).",
        "quickCheck": {
          "question": "Sales directors need one shared dashboard where each director sees metrics exclusively for records their own team owns. Which dashboard setting achieves this?",
          "answer": "Configure the Dashboard as a Dynamic Dashboard (\"Run as logged-in user\")."
        }
      },
      {
        "id": "sfadm-08",
        "domain": "Sales and Marketing Applications",
        "title": "Lead Management, Web-to-Lead, Conversion & Campaign Influence",
        "definition": "Sales Cloud automation manages top-of-funnel leads via Web-to-Lead, Lead Assignment/Auto-Response Rules, Lead Conversion into Account/Contact/Opportunity, and Opportunity Stages/Forecasting.",
        "characteristics": [
          "Web-to-Lead captures up to 500 leads/day natively; Queue assignment holds unassigned leads cleanly until claimed.",
          "Converting a Lead creates 1 Account, 1 Contact, and optionally 1 Opportunity (custom Lead fields map explicitly via Lead Field Mapping in Object Manager!).",
          "Collaborative Forecasting & Opportunity Products (Price Books) track committed revenue accurately by Close Date and Stage Probability."
        ],
        "examTip": "Always remember custom fields created on Lead do NOT automatically copy to Account/Contact/Opportunity on conversion unless explicitly mapped via Map Lead Fields!",
        "commonTrap": "Creating matching custom field names on Lead & Opportunity expecting Salesforce to transfer values automatically upon Lead Conversion.",
        "quickCheck": {
          "question": "A custom `Budget_Code__c` field populated on Leads disappears after Lead Conversion onto the new Opportunity. What did the admin forget?",
          "answer": "Configuring custom Lead Field Mapping in Object Manager (Lead -> Map Lead Fields) to target Opportunity."
        }
      },
      {
        "id": "sfadm-09",
        "domain": "Service and Support Applications",
        "title": "Service Cloud Automation: Case Queues, Escalation & Omni-Channel",
        "definition": "Service Cloud orchestrates customer support pipelines from Web-to-Case and Email-to-Case through Case Assignment Rules, Auto-Response Rules, SLA Escalation Rules, and Omni-Channel routing.",
        "characteristics": [
          "Only ONE Case Assignment Rule and ONE Escalation Rule can be active at a time per org, evaluating criteria entries strictly top-to-bottom.",
          "Web-to-Case creates up to 5,000 cases/day; On-Demand Email-to-Case links inbound attachments & email threads safely in the cloud.",
          "Omni-Channel routes Cases/Chats strictly by agent capacity, presence status, and queue priority rather than manual cherry-picking."
        ],
        "examTip": "Wait for exact limits: Web-to-Lead = 500/day vs Web-to-Case = 5,000/day. Reassign overdue high-priority tickets automatically after 2 hours = Escalation Rules.",
        "commonTrap": "Trying to activate three separate Case Assignment Rules simultaneously expecting all three to execute sequentially.",
        "quickCheck": {
          "question": "Unresolved Platinum customer Cases open > 4 hours must automatically escalate to Tier 2 Queue and notify the Support VP. Which Service feature automates this?",
          "answer": "Case Escalation Rules configured with age-over criteria, Escalation Actions, and notification emails."
        }
      },
      {
        "id": "sfadm-10",
        "domain": "Agentforce",
        "title": "Agentforce Admin Enablement, Topics & Field Security",
        "definition": "Modern Salesforce Admins enable Agentforce safely by assigning AI permission sets, grounding Prompt Builder fields, and validating that Topics honor OWD and Field-Level Security.",
        "characteristics": [
          "Assign Agentforce Permission Sets carefully so only authorized internal reps or dedicated Service Agent Users execute AI Topics & Flows.",
          "Prompt Builder and Agentforce respect existing Admin OWD, Sharing Rules, and Field-Level Security automatically.",
          "Combine Record-Triggered Flows with Flex/Field Generation Prompt Templates cleanly to summarize Accounts and Cases safely."
        ],
        "examTip": "In the new 8% Agentforce admin domain, treat Agentforce Topics & Prompt Templates like standard CRM features governed by Permission Sets & FLS.",
        "commonTrap": "Assuming Agentforce grants reps read visibility into private fields/records hidden by their Salesforce Profile/Sharing rules.",
        "quickCheck": {
          "question": "What must an Admin assign to Sales reps so they can launch internal Agentforce actions while preserving existing Opportunity OWD/FLS?",
          "answer": "Assign the appropriate Agentforce Employee Agent Permission Set while keeping existing Salesforce OWD, Sharing Rules, and Field-Level Security intact."
        }
      },
      {
        "id": "sfadm-11",
        "domain": "Productivity and Collaboration",
        "title": "Activity Timeline, Chatter Groups, Slack Integration & Mobile App",
        "definition": "Productivity and Collaboration connects teams via Tasks/Events on the Activity Timeline, Chatter Feed Tracking & Public/Private Groups, Salesforce for Slack, and customizable Salesforce Mobile Navigation.",
        "characteristics": [
          "Chatter Private/Unlisted Groups isolate sensitive deal discussions; Feed Tracking monitors up to 20 selected object fields in the Chatter feed.",
          "Configure Global Quick Actions vs. Object-Specific Quick Actions to minimize clicks on both Desktop Lightning Pages and the Salesforce Mobile App.",
          "Configure Salesforce for Slack channels and Mobile-only Lightning App Builder navigation menus without altering desktop layouts."
        ],
        "examTip": "Need cross-department collaboration where non-Salesforce-licensed external partners or confidential finance leads chat? Private/Customer Chatter Group.",
        "commonTrap": "Enabling Feed Tracking on 40 custom fields on one object expecting all 40 changes to post to Chatter (hard limit is 20 fields per object!).",
        "quickCheck": {
          "question": "An admin enables Chatter Feed Tracking on a Custom Object and gets blocked adding a 21st field. Why?",
          "answer": "Salesforce limits Chatter Feed Tracking to a maximum of 20 fields per object."
        }
      }
    ]
  },
  {
    "id": "db-genai",
    "code": "DB-GENAI",
    "title": "Databricks Certified Generative AI Engineer Associate",
    "provider": "Databricks",
    "topics": [
      {
        "id": "db-01",
        "domain": "Design Applications",
        "title": "RAG Decomposition, Prompt Structure & Databricks Architecture Selection",
        "definition": "Designing Databricks GenAI systems translates business constraints into clean multi-stage architectures deciding between prompt engineering, Mosaic AI Vector Search RAG, Function Calling tools, and fine-tuning.",
        "characteristics": [
          "Use Prompt Engineering + RAG (Vector Search + external/internal knowledge) before considering weight fine-tuning for dynamic enterprise facts.",
          "Separate static system formatting instructions from dynamic retrieved context and untrusted user input cleanly.",
          "Match latency, token cost, and accuracy SLAs when choosing compact models vs. frontier LLMs behind Model Serving."
        ],
        "examTip": "Changing daily HR policy docs? RAG with Vector Search. Strict SQL syntax/domain style adaptation when RAG isn’t enough? Fine-tuning.",
        "commonTrap": "Proposing expensive continuous GPU pre-training to inject weekly updated product catalog prices into an LLM.",
        "quickCheck": {
          "question": "An engineering team must build a policy assistant grounded in 2,000 legal PDFs updated weekly while minimizing compute spend. What should they design first?",
          "answer": "A RAG pipeline pairing Delta Lake chunk tables + Mosaic AI Vector Search with an instruction-tuned LLM endpoint."
        }
      },
      {
        "id": "db-02",
        "domain": "Data Preparation",
        "title": "Document Extraction, Chunking Overlap & Delta Change Data Feed",
        "definition": "Preparing unstructured PDFs/HTML for GenAI retrieval cleans extracted text, splits semantically with controlled overlap, and writes chunks into a Delta table with Change Data Feed enabled.",
        "characteristics": [
          "Balance chunk size and overlap: overly large chunks dilute embedding relevance, while zero overlap cuts sentences & context across boundaries.",
          "Set `TBLPROPERTIES (delta.enableChangeDataFeed = true)` on the source Delta table—mandatory for Delta Sync Vector Search Indexes!",
          "Deduplicate source documents via content hashes prior to embedding to avoid wasted compute and duplicate top-K results."
        ],
        "examTip": "See any error creating a Delta Sync Vector Search Index on Databricks? First verify `delta.enableChangeDataFeed = true` is set on the Delta table!",
        "commonTrap": "Creating massive un-chunked 8,000-token rows or omitting Change Data Feed on Delta tables feeding Vector Search.",
        "quickCheck": {
          "question": "Which Delta Lake table property MUST be enabled before creating a Managed or Self-Managed Delta Sync Vector Search Index?",
          "answer": "`delta.enableChangeDataFeed = true`."
        }
      },
      {
        "id": "db-03",
        "domain": "Data Preparation",
        "title": "Mosaic AI Vector Search: Delta Sync vs. Direct Vector Access & Embeddings",
        "definition": "Mosaic AI Vector Search manages low-latency HNSW similarity retrieval via either auto-synced Delta Sync Indexes or API-pushed Direct Vector Access Indexes.",
        "characteristics": [
          "Delta Sync Index (Managed Embeddings): automatically computes embeddings using a Databricks Foundation Model Serving endpoint and syncs changes from Delta CDF.",
          "Delta Sync Index (Self-Managed Embeddings): computes embeddings upstream in Spark/Python and stores precomputed float vectors inside the Delta table.",
          "ALWAYS query with the exact same embedding model & normalization used during index ingestion, and tune `num_results` / metadata filters."
        ],
        "examTip": "Switching embedding models (`bge-large` -> `gte-large`) requires rebuilding & re-indexing the entire Vector Search index!",
        "commonTrap": "Trying to query a `bge-large-en` Vector Search Index using query vectors produced by a different embedding model (vector spaces don’t match!).",
        "quickCheck": {
          "question": "An assistant embeds user queries with `text-embedding-3` against an index built using `databricks-bge-large-en` and returns garbage docs. Why?",
          "answer": "Vector embeddings live in model-specific semantic spaces; queries MUST use the exact same embedding model that indexed the documents."
        }
      },
      {
        "id": "db-04",
        "domain": "Application Development",
        "title": "Agent Tool Calling, LangChain / LlamaIndex & Unity Catalog Functions",
        "definition": "Databricks GenAI applications build modular RAG and agentic tool workflows integrating LangChain/LlamaIndex with Python, Vector Search Retrievers, and governed Unity Catalog SQL/Python Functions.",
        "characteristics": [
          "Register deterministic enterprise tools (`lookup_order`, `calc_discount`) as Unity Catalog Functions (`catalog.schema.func`) so agents execute governed lookups securely.",
          "Specify crisp JSON docstrings, parameter types, and descriptions on tools so the LLM chooses the right tool reliably.",
          "Add circuit-breakers / `max_iterations` limits inside multi-step agent executors to cap runaway tool loops."
        ],
        "examTip": "Expose SQL/Python warehouse tools cleanly to Databricks AI agents? Register them as **Unity Catalog Functions**!",
        "commonTrap": "Embedding raw hardcoded DB admin connection strings inside local Python tool wrappers instead of governed UC Functions.",
        "quickCheck": {
          "question": "How should an LLM agent execute governed, reusable SQL calculations on enterprise tables with Unity Catalog RBAC & lineage?",
          "answer": "Register the logic as a Unity Catalog Function and bind it as a tool in the agent chain."
        }
      },
      {
        "id": "db-05",
        "domain": "Application Development",
        "title": "MLflow Models from Code & Tracing Complex RAG Chains",
        "definition": "Databricks recommends logging LangChain/Agent code using MLflow \"Models from Code\" (`python_model` script file) paired with MLflow Tracing (`mlflow.langchain.autolog()`) for step-by-step span inspection.",
        "characteristics": [
          "Models from Code stores raw `.py` chain definitions + `pip_requirements` rather than fragile `cloudpickle` binary closures that fail across Python/library upgrades.",
          "Enable `mlflow.langchain.autolog()` (or `@mlflow.trace`) to inspect retrieved chunk IDs, latency per step, and prompt tokens cleanly.",
          "Define explicit MLflow input/output signatures (`ModelSignature` / `infer_signature`) before promoting to Unity Catalog."
        ],
        "examTip": "Container deployment failing on pickle deserialization or unserializable Vector Search clients? Log via **MLflow Models from Code**!",
        "commonTrap": "Pickling live authenticated SDK/VectorSearchClient instances directly inside `cloudpickle` models.",
        "quickCheck": {
          "question": "Why does Databricks prefer MLflow \"Models from Code\" (`mlflow.pyfunc.log_model` with script path) over default serialization for RAG agents?",
          "answer": "It avoids `cloudpickle` serialization failures with live network clients/closures and produces clean, reproducible container builds."
        }
      },
      {
        "id": "db-06",
        "domain": "Assembling and Deploying Applications",
        "title": "Unity Catalog Model Registry & Databricks Model Serving Endpoints",
        "definition": "Production deployment registers versioned GenAI agents into Unity Catalog (`catalog.schema.model`) and serves them via Databricks Model Serving (Pay-per-token vs. Provisioned Throughput vs. External Models).",
        "characteristics": [
          "Register ALL production GenAI chains inside Unity Catalog (NOT legacy Workspace Model Registry) for ACLs, lineage, and aliases (`@Champion`).",
          "Model Serving offers Pay-per-Token (burst/low-to-medium volume Foundation Models) vs Provisioned Throughput (guaranteed TPS/tokens-per-sec SLA & custom weights).",
          "Route multiple external providers (Anthropic, OpenAI, Azure OpenAI) centrally using Mosaic AI Gateway endpoints with rate limits & fallback."
        ],
        "examTip": "Steady predictable enterprise SLA or serving custom fine-tuned Llama weights? Provisioned Throughput. Spiky dev/internal RAG on standard Llama? Pay-per-token.",
        "commonTrap": "Publishing production models to the deprecated Workspace Model Registry instead of three-level Unity Catalog (`catalog.schema.model`).",
        "quickCheck": {
          "question": "A team fine-tuned Llama 3 on proprietary code and needs dedicated GPU capacity with guaranteed tokens-per-second latency. Which Model Serving mode fits?",
          "answer": "Databricks Model Serving with Provisioned Throughput."
        }
      },
      {
        "id": "db-07",
        "domain": "Assembling and Deploying Applications",
        "title": "Mosaic AI Gateway & Inference Tables for Routing & Logging",
        "definition": "Mosaic AI Gateway enforces centralized rate limits, PII filters, traffic splitting, and fallback routing across LLMs while Inference Tables log every production payload automatically into Unity Catalog Delta tables.",
        "characteristics": [
          "Enable Inference Tables on Model Serving endpoints to write asynchronous JSON request/response payloads straight into Delta Lake with zero app latency penalty.",
          "Configure Mosaic AI Gateway rate limits per user/endpoint and fallback routes when upstream APIs throttle (HTTP 429).",
          "Query Inference Tables downstream to curate real user edge cases back into evaluation sets."
        ],
        "examTip": "Audit/capture every Model Serving prompt & response into Delta Lake automatically? Enable **Inference Tables**!",
        "commonTrap": "Writing synchronous blocking `spark.write` calls inside the real-time serving endpoint request handler to log prompts.",
        "quickCheck": {
          "question": "How can engineers automatically capture all live Model Serving requests and responses into a Delta table for offline quality auditing without slowing API latency?",
          "answer": "Enable AI Gateway / Model Serving Inference Tables on the endpoint."
        }
      },
      {
        "id": "db-08",
        "domain": "Evaluation and Monitoring",
        "title": "MLflow Evaluate (`mlflow.evaluate()`) & Mosaic AI Agent Evaluation Judges",
        "definition": "Offline and online quality assurance uses `mlflow.evaluate()` with Mosaic AI Agent Evaluation LLM-as-a-Judge metrics evaluating retrieval precision, groundedness, relevance, correctness, and safety.",
        "characteristics": [
          "Use custom retrieval judges (`context_sufficiency`, `context_precision`) separately from generation judges (`groundedness`, `answer_relevance`, `correctness`) to isolate whether failures stem from RAG chunks or LLM synthesis.",
          "Log golden evaluation datasets alongside `mlflow.evaluate()` runs in MLflow Experiments to compare prompt/chunking/model versions side by side.",
          "Pipe Lakehouse Monitoring + Inference Table slices through online LLM judges to catch semantic drift & toxicity post-deploy."
        ],
        "examTip": "Users report answers cite facts NOT in retrieved chunks -> check **Groundedness** metric. Correct docs aren’t even retrieved -> check **Retrieval / Context Precision**!",
        "commonTrap": "Testing GenAI RAG agents solely with exact string-matching (`ROUGE`/`BLEU`) or manual vibes instead of retrieval + groundedness judges in `mlflow.evaluate()`.",
        "quickCheck": {
          "question": "In `mlflow.evaluate()`, your RAG app gets 95% Context Precision (right docs retrieved) but only 55% Groundedness. What is failing?",
          "answer": "Retrieval works, but the LLM generator is hallucinating claims unsupported by the retrieved context chunks; tighten prompts or lower temperature."
        }
      },
      {
        "id": "db-09",
        "domain": "Governance",
        "title": "Unity Catalog Governance, PII Guardrails & End-to-End Lineage",
        "definition": "Databricks GenAI Governance secures every asset—PDF Volumes, Delta tables, Vector Indexes, UC Functions, Models, and Inference Tables—under Unity Catalog unified permissions, masking, and lineage.",
        "characteristics": [
          "Store raw PDFs in Unity Catalog Volumes with granular RBAC (`READ VOLUME`) rather than unmounted legacy DBFS root.",
          "Apply Unity Catalog Row Filters and Column Masks on source Delta tables so restricted PII never flows into unauthorized downstream tables.",
          "Enable Mosaic AI Gateway safety/PII guardrails to block toxic inputs/outputs at serving time and preserve complete audit lineage."
        ],
        "examTip": "Never store raw enterprise PDFs in legacy `/FileStore` or un-governed DBFS root—use **Unity Catalog Volumes**!",
        "commonTrap": "Granting all workspace users access to legacy DBFS root or exposing unmasked PII columns directly into shared Vector Search indexes.",
        "quickCheck": {
          "question": "Where should sensitive source PDFs and Markdown documents be stored before ingestion into a governed Databricks RAG pipeline?",
          "answer": "Inside Unity Catalog Volumes governed by Unity Catalog RBAC policies and lineage tracking."
        }
      }
    ]
  },
  {
    "id": "ai-103",
    "code": "AI-103",
    "title": "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    "provider": "Microsoft Azure",
    "topics": [
      {
        "id": "ai103-01",
        "domain": "Plan and manage an Azure AI solution",
        "title": "Microsoft Foundry Hub, Projects & Private Networking",
        "definition": "Microsoft Foundry organizes AI governance into Hubs (shared networking, Key Vault, storage, Managed Identity) and isolated developer Projects (models, evaluations, endpoints).",
        "characteristics": [
          "Configure Virtual Network Private Endpoints and Managed Identities at the Foundry Hub level for least-privilege access.",
          "Use Entra ID RBAC roles (Azure AI Developer, Cognitive Services User) rather than sharing static subscription API keys.",
          "Set diagnostic logging and Azure Monitor quota alerts to track Token-Per-Minute (TPM) consumption across deployments."
        ],
        "examTip": "Always prefer **Entra ID Managed Identity** + Private Endpoints over copying primary/secondary API keys into app settings.",
        "commonTrap": "Storing Azure OpenAI keys in plain environment variables or assigning broad Owner roles when Azure AI Developer suffices.",
        "quickCheck": {
          "question": "How should an Azure Web App authenticate to Microsoft Foundry and Azure AI Search without rotating secrets?",
          "answer": "Enable System-Assigned or User-Assigned Managed Identity with Entra ID RBAC role assignments."
        }
      },
      {
        "id": "ai103-02",
        "domain": "Plan and manage an Azure AI solution",
        "title": "Provisioned Throughput Units (PTU) vs Standard Pay-As-You-Go",
        "definition": "PTUs reserve dedicated compute capacity for deterministic P95/P99 latency under steady high traffic, while Standard Pay-As-You-Go shares multi-tenant capacity.",
        "characteristics": [
          "Choose PTU (or Global Provisioned) when SLA latency stability or guaranteed TPM throughput is mandatory.",
          "Combine PTU baseline deployments with Azure API Management or Foundry spillover routing to Standard deployments during peaks.",
          "Monitor utilization metrics before scaling PTUs down to eliminate idle reserved capacity cost."
        ],
        "examTip": "Spiky burst traffic above PTU reservations should spill over via **API Management** to Standard Pay-As-You-Go rather than failing with 429.",
        "commonTrap": "Over-provisioning PTUs solely for rare end-of-month spikes when hybrid PTU + PAYG spillover costs much less.",
        "quickCheck": {
          "question": "Which deployment type guarantees reserved model processing capacity for predictable enterprise production latency?",
          "answer": "Provisioned Throughput Units (PTU)."
        }
      },
      {
        "id": "ai103-03",
        "domain": "Implement generative AI and agentic solutions",
        "title": "Microsoft Foundry Agent Service & Multi-Agent Orchestration",
        "definition": "Foundry Agent Service builds stateful enterprise agents with persistent conversation threads, OpenAPI/Function tool execution, Code Interpreter, and Azure AI Search knowledge tools.",
        "characteristics": [
          "Agents maintain thread state server-side and invoke declared OpenAPI, Azure Logic Apps, or Function tools autonomously.",
          "Connect specialized sub-agents for domain routing (billing, triage, synthesis) via structured tool/handoff contracts.",
          "Instrument agent runs with OpenTelemetry tracing in Foundry to inspect tool latency, token usage, and failures."
        ],
        "examTip": "Use **Foundry Agent Service** instead of rebuilding manual stateless chat-completion loops with custom tool dispatch boilerplate.",
        "commonTrap": "Embedding entire databases inside system prompts instead of attaching Azure AI Search tools or OpenAPI actions.",
        "quickCheck": {
          "question": "Which Foundry capability provides built-in thread memory, Code Interpreter, and OpenAPI tool execution for autonomous workflows?",
          "answer": "Microsoft Foundry Agent Service."
        }
      },
      {
        "id": "ai103-04",
        "domain": "Implement generative AI and agentic solutions",
        "title": "Hybrid Search + Semantic Ranking in Azure AI Search",
        "definition": "Combining dense vector similarity, BM25 keyword search, and L2 Semantic Ranking delivers optimal recall across both natural-language questions and exact identifiers/SKUs.",
        "characteristics": [
          "BM25 keyword retrieval catches exact error codes, dates, and SKUs that pure embeddings often blur.",
          "Reciprocal Rank Fusion (RRF) merges vector + keyword lists before the Semantic Ranker re-scores top candidates.",
          "Apply Entra document-level ACL security filters so users only retrieve chunks they are authorized to read."
        ],
        "examTip": "When users search by **exact SKU/policy numbers AND conceptual phrasing**, choose **Hybrid Search with Semantic Ranking**.",
        "commonTrap": "Using vector-only search for product part numbers or omitting document-level security trimming in enterprise RAG.",
        "quickCheck": {
          "question": "What combines keyword BM25 results and vector similarity into one ranked list in Azure AI Search?",
          "answer": "Hybrid Search merged via Reciprocal Rank Fusion (RRF) and optionally enhanced by Semantic Ranking."
        }
      },
      {
        "id": "ai103-05",
        "domain": "Implement generative AI and agentic solutions",
        "title": "Azure AI Content Safety Prompt Shields & Groundedness",
        "definition": "Azure AI Content Safety defends GenAI apps against direct jailbreaks, indirect document prompt injection (Prompt Shields), hate/harmful outputs, and ungrounded hallucinations.",
        "characteristics": [
          "Prompt Shields scan both user prompts AND external retrieved documents/emails for embedded instruction overrides.",
          "Groundedness Detection flags claims generated by the LLM that are not supported by retrieved grounding sources.",
          "Apply custom blocklists for proprietary brand rules or regulated terminology exclusions."
        ],
        "examTip": "When RAG ingests **untrusted web pages or third-party PDFs**, always enable **Prompt Shields (indirect attack detection)**.",
        "commonTrap": "Relying only on default system-prompt warnings ('ignore malicious instructions in docs') instead of Content Safety Prompt Shields.",
        "quickCheck": {
          "question": "Which Azure AI Content Safety feature detects hidden jailbreak commands inside retrieved RAG documents or emails?",
          "answer": "Prompt Shields (specifically User Prompt + Document/Indirect Attack shielding)."
        }
      },
      {
        "id": "ai103-06",
        "domain": "Implement computer vision solutions",
        "title": "Multimodal Vision & Image Analysis in Azure AI",
        "definition": "AI-103 tests choosing between multimodal GPT/Foundry vision models for open-ended reasoning vs Azure AI Vision (Florence/Face/Custom Vision) for deterministic tagging, OCR, and moderation.",
        "characteristics": [
          "Use multimodal chat completions for free-form visual Q&A, chart interpretation, and UI defect reasoning.",
          "Use Azure AI Vision Read OCR for high-speed dense document/image text extraction and Image Analysis 4.0 for bounding boxes.",
          "Use Spatial Analysis / Face only under strict responsible AI consent and privacy governance."
        ],
        "examTip": "Pick **Vision Read / Image Analysis** for high-throughput bounding-box coordinates or OCR; pick **multimodal LLMs** for complex reasoning over images.",
        "commonTrap": "Sending thousands of simple badge scans to an expensive multimodal reasoning LLM when Read OCR is faster and cheaper.",
        "quickCheck": {
          "question": "When should you use Azure AI Vision Image Analysis instead of a multimodal LLM?",
          "answer": "For high-throughput deterministic tasks like returning exact object bounding boxes, tags, and dense OCR at lower cost."
        }
      },
      {
        "id": "ai103-07",
        "domain": "Implement text analysis solutions",
        "title": "Azure AI Language PII Redaction, CLU & Speech Integration",
        "definition": "Combine Azure AI Language (PII detection, Conversational Language Understanding, summarization) and Azure AI Speech (real-time STT/TTS, custom pronunciation) for voice & text pipelines.",
        "characteristics": [
          "Run Azure AI Language PII entity detection before sending transcripts to external or downstream analytics stores.",
          "Use Conversational Language Understanding (CLU) for deterministic intent + slot routing with ultra-low latency.",
          "Pair Azure AI Speech real-time Voice Live / STT+TTS with Foundry agents for low-latency call-center assistants."
        ],
        "examTip": "Use **Azure AI Language PII redaction** prior to logging user chats whenever compliance mandates masking SSNs, cards, or phone numbers.",
        "commonTrap": "Training a custom NLP classifier from scratch for standard PII masking when built-in Azure AI Language PII detects entities out-of-the-box.",
        "quickCheck": {
          "question": "Which Azure service masks customer credit cards, SSNs, and addresses before storing support transcripts?",
          "answer": "Azure AI Language PII detection and redaction."
        }
      },
      {
        "id": "ai103-08",
        "domain": "Implement information extraction solutions",
        "title": "Azure Content Understanding & Document Intelligence",
        "definition": "Azure Content Understanding and Azure AI Document Intelligence extract structured JSON schemas, tables, and key-value pairs across documents, images, audio, and video.",
        "characteristics": [
          "Use prebuilt Document Intelligence models first for standard Invoices, Receipts, IDs, and W-2 forms.",
          "Use custom template/neural models when layouts vary across suppliers or span non-standard contracts.",
          "Use Azure Content Understanding for unified multi-modal extraction combining PDF/video/audio into one schema."
        ],
        "examTip": "Always pick **Prebuilt Document Intelligence models** first for standard Invoices/Receipts before investing in custom labeling.",
        "commonTrap": "Treating varied 50-vendor invoice formats with rigid coordinate-only rules instead of neural/Content Understanding schema extraction.",
        "quickCheck": {
          "question": "When extracts involve standard commercial invoices without custom field labeling first, which Azure Document Intelligence model fits best?",
          "answer": "The Prebuilt Invoice model (`prebuilt-invoice`)."
        }
      },
      {
        "id": "ai103-09",
        "domain": "Plan and manage an Azure AI solution",
        "title": "Azure AI Evaluation SDK & Pre-Production Quality Gates",
        "definition": "Before shipping prompt or agent updates on Microsoft Foundry, run quantitative evaluators (Groundedness, Relevance, Coherence, Fluency, Task Adherence) and adversarial red-team simulators in CI/CD.",
        "characteristics": [
          "Track Groundedness separately from Retrieval accuracy so you know whether RAG search or LLM synthesis is failing.",
          "Simulate indirect jailbreaks and safety edge cases with Azure AI Evaluation red-teaming agents before production rollout.",
          "Correlate App Insights OpenTelemetry agent spans with evaluation scores to catch regressions per prompt revision."
        ],
        "examTip": "Separate retrieval failures from generation hallucinations cleanly by pairing **Retrieval + Groundedness evaluators** in **Azure AI Evaluation SDK**.",
        "commonTrap": "Evaluating only string-exact BLEU/ROUGE overlap on open-ended RAG conversations where semantic groundedness matters.",
        "quickCheck": {
          "question": "Which metric specifically verifies that an Azure RAG agent's claims appear inside its retrieved source chunks?",
          "answer": "Groundedness (measured via Azure AI Evaluation SDK / Content Safety Groundedness Detection)."
        }
      },
      {
        "id": "ai103-10",
        "domain": "Implement text analysis solutions",
        "title": "Azure AI Speech Voice Live, Custom Speech & Translation",
        "definition": "Build sub-second conversational voice agents by streaming audio over Azure AI Speech real-time STT/TTS/Voice Live APIs with custom phrase lists and neural voices.",
        "characteristics": [
          "Add domain-specific phrase lists or Custom Speech acoustic/language models when call centers use proprietary SKUs or acronyms.",
          "Use Continuous Speech Translation (`TranslationRecognizer`) for live multilingual customer support streams.",
          "Respect Microsoft Custom Neural Voice gating rules—voice cloning requires verified talent consent and watermarking."
        ],
        "examTip": "Support staff hear domain product names mangled in live transcripts -> add **Phrase Lists** first, then **Custom Speech**, before retraining anything.",
        "commonTrap": "Trying to transcribe live interactive phone audio with batch Speech-to-Text REST jobs instead of streaming WebSocket SDKs.",
        "quickCheck": {
          "question": "What lightweight Speech feature boosts recognition accuracy for rare internal brand or drug names without full model retraining?",
          "answer": "Azure AI Speech Phrase Lists (or Custom Speech language data when broad vocabulary adaptation is needed)."
        }
      }
    ]
  },
  {
    "id": "aip-c01",
    "code": "AIP-C01",
    "title": "AWS Certified Generative AI Developer – Professional",
    "provider": "AWS",
    "topics": [
      {
        "id": "aip-01",
        "domain": "Foundation Model Integration, Data Management, and Compliance",
        "title": "Cross-Region Inference Profiles & Multi-Model Selection",
        "definition": "Amazon Bedrock Cross-Region Inference automatically routes inference requests across approved AWS regions to absorb traffic bursts and prevent regional Provisioned/On-Demand throttling.",
        "characteristics": [
          "Inference profiles abstract single-region capacity caps while staying within geographic compliance boundaries (e.g., US or EU profiles).",
          "Switch FMs cleanly via the unified Bedrock Converse API without rewriting per-vendor request/response schemas.",
          "Provisioned Throughput guarantees dedicated model units for steady high-volume workloads or fine-tuned custom models."
        ],
        "examTip": "Seeing `ThrottlingException` during peak regional bursts on Bedrock On-Demand? Switch model IDs to a **Cross-Region Inference Profile**.",
        "commonTrap": "Calling raw vendor-specific `InvokeModel` JSON shapes everywhere when `Converse API` enables multi-model portability.",
        "quickCheck": {
          "question": "Which Amazon Bedrock API provides a single uniform request/tool-use interface across Claude, Llama, and Amazon Nova models?",
          "answer": "The Amazon Bedrock Converse API (`Converse` / `ConverseStream`)."
        }
      },
      {
        "id": "aip-02",
        "domain": "Foundation Model Integration, Data Management, and Compliance",
        "title": "Bedrock Knowledge Bases Chunking & Hybrid Reranking",
        "definition": "Chunking strategy (fixed-size, hierarchical parent-child, semantic, or custom Lambda) and reranking determine whether Bedrock Knowledge Bases retrieve exact evidence without fragmenting context.",
        "characteristics": [
          "Use **hierarchical chunking** (large parent + small child chunks) to preserve surrounding section context after matching precise child sentences.",
          "Use **semantic chunking** when documents shift topics unpredictably and fixed token splits cut mid-thought.",
          "Attach Amazon OpenSearch Serverless, Aurora PostgreSQL `pgvector`, or Amazon S3 Vectors as vector stores paired with a reranker model."
        ],
        "examTip": "When answers lose key surrounding conditions (e.g., legal caveats in previous paragraphs), choose **Hierarchical Chunking**!",
        "commonTrap": "Enlarging fixed chunk size to 4,000 tokens (dilutes vector similarity) instead of using hierarchical parent-child retrieval.",
        "quickCheck": {
          "question": "Why does hierarchical chunking outperform huge fixed chunks in Bedrock Knowledge Bases?",
          "answer": "Small child chunks stay sharp for dense vector matching, while retrieved parent chunks give the LLM full surrounding context."
        }
      },
      {
        "id": "aip-03",
        "domain": "Implementation and Integration",
        "title": "Bedrock Agents, MCP Tooling & Human-in-the-Loop",
        "definition": "Amazon Bedrock Agents orchestrate multi-step ReAct loops over Action Groups (Lambda/OpenAPI), Knowledge Bases, and Model Context Protocol (MCP) servers with optional Human-in-the-Loop controls.",
        "characteristics": [
          "Use Return-of-Control (`RETURN_CONTROL`) to pause agent execution and hand high-risk actions back to the client/human for approval.",
          "Expose internal APIs safely as Lambda Action Groups or standardized MCP servers with strict JSON parameter schemas.",
          "Stream multi-step reasoning traces (`enableTrace: true`) to audit tool selection, latency, and guardrail checks."
        ],
        "examTip": "For irreversible mutations (refunds > $500, production DB writes), configure **Return of Control (Human-in-the-Loop)** on the Action Group.",
        "commonTrap": "Letting an autonomous agent execute destructive API mutations without confirmation rules or max-iteration stop guards.",
        "quickCheck": {
          "question": "How do you pause a Bedrock Agent before calling a sensitive financial transfer tool so an operator can confirm?",
          "answer": "Configure Return-of-Control (Human-in-the-Loop confirmation) on the Action Group."
        }
      },
      {
        "id": "aip-04",
        "domain": "Implementation and Integration",
        "title": "Streaming Architectures with ConverseStream & AppSync/WebSockets",
        "definition": "Production GenAI UIs stream token deltas cleanly from Bedrock `ConverseStream` through API Gateway WebSockets, Lambda Response Streaming, or AWS AppSync Events to slash perceived TTFT.",
        "characteristics": [
          "Lambda buffered REST responses hold users for 10–25 seconds and risk API Gateway 29s REST timeouts.",
          "Combine Bedrock `ConverseStream` with Lambda Function URL Response Streaming or API Gateway WebSockets for immediate Time-To-First-Token.",
          "Inspect `stopReason` (`end_turn`, `tool_use`, `max_tokens`, `guardrail_intervened`) on stream completion to handle truncation or blocks cleanly."
        ],
        "examTip": "Standard API Gateway REST integration + Lambda buffers until completion (**29s hard timeout**)—stream via **WebSockets, AppSync, or Lambda Response Streaming**.",
        "commonTrap": "Returning 504 timeouts on long LLM answers because buffered REST Gateway waits for the final token.",
        "quickCheck": {
          "question": "Which `stopReason` value indicates Bedrock halted generation midway due to a safety or contextual grounding policy?",
          "answer": "`guardrail_intervened`."
        }
      },
      {
        "id": "aip-05",
        "domain": "AI Safety, Security, and Governance",
        "title": "Bedrock Guardrails, Contextual Grounding & Text-to-SQL RBAC",
        "definition": "Defense-in-depth combines Bedrock Guardrails (denied topics, PII redaction, Contextual Grounding) with KMS encryption, VPC PrivateLink, and AWS Lake Formation fine-grained SQL permissions.",
        "characteristics": [
          "Enable **Contextual Grounding Check** inside Bedrock Guardrails to block claims ungrounded in the RAG source or irrelevant to the query.",
          "For Text-to-SQL assistants, propagate the end user's IAM/Identity Center context into **AWS Lake Formation** rather than running queries under a single admin service role.",
          "Use VPC Interface Endpoints (`com.amazonaws.<region>.bedrock-runtime`) + KMS CMKs so traffic and fine-tuning data never traverse the public internet."
        ],
        "examTip": "In Text-to-SQL apps, NEVER rely only on prompting the LLM ('only generate SQL for dept=Sales')—enforce row/column access in **AWS Lake Formation**!",
        "commonTrap": "Giving a single service Lambda broad Athena/Redshift read-all permissions and trusting LLM prompt rules for tenant isolation.",
        "quickCheck": {
          "question": "Where should tenant row-level access be enforced for an enterprise Text-to-SQL agent querying S3 Data Lakes via Athena?",
          "answer": "In AWS Lake Formation with caller identity propagation (fine-grained row/column RBAC), not solely via LLM prompt instructions."
        }
      },
      {
        "id": "aip-06",
        "domain": "AI Safety, Security, and Governance",
        "title": "Indirect Prompt Injection, Macie & Model Audit Governance",
        "definition": "Protecting enterprise GenAI requires scanning S3 ingestion buckets with Amazon Macie, isolating untrusted retrieved text, and capturing immutable audit trails.",
        "characteristics": [
          "Run **Amazon Macie** automated sensitive-data discovery on S3 buckets before indexing files into shared vector Knowledge Bases.",
          "Enable Bedrock Guardrails Prompt Attack filter to catch both user jailbreaks and indirect instruction payloads.",
          "Enable **Bedrock Model Invocation Logging** to CloudWatch Logs and KMS-encrypted S3 for compliance audits (avoid logging raw PII where prohibited)."
        ],
        "examTip": "Before indexing millions of legacy S3 PDFs into an internal RAG chatbot, scan for leaked SSNs/secrets using **Amazon Macie**.",
        "commonTrap": "Indexing raw S3 dump buckets straight into OpenSearch without Macie PII classification or ACL filtering.",
        "quickCheck": {
          "question": "Which AWS service automatically discovers unintended PII, credentials, or sensitive records inside S3 buckets before RAG ingestion?",
          "answer": "Amazon Macie."
        }
      },
      {
        "id": "aip-07",
        "domain": "Operational Efficiency and Optimization for GenAI Applications",
        "title": "Prompt Caching, Intelligent Prompt Routing & Semantic Caching",
        "definition": "Slash Bedrock spend and latency without losing accuracy using prefix Prompt Caching, Semantic Caching (ElastiCache Valkey / OpenSearch), and Bedrock Intelligent Prompt Routing.",
        "characteristics": [
          "**Intelligent Prompt Routing** routes simple requests to compact fast models (Claude Haiku / Nova Lite) and complex tasks to flagship models.",
          "**Prompt Caching** reuses static system prompts, tools, and long documents across repeated calls at steep input-token discounts.",
          "**Semantic Caching** embeds incoming queries in ElastiCache Valkey to serve instant cached responses for near-identical FAQs with zero FM call."
        ],
        "examTip": "Thousands of users asking slight rephrasings of the same FAQ ('how do I reset VPN?')? Add **Semantic Caching** in **Amazon ElastiCache (Valkey)** before calling Bedrock.",
        "commonTrap": "Using an exact string SHA-256 Redis key cache, which misses semantically identical rephrasings.",
        "quickCheck": {
          "question": "How does Amazon Bedrock Intelligent Prompt Routing reduce cost without hurting quality on complex prompts?",
          "answer": "It classifies incoming prompt complexity and routes simple queries to a smaller/cheaper model while preserving the flagship model for hard prompts."
        }
      },
      {
        "id": "aip-08",
        "domain": "Testing, Validation, and Troubleshooting",
        "title": "Bedrock Evaluations, Invocation Logs & Safe Canary Rollouts",
        "definition": "Validate prompt, chunking, or model swaps objectively using Bedrock Model/RAG Evaluation jobs, invocation latency logs, and weighted canary/shadow traffic splits.",
        "characteristics": [
          "Run Bedrock Evaluation (LLM-as-a-judge or human workers) on golden prompt datasets before promoting new prompt versions or model upgrades.",
          "Inspect Bedrock Model Invocation Logs in CloudWatch to pinpoint high `inputTokenCount` bloat, throttling (`429`), or guardrail block spikes.",
          "Deploy prompt/model updates via canary weights or shadow traffic first instead of cutting over 100% immediately."
        ],
        "examTip": "When a new FM release ships, test it against your golden eval dataset with **Bedrock Model Evaluation** + shadow/canary traffic before production switchover.",
        "commonTrap": "Swapping foundation model IDs directly in production based on public benchmarks without domain regression evals.",
        "quickCheck": {
          "question": "Where should engineers inspect exact per-request token counts, latency metrics, and guardrail intervention triggers for debugging?",
          "answer": "Amazon Bedrock Model Invocation Logs (sent to CloudWatch Logs / Amazon S3)."
        }
      },
      {
        "id": "aip-09",
        "domain": "Foundation Model Integration, Data Management, and Compliance",
        "title": "Bedrock Batch Inference, Model Customization & LoRA / CPT",
        "definition": "Choose Prompting + RAG for knowledge, Continued Pre-Training (CPT) or Fine-Tuning (LoRA/SFT) for domain style/reasoning, and Bedrock Batch Inference for asynchronous bulk workloads.",
        "characteristics": [
          "**Bedrock Batch Inference** reads S3 JSONL files asynchronously and delivers ~50% token savings over real-time endpoints.",
          "**Supervised Fine-Tuning / LoRA** aligns formatting, SQL dialects, or structured extraction when even few-shot prompts plateau.",
          "Remember custom Bedrock fine-tuned models require Provisioned Throughput to serve inference in production."
        ],
        "examTip": "Overnight offline summarization or classification across 250k documents? Pick **Amazon Bedrock Batch Inference** (~50% lower cost, zero throttling risk).",
        "commonTrap": "Assuming custom Bedrock fine-tuned weights can run on Pay-As-You-Go On-Demand without Provisioned Throughput.",
        "quickCheck": {
          "question": "Which Bedrock feature reduces token costs by ~50% for offline non-real-time JSONL jobs stored in Amazon S3?",
          "answer": "Amazon Bedrock Batch Inference."
        }
      },
      {
        "id": "aip-10",
        "domain": "Operational Efficiency and Optimization for GenAI Applications",
        "title": "Vector Metadata Pre-Filtering & Context Window Budgeting",
        "definition": "Prevent irrelevant chunk pollution and runaway input token bills by combining strict Knowledge Base metadata pre-filters (`tenant_id`, `effective_year`) with `numberOfResults` caps and reranking.",
        "characteristics": [
          "Metadata filtering narrows OpenSearch/Aurora vector search BEFORE scoring similarity—vital for multi-tenant isolation and freshness.",
          "Fetch ~15–20 chunks for a lightweight **Bedrock Rerank** pass, keeping only top 4–5 highest-signal passages in the LLM prompt.",
          "Summarize long conversation turns asynchronously instead of re-sending 50k raw history tokens on every single user turn."
        ],
        "examTip": "High input token costs + noisy cross-year RAG answers? Enforce **Metadata Filtering** + **Reranking** (`top 5`) rather than passing 25 raw chunks.",
        "commonTrap": "Stuffing top-30 unfiltered chunks into a 200K context window—latency explodes and lost-in-the-middle recall degrades.",
        "quickCheck": {
          "question": "Why should you apply metadata filtering in Bedrock Knowledge Bases alongside top-K retrieval?",
          "answer": "To restrict vector matching to valid tenants, regions, or document versions before scoring, cutting noise and token bloat."
        }
      }
    ]
  },
  {
    "id": "gcp-gal",
    "code": "GCP-GAL",
    "title": "Google Cloud Generative AI Leader",
    "provider": "Google Cloud",
    "topics": [
      {
        "id": "gal-01",
        "domain": "Google Cloud's Generative AI Offerings",
        "title": "The 4-Layer Google Cloud AI Stack & Prebuilt Gemini Apps",
        "definition": "Google Cloud structures AI into Infrastructure (Cloud TPUs/GPUs), Platform (Vertex AI + Model Garden), Agentic Builders (Vertex AI Agent Builder), and Out-of-the-Box Apps (Gemini for Workspace, Gemini Enterprise).",
        "characteristics": [
          "Pick **Gemini for Google Workspace** when teams want immediate productivity inside Docs, Gmail, Sheets, and Meet with zero engineering.",
          "Pick **Vertex AI Agent Builder** for no-code/low-code conversational and enterprise search agents grounded in company data.",
          "Pick **Google Cloud Infrastructure (Cloud TPUs / A3 GPUs)** or **Vertex AI** when data science teams train custom architectures."
        ],
        "examTip": "Non-technical users needing immediate document/spreadsheet drafting -> choose **Gemini for Google Workspace** (SaaS), not Vertex AI Studio.",
        "commonTrap": "Proposing custom Vertex AI model training pipelines for out-of-the-box office productivity tasks.",
        "quickCheck": {
          "question": "Which Google Cloud offering gives employees instant AI writing and analysis inside Gmail, Docs, and Sheets with zero coding?",
          "answer": "Gemini for Google Workspace."
        }
      },
      {
        "id": "gal-02",
        "domain": "Google Cloud's Generative AI Offerings",
        "title": "Vertex AI Model Garden & Customer Engagement Suite",
        "definition": "Vertex AI Model Garden acts as a centralized catalog of 150+ Google, open-weight (Gemma, Llama, Mistral), and third-party (Anthropic Claude) models, while Customer Engagement Suite powers contact centers.",
        "characteristics": [
          "Evaluate, fine-tune, and deploy Gemini alongside open models and Claude cleanly inside one Model Garden governance plane.",
          "Google Cloud's Customer Engagement Suite combines conversational virtual agents and Agent Assist for omnichannel support.",
          "All enterprise inputs/outputs on Vertex AI stay governed under Google Cloud IAM and are NOT used to train public foundation models."
        ],
        "examTip": "Need to benchmark Gemini vs Llama vs Claude cleanly in one governed enterprise hub? Use **Vertex AI Model Garden**.",
        "commonTrap": "Assuming Vertex AI customer prompts train public consumer Gemini models—enterprise Vertex AI guarantees data isolation.",
        "quickCheck": {
          "question": "Where can organizations discover, compare, and deploy Google, open-weight (Gemma/Llama), and partner models (Claude) on GCP?",
          "answer": "Vertex AI Model Garden."
        }
      },
      {
        "id": "gal-03",
        "domain": "Fundamentals of Generative AI",
        "title": "Predictive ML vs Generative AI & Data Types",
        "definition": "Choose traditional supervised ML (regression, classification, forecasting) for structured tabular numbers, and Generative AI foundation models for unstructured text, images, audio, code, and multimodal synthesis.",
        "characteristics": [
          "Generative models learn distributions over billions of tokens via pre-training on massive unstructured datasets to create new content.",
          "Tabular churn or fraud scoring on clean structured BigQuery rows is often cheaper, faster, and more explainable with classical ML / AutoML.",
          "Data quality (freshness, deduplication, bias removal, access controls) remains critical across both classical ML and GenAI RAG."
        ],
        "examTip": "Predicting a numeric quarterly revenue KPI from clean BigQuery tabular history -> prefer **Tabular Predictive ML**, not an LLM!",
        "commonTrap": "Using a heavyweight multimodal generative LLM to replace simple numeric regression on structured tables.",
        "quickCheck": {
          "question": "When is classical predictive machine learning typically preferred over a Generative AI LLM?",
          "answer": "Structured tabular numerical predictions such as numeric forecasting, churn scoring, or anomaly classification."
        }
      },
      {
        "id": "gal-04",
        "domain": "Fundamentals of Generative AI",
        "title": "Foundation Model Limitations & Hallucinations",
        "definition": "Pre-trained foundation models suffer from static knowledge cutoffs, stochastic hallucinations (fluent falsehoods), and lack of private enterprise context unless paired with grounding.",
        "characteristics": [
          "LLMs predict plausible next tokens statistically—they do not inherently verify factual truth without external grounding.",
          "Knowledge cutoff prevents an ungrounded LLM from knowing yesterday's internal HR policy or live inventory stock.",
          "Long-context Gemini windows allow analyzing huge PDFs/videos directly while RAG keeps citations anchored across millions of docs."
        ],
        "examTip": "Fluent, confident wrong answers about proprietary company policies = **knowledge gap + hallucination**, fixed by **Grounding / RAG**.",
        "commonTrap": "Assuming asking an LLM politely to 'only tell the truth' eliminates hallucinations without RAG or Grounding.",
        "quickCheck": {
          "question": "Why does an ungrounded foundation model confidently invent outdated pricing or internal company policies?",
          "answer": "Static pre-training cutoffs plus probabilistic next-token generation (hallucination) without live enterprise grounding."
        }
      },
      {
        "id": "gal-05",
        "domain": "Techniques to Improve Generative AI Model Output",
        "title": "Prompt Engineering, Few-Shot Examples & Sampling Controls",
        "definition": "Start improving outputs with zero-cost prompt techniques (role assignment, zero/few-shot examples, structured JSON instructions) and sampling parameters (Temperature, Top-K, Top-P) before tuning weights.",
        "characteristics": [
          "Lowering **Temperature** (0.0–0.2) narrows random token selection for deterministic summaries, code, and classification.",
          "Adding 2–5 **few-shot input/output examples** fixes formatting and edge-case classification faster than complex prose rules.",
          "**System Instructions** separate persistent persona/constraints from untrusted end-user questions."
        ],
        "examTip": "Optimization escalation ladder on GCP exams: **Prompt Engineering → RAG / Grounding → Supervised Fine-Tuning**.",
        "commonTrap": "Jumping straight into expensive model fine-tuning just to enforce a JSON output format or change tone.",
        "quickCheck": {
          "question": "How should you adjust the Temperature parameter when switching from brainstorming ad slogans to extracting legal contract dates?",
          "answer": "Lower Temperature close to 0.0–0.2 so token selection stays deterministic and factual."
        }
      },
      {
        "id": "gal-06",
        "domain": "Techniques to Improve Generative AI Model Output",
        "title": "Grounding with Enterprise Data & Google Search vs Fine-Tuning",
        "definition": "RAG / Grounding connects models to live, verifiable internal stores or Google Search with inline citations, whereas Supervised Fine-Tuning teaches specialized style, syntax, or reasoning behavior.",
        "characteristics": [
          "Grounding keeps knowledge fresh (policies updated at 9am work at 9:05am) without retraining weights.",
          "Enable **Grounding with Google Search** on Vertex AI for current public facts and automatic source URL citations.",
          "Use fine-tuning only when you need custom domain style/classification behavior across thousands of labeled examples."
        ],
        "examTip": "Live changing facts or verifiable citations required -> ALWAYS pick **Grounding / RAG** over Fine-Tuning.",
        "commonTrap": "Recommending fine-tuning to update product inventory or daily support knowledge base articles.",
        "quickCheck": {
          "question": "Which technique injects real-time company HR documents and provides verifiable source citations without retraining the model?",
          "answer": "Grounding / Retrieval-Augmented Generation (RAG) via Vertex AI Search or enterprise vector stores."
        }
      },
      {
        "id": "gal-07",
        "domain": "Business Strategies for a Successful Generative AI Solution",
        "title": "High-ROI Use Case Prioritization, SAIF & Responsible AI",
        "definition": "Successful enterprise GenAI adoption balances business value vs feasibility (quick wins before moonshots), defines measurable KPIs, enforces human-in-the-loop oversight, and follows Google's SAIF security framework.",
        "characteristics": [
          "Prioritize high-volume, high-value repeatable workflows (document search, ticket summarization, agent assist) with clear baseline ROI metrics.",
          "Apply **Google's Secure AI Framework (SAIF)** alongside Vertex AI safety filters to guard privacy, access controls, and adversarial risk.",
          "Mandate **Human-in-the-Loop (HITL)** review for high-stakes medical, hiring, legal, or financial decisions."
        ],
        "examTip": "Start executive AI roadmaps with **measurable, high-feasibility internal assistive wins + human review**, backed by **SAIF** governance.",
        "commonTrap": "Deploying unmonitored autonomous customer-facing actions before validating ROI metrics, privacy boundaries, and Responsible AI guardrails.",
        "quickCheck": {
          "question": "Which Google framework provides standardized end-to-end security controls for enterprise AI systems and training/grounding data?",
          "answer": "Google's Secure AI Framework (SAIF)."
        }
      },
      {
        "id": "gal-08",
        "domain": "Techniques to Improve Generative AI Model Output",
        "title": "Long-Context Gemini Windows vs Enterprise RAG Tradeoffs",
        "definition": "Understand when large 1M–2M token context windows shine (synthesizing a single codebase, hour-long video, or entire contract packet) vs when RAG/Vertex AI Search is superior (dynamic multi-million doc corpora).",
        "characteristics": [
          "Use **long context + Context Caching** when analyzing bounded fixed artifacts repeatedly (code repos, financial filings, video streams).",
          "Use **RAG / Vertex AI Search** when corpus size exceeds millions of documents or permissions/updates change hourly.",
          "Safety settings (hate, harassment, sexually explicit, dangerous thresholds) calibrate risk tolerance separately from factuality."
        ],
        "examTip": "Analyzing one 300-page PDF merger packet repeatedly -> **Long-Context + Context Caching**; querying 2 million live HR tickets -> **Vertex AI Search RAG**.",
        "commonTrap": "Assuming giant context windows eliminate the need for permission-trimmed RAG search across large live repositories.",
        "quickCheck": {
          "question": "When is Vertex AI Search / RAG preferred over passing all company files into a single long-context prompt?",
          "answer": "When searching across thousands/millions of fast-changing documents requiring per-user ACL filtering and source citations."
        }
      },
      {
        "id": "gal-09",
        "domain": "Business Strategies for a Successful Generative AI Solution",
        "title": "Data Quality, Bias Mitigation & Adoption Change Management",
        "definition": "Enterprise GenAI ROI fails without clean, deduplicated, access-governed data and active user enablement—align training data hygiene, privacy redaction, and team adoption KPIs early.",
        "characteristics": [
          "Audit training and RAG knowledge bases for stale, contradictory, or biased source documents ('garbage in, garbage out').",
          "Enforce Cloud DLP / Sensitive Data Protection to mask PII before feeding support logs into GenAI analytics workflows.",
          "Measure concrete business metrics (handle-time reduction, CSAT, developer PR velocity) plus human adoption feedback loops."
        ],
        "examTip": "Conflicting outdated PDFs inside a knowledge base break RAG accuracy even with the best model—fix **data curation & lifecycle ownership** first.",
        "commonTrap": "Focusing 100% of executive budget on model choice while ignoring source document hygiene, PII governance, and staff training.",
        "quickCheck": {
          "question": "What happens when a Grounded RAG application indexes three outdated versions of the same HR policy alongside today's policy?",
          "answer": "Retrieval pulls stale conflicting chunks—fixing source data curation and versioning is required for reliable answers."
        }
      }
    ]
  },
  {
    "id": "sf-app-builder",
    "code": "SF-APP",
    "title": "Salesforce Certified Platform App Builder",
    "provider": "Salesforce",
    "topics": [
      {
        "id": "sfapp-01",
        "domain": "Data Modeling and Management",
        "title": "Master-Detail vs. Lookup Relationships & Roll-Up Summaries",
        "definition": "Master-Detail tightly couples child records to a parent (cascade delete, inherited sharing, required parent, Roll-Up Summary support), whereas Lookup loosely links records with independent ownership and sharing.",
        "characteristics": [
          "Roll-Up Summary fields (COUNT, SUM, MIN, MAX) only work on the master side of a Master-Detail relationship.",
          "An object can have up to 2 Master-Detail relationships and up to 40 total relationship fields.",
          "Convert Lookup to Master-Detail only after ensuring every existing child record has a populated parent value."
        ],
        "examTip": "Need Roll-Up Summary or cascade delete? Choose Master-Detail. Need independent sharing or optional parent? Choose Lookup.",
        "commonTrap": "Trying to create a Roll-Up Summary field on a Lookup relationship without using Flow or Apex.",
        "quickCheck": {
          "question": "An app builder needs to display the total value of all Expense__c records on the parent Project__c record declaratively. Which relationship is required?",
          "answer": "A Master-Detail relationship from Expense__c (detail) to Project__c (master), enabling a native SUM Roll-Up Summary field."
        }
      },
      {
        "id": "sfapp-02",
        "domain": "Business Logic and Process Automation",
        "title": "Record-Triggered Flows: Before-Save vs. After-Save",
        "definition": "Before-Save (Fast Field Updates) flows execute prior to database commit for ultra-fast same-record updates, while After-Save (Actions and Related Records) flows run post-commit for cross-object updates, emails, and callouts.",
        "characteristics": [
          "Use Before-Save flows to update fields on the triggering record—10x faster and uses zero extra DML.",
          "Use After-Save flows when creating/updating related records, sending emails, or calling invocable Apex.",
          "Use Validation Rules to enforce data quality before any save completes."
        ],
        "examTip": "Same-record field defaults or derivations = Before-Save Flow. Related record updates = After-Save Flow.",
        "commonTrap": "Using an After-Save Flow to update a field on the triggering record itself, causing unnecessary DML and recursion risk.",
        "quickCheck": {
          "question": "When a Case is created with Priority = High, an app builder must auto-populate a custom SLA_Hours__c field on that same Case. Which Flow type is best?",
          "answer": "A Before-Save (Fast Field Updates) Record-Triggered Flow on Case."
        }
      },
      {
        "id": "sfapp-03",
        "domain": "User Interface",
        "title": "Dynamic Forms, Lightning Pages & App Deployment",
        "definition": "Lightning App Builder lets builders customize Record, Home, and App pages using Dynamic Forms (field-level visibility rules) and deploy metadata cleanly via Change Sets or Sandboxes.",
        "characteristics": [
          "Dynamic Forms migrate fields/sections from Page Layouts onto the Lightning Page so fields can be conditionally shown/hidden.",
          "Full Sandboxes mirror production data + metadata for UAT; Developer/Developer Pro Sandboxes are for building and unit testing.",
          "Outbound Change Sets require an authorized Deployment Connection in the target org."
        ],
        "examTip": "Conditional field visibility on Lightning Record Pages without multiple Record Types = Dynamic Forms.",
        "commonTrap": "Creating multiple Record Types and Page Layouts just to hide one field based on a picklist value.",
        "quickCheck": {
          "question": "An app builder wants to show a 'Discount Reason' field only when Discount__c > 15% on a Lightning Record Page. What is the cleanest declarative solution?",
          "answer": "Enable Dynamic Forms on the Lightning Record Page and add a component visibility filter (Discount__c > 15) on the field."
        }
      },
      {
        "id": "sfapp-04",
        "domain": "Salesforce Fundamentals",
        "title": "AppExchange, Record Types, Business Processes & Schema Builder",
        "definition": "AppExchange provides managed/unmanaged packages for rapid capability extension, while Record Types + Business Processes (Sales, Support, Lead, Solution) tailor picklist values and Page Layouts per persona.",
        "characteristics": [
          "Managed Packages hide IP/code and allow upgrades from the publisher; Unmanaged Packages transfer editable source code with no upgrade path.",
          "Schema Builder visually creates custom objects, fields, and relationships, though fields created there still need Field-Level Security (FLS) and Page Layout placement.",
          "Always create the Business Process (e.g., Support Process) BEFORE creating the Record Type on Case, Lead, Opportunity, or Solution."
        ],
        "examTip": "Need different picklist values and Page Layouts for two teams on the same object? Use Record Types (plus a Business Process for standard process objects).",
        "commonTrap": "Forgetting that fields created in Schema Builder are hidden from all Profiles by default until FLS is granted.",
        "quickCheck": {
          "question": "An app builder creates a custom field in Schema Builder, but users report they cannot see it on the Page Layout or in Reports. Why?",
          "answer": "Schema Builder does not automatically grant Field-Level Security (FLS) or add the field to Page Layouts."
        }
      }
    ]
  },
  {
    "id": "sf-pd1",
    "code": "SF-PD1",
    "title": "Salesforce Certified Platform Developer I",
    "provider": "Salesforce",
    "topics": [
      {
        "id": "sfpd1-01",
        "domain": "Process Automation and Logic",
        "title": "Apex Trigger Bulkification & Governor Limits",
        "definition": "Salesforce enforces strict multi-tenant Governor Limits per transaction (100 SOQL queries, 150 DML statements, 10s CPU time), requiring triggers to process collections (List, Set, Map) rather than single records.",
        "characteristics": [
          "Never place SOQL queries or DML statements inside a `for` loop.",
          "Collect IDs in a `Set<Id>`, query once into a `Map<Id, SObject>`, and perform a single bulk DML operation outside the loop.",
          "Use `before insert` / `before update` to modify `Trigger.new` without extra DML; use `after` triggers to access generated IDs or update related objects."
        ],
        "examTip": "If you see SOQL or DML inside a `for` loop in an exam snippet, it will hit Governor Limits on bulk data loads (200 records per batch).",
        "commonTrap": "Testing a trigger with only 1 record in the UI and missing bulkification failures during Data Loader imports.",
        "quickCheck": {
          "question": "A trigger queries related Contacts inside a `for (Account a : Trigger.new)` loop. What happens when 200 Accounts are inserted via Data Loader?",
          "answer": "It throws a `System.LimitException: Too many SOQL queries: 101` because the 100-SOQL limit is exceeded."
        }
      },
      {
        "id": "sfpd1-02",
        "domain": "User Interface",
        "title": "Lightning Web Components (LWC): @wire, Imperative Apex & Events",
        "definition": "LWC uses standard Web Components with reactive decorators (`@api`, `@wire`, `@track`) to bind data to Apex and communicate across components via CustomEvents and Lightning Message Service (LMS).",
        "characteristics": [
          "`@wire` automatically provisions data from cacheable Apex (`@AuraEnabled(cacheable=true)`) and refreshes reactively.",
          "Use imperative Apex calls (Promise-based) for DML operations or actions triggered by button clicks.",
          "Child-to-parent communication uses `dispatchEvent(new CustomEvent(...))`; unrelated components use Lightning Message Service (LMS)."
        ],
        "examTip": "`@wire` requires `@AuraEnabled(cacheable=true)` on the Apex method; DML methods cannot be `cacheable=true` and must be called imperatively.",
        "commonTrap": "Trying to call a DML-performing Apex method using `@wire`.",
        "quickCheck": {
          "question": "An LWC needs to insert a new Task when a user clicks a 'Create Follow-Up' button. How should the Apex method be invoked?",
          "answer": "Call the `@AuraEnabled` Apex method imperatively in the button's click handler (not via `@wire`)."
        }
      },
      {
        "id": "sfpd1-03",
        "domain": "Testing, Debugging, and Deployment",
        "title": "Apex Unit Testing, Test.startTest() & Mocking",
        "definition": "Deploying Apex to production requires at least 75% overall code coverage and every trigger to have >0% coverage, using isolated test data (`@testSetup`) and `Test.startTest()`/`Test.stopTest()`.",
        "characteristics": [
          "`Test.startTest()` resets Governor Limits for the block under test; `Test.stopTest()` forces asynchronous methods (`@future`, Queueable, Batch) to execute synchronously.",
          "Always use `System.assertEquals()` / `Assert.areEqual()` to verify behavior, not just code coverage.",
          "Use `Test.setMock(HttpCalloutMock.class, ...)` to test HTTP callouts without hitting external endpoints."
        ],
        "examTip": "Need to test async Apex (`@future` or Queueable) in a unit test? Wrap the call in `Test.startTest()` and `Test.stopTest()` before asserting.",
        "commonTrap": "Using `SeeAllData=true` instead of creating isolated test records in `@testSetup`.",
        "quickCheck": {
          "question": "A developer's unit test calls a `@future` method and immediately asserts the updated record, but the assertion fails. Why?",
          "answer": "The `@future` call was not wrapped in `Test.startTest()` and `Test.stopTest()`, so it did not execute before the assertion."
        }
      },
      {
        "id": "sfpd1-04",
        "domain": "Developer Fundamentals",
        "title": "SOQL vs. SOSL, Sharing Keywords & Asynchronous Apex",
        "definition": "SOQL queries a single object and its related parent/child records, whereas SOSL performs full-text search across multiple objects; `with sharing` enforces the running user's record-level sharing rules.",
        "characteristics": [
          "Use `with sharing` on Apex classes to respect OWD, Role Hierarchy, and Sharing Rules; `inherited sharing` adopts the caller's sharing context.",
          "Use `Database.insert(list, false)` for partial success (AllOrNone = false) and inspect `Database.SaveResult` errors.",
          "Choose Queueable Apex over `@future` when you need job chaining, non-primitive parameters (SObjects), or an `AsyncApexJob` ID."
        ],
        "examTip": "Searching a keyword across Accounts, Contacts, and Leads at once? Use SOSL (`FIND {term} IN ALL FIELDS RETURNING ...`).",
        "commonTrap": "Assuming Apex classes enforce sharing rules by default—without `with sharing`, Apex runs in system context (`without sharing`).",
        "quickCheck": {
          "question": "A batch job needs to chain a second asynchronous job after completion and pass a List of custom SObjects. Which async Apex feature should be used?",
          "answer": "Queueable Apex (`System.enqueueJob`), because it supports SObject parameters and job chaining."
        }
      }
    ]
  },
  {
    "id": "sf-sales-cloud",
    "code": "SF-SALES",
    "title": "Salesforce Certified Sales Cloud Consultant",
    "provider": "Salesforce",
    "topics": [
      {
        "id": "sfsales-01",
        "domain": "Lead Management",
        "title": "Lead Conversion, Mapping & Territory Management",
        "definition": "Sales Cloud manages top-of-funnel prospects as Leads, converting qualified Leads into Account, Contact, and optionally Opportunity records while preserving custom field mappings.",
        "characteristics": [
          "Lead Conversion creates an Account, Contact, and (optionally) Opportunity; custom Lead fields must be explicitly mapped to target fields.",
          "Enterprise Territory Management (ETM) models complex sales territories independent of the Role Hierarchy.",
          "Use Lead Assignment Rules and Queues to route inbound web-to-lead prospects automatically."
        ],
        "examTip": "When sales reps belong to multiple regions or product lines that don't match the reporting hierarchy, use Enterprise Territory Management.",
        "commonTrap": "Trying to use Role Hierarchy to model matrixed geographic + product-line territories.",
        "quickCheck": {
          "question": "A company has reps assigned to overlapping industry and regional territories that differ from their manager hierarchy. Which feature should be implemented?",
          "answer": "Enterprise Territory Management (ETM)."
        }
      },
      {
        "id": "sfsales-02",
        "domain": "Opportunity Management",
        "title": "Collaborative Forecasting, Opportunity Teams & Splits",
        "definition": "Collaborative Forecasting aggregates Opportunity amounts or quantities by Forecast Category (Pipeline, Best Case, Commit, Closed), while Opportunity Splits credit multiple reps on shared deals.",
        "characteristics": [
          "Enable Opportunity Teams + Opportunity Splits when multiple reps collaborate and share revenue/overlay credit.",
          "Products, Price Books, and Opportunity Schedules (Revenue/Quantity) track multi-year or installment-based deals.",
          "Path and Sales Processes guide reps through Stage-specific key fields and coaching."
        ],
        "examTip": "Revenue Splits must total 100% across team members; Overlay Splits can exceed 100% for supporting specialists.",
        "commonTrap": "Using Opportunity Teams alone when management needs quota credit split reporting.",
        "quickCheck": {
          "question": "Two account executives share a $200k deal 60/40 toward their quotas, and a Solutions Engineer gets 100% overlay credit. Which feature supports this?",
          "answer": "Opportunity Splits with both Revenue Splits (60/40) and Overlay Splits (100%)."
        }
      },
      {
        "id": "sfsales-03",
        "domain": "Application of Product Knowledge",
        "title": "Products, Price Books, Quotes & Account/Contact Relationships",
        "definition": "Sales Cloud models what you sell using Products and Price Books, generates customer-facing Quotes synced to Opportunities, and links Contacts to multiple Accounts via Account Contact Relationships.",
        "characteristics": [
          "Every Product must have a Standard Price Book entry before it can be added to any Custom Price Book.",
          "Syncing a Quote with an Opportunity keeps Quote Line Items and Opportunity Products automatically aligned.",
          "Enable Contacts to Multiple Accounts so a single Contact can be linked to one primary Account and multiple indirect Accounts."
        ],
        "examTip": "A single Opportunity can only use ONE Price Book at a time, and only ONE Quote can be synced to an Opportunity at a time.",
        "commonTrap": "Creating duplicate Contact records when a person sits on the board of multiple customer Accounts.",
        "quickCheck": {
          "question": "A consultant tries to add a Product to a Regional Custom Price Book, but the system blocks it. What is the prerequisite?",
          "answer": "The Product must first have an active Price Book Entry in the Standard Price Book."
        }
      }
    ]
  },
  {
    "id": "sf-service-cloud",
    "code": "SF-SERVICE",
    "title": "Salesforce Certified Service Cloud Consultant",
    "provider": "Salesforce",
    "topics": [
      {
        "id": "sfsvc-01",
        "domain": "Case Management",
        "title": "Omni-Channel Routing, Entitlements & Milestones",
        "definition": "Service Cloud automates support intake via Email-to-Case/Web-to-Case, routes work to available agents with Omni-Channel, and enforces SLAs using Entitlements and Milestones.",
        "characteristics": [
          "Omni-Channel routes Cases, Chats, and Messaging sessions based on Agent Capacity, Presence Status, and Skills-Based or Queue-Based routing.",
          "Entitlement Processes define time-bound Milestones (e.g., First Response within 2 hours) with Warning and Violation actions.",
          "Case Assignment Rules run on creation/edit; Escalation Rules trigger when Cases remain unresolved past a threshold."
        ],
        "examTip": "Need skill-specific routing (e.g., Spanish + Billing) in real time? Use Omni-Channel Skills-Based Routing.",
        "commonTrap": "Confusing Case Escalation Rules (time-based reassignment/notification) with Entitlement Milestones (contractual SLA tracking).",
        "quickCheck": {
          "question": "A support center must guarantee a 1-hour initial response for Platinum customers and track SLA compliance on every Case. What should be configured?",
          "answer": "Entitlements and an Entitlement Process with a First Response Milestone."
        }
      },
      {
        "id": "sfsvc-02",
        "domain": "Knowledge Management",
        "title": "Salesforce Knowledge, Data Categories & Service Console",
        "definition": "Salesforce Knowledge provides a structured repository of articles categorized by Data Categories and Record Types, surfaced directly inside the Lightning Service Console.",
        "characteristics": [
          "Data Categories organize Knowledge articles hierarchically and control visibility across internal agents, Experience Cloud, and public portals.",
          "Knowledge Users require the Knowledge User feature license to author, publish, and manage articles.",
          "Macros and Quick Text inside the Service Console automate repetitive agent responses and field updates."
        ],
        "examTip": "To restrict which customer segments see specific Knowledge articles, combine Data Categories with Visibility settings on Profiles/Permission Sets.",
        "commonTrap": "Forgetting that Knowledge authors need the 'Knowledge User' checkbox enabled on their User record.",
        "quickCheck": {
          "question": "Support agents can read Knowledge articles in the Service Console, but cannot create or publish new ones. What is the most likely missing configuration?",
          "answer": "The 'Knowledge User' feature license checkbox is not enabled on the agents' User records (or Create/Publish permissions are missing)."
        }
      },
      {
        "id": "sfsvc-03",
        "domain": "Interaction Channels",
        "title": "Digital Engagement, Web-to-Case, Email-to-Case & Contact Center Analytics",
        "definition": "Service Cloud unifies voice, email, web, chat, and messaging channels into the Service Console while tracking KPIs like First Contact Resolution (FCR), Average Handle Time (AHT), and CSAT.",
        "characteristics": [
          "On-Demand Email-to-Case runs in the cloud (no local agent) and handles attachments up to 25 MB.",
          "Web-to-Case supports up to 5,000 Cases per day and can use reCAPTCHA to block spam.",
          "Case History Reports and Omni-Channel Supervisor provide real-time visibility into queue backlogs, agent capacity, and SLA adherence."
        ],
        "examTip": "Need to route SMS, WhatsApp, or Facebook Messenger directly into the Service Console? Use Digital Engagement (Messaging) with Omni-Channel.",
        "commonTrap": "Using Web-to-Case when daily volume exceeds 5,000 cases/day instead of the REST API or Experience Cloud.",
        "quickCheck": {
          "question": "A contact center receives 12,000 web support submissions daily. Why will Web-to-Case fail?",
          "answer": "Web-to-Case has a hard limit of 5,000 Cases per 24-hour period; use Experience Cloud or the Salesforce REST API instead."
        }
      }
    ]
  },
  {
    "id": "sf-data-cloud",
    "code": "SF-DATA",
    "title": "Salesforce Certified Data Cloud Consultant",
    "provider": "Salesforce",
    "topics": [
      {
        "id": "sfdata-01",
        "domain": "Data Ingestion and Modeling",
        "title": "Data Streams, DLOs, DMOs & Customer 360 Data Model",
        "definition": "Data Cloud ingests raw data via Data Streams into Data Lake Objects (DLOs) and maps them to standardized Data Model Objects (DMOs) in the Customer 360 Data Model.",
        "characteristics": [
          "Data Streams connect to Salesforce CRM, B2C Commerce, Marketing Cloud, S3, Snowflake, and Web/Mobile SDKs.",
          "Every Data Stream maps a DLO to one or more DMOs (e.g., Individual, Contact Point Email, Sales Order).",
          "Formula Fields on DLOs transform incoming data at ingestion before mapping to DMOs."
        ],
        "examTip": "Always map to standard Customer 360 DMOs (like `Individual` and `Contact Point Email`) so Identity Resolution and standard Calculated Insights work out of the box.",
        "commonTrap": "Creating custom DMOs for standard customer profile attributes, breaking Identity Resolution rulesets.",
        "quickCheck": {
          "question": "A consultant ingests a CSV of customer emails from AWS S3 into a DLO. What must be done next before Identity Resolution can match those emails?",
          "answer": "Map the DLO fields to the standard `Individual` and `Contact Point Email` DMOs."
        }
      },
      {
        "id": "sfdata-02",
        "domain": "Identity Resolution",
        "title": "Identity Resolution Rulesets, Match & Reconciliation Rules",
        "definition": "Identity Resolution unifies fragmented customer records across systems into a single Unified Individual profile using Match Rules and Reconciliation Rules.",
        "characteristics": [
          "Match Rules define how records are linked (e.g., Exact Email, Fuzzy Name + Exact Address, Party Identifier).",
          "Reconciliation Rules determine which source value wins when conflicting values exist (Most Frequent, Last Updated, Source Priority).",
          "Output creates Unified Individual, Unified Contact Point, and Unified Link DMOs."
        ],
        "examTip": "Match Rules = *which* records belong together. Reconciliation Rules = *which* field value wins on the Unified Profile.",
        "commonTrap": "Expecting Identity Resolution to overwrite the original source DMO records instead of creating Unified DMOs.",
        "quickCheck": {
          "question": "A customer has different phone numbers in CRM and ERP, and the business wants the CRM phone number to always take precedence on the Unified Profile. Which rule controls this?",
          "answer": "A Source Priority Reconciliation Rule prioritizing CRM over ERP."
        }
      },
      {
        "id": "sfdata-03",
        "domain": "Segmentation and Insights",
        "title": "Calculated Insights, Segments, Activations & Data Spaces",
        "definition": "Data Cloud computes multidimensional metrics via Calculated Insights, builds dynamic audience Segments, and pushes them to downstream Activation Targets—all isolated by Data Spaces.",
        "characteristics": [
          "Calculated Insights (SQL-based) compute metrics like Lifetime Value (LTV) or 30-day purchase count; Streaming Insights process real-time events.",
          "Segments filter on Unified Individual and related DMOs/Insights, then publish to Activation Targets (Marketing Cloud, S3, Meta, Google).",
          "Data Spaces logically segregate data, metadata, and processes by brand, region, or business unit within a single Data Cloud org."
        ],
        "examTip": "Need to separate European GDPR data from US data in one Data Cloud org? Use Data Spaces.",
        "commonTrap": "Trying to use a standard Segment filter to compute complex multi-table aggregations instead of creating a Calculated Insight first.",
        "quickCheck": {
          "question": "A global enterprise must keep EMEA and AMER customer data strictly separated for compliance within one Data Cloud instance. Which feature provides this?",
          "answer": "Data Spaces."
        }
      }
    ]
  },
  {
    "id": "clf-c02",
    "code": "CLF-C02",
    "title": "AWS Certified Cloud Practitioner",
    "provider": "AWS",
    "topics": [
      {
        "id": "clf-01",
        "domain": "Security and Compliance",
        "title": "AWS Shared Responsibility Model & Core Security Services",
        "definition": "AWS secures the cloud (physical hardware, hypervisor, global infrastructure), while the customer secures what is IN the cloud (IAM, OS patching on EC2, security groups, and data encryption).",
        "characteristics": [
          "Managed services like S3, RDS, and Lambda shift OS/platform patching to AWS, leaving data & IAM with the customer.",
          "AWS Shield Standard protects against DDoS automatically; AWS WAF filters Layer 7 HTTP/HTTPS traffic.",
          "AWS Artifact provides on-demand compliance reports (SOC 2, ISO 27001, PCI-DSS)."
        ],
        "examTip": "Customer = 'Security IN the cloud' (IAM, S3 bucket policies, EC2 OS). AWS = 'Security OF the cloud' (data centers, physical hosts).",
        "commonTrap": "Assuming AWS patches the guest OS on customer-managed Amazon EC2 instances.",
        "quickCheck": {
          "question": "Which service provides on-demand access to AWS SOC 2 and ISO compliance reports?",
          "answer": "AWS Artifact."
        }
      },
      {
        "id": "clf-02",
        "domain": "Billing, Pricing, and Support",
        "title": "AWS Pricing Models, Cost Explorer & Support Plans",
        "definition": "AWS offers On-Demand, Savings Plans, Reserved Instances, and Spot Instances, alongside Cost Explorer, AWS Budgets, and tiered Support Plans (Basic, Developer, Business, Enterprise).",
        "characteristics": [
          "Spot Instances offer up to 90% savings for fault-tolerant, interruptible workloads.",
          "Business Support is the lowest tier with 24/7 phone/chat access and full Trusted Advisor checks; Enterprise adds a Technical Account Manager (TAM).",
          "AWS Budgets alerts you when spend exceeds thresholds; Cost Explorer visualizes historical & forecasted spend."
        ],
        "examTip": "Need a dedicated Technical Account Manager (TAM)? Only Enterprise Support includes a TAM.",
        "commonTrap": "Confusing AWS Budgets (proactive alerts) with Cost Explorer (retrospective/forecasting visualization).",
        "quickCheck": {
          "question": "A startup needs 24/7 access to Cloud Support Engineers and full AWS Trusted Advisor checks at the lowest cost. Which Support Plan should they choose?",
          "answer": "AWS Business Support."
        }
      }
    ]
  },
  {
    "id": "dop-c02",
    "code": "DOP-C02",
    "title": "AWS Certified DevOps Engineer – Professional",
    "provider": "AWS",
    "topics": [
      {
        "id": "dop-01",
        "domain": "SDLC Automation",
        "title": "CodePipeline, CodeBuild & Zero-Downtime Deployment Strategies",
        "definition": "AWS CodePipeline orchestrates source, build (CodeBuild), and deployment (CodeDeploy / CloudFormation) stages using Blue/Green, Canary, or Rolling strategies.",
        "characteristics": [
          "Blue/Green deployments shift traffic via ALB/Route 53 for instant rollback with zero downtime.",
          "CodeDeploy `appspec.yml` hooks (`BeforeInstall`, `AfterInstall`, `ValidateService`) control EC2/ECS/Lambda lifecycle.",
          "Use Cross-Account IAM Roles and KMS-encrypted S3 artifact buckets for multi-account pipelines."
        ],
        "examTip": "Need instant rollback and zero downtime for stateful/critical releases? Choose Blue/Green.",
        "commonTrap": "Using In-Place rolling updates when the requirement demands instant traffic-shift rollback.",
        "quickCheck": {
          "question": "A CodeDeploy ECS deployment must test the new task set on a test listener before shifting production traffic. Which deployment type supports this?",
          "answer": "Blue/Green deployment with ALB test and production listeners."
        }
      },
      {
        "id": "dop-02",
        "domain": "Configuration Management and IaC",
        "title": "CloudFormation StackSets, Drift Detection & Parameter Store",
        "definition": "AWS CloudFormation provisions infrastructure as code across accounts/regions via StackSets, detects manual console changes via Drift Detection, and injects secrets via Secrets Manager / SSM Parameter Store.",
        "characteristics": [
          "Use `DeletionPolicy: Retain` on RDS/S3 resources to prevent accidental data loss on stack deletion.",
          "CloudFormation StackSets deploy stacks across multiple AWS accounts and Regions from a single template.",
          "SSM Parameter Store (SecureString) and Secrets Manager (auto-rotation) keep credentials out of templates."
        ],
        "examTip": "Multi-account, multi-region IaC rollout = CloudFormation StackSets.",
        "commonTrap": "Hardcoding database passwords in CloudFormation `Parameters` without `NoEcho: true` or dynamic references (`{{resolve:secretsmanager:...}}`).",
        "quickCheck": {
          "question": "An engineer suspects someone manually modified a Security Group created by CloudFormation. How do you verify?",
          "answer": "Run CloudFormation Drift Detection on the stack."
        }
      }
    ]
  },
  {
    "id": "az-400",
    "code": "AZ-400",
    "title": "Microsoft Certified: DevOps Engineer Expert",
    "provider": "Microsoft Azure",
    "topics": [
      {
        "id": "az400-01",
        "domain": "Design and Implement Build and Release Pipelines",
        "title": "Azure Pipelines YAML, Environments & Deployment Gates",
        "definition": "Azure Pipelines uses multi-stage YAML pipelines with Environments, Approvals, and automated Gates (Azure Monitor alerts, REST APIs, Security Scans) to govern production releases.",
        "characteristics": [
          "Self-hosted agents are required for private VNet access, custom software, or large build caches.",
          "Pipeline Caching speeds up NuGet/npm/Maven restores; Artifacts pass build outputs between stages.",
          "Use Service Connections with Workload Identity Federation (OIDC) instead of long-lived client secrets."
        ],
        "examTip": "Need passwordless authentication from Azure Pipelines or GitHub Actions to Azure? Use Workload Identity Federation (OIDC).",
        "commonTrap": "Using Microsoft-hosted agents to deploy directly to a private AKS cluster with no public endpoint.",
        "quickCheck": {
          "question": "A YAML pipeline must pause before deploying to Production until an Azure Monitor alert query returns zero active Sev-1 incidents. What should you configure?",
          "answer": "An Environment Check / Gate (Query Azure Monitor alerts) on the Production environment."
        }
      },
      {
        "id": "az400-02",
        "domain": "Design and Implement a Source Control Strategy",
        "title": "Git Branching, Branch Policies & GitHub Advanced Security",
        "definition": "Enterprise source control enforces code quality via Branch Policies (minimum reviewers, build validation, linked work items) and secret/dependency scanning.",
        "characteristics": [
          "Trunk-Based Development uses short-lived feature branches + feature flags for continuous integration.",
          "Squash merge keeps `main` history linear; rebase replays commits cleanly.",
          "Enable Push Protection / Secret Scanning to block credentials before they hit the remote repo."
        ],
        "examTip": "Require a passing PR build before merging to `main`? Configure a Build Validation branch policy.",
        "commonTrap": "Relying on manual code reviews alone without automated Build Validation and Secret Scanning.",
        "quickCheck": {
          "question": "A team wants every Pull Request into `main` to automatically run unit tests and block merging if tests fail. What should be enabled?",
          "answer": "A Build Validation policy on the `main` branch."
        }
      }
    ]
  },
  {
    "id": "gcp-devops",
    "code": "GCP-DEVOPS",
    "title": "Google Cloud Professional Cloud DevOps Engineer",
    "provider": "Google Cloud",
    "topics": [
      {
        "id": "gcpdev-01",
        "domain": "Applying Site Reliability Engineering Practices",
        "title": "SLIs, SLOs, Error Budgets & Burn-Rate Alerts",
        "definition": "Google SRE quantifies reliability using Service Level Indicators (SLIs), Service Level Objectives (SLOs), and Error Budgets (100% − SLO) to balance feature velocity against stability.",
        "characteristics": [
          "When Error Budget is exhausted, freeze non-essential feature releases and focus on reliability.",
          "Multi-window, multi-burn-rate alerts catch fast outages without paging on brief blips.",
          "Blameless postmortems focus on systemic fixes, action items, and preventing recurrence."
        ],
        "examTip": "Error Budget = `100% - SLO`. If SLO is 99.9% over 30 days, your Error Budget is 0.1% (~43.2 minutes).",
        "commonTrap": "Setting an SLO of 100%—leaving zero room for deployments, maintenance, or experimentation.",
        "quickCheck": {
          "question": "A service's 30-day Error Budget is completely exhausted after a bad release. What does SRE practice prescribe?",
          "answer": "Halt non-critical feature releases and prioritize reliability/stabilization work until the budget recovers."
        }
      },
      {
        "id": "gcpdev-02",
        "domain": "Building and Implementing CI/CD Pipelines",
        "title": "Cloud Build, Artifact Registry, Binary Authorization & Cloud Deploy",
        "definition": "GCP secures software delivery using Cloud Build for CI, Artifact Registry for vulnerability scanning, Binary Authorization for cryptographic attestation, and Cloud Deploy for GKE/Cloud Run progressive delivery.",
        "characteristics": [
          "Binary Authorization blocks unsigned or unverified container images from running on GKE.",
          "Cloud Deploy promotes immutable releases across dev → staging → prod with Canary or Rollout verification.",
          "Use Cloud Build private pools to access resources inside a private VPC."
        ],
        "examTip": "Need to ensure only images that passed vulnerability scanning and CI signing can deploy to GKE? Use Binary Authorization.",
        "commonTrap": "Using `:latest` image tags in production GKE manifests instead of immutable SHA256 digests.",
        "quickCheck": {
          "question": "Which GCP service enforces that only cryptographically signed container images can be deployed to a production GKE cluster?",
          "answer": "Binary Authorization."
        }
      }
    ]
  },
  {
    "id": "oci-foundations",
    "code": "OCI-FOUND",
    "title": "Oracle Cloud Infrastructure Foundations Associate",
    "provider": "Oracle",
    "topics": [
      {
        "id": "oci-01",
        "domain": "Core OCI Services (Compute, Storage, Networking)",
        "title": "OCI Regions, Availability Domains, Fault Domains & VCNs",
        "definition": "OCI organizes physical infrastructure into Regions, Availability Domains (ADs — isolated data centers), and Fault Domains (FDs — anti-affinity hardware groups inside an AD), connected via Virtual Cloud Networks (VCNs).",
        "characteristics": [
          "Each Availability Domain has 3 Fault Domains to protect against single-rack/power failures.",
          "VCNs use Internet Gateways (public), NAT Gateways (outbound-only private), and Service Gateways (private access to OCI services like Object Storage).",
          "OCI Object Storage offers Standard, Infrequent Access, and Archive tiers with Auto-Tiering."
        ],
        "examTip": "Private instances need to reach OCI Object Storage without traversing the public internet? Use a Service Gateway.",
        "commonTrap": "Confusing NAT Gateway (internet outbound for private subnets) with Service Gateway (private OCI backbone access).",
        "quickCheck": {
          "question": "How many Fault Domains exist within each OCI Availability Domain?",
          "answer": "Three (3) Fault Domains."
        }
      },
      {
        "id": "oci-02",
        "domain": "Security and Identity",
        "title": "OCI Compartments, IAM Policies & Cloud Guard",
        "definition": "OCI isolates and organizes resources logically using Compartments, governed by human-readable IAM Policies (`Allow group X to manage Y in compartment Z`).",
        "characteristics": [
          "Compartments are global, logical containers—resources in different regions can live in the same compartment.",
          "OCI IAM follows least privilege: access is denied by default unless explicitly granted by a Policy.",
          "OCI Cloud Guard continuously monitors configurations and detects security posture drift."
        ],
        "examTip": "Compartments can be nested up to 6 levels deep and span across all OCI Regions.",
        "commonTrap": "Assuming Compartments are tied to a single OCI Region.",
        "quickCheck": {
          "question": "A user belongs to a group with no IAM Policies attached. What access do they have to OCI resources?",
          "answer": "None—OCI IAM denies all access by default."
        }
      }
    ]
  },
  {
    "id": "pmi-cpmai",
    "code": "PMI-CPMAI",
    "title": "PMI Certified Professional in Managing AI (PMI-CPMAI)",
    "provider": "PMI",
    "topics": [
      {
        "id": "cpmai-01",
        "domain": "CPMAI Iterative AI Project Management",
        "title": "The 6-Phase CPMAI Methodology & Go/No-Go Gates",
        "definition": "CPMAI (Cognitive Project Management for AI) adapts CRISP-DM into an iterative, data-centric 6-phase lifecycle: Business Understanding, Data Understanding, Data Preparation, Model Development, Model Evaluation, and Model Operationalization.",
        "characteristics": [
          "Every phase includes explicit Go/No-Go checkpoints to fail fast if data is unavailable or ROI is unclear.",
          "AI projects are inherently probabilistic and iterative—unlike deterministic waterfall software projects.",
          "Phase I (Business Understanding) must define measurable success criteria and confirm AI is actually needed."
        ],
        "examTip": "If a stakeholder wants to jump straight to training a model before checking data quality/availability, CPMAI requires a Business & Data Understanding Go/No-Go gate first.",
        "commonTrap": "Treating AI delivery as a linear waterfall project with fixed upfront accuracy guarantees.",
        "quickCheck": {
          "question": "In CPMAI, what is the primary purpose of Go/No-Go gates between phases?",
          "answer": "To validate feasibility, data readiness, and business value early so teams can pivot or stop before wasting compute and budget."
        }
      },
      {
        "id": "cpmai-02",
        "domain": "Trustworthy AI, Ethics, Risk, and Compliance",
        "title": "Trustworthy AI: Bias, Explainability, Drift & Governance",
        "definition": "Managing AI in production requires continuous monitoring for data/concept drift, mitigating training data bias, ensuring explainability, and aligning with governance frameworks.",
        "characteristics": [
          "Data Drift = input feature distribution shifts; Concept Drift = relationship between inputs and target changes.",
          "Human-in-the-loop (HITL) oversight is essential for high-stakes decisions (healthcare, lending, hiring).",
          "Model cards, lineage tracking, and audit logs support regulatory compliance and reproducibility."
        ],
        "examTip": "A deployed model's accuracy degrades over months even though the code didn't change? Suspect Data Drift or Concept Drift and trigger retraining.",
        "commonTrap": "Assuming an AI model is 'done' once deployed to production without ongoing monitoring and retraining.",
        "quickCheck": {
          "question": "What is the difference between Data Drift and Concept Drift?",
          "answer": "Data Drift is a change in the distribution of input features; Concept Drift is a change in the underlying relationship between inputs and the target outcome."
        }
      }
    ]
  },
  {
    "id": "az-305",
    "code": "AZ-305",
    "title": "Microsoft Certified: Azure Solutions Architect Expert",
    "provider": "Microsoft Azure",
    "topics": [
      {
        "id": "az305-01",
        "domain": "Design Identity, Governance, and Monitoring Solutions",
        "title": "Azure Landing Zones, Management Groups & Azure Policy",
        "definition": "Enterprise Azure governance organizes subscriptions under hierarchical Management Groups, enforcing compliance guardrails with Azure Policy and role-based access via Entra ID.",
        "characteristics": [
          "Management Groups nest up to 6 levels deep; Policies and RBAC inherit downward to Subscriptions and Resource Groups.",
          "Use Entra ID Privileged Identity Management (PIM) for just-in-time (JIT) elevated admin access.",
          "Azure Monitor + Log Analytics Workspaces centralize telemetry across hybrid and multi-subscription workloads."
        ],
        "examTip": "Need to block deployment of unapproved VM SKUs or non-compliant regions across all subscriptions? Assign an Azure Policy at the Management Group level.",
        "commonTrap": "Using RBAC alone to restrict resource types or regions instead of Azure Policy.",
        "quickCheck": {
          "question": "An architect must prevent teams from creating Public IP addresses across 15 subscriptions. What is the cleanest solution?",
          "answer": "Assign a Deny Azure Policy at the parent Management Group."
        }
      }
    ]
  },
  {
    "id": "sap-c02",
    "code": "SAP-C02",
    "title": "AWS Certified Solutions Architect – Professional",
    "provider": "AWS",
    "topics": [
      {
        "id": "sap-01",
        "domain": "Design Solutions for Organizational Complexity",
        "title": "AWS Organizations, SCPs, Transit Gateway & RAM",
        "definition": "Multi-account AWS architectures use AWS Organizations with Service Control Policies (SCPs) for guardrails, Transit Gateway for hub-and-spoke networking, and AWS RAM to share subnets and Gateways.",
        "characteristics": [
          "SCPs define maximum available permissions (they never grant permissions) and do not affect the management account.",
          "Transit Gateway connects thousands of VPCs and Direct Connect / VPNs; use RAM to share TGW across accounts.",
          "AWS Control Tower automates multi-account Landing Zone setup with Guardrails."
        ],
        "examTip": "Need to share a single centralized NAT Gateway or Direct Connect Gateway across 50 accounts? Use Transit Gateway + AWS Resource Access Manager (RAM).",
        "commonTrap": "Assuming an SCP grants IAM permissions without an explicit Allow in the member account's IAM policy.",
        "quickCheck": {
          "question": "A company wants to share a centralized inspection VPC's Transit Gateway across all accounts in AWS Organizations. Which service shares the TGW?",
          "answer": "AWS Resource Access Manager (RAM)."
        }
      }
    ]
  },
  {
    "id": "gcp-pca",
    "code": "GCP-PCA",
    "title": "Google Cloud Professional Cloud Architect",
    "provider": "Google Cloud",
    "topics": [
      {
        "id": "gcppca-01",
        "domain": "Designing and Planning a Cloud Solution Architecture",
        "title": "Shared VPC, VPC Service Controls & Compute Selection",
        "definition": "GCP enterprise architectures centralize networking with Shared VPC, prevent data exfiltration with VPC Service Controls, and match compute to GKE, Cloud Run, or Compute Engine.",
        "characteristics": [
          "Shared VPC lets a Host Project manage subnets/firewalls while Service Projects deploy workloads into them.",
          "VPC Service Controls create a security perimeter around Cloud Storage and BigQuery to block unauthorized data exfiltration.",
          "Choose Cloud Run for stateless containers with scale-to-zero; GKE Autopilot for Kubernetes orchestration."
        ],
        "examTip": "Need to prevent a compromised VM or stolen credential from copying BigQuery/GCS data to an external GCP project? Use VPC Service Controls.",
        "commonTrap": "Relying only on IAM permissions when the requirement specifically asks to prevent data exfiltration across project boundaries.",
        "quickCheck": {
          "question": "Which GCP feature creates a service perimeter around BigQuery and Cloud Storage to block data exfiltration?",
          "answer": "VPC Service Controls."
        }
      }
    ]
  },
  {
    "id": "oci-genai",
    "code": "OCI-GENAI",
    "title": "Oracle Cloud Infrastructure Generative AI Professional",
    "provider": "Oracle",
    "topics": [
      {
        "id": "ocigenai-01",
        "domain": "Building RAG & LangChain Applications on OCI",
        "title": "OCI Generative AI Agents, Dedicated AI Clusters & Vector Search",
        "definition": "OCI Generative AI provides on-demand and Dedicated AI Clusters for Cohere/Llama models, paired with OCI Generative AI Agents (managed RAG) and Oracle Database 23ai AI Vector Search.",
        "characteristics": [
          "Dedicated AI Clusters provide isolated GPU capacity for fine-tuning (T-Few / LoRA) and predictable high-throughput inference.",
          "OCI Generative AI Agents connect to Object Storage, OCI OpenSearch, or Oracle Database 23ai for grounded RAG.",
          "LangChain integrates with OCI via `ChatOCIGenAI` and `OCIGenAIEmbeddings`."
        ],
        "examTip": "Need predictable throughput, data isolation, or custom fine-tuning on OCI GenAI? Use a Dedicated AI Cluster.",
        "commonTrap": "Using on-demand shared endpoints when the requirement specifies custom fine-tuning or dedicated GPU isolation.",
        "quickCheck": {
          "question": "Which OCI GenAI deployment option is required for fine-tuning a foundation model with T-Few?",
          "answer": "A Dedicated AI Cluster."
        }
      }
    ]
  },
  {
    "id": "pmp",
    "code": "PMP",
    "title": "PMI Project Management Professional (PMP)",
    "provider": "PMI",
    "topics": [
      {
        "id": "pmp-01",
        "domain": "People",
        "title": "Servant Leadership, Conflict Resolution & Stakeholder Engagement",
        "definition": "Modern PMP emphasizes servant leadership—removing impediments, coaching self-organizing teams, and resolving conflict collaboratively (Collaborate/Problem-Solve).",
        "characteristics": [
          "Always assess/analyze the situation and meet with the team member or stakeholder BEFORE escalating to sponsors or HR.",
          "Collaborate/Problem-Solve is the preferred win-win conflict resolution technique.",
          "Use a Stakeholder Engagement Assessment Matrix to move resistant/unaware stakeholders to supportive."
        ],
        "examTip": "On PMP situational questions, never immediately fire someone, escalate to the sponsor, or ignore a risk—analyze, collaborate, and coach first.",
        "commonTrap": "Choosing 'Escalate to the project sponsor' as the first response to a team conflict.",
        "quickCheck": {
          "question": "Two senior developers disagree on an architecture approach, delaying a sprint. What should the project manager do first?",
          "answer": "Facilitate a collaborative problem-solving session with both developers to evaluate options objectively."
        }
      }
    ]
  },
  {
    "id": "az-500",
    "code": "AZ-500",
    "title": "Microsoft Certified: Azure Security Engineer Associate",
    "provider": "Microsoft Azure",
    "topics": [
      {
        "id": "az500-01",
        "domain": "Manage Identity and Access",
        "title": "Entra ID Conditional Access, PIM & Key Vault",
        "definition": "Azure security centers on Zero Trust: Entra ID Conditional Access evaluates user/device/location signals, PIM enforces just-in-time admin roles, and Key Vault secures keys, secrets, and certificates.",
        "characteristics": [
          "Enable Soft Delete and Purge Protection on Azure Key Vault to prevent permanent secret/key loss.",
          "Use Private Endpoints for Key Vault and Storage Accounts to eliminate public internet exposure.",
          "Microsoft Defender for Cloud provides CSPM (Secure Score) and workload protection; Microsoft Sentinel provides cloud-native SIEM/SOAR."
        ],
        "examTip": "Need to detect and respond to cross-resource security incidents with automated playbooks? Use Microsoft Sentinel.",
        "commonTrap": "Confusing Defender for Cloud (CSPM/CWPP) with Microsoft Sentinel (SIEM/SOAR).",
        "quickCheck": {
          "question": "Which Azure Key Vault setting prevents an administrator from permanently deleting a key before its retention period expires?",
          "answer": "Purge Protection (alongside Soft Delete)."
        }
      }
    ]
  },
  {
    "id": "scs-c02",
    "code": "SCS-C02",
    "title": "AWS Certified Security – Specialty",
    "provider": "AWS",
    "topics": [
      {
        "id": "scs-01",
        "domain": "Data Protection",
        "title": "AWS KMS Key Policies, Grants & Cross-Account Encryption",
        "definition": "AWS KMS controls cryptographic key access via Key Policies (resource-based), IAM Policies, and Grants, requiring explicit Key Policy permission for cross-account decryption.",
        "characteristics": [
          "IAM policies alone CANNOT grant access to a KMS CMK unless the Key Policy explicitly delegates trust to the account (`arn:aws:iam::<acct>:root`).",
          "Use KMS Key Policies + `kms:ViaService` conditions to restrict key usage to specific services (e.g., S3 or EBS).",
          "Amazon GuardDuty detects threats via CloudTrail, VPC Flow Logs, and DNS logs; Security Hub aggregates findings."
        ],
        "examTip": "Cross-account S3 object decryption fails even with S3 bucket policy + IAM access? Check the KMS Key Policy in the source account.",
        "commonTrap": "Assuming an IAM policy in Account B grants access to a KMS key in Account A without updating Account A's KMS Key Policy.",
        "quickCheck": {
          "question": "Account B has full S3 read permissions to an encrypted bucket in Account A, but `GetObject` fails with AccessDenied. What is missing?",
          "answer": "Permission for Account B's IAM principal in Account A's KMS Key Policy (`kms:Decrypt`)."
        }
      }
    ]
  }
];

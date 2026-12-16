export const track = {
  "id": "ccdv-p",
  "slug": "ccdv-p",
  "code": "CCDV-P",
  "title": "Claude Certified Developer – Professional",
  "provider": "Anthropic",
  "interactiveItems": [
    {
      "id": "ccdv-p-cli-1",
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
      "relatedDomain": "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      "id": "ccdv-p-cli-2",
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
      "relatedDomain": "Advanced Agent Architecture and Orchestration"
    },
    {
      "id": "ccdv-p-cli-3",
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
      "relatedDomain": "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      "id": "ccdv-p-rule-1",
      "title": "Parallel Tool Calling & Deterministic Schema Enforcement",
      "category": "Architecture Rule",
      "codeSnippet": "When Claude emits multiple tool_use blocks in a single assistant turn, the client must execute them concurrently and return all corresponding tool_result blocks in a single subsequent user message.",
      "tokens": [
        {
          "fragment": "Production Integration, Reliability, and Knowledge Grounding",
          "label": "Parallel Tool Calling & Deterministic Schema Enforcement",
          "explanation": "Every tool_use_id in the assistant turn must have a matching tool_result block in the very next user message.",
          "examTrap": "Executing parallel write tools without idempotency keys, causing duplicate database rows on retry."
        }
      ],
      "relatedDomain": "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      "id": "ccdv-p-rule-2",
      "title": "Extended Thinking Budgets & Multi-Turn Signature Preservation",
      "category": "Architecture Rule",
      "codeSnippet": "Extended thinking allocates a dedicated thinking token budget before final answer generation, requiring opaque thinking blocks to be preserved unmodified across tool-use turns.",
      "tokens": [
        {
          "fragment": "Advanced Agent Architecture and Orchestration",
          "label": "Extended Thinking Budgets & Multi-Turn Signature Preservation",
          "explanation": "In multi-turn tool-use loops, pass the assistant turn’s thinking blocks (with cryptographic signatures) back intact.",
          "examTrap": "Dropping or altering signed Extended Thinking blocks across turns, triggering HTTP 400 errors."
        }
      ],
      "relatedDomain": "Advanced Agent Architecture and Orchestration"
    },
    {
      "id": "ccdv-p-rule-3",
      "title": "Idempotent Tool Execution, Jittered Retries & Citation Grounding",
      "category": "Architecture Rule",
      "codeSnippet": "Production Claude integrations attach idempotency keys to side-effecting tools, recover gracefully from HTTP 529 overloaded_error responses, and require verbatim chunk citations for RAG answers.",
      "tokens": [
        {
          "fragment": "Production Integration, Reliability, and Knowledge Grounding",
          "label": "Idempotent Tool Execution, Jittered Retries & Citation Grounding",
          "explanation": "Use exponential backoff with full jitter on HTTP 429 and 529 responses; never tight-loop synchronous retries.",
          "examTrap": "Retrying non-idempotent side-effect calls blindly without saga compensation or backoff jitter."
        }
      ],
      "relatedDomain": "Production Integration, Reliability, and Knowledge Grounding"
    },
    {
      "id": "ccdv-p-rule-4",
      "title": "OpenTelemetry Trace Correlation Across Agent Loops",
      "category": "Architecture Rule",
      "codeSnippet": "End-to-end OpenTelemetry instrumentation links parent HTTP requests, individual Messages API turns, tool spans, and token/cache metrics under a single trace_id.",
      "tokens": [
        {
          "fragment": "Observability and Production Monitoring",
          "label": "OpenTelemetry Trace Correlation Across Agent Loops",
          "explanation": "Propagate traceparent headers into MCP servers and downstream tool APIs for unified latency attribution.",
          "examTrap": "Tracking only total daily token spend instead of per-step OTel traces, tool latencies, and cache hit ratios."
        }
      ],
      "relatedDomain": "Observability and Production Monitoring"
    },
    {
      "id": "ccdv-p-rule-5",
      "title": "Indirect Prompt Injection Defense & Least-Privilege Tools",
      "category": "Architecture Rule",
      "codeSnippet": "Untrusted external documents, web pages, and emails fetched by tools must be treated as untrusted data, isolated from instructions, and constrained by deterministic authorization.",
      "tokens": [
        {
          "fragment": "Runtime Guardrails and Production Security",
          "label": "Indirect Prompt Injection Defense & Least-Privilege Tools",
          "explanation": "Scope tool credentials to the calling user’s RBAC permissions—never execute tools with a shared superuser token.",
          "examTrap": "Trusting system-prompt instructions to stop indirect prompt injections hidden in fetched web/email text."
        }
      ],
      "relatedDomain": "Runtime Guardrails and Production Security"
    }
  ],
  "interviewScenarios": [
    {
      "id": "ccdv-p-sc-1",
      "question": "How must you return results when Claude invokes three tools in a single assistant turn?",
      "contextTags": [
        "CCDV-P",
        "Production Integration, Reliability, and Knowledge Grounding"
      ],
      "keySignals": [
        "Every tool_use_id in the assistant turn must have a matching tool",
        "Set is_error: true on individual tool_result blocks so Claude can"
      ],
      "detailedAnswer": "In a single user message containing three tool_result blocks matching each tool_use_id. When Claude emits multiple tool_use blocks in a single assistant turn, the client must execute them concurrently and return all corresponding tool_result blocks in a single subsequent user message.",
      "commonMistake": "Executing parallel write tools without idempotency keys, causing duplicate database rows on retry."
    },
    {
      "id": "ccdv-p-sc-2",
      "question": "What happens if you strip thinking blocks from assistant history mid-way through a tool-use loop?",
      "contextTags": [
        "CCDV-P",
        "Advanced Agent Architecture and Orchestration"
      ],
      "keySignals": [
        "In multi-turn tool-use loops, pass the assistant turn’s thinking ",
        "Set budget_tokens proportional to task complexity while keeping m"
      ],
      "detailedAnswer": "The API rejects or degrades multi-step reasoning because signed thinking blocks must remain intact until the turn completes. Extended thinking allocates a dedicated thinking token budget before final answer generation, requiring opaque thinking blocks to be preserved unmodified across tool-use turns.",
      "commonMistake": "Dropping or altering signed Extended Thinking blocks across turns, triggering HTTP 400 errors."
    },
    {
      "id": "ccdv-p-sc-3",
      "question": "Which pattern prevents duplicate database writes when a tool call times out after succeeding upstream?",
      "contextTags": [
        "CCDV-P",
        "Production Integration, Reliability, and Knowledge Grounding"
      ],
      "keySignals": [
        "Use exponential backoff with full jitter on HTTP 429 and 529 resp",
        "Require tool handlers executing payments or mutations to check an"
      ],
      "detailedAnswer": "Passing deterministic idempotency keys checked by the downstream service before committing mutations. Production Claude integrations attach idempotency keys to side-effecting tools, recover gracefully from HTTP 529 overloaded_error responses, and require verbatim chunk citations for RAG answers.",
      "commonMistake": "Retrying non-idempotent side-effect calls blindly without saga compensation or backoff jitter."
    },
    {
      "id": "ccdv-p-sc-4",
      "question": "Which Messages API response field alerts you that output JSON was cut off mid-generation?",
      "contextTags": [
        "CCDV-P",
        "Observability and Production Monitoring"
      ],
      "keySignals": [
        "Propagate traceparent headers into MCP servers and downstream too",
        "Record model ID, stop_reason, input/output/cache tokens, and retr"
      ],
      "detailedAnswer": "stop_reason: \"max_tokens\" (instead of \"end_turn\" or \"tool_use\"). End-to-end OpenTelemetry instrumentation links parent HTTP requests, individual Messages API turns, tool spans, and token/cache metrics under a single trace_id.",
      "commonMistake": "Tracking only total daily token spend instead of per-step OTel traces, tool latencies, and cache hit ratios."
    },
    {
      "id": "ccdv-p-sc-5",
      "question": "How do you prevent a malicious webpage fetched by a research agent from triggering an unauthorized wire transfer tool?",
      "contextTags": [
        "CCDV-P",
        "Runtime Guardrails and Production Security"
      ],
      "keySignals": [
        "Scope tool credentials to the calling user’s RBAC permissions—nev",
        "Gate destructive or external-egress actions behind deterministic "
      ],
      "detailedAnswer": "Enforce deterministic server-side authorization/allowlists and human approval gates outside the LLM prompt. Untrusted external documents, web pages, and emails fetched by tools must be treated as untrusted data, isolated from instructions, and constrained by deterministic authorization.",
      "commonMistake": "Trusting system-prompt instructions to stop indirect prompt injections hidden in fetched web/email text."
    },
    {
      "id": "ccdv-p-sc-6",
      "question": "Why do agent benchmarks evaluate tool-call trajectories in addition to final answers?",
      "contextTags": [
        "CCDV-P",
        "Evaluation Engineering and Quality Assurance"
      ],
      "keySignals": [
        "Mock deterministic external tools in CI to replay edge cases (429",
        "Score trajectory precision (unnecessary tool calls, redundant ret"
      ],
      "detailedAnswer": "To catch redundant tool invocations, wrong parameter retries, and latency/cost regressions that still happen to reach a right answer. Evaluating multi-step developer agents requires checking both the final artifact and the tool-call trajectory (tool choice, argument validity, and step efficiency) in CI.",
      "commonMistake": "Evaluating only final output similarity while missing multi-step loops and redundant tool call regressions."
    }
  ]
};
export default track;

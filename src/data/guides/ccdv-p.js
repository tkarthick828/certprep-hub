export const guide = {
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
    },
    {
      "id": "ccdvp-10",
      "domain": "Cost and Latency Optimization at Scale",
      "title": "Token Budget Allocation & Context Window Pruning",
      "definition": "Techniques for dynamically managing prompt token consumption in high-volume production architectures to minimize latency and inference expenditure.",
      "characteristics": [
        "Prunes intermediate multi-turn tool outputs beyond the last three iterations.",
        "Enforces strict system prompt compression strategies.",
        "Utilizes sliding window buffers for conversational history."
      ],
      "examTip": "When asked to reduce inference cost without sacrificing reasoning depth in multi-turn agents, always prioritize context window pruning of old tool outputs before downgrading model tiers.",
      "commonTrap": "Assuming that enabling prompt caching alone completely solves token inflation in deep, recursive agent loops.",
      "quickCheck": {
        "question": "What is the most effective way to lower token costs in an agent loop that accumulates verbose tool outputs over 20 turns?",
        "answer": "Implement aggressive sliding-window context pruning or summarize intermediate tool outputs before appending them to the message history."
      }
    }
  ]
};
export default guide;

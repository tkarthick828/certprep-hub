export const guide = {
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
    },
    {
      "id": "ccaof-09",
      "domain": "Output Evaluation and Quality Control",
      "title": "Automated Guardrails & Output Sanitization",
      "definition": "The systematic filtering of model responses to prevent injection attacks, toxicity, and hallucinations before reaching downstream systems.",
      "characteristics": [
        "Operates as a post-generation proxy layer",
        "Executes regex and semantic checks on model strings",
        "Triggers automated fallbacks on threshold breaches"
      ],
      "examTip": "Always evaluate safety guardrails as a secondary middleware layer, never as a replacement for robust system prompting.",
      "commonTrap": "Assuming native model safety settings eliminate the need for deterministic output regex validation.",
      "quickCheck": {
        "question": "What is the primary function of an output guardrail in a production workflow?",
        "answer": "To intercept and filter toxic or malformed responses before they reach end users."
      }
    },
    {
      "id": "ccaof-10",
      "domain": "Workflow Design and Integration",
      "title": "Cyclic Agentic Loops & State Management",
      "definition": "The architectural pattern of feeding model outputs back into the input context dynamically to execute multi-step problem solving.",
      "characteristics": [
        "Requires explicit loop termination criteria",
        "Maintains conversation history across state transitions",
        "Tracks token accumulation to prevent context overflow"
      ],
      "examTip": "Always implement a maximum iteration counter in agentic loops to prevent infinite API call recursion.",
      "commonTrap": "Treating agent state like stateless request-response APIs, leading to broken conversation contexts.",
      "quickCheck": {
        "question": "What safety mechanism is mandatory when designing a cyclic agentic loop?",
        "answer": "A hard-stop iteration limit to prevent infinite loops."
      }
    }
  ]
};
export default guide;

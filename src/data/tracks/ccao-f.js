export const track = {
  "id": "ccao-f",
  "slug": "ccao-f",
  "code": "CCAO-F",
  "title": "Claude Certified Associate – Foundations",
  "provider": "Anthropic",
  "interactiveItems": [
    {
      "id": "ccao-f-cli-1",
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
      "relatedDomain": "Workflow Design and Integration"
    },
    {
      "id": "ccao-f-cli-2",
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
      "relatedDomain": "Capability, Model, and Context Selection"
    },
    {
      "id": "ccao-f-cli-3",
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
      "relatedDomain": "Output Evaluation and Quality Control"
    },
    {
      "id": "ccao-f-rule-1",
      "title": "Rate-Limit Tiers, Token Buckets & Exponential Backoff",
      "category": "Architecture Rule",
      "codeSnippet": "Anthropic enforces separate Requests Per Minute (RPM), Input Tokens Per Minute (ITPM), and Output Tokens Per Minute (OTPM) limits that require jittered exponential backoff and Retry-After handling.",
      "tokens": [
        {
          "fragment": "Workflow Design and Integration",
          "label": "Rate-Limit Tiers, Token Buckets & Exponential Backoff",
          "explanation": "Always honor the HTTP 429 retry-after response header before issuing retries.",
          "examTrap": "Sending bursty bulk classification traffic through synchronous chat endpoints without queueing or jittered backoff."
        }
      ],
      "relatedDomain": "Workflow Design and Integration"
    },
    {
      "id": "ccao-f-rule-2",
      "title": "Prompt Cache Hit Ratios & Token Cost Attribution",
      "category": "Architecture Rule",
      "codeSnippet": "Production FinOps pipelines track cache_creation_input_tokens vs. cache_read_input_tokens per tenant and workload to keep unit inference costs predictable.",
      "tokens": [
        {
          "fragment": "Capability, Model, and Context Selection",
          "label": "Prompt Cache Hit Ratios & Token Cost Attribution",
          "explanation": "Cache reads cost 90% less than base input tokens, while cache writes cost 25% more on initial creation.",
          "examTrap": "Putting mutable user metadata before cache breakpoints, dropping cache hit rates near 0%."
        }
      ],
      "relatedDomain": "Capability, Model, and Context Selection"
    },
    {
      "id": "ccao-f-rule-3",
      "title": "LLM-as-a-Judge Calibration & Deterministic Assertions",
      "category": "Architecture Rule",
      "codeSnippet": "Automated output quality gates combine fast deterministic validators (JSON schema, regex, field bounds) with calibrated rubric-based LLM judges to prevent silent regressions.",
      "tokens": [
        {
          "fragment": "Output Evaluation and Quality Control",
          "label": "LLM-as-a-Judge Calibration & Deterministic Assertions",
          "explanation": "Run schema and PII checks first in code—reserve LLM-as-a-Judge for semantic accuracy and tone.",
          "examTrap": "Using an LLM-as-a-Judge to verify deterministic regex formats or JSON numeric arithmetic."
        }
      ],
      "relatedDomain": "Output Evaluation and Quality Control"
    },
    {
      "id": "ccao-f-rule-4",
      "title": "Zero Data Retention (ZDR), PII Redaction & Audit Trails",
      "category": "Architecture Rule",
      "codeSnippet": "Enterprise AI governance enforces pre-flight PII scrubbing, Zero Data Retention agreements, and immutable audit logs separating prompt metadata from sensitive payloads.",
      "tokens": [
        {
          "fragment": "Responsible Use, Data Protection, and Governance",
          "label": "Zero Data Retention (ZDR), PII Redaction & Audit Trails",
          "explanation": "Redact or tokenize SSNs, payment tokens, and PHI at the gateway before prompts leave the VPC.",
          "examTrap": "Logging raw unmasked customer chat transcripts containing SSNs/emails in debug observability platforms."
        }
      ],
      "relatedDomain": "Responsible Use, Data Protection, and Governance"
    },
    {
      "id": "ccao-f-rule-5",
      "title": "Model Tier Routing & Context Window Economics",
      "category": "Architecture Rule",
      "codeSnippet": "AI operations teams route requests across Haiku, Sonnet, and Opus based on latency SLAs and reasoning depth while keeping retrieved context compact and high-signal.",
      "tokens": [
        {
          "fragment": "Capability, Model, and Context Selection",
          "label": "Model Tier Routing & Context Window Economics",
          "explanation": "Route simple classification, triage, and extraction to Haiku; escalate multi-step synthesis to Sonnet or Opus.",
          "examTrap": "Defaulting every internal triage and classification step to Opus instead of Haiku/Sonnet cascades."
        }
      ],
      "relatedDomain": "Capability, Model, and Context Selection"
    }
  ],
  "interviewScenarios": [
    {
      "id": "ccao-f-sc-1",
      "question": "Which header tells your client exactly how long to wait after an HTTP 429 rate-limit response?",
      "contextTags": [
        "CCAO-F",
        "Workflow Design and Integration"
      ],
      "keySignals": [
        "Always honor the HTTP 429 retry-after response header before issu",
        "Add random jitter to exponential backoff to prevent thundering-he"
      ],
      "detailedAnswer": "The retry-after HTTP response header. Anthropic enforces separate Requests Per Minute (RPM), Input Tokens Per Minute (ITPM), and Output Tokens Per Minute (OTPM) limits that require jittered exponential backoff and Retry-After handling.",
      "commonMistake": "Sending bursty bulk classification traffic through synchronous chat endpoints without queueing or jittered backoff."
    },
    {
      "id": "ccao-f-sc-2",
      "question": "What is the most common cause of sudden cache_read_input_tokens dropping to zero?",
      "contextTags": [
        "CCAO-F",
        "Capability, Model, and Context Selection"
      ],
      "keySignals": [
        "Cache reads cost 90% less than base input tokens, while cache wri",
        "Monitor cache_read_input_tokens / total_input_tokens; drops below"
      ],
      "detailedAnswer": "Injecting a dynamic variable (such as current timestamp or request ID) before the cache_control breakpoint. Production FinOps pipelines track cache_creation_input_tokens vs. cache_read_input_tokens per tenant and workload to keep unit inference costs predictable.",
      "commonMistake": "Putting mutable user metadata before cache breakpoints, dropping cache hit rates near 0%."
    },
    {
      "id": "ccao-f-sc-3",
      "question": "Why must deterministic JSON/regex checks run before invoking an LLM-as-a-Judge evaluator?",
      "contextTags": [
        "CCAO-F",
        "Output Evaluation and Quality Control"
      ],
      "keySignals": [
        "Run schema and PII checks first in code—reserve LLM-as-a-Judge fo",
        "Pin a fixed judge model snapshot and low temperature (0"
      ],
      "detailedAnswer": "Deterministic checks catch structural and policy violations instantaneously at zero token cost before semantic grading. Automated output quality gates combine fast deterministic validators (JSON schema, regex, field bounds) with calibrated rubric-based LLM judges to prevent silent regressions.",
      "commonMistake": "Using an LLM-as-a-Judge to verify deterministic regex formats or JSON numeric arithmetic."
    },
    {
      "id": "ccao-f-sc-4",
      "question": "Where must PII masking occur when regulated customer records cannot be transmitted to an external LLM API?",
      "contextTags": [
        "CCAO-F",
        "Responsible Use, Data Protection, and Governance"
      ],
      "keySignals": [
        "Redact or tokenize SSNs, payment tokens, and PHI at the gateway b",
        "Use Zero Data Retention (ZDR) endpoints for regulated healthcare/"
      ],
      "detailedAnswer": "Pre-flight at the internal gateway/proxy before the prompt is sent to the model provider. Enterprise AI governance enforces pre-flight PII scrubbing, Zero Data Retention agreements, and immutable audit logs separating prompt metadata from sensitive payloads.",
      "commonMistake": "Logging raw unmasked customer chat transcripts containing SSNs/emails in debug observability platforms."
    },
    {
      "id": "ccao-f-sc-5",
      "question": "How do you cut p95 latency and input cost on a RAG pipeline stuffing 60k tokens per query?",
      "contextTags": [
        "CCAO-F",
        "Capability, Model, and Context Selection"
      ],
      "keySignals": [
        "Route simple classification, triage, and extraction to Haiku; esc",
        "Use hybrid BM25 + vector retrieval with reranking instead of stuf"
      ],
      "detailedAnswer": "Introduce top-k reranking and concise chunking so only high-relevance context enters the prompt. AI operations teams route requests across Haiku, Sonnet, and Opus based on latency SLAs and reasoning depth while keeping retrieved context compact and high-signal.",
      "commonMistake": "Defaulting every internal triage and classification step to Opus instead of Haiku/Sonnet cascades."
    },
    {
      "id": "ccao-f-sc-6",
      "question": "What is the safest way to validate a major system prompt rewrite against live production inputs?",
      "contextTags": [
        "CCAO-F",
        "Configuration and Knowledge Management"
      ],
      "keySignals": [
        "Store prompt templates and model parameters in Git or a prompt re",
        "Shadow-test new prompt versions on mirrored production traffic be"
      ],
      "detailedAnswer": "Run it in shadow mode (or a 5% canary) against golden regression metrics before full cutover. Treating system prompts, tool schemas, and RAG indexes as versioned artifacts enables shadow evaluation, canary traffic splitting, and instant rollback on regression.",
      "commonMistake": "Editing production system prompts live in UI dashboards without version tags or regression checks."
    }
  ]
};
export default track;

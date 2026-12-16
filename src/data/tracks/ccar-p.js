export const track = {
  "id": "ccar-p",
  "slug": "ccar-p",
  "code": "CCAR-P",
  "title": "Claude Certified Architect – Professional",
  "provider": "Anthropic",
  "interactiveItems": [
    {
      "id": "ccar-p-cli-1",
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
      "relatedDomain": "Solution Design and Architecture"
    },
    {
      "id": "ccar-p-cli-2",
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
      "relatedDomain": "Governance, Safety, and Risk Management"
    },
    {
      "id": "ccar-p-cli-3",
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
      "relatedDomain": "Solution Design and Architecture"
    },
    {
      "id": "ccar-p-rule-1",
      "title": "Coordinator-Subagent Isolation & Bounded Blast Radius",
      "category": "Architecture Rule",
      "codeSnippet": "Enterprise multi-agent systems isolate high-privilege or noisy tool execution inside ephemeral subagents so the coordinator context stays compact, auditable, and immune to cross-tenant bleed.",
      "tokens": [
        {
          "fragment": "Solution Design and Architecture",
          "label": "Coordinator-Subagent Isolation & Bounded Blast Radius",
          "explanation": "Pass only distilled task specifications and scoped tool manifests to each subagent.",
          "examTrap": "Sharing mutable workspace state directly across parallel coding agents without worktree/tool isolation."
        }
      ],
      "relatedDomain": "Solution Design and Architecture"
    },
    {
      "id": "ccar-p-rule-2",
      "title": "Multi-Region Failover Across Bedrock, Vertex & Direct API",
      "category": "Architecture Rule",
      "codeSnippet": "Mission-critical Claude architectures abstract model invocation behind an inference gateway supporting cross-region and cross-provider failover with unified telemetry.",
      "tokens": [
        {
          "fragment": "Governance, Safety, and Risk Management",
          "label": "Multi-Region Failover Across Bedrock, Vertex & Direct API",
          "explanation": "Normalize request/response payloads and token accounting across Anthropic API, AWS Bedrock, and Google Vertex AI.",
          "examTrap": "Assuming Bedrock and Vertex share live prompt-cache prefix state during an automated region failover."
        }
      ],
      "relatedDomain": "Governance, Safety, and Risk Management"
    },
    {
      "id": "ccar-p-rule-3",
      "title": "Event-Driven Async Pipelines vs. Synchronous Agent Loops",
      "category": "Architecture Rule",
      "codeSnippet": "Architecting scalable Claude systems separates fast synchronous user interactions from long-running document ingestion, batch evaluation, and multi-agent fan-out via queues.",
      "tokens": [
        {
          "fragment": "Solution Design and Architecture",
          "label": "Event-Driven Async Pipelines vs. Synchronous Agent Loops",
          "explanation": "Use durable queues (SQS/PubSub/Temporal) with dead-letter queues for workflows exceeding interactive HTTP timeouts.",
          "examTrap": "Leaving synchronous REST API gateways open for 4-minute multi-agent deep-research jobs."
        }
      ],
      "relatedDomain": "Solution Design and Architecture"
    },
    {
      "id": "ccar-p-rule-4",
      "title": "Automated Eval Flywheels & Cost-Latency Pareto Routing",
      "category": "Architecture Rule",
      "codeSnippet": "Enterprise AI architects continuously convert production failures into regression test cases and use empirical accuracy-vs-cost curves to assign model tiers per task.",
      "tokens": [
        {
          "fragment": "Evaluation, Testing, and Optimization",
          "label": "Automated Eval Flywheels & Cost-Latency Pareto Routing",
          "explanation": "Feed flagged production edge cases and human overrides directly into versioned CI evaluation datasets.",
          "examTrap": "Investing in custom weight fine-tuning before testing structured prompts, caching, RAG, and tier routing."
        }
      ],
      "relatedDomain": "Evaluation, Testing, and Optimization"
    },
    {
      "id": "ccar-p-rule-5",
      "title": "Org-Wide CLAUDE.md Governance & Shared MCP Catalogs",
      "category": "Architecture Rule",
      "codeSnippet": "Standardizing engineering productivity across teams relies on versioned CLAUDE.md conventions, path-scoped .claude/rules/, and vetted internal MCP servers.",
      "tokens": [
        {
          "fragment": "Developer Productivity and Operational Enablement",
          "label": "Org-Wide CLAUDE.md Governance & Shared MCP Catalogs",
          "explanation": "Commit shared .mcp.json using ${ENV_VAR} placeholders—never hardcode API secrets in repository configs.",
          "examTrap": "Writing unstandardized ad-hoc per-developer MCP servers with plaintext credentials checked into git."
        }
      ],
      "relatedDomain": "Developer Productivity and Operational Enablement"
    }
  ],
  "interviewScenarios": [
    {
      "id": "ccar-p-sc-1",
      "question": "Why should destructive database mutations be gated by deterministic hooks rather than system prompt rules?",
      "contextTags": [
        "CCAR-P",
        "Solution Design and Architecture"
      ],
      "keySignals": [
        "Pass only distilled task specifications and scoped tool manifests",
        "Persist immutable state checkpoints externally (Postgres/S3) rath"
      ],
      "detailedAnswer": "Deterministic hooks enforce hard programmatic boundaries that cannot be bypassed by prompt injection or model drift. Enterprise multi-agent systems isolate high-privilege or noisy tool execution inside ephemeral subagents so the coordinator context stays compact, auditable, and immune to cross-tenant bleed.",
      "commonMistake": "Sharing mutable workspace state directly across parallel coding agents without worktree/tool isolation."
    },
    {
      "id": "ccar-p-sc-2",
      "question": "What happens to Anthropic prompt cache hits immediately after failing over from primary region to secondary region?",
      "contextTags": [
        "CCAR-P",
        "Governance, Safety, and Risk Management"
      ],
      "keySignals": [
        "Normalize request/response payloads and token accounting across A",
        "Trigger circuit-breaker failover on sustained 429/503 spikes or p"
      ],
      "detailedAnswer": "Cache prefixes miss on the first request in the secondary region until the warm cache is populated there. Mission-critical Claude architectures abstract model invocation behind an inference gateway supporting cross-region and cross-provider failover with unified telemetry.",
      "commonMistake": "Assuming Bedrock and Vertex share live prompt-cache prefix state during an automated region failover."
    },
    {
      "id": "ccar-p-sc-3",
      "question": "Which architecture pattern handles 10,000 nightly contract audits without hitting synchronous RPM rate limits?",
      "contextTags": [
        "CCAR-P",
        "Solution Design and Architecture"
      ],
      "keySignals": [
        "Use durable queues (SQS/PubSub/Temporal) with dead-letter queues ",
        "Combine Streaming Messages for perceived low TTFT in chat with Me"
      ],
      "detailedAnswer": "An asynchronous queue feeding the Anthropic Message Batches API (50% cost discount, 24h SLA). Architecting scalable Claude systems separates fast synchronous user interactions from long-running document ingestion, batch evaluation, and multi-agent fan-out via queues.",
      "commonMistake": "Leaving synchronous REST API gateways open for 4-minute multi-agent deep-research jobs."
    },
    {
      "id": "ccar-p-sc-4",
      "question": "What is the highest-leverage first step when an accurate Sonnet pipeline exceeds its monthly token budget?",
      "contextTags": [
        "CCAR-P",
        "Evaluation, Testing, and Optimization"
      ],
      "keySignals": [
        "Feed flagged production edge cases and human overrides directly i",
        "Benchmark Haiku vs"
      ],
      "detailedAnswer": "Order static prefixes for prompt caching (90% read discount) and cascade simpler routes to Haiku. Enterprise AI architects continuously convert production failures into regression test cases and use empirical accuracy-vs-cost curves to assign model tiers per task.",
      "commonMistake": "Investing in custom weight fine-tuning before testing structured prompts, caching, RAG, and tier routing."
    },
    {
      "id": "ccar-p-sc-5",
      "question": "How should a platform team share authenticated internal MCP servers across 200 engineers without leaking secrets?",
      "contextTags": [
        "CCAR-P",
        "Developer Productivity and Operational Enablement"
      ],
      "keySignals": [
        "Commit shared ",
        "Scope language/infra instructions via "
      ],
      "detailedAnswer": "Commit .mcp.json with ${ENV_VAR} references and inject personal/CI credentials via environment variables. Standardizing engineering productivity across teams relies on versioned CLAUDE.md conventions, path-scoped .claude/rules/, and vetted internal MCP servers.",
      "commonMistake": "Writing unstandardized ad-hoc per-developer MCP servers with plaintext credentials checked into git."
    },
    {
      "id": "ccar-p-sc-6",
      "question": "What prevents unexpected behavioral drift when upgrading a production app to a newer Claude snapshot?",
      "contextTags": [
        "CCAR-P",
        "Stakeholder Communication and Lifecycle Management"
      ],
      "keySignals": [
        "Abstract model IDs behind gateway routing profiles so snapshot up",
        "Define explicit accuracy, hallucination, and latency SLOs alongsi"
      ],
      "detailedAnswer": "Pinning explicit model IDs behind a gateway and passing frozen golden-set eval regressions before cutover. Managing enterprise Claude lifecycles requires pinning explicit model versions, maintaining migration playbooks for model retirements, and aligning AI SLOs with business risk owners.",
      "commonMistake": "Hardcoding raw dated model identifiers across dozens of microservices without gateway abstraction."
    }
  ]
};
export default track;

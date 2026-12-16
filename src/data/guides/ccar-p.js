export const guide = {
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
    },
    {
      "id": "ccarp-10",
      "domain": "Evaluation, Testing, and Optimization",
      "title": "LLM-as-a-Judge Calibration & Golden Dataset Drift Detection",
      "definition": "A systematic approach to validating automated scoring rubrics against human annotators while monitoring ground-truth drift in production.",
      "characteristics": [
        "Requires baseline alignment with human expert raters achieving Cohen kappa greater than 0.8.",
        "Involves automated regression testing suites run against immutable golden evaluation datasets on every prompt change.",
        "Tracks semantic drift and distribution shifts in user inputs to trigger automatic prompt or model tuning."
      ],
      "examTip": "If the scenario asks how to validate an automated grading pipeline, always select human-in-the-loop calibration datasets before deploying LLM-as-a-judge at scale.",
      "commonTrap": "Assuming an uncalibrated Claude model acting as a judge is 100% objective without checking system prompt biases or self-enhancement tendencies.",
      "quickCheck": {
        "question": "What statistical measure is primarily used to align LLM-as-a-judge scoring with human annotator baselines?",
        "answer": "Cohen kappa coefficient"
      }
    }
  ]
};
export default guide;

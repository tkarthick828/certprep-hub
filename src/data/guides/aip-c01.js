export const guide = {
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
};
export default guide;

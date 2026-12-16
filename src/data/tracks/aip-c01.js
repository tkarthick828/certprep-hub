export const track = {
  "id": "aip-c01",
  "slug": "aip-c01",
  "code": "AIP-C01",
  "title": "AWS Certified Generative AI Developer – Professional",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "aip-c01-cli-1",
      "title": "STS Temporary Credentials",
      "category": "CLI",
      "codeSnippet": "aws sts assume-role --role-arn arn:aws:iam::123456789012:role/AppRole --role-session-name prod-session",
      "tokens": [
        {
          "fragment": "assume-role",
          "label": "STS Temporary Credentials",
          "explanation": "Issues short-lived credentials instead of long-term IAM access keys.",
          "examTrap": "SCPs set maximum permissions; they never grant permissions on their own."
        }
      ],
      "relatedDomain": "Foundation Model Integration, Data Management, and Compliance"
    },
    {
      "id": "aip-c01-cli-2",
      "title": "TLS Enforcement Condition",
      "category": "Prompt / Config",
      "codeSnippet": "{\"Effect\": \"Deny\", \"Action\": \"s3:*\", \"Condition\": {\"Bool\": {\"aws:SecureTransport\": \"false\"}}}",
      "tokens": [
        {
          "fragment": "aws:SecureTransport",
          "label": "TLS Enforcement Condition",
          "explanation": "Denies any S3 API request not using HTTPS/TLS.",
          "examTrap": "Explicit Deny always overrides any Allow in IAM or S3 bucket policies."
        }
      ],
      "relatedDomain": "Foundation Model Integration, Data Management, and Compliance"
    },
    {
      "id": "aip-c01-cli-3",
      "title": "Alarm Evaluation Window",
      "category": "CLI",
      "codeSnippet": "aws cloudwatch put-metric-alarm --alarm-name High5XX --evaluation-periods 2 --threshold 5",
      "tokens": [
        {
          "fragment": "--evaluation-periods",
          "label": "Alarm Evaluation Window",
          "explanation": "Requires 2 consecutive breaching periods before triggering ALARM state.",
          "examTrap": "Setting evaluation-periods to 1 causes noisy false-positive pages on transient spikes."
        }
      ],
      "relatedDomain": "Implementation and Integration"
    },
    {
      "id": "aip-c01-rule-1",
      "title": "Cross-Region Inference Profiles & Multi-Model Selection",
      "category": "Architecture Rule",
      "codeSnippet": "Amazon Bedrock Cross-Region Inference automatically routes inference requests across approved AWS regions to absorb traffic bursts and prevent regional Provisioned/On-Demand throttling.",
      "tokens": [
        {
          "fragment": "Foundation Model Integration, Data Management, and Compliance",
          "label": "Cross-Region Inference Profiles & Multi-Model Selection",
          "explanation": "Inference profiles abstract single-region capacity caps while staying within geographic compliance boundaries (e.g., US or EU profiles).",
          "examTrap": "Calling raw vendor-specific `InvokeModel` JSON shapes everywhere when `Converse API` enables multi-model portability."
        }
      ],
      "relatedDomain": "Foundation Model Integration, Data Management, and Compliance"
    },
    {
      "id": "aip-c01-rule-2",
      "title": "Bedrock Knowledge Bases Chunking & Hybrid Reranking",
      "category": "Architecture Rule",
      "codeSnippet": "Chunking strategy (fixed-size, hierarchical parent-child, semantic, or custom Lambda) and reranking determine whether Bedrock Knowledge Bases retrieve exact evidence without fragmenting context.",
      "tokens": [
        {
          "fragment": "Foundation Model Integration, Data Management, and Compliance",
          "label": "Bedrock Knowledge Bases Chunking & Hybrid Reranking",
          "explanation": "Use **hierarchical chunking** (large parent + small child chunks) to preserve surrounding section context after matching precise child sentences.",
          "examTrap": "Enlarging fixed chunk size to 4,000 tokens (dilutes vector similarity) instead of using hierarchical parent-child retrieval."
        }
      ],
      "relatedDomain": "Foundation Model Integration, Data Management, and Compliance"
    },
    {
      "id": "aip-c01-rule-3",
      "title": "Bedrock Agents, MCP Tooling & Human-in-the-Loop",
      "category": "Architecture Rule",
      "codeSnippet": "Amazon Bedrock Agents orchestrate multi-step ReAct loops over Action Groups (Lambda/OpenAPI), Knowledge Bases, and Model Context Protocol (MCP) servers with optional Human-in-the-Loop controls.",
      "tokens": [
        {
          "fragment": "Implementation and Integration",
          "label": "Bedrock Agents, MCP Tooling & Human-in-the-Loop",
          "explanation": "Use Return-of-Control (`RETURN_CONTROL`) to pause agent execution and hand high-risk actions back to the client/human for approval.",
          "examTrap": "Letting an autonomous agent execute destructive API mutations without confirmation rules or max-iteration stop guards."
        }
      ],
      "relatedDomain": "Implementation and Integration"
    },
    {
      "id": "aip-c01-rule-4",
      "title": "Streaming Architectures with ConverseStream & AppSync/WebSockets",
      "category": "Architecture Rule",
      "codeSnippet": "Production GenAI UIs stream token deltas cleanly from Bedrock `ConverseStream` through API Gateway WebSockets, Lambda Response Streaming, or AWS AppSync Events to slash perceived TTFT.",
      "tokens": [
        {
          "fragment": "Implementation and Integration",
          "label": "Streaming Architectures with ConverseStream & AppSync/WebSockets",
          "explanation": "Lambda buffered REST responses hold users for 10–25 seconds and risk API Gateway 29s REST timeouts.",
          "examTrap": "Returning 504 timeouts on long LLM answers because buffered REST Gateway waits for the final token."
        }
      ],
      "relatedDomain": "Implementation and Integration"
    },
    {
      "id": "aip-c01-rule-5",
      "title": "Bedrock Guardrails, Contextual Grounding & Text-to-SQL RBAC",
      "category": "Architecture Rule",
      "codeSnippet": "Defense-in-depth combines Bedrock Guardrails (denied topics, PII redaction, Contextual Grounding) with KMS encryption, VPC PrivateLink, and AWS Lake Formation fine-grained SQL permissions.",
      "tokens": [
        {
          "fragment": "AI Safety, Security, and Governance",
          "label": "Bedrock Guardrails, Contextual Grounding & Text-to-SQL RBAC",
          "explanation": "Enable **Contextual Grounding Check** inside Bedrock Guardrails to block claims ungrounded in the RAG source or irrelevant to the query.",
          "examTrap": "Giving a single service Lambda broad Athena/Redshift read-all permissions and trusting LLM prompt rules for tenant isolation."
        }
      ],
      "relatedDomain": "AI Safety, Security, and Governance"
    }
  ],
  "interviewScenarios": [
    {
      "id": "aip-c01-sc-1",
      "question": "Which Amazon Bedrock API provides a single uniform request/tool-use interface across Claude, Llama, and Amazon Nova models?",
      "contextTags": [
        "AIP-C01",
        "Foundation Model Integration, Data Management, and Compliance"
      ],
      "keySignals": [
        "Inference profiles abstract single-region capacity caps while sta",
        "Switch FMs cleanly via the unified Bedrock Converse API without r"
      ],
      "detailedAnswer": "The Amazon Bedrock Converse API (`Converse` / `ConverseStream`). Amazon Bedrock Cross-Region Inference automatically routes inference requests across approved AWS regions to absorb traffic bursts and prevent regional Provisioned/On-Demand throttling.",
      "commonMistake": "Calling raw vendor-specific `InvokeModel` JSON shapes everywhere when `Converse API` enables multi-model portability."
    },
    {
      "id": "aip-c01-sc-2",
      "question": "Why does hierarchical chunking outperform huge fixed chunks in Bedrock Knowledge Bases?",
      "contextTags": [
        "AIP-C01",
        "Foundation Model Integration, Data Management, and Compliance"
      ],
      "keySignals": [
        "Use **hierarchical chunking** (large parent + small child chunks)",
        "Use **semantic chunking** when documents shift topics unpredictab"
      ],
      "detailedAnswer": "Small child chunks stay sharp for dense vector matching, while retrieved parent chunks give the LLM full surrounding context. Chunking strategy (fixed-size, hierarchical parent-child, semantic, or custom Lambda) and reranking determine whether Bedrock Knowledge Bases retrieve exact evidence without fragmenting context.",
      "commonMistake": "Enlarging fixed chunk size to 4,000 tokens (dilutes vector similarity) instead of using hierarchical parent-child retrieval."
    },
    {
      "id": "aip-c01-sc-3",
      "question": "How do you pause a Bedrock Agent before calling a sensitive financial transfer tool so an operator can confirm?",
      "contextTags": [
        "AIP-C01",
        "Implementation and Integration"
      ],
      "keySignals": [
        "Use Return-of-Control (`RETURN_CONTROL`) to pause agent execution",
        "Expose internal APIs safely as Lambda Action Groups or standardiz"
      ],
      "detailedAnswer": "Configure Return-of-Control (Human-in-the-Loop confirmation) on the Action Group. Amazon Bedrock Agents orchestrate multi-step ReAct loops over Action Groups (Lambda/OpenAPI), Knowledge Bases, and Model Context Protocol (MCP) servers with optional Human-in-the-Loop controls.",
      "commonMistake": "Letting an autonomous agent execute destructive API mutations without confirmation rules or max-iteration stop guards."
    },
    {
      "id": "aip-c01-sc-4",
      "question": "Which `stopReason` value indicates Bedrock halted generation midway due to a safety or contextual grounding policy?",
      "contextTags": [
        "AIP-C01",
        "Implementation and Integration"
      ],
      "keySignals": [
        "Lambda buffered REST responses hold users for 10–25 seconds and r",
        "Combine Bedrock `ConverseStream` with Lambda Function URL Respons"
      ],
      "detailedAnswer": "`guardrail_intervened`. Production GenAI UIs stream token deltas cleanly from Bedrock `ConverseStream` through API Gateway WebSockets, Lambda Response Streaming, or AWS AppSync Events to slash perceived TTFT.",
      "commonMistake": "Returning 504 timeouts on long LLM answers because buffered REST Gateway waits for the final token."
    },
    {
      "id": "aip-c01-sc-5",
      "question": "Where should tenant row-level access be enforced for an enterprise Text-to-SQL agent querying S3 Data Lakes via Athena?",
      "contextTags": [
        "AIP-C01",
        "AI Safety, Security, and Governance"
      ],
      "keySignals": [
        "Enable **Contextual Grounding Check** inside Bedrock Guardrails t",
        "For Text-to-SQL assistants, propagate the end user's IAM/Identity"
      ],
      "detailedAnswer": "In AWS Lake Formation with caller identity propagation (fine-grained row/column RBAC), not solely via LLM prompt instructions. Defense-in-depth combines Bedrock Guardrails (denied topics, PII redaction, Contextual Grounding) with KMS encryption, VPC PrivateLink, and AWS Lake Formation fine-grained SQL permissions.",
      "commonMistake": "Giving a single service Lambda broad Athena/Redshift read-all permissions and trusting LLM prompt rules for tenant isolation."
    },
    {
      "id": "aip-c01-sc-6",
      "question": "Which AWS service automatically discovers unintended PII, credentials, or sensitive records inside S3 buckets before RAG ingestion?",
      "contextTags": [
        "AIP-C01",
        "AI Safety, Security, and Governance"
      ],
      "keySignals": [
        "Run **Amazon Macie** automated sensitive-data discovery on S3 buc",
        "Enable Bedrock Guardrails Prompt Attack filter to catch both user"
      ],
      "detailedAnswer": "Amazon Macie. Protecting enterprise GenAI requires scanning S3 ingestion buckets with Amazon Macie, isolating untrusted retrieved text, and capturing immutable audit trails.",
      "commonMistake": "Indexing raw S3 dump buckets straight into OpenSearch without Macie PII classification or ACL filtering."
    }
  ]
};
export default track;

export const track = {
  "id": "aif-c01",
  "slug": "aif-c01",
  "code": "AIF-C01",
  "title": "AWS Certified AI Practitioner",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "aif-c01-cli-1",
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
      "relatedDomain": "Applications of Foundation Models"
    },
    {
      "id": "aif-c01-cli-2",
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
      "relatedDomain": "Security, Compliance, and Governance for AI Solutions"
    },
    {
      "id": "aif-c01-cli-3",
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
      "relatedDomain": "Fundamentals of Generative AI"
    },
    {
      "id": "aif-c01-rule-1",
      "title": "RAG vs. Fine-Tuning vs. Continued Pre-Training",
      "category": "Architecture Rule",
      "codeSnippet": "Customizing foundation models depends on whether the gap is fresh factual knowledge, task behavior, or domain vocabulary.",
      "tokens": [
        {
          "fragment": "Applications of Foundation Models",
          "label": "RAG vs. Fine-Tuning vs. Continued Pre-Training",
          "explanation": "RAG (Amazon Bedrock Knowledge Bases): injects up-to-date private documents at query time with source citations.",
          "examTrap": "Selecting expensive fine-tuning when simply connecting fresh PDFs via Bedrock Knowledge Bases (RAG) solves it."
        }
      ],
      "relatedDomain": "Applications of Foundation Models"
    },
    {
      "id": "aif-c01-rule-2",
      "title": "Amazon Bedrock Guardrails & Hallucination Mitigation",
      "category": "Architecture Rule",
      "codeSnippet": "Amazon Bedrock Guardrails apply uniform safety, PII redaction, and factual grounding checks across any Bedrock foundation model.",
      "tokens": [
        {
          "fragment": "Security, Compliance, and Governance for AI Solutions",
          "label": "Amazon Bedrock Guardrails & Hallucination Mitigation",
          "explanation": "Blocks denied topics, filters harmful content categories, and masks/redacts PII (SSNs, emails, phone numbers).",
          "examTrap": "Relying only on \"do not hallucinate\" prompt phrasing instead of Bedrock Guardrails contextual grounding checks."
        }
      ],
      "relatedDomain": "Security, Compliance, and Governance for AI Solutions"
    },
    {
      "id": "aif-c01-rule-3",
      "title": "Inference Parameters (Temperature, Top-P, Top-K)",
      "category": "Architecture Rule",
      "codeSnippet": "Sampling parameters control randomness and token diversity when a foundation model predicts the next token.",
      "tokens": [
        {
          "fragment": "Fundamentals of Generative AI",
          "label": "Inference Parameters (Temperature, Top-P, Top-K)",
          "explanation": "Temperature (0.0–1.0+): lower values (0.0–0.2) make outputs deterministic for extraction/code; higher values increase creativity.",
          "examTrap": "Setting Temperature = 1.0 for deterministic SQL/JSON generation pipelines."
        }
      ],
      "relatedDomain": "Fundamentals of Generative AI"
    },
    {
      "id": "aif-c01-rule-4",
      "title": "Embeddings, Vector Databases & Chunking Strategy",
      "category": "Architecture Rule",
      "codeSnippet": "Embedding models convert text/images into dense numerical vectors so semantic similarity search retrieves relevant context for RAG.",
      "tokens": [
        {
          "fragment": "Applications of Foundation Models",
          "label": "Embeddings, Vector Databases & Chunking Strategy",
          "explanation": "Amazon Titan Text Embeddings and Cohere Embed generate vector representations stored in OpenSearch Serverless, Aurora pgvector, or Pinecone.",
          "examTrap": "Choosing huge fixed 4,000-token chunks without overlap, diluting embedding precision & wasting context."
        }
      ],
      "relatedDomain": "Applications of Foundation Models"
    },
    {
      "id": "aif-c01-rule-5",
      "title": "Model Evaluation Metrics (ROUGE, BLEU, BERTScore, F1)",
      "category": "Architecture Rule",
      "codeSnippet": "Evaluating AI systems requires matching quantitative metrics to the task type (summarization, translation, or classification).",
      "tokens": [
        {
          "fragment": "Guidelines for Responsible AI",
          "label": "Model Evaluation Metrics (ROUGE, BLEU, BERTScore, F1)",
          "explanation": "ROUGE: measures n-gram recall overlap against reference summaries (text summarization).",
          "examTrap": "Evaluating generative summarization accuracy using classification Accuracy or numeric RMSE."
        }
      ],
      "relatedDomain": "Guidelines for Responsible AI"
    }
  ],
  "interviewScenarios": [
    {
      "id": "aif-c01-sc-1",
      "question": "A company updates its HR policy PDFs weekly and needs accurate answers with document citations. Which approach fits?",
      "contextTags": [
        "AIF-C01",
        "Applications of Foundation Models"
      ],
      "keySignals": [
        "RAG (Amazon Bedrock Knowledge Bases): injects up-to-date private ",
        "Supervised Fine-Tuning: trains on labeled prompt-response pairs t"
      ],
      "detailedAnswer": "Retrieval-Augmented Generation (RAG) using Amazon Bedrock Knowledge Bases. Customizing foundation models depends on whether the gap is fresh factual knowledge, task behavior, or domain vocabulary.",
      "commonMistake": "Selecting expensive fine-tuning when simply connecting fresh PDFs via Bedrock Knowledge Bases (RAG) solves it."
    },
    {
      "id": "aif-c01-sc-2",
      "question": "Which Bedrock Guardrails feature detects when a RAG answer contradicts or invents facts outside the retrieved source chunks?",
      "contextTags": [
        "AIF-C01",
        "Security, Compliance, and Governance for AI Solutions"
      ],
      "keySignals": [
        "Blocks denied topics, filters harmful content categories, and mas",
        "Contextual Grounding checks verify responses are supported by ret"
      ],
      "detailedAnswer": "Contextual Grounding check. Amazon Bedrock Guardrails apply uniform safety, PII redaction, and factual grounding checks across any Bedrock foundation model.",
      "commonMistake": "Relying only on \"do not hallucinate\" prompt phrasing instead of Bedrock Guardrails contextual grounding checks."
    },
    {
      "id": "aif-c01-sc-3",
      "question": "An insurance extraction pipeline produces inconsistent JSON keys across identical runs. Which parameter should you lower?",
      "contextTags": [
        "AIF-C01",
        "Fundamentals of Generative AI"
      ],
      "keySignals": [
        "Temperature (0",
        "Top-P (Nucleus Sampling): restricts token selection to the smalle"
      ],
      "detailedAnswer": "Lower Temperature toward 0.0. Sampling parameters control randomness and token diversity when a foundation model predicts the next token.",
      "commonMistake": "Setting Temperature = 1.0 for deterministic SQL/JSON generation pipelines."
    },
    {
      "id": "aif-c01-sc-4",
      "question": "Why do RAG pipelines include a 15% token overlap between adjacent document chunks?",
      "contextTags": [
        "AIF-C01",
        "Applications of Foundation Models"
      ],
      "keySignals": [
        "Amazon Titan Text Embeddings and Cohere Embed generate vector rep",
        "Smaller chunks (256–512 tokens) improve retrieval precision; larg"
      ],
      "detailedAnswer": "To prevent facts spanning a chunk boundary from being severed and missed during retrieval. Embedding models convert text/images into dense numerical vectors so semantic similarity search retrieves relevant context for RAG.",
      "commonMistake": "Choosing huge fixed 4,000-token chunks without overlap, diluting embedding precision & wasting context."
    },
    {
      "id": "aif-c01-sc-5",
      "question": "Which automated metric is standard for evaluating foundation model text summarization quality?",
      "contextTags": [
        "AIF-C01",
        "Guidelines for Responsible AI"
      ],
      "keySignals": [
        "ROUGE: measures n-gram recall overlap against reference summaries",
        "BLEU: measures n-gram precision against reference translations (m"
      ],
      "detailedAnswer": "ROUGE (e.g., ROUGE-1, ROUGE-2, ROUGE-L). Evaluating AI systems requires matching quantitative metrics to the task type (summarization, translation, or classification).",
      "commonMistake": "Evaluating generative summarization accuracy using classification Accuracy or numeric RMSE."
    },
    {
      "id": "aif-c01-sc-6",
      "question": "A retailer wants to group 2 million shoppers into behavioral segments without predefined labels. Which ML paradigm applies?",
      "contextTags": [
        "AIF-C01",
        "Fundamentals of AI and ML"
      ],
      "keySignals": [
        "Supervised Learning: learns from labeled input-output pairs (frau",
        "Unsupervised Learning: discovers hidden patterns in unlabeled dat"
      ],
      "detailedAnswer": "Unsupervised Learning (Clustering). Classical ML paradigms differ by whether training data contains ground-truth labels or environment reward signals.",
      "commonMistake": "Selecting supervised classification when training data has zero labels (unsupervised clustering/anomaly fits)."
    }
  ]
};
export default track;

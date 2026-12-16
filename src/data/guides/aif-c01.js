export const guide = {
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
    },
    {
      "id": "aifc01-10",
      "domain": "Fundamentals of AI and ML",
      "title": "Core AWS ML Infrastructure and SageMaker Concepts",
      "definition": "Understanding the foundational machine learning lifecycle and the core managed components of Amazon SageMaker used to build, train, and deploy models.",
      "characteristics": [
        "SageMaker Training Jobs spin up ephemeral infrastructure, consume data from S3, and persist model artifacts back to S3 upon completion.",
        "SageMaker Model Registry tracks model versions, approval status, and lineage for governance.",
        "SageMaker Endpoints provide fully managed, scalable hosting for real-time inference using instance types like GPU or CPU."
      ],
      "examTip": "If the question asks for the fastest way to deploy a custom model for real-time inference with managed autoscaling, choose SageMaker Hosting Endpoints.",
      "commonTrap": "Confusing SageMaker Processing jobs with Training jobs; use Processing for feature engineering/data validation and Training specifically for optimizing model weights.",
      "quickCheck": {
        "question": "Which SageMaker component should you use to store and version trained model artifacts alongside approval metadata?",
        "answer": "SageMaker Model Registry"
      }
    }
  ]
};
export default guide;

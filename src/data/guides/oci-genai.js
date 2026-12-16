export const guide = {
  "id": "oci-genai",
  "code": "OCI-GENAI",
  "title": "Oracle Cloud Infrastructure Generative AI Professional",
  "provider": "Oracle",
  "topics": [
    {
      "id": "ocigenai-01",
      "domain": "Building RAG & LangChain Applications on OCI",
      "title": "OCI Generative AI Agents, Dedicated AI Clusters & Vector Search",
      "definition": "OCI Generative AI provides on-demand and Dedicated AI Clusters for Cohere/Llama models, paired with OCI Generative AI Agents (managed RAG) and Oracle Database 23ai AI Vector Search.",
      "characteristics": [
        "Dedicated AI Clusters provide isolated GPU capacity for fine-tuning (T-Few / LoRA) and predictable high-throughput inference.",
        "OCI Generative AI Agents connect to Object Storage, OCI OpenSearch, or Oracle Database 23ai for grounded RAG.",
        "LangChain integrates with OCI via `ChatOCIGenAI` and `OCIGenAIEmbeddings`."
      ],
      "examTip": "Need predictable throughput, data isolation, or custom fine-tuning on OCI GenAI? Use a Dedicated AI Cluster.",
      "commonTrap": "Using on-demand shared endpoints when the requirement specifies custom fine-tuning or dedicated GPU isolation.",
      "quickCheck": {
        "question": "Which OCI GenAI deployment option is required for fine-tuning a foundation model with T-Few?",
        "answer": "A Dedicated AI Cluster."
      }
    },
    {
      "id": "ocigenai-02",
      "domain": "Large Language Models (LLM) Fundamentals",
      "title": "Transformer Attention Mechanism",
      "definition": "The core architectural foundation of modern LLMs that computes relationships between tokens across input sequences simultaneously.",
      "characteristics": [
        "Relies on self-attention to weigh contextual importance.",
        "Eliminates sequential processing limits of RNNs.",
        "Enables parallel training on large GPU clusters."
      ],
      "examTip": "If an exam question asks how models process long-range dependencies without sequential degradation, the correct answer always points to self-attention mechanisms.",
      "commonTrap": "Confusing attention mechanisms with simple memory caching or assuming attention only looks at immediately preceding tokens.",
      "quickCheck": {
        "question": "What primary architectural innovation allows Transformers to process input sequences in parallel rather than sequentially?",
        "answer": "Self-attention mechanism"
      }
    },
    {
      "id": "ocigenai-03",
      "domain": "Large Language Models (LLM) Fundamentals",
      "title": "Tokenization and Context Window",
      "definition": "The process of converting raw text strings into numerical token IDs and the strict limit on total input-plus-output tokens a model can process.",
      "characteristics": [
        "Subword tokenization breaks rare words into smaller fragments.",
        "Context window includes both prompt and generated completion tokens.",
        "Exceeding the context window results in truncation errors."
      ],
      "examTip": "Always verify whether an application error stems from exceeding the model context window limits versus exceeding rate limits.",
      "commonTrap": "Assuming word count equals token count; remember that average English text yields roughly 0.75 words per token.",
      "quickCheck": {
        "question": "Does the maximum context window of an LLM count only input tokens or both input and output tokens?",
        "answer": "Both input and output tokens combined"
      }
    },
    {
      "id": "ocigenai-04",
      "domain": "Large Language Models (LLM) Fundamentals",
      "title": "Prompt Engineering Strategies",
      "definition": "The practice of structuring natural language instructions to guide LLMs toward producing desired accurate outputs without modifying model weights.",
      "characteristics": [
        "Zero-shot prompting provides tasks without prior examples.",
        "Few-shot prompting includes exemplar input-output pairs.",
        "Chain-of-thought prompting forces step-by-step logical reasoning."
      ],
      "examTip": "When asked how to improve model reasoning accuracy on complex math or logic tasks without retraining, choose Chain-of-Thought prompting.",
      "commonTrap": "Thinking few-shot prompting performs weight updates like fine-tuning; it only influences the immediate inference context.",
      "quickCheck": {
        "question": "Which prompt engineering technique encourages the model to explain intermediate reasoning steps before giving a final answer?",
        "answer": "Chain-of-Thought (CoT) prompting"
      }
    },
    {
      "id": "ocigenai-05",
      "domain": "OCI Generative AI Service",
      "title": "Managed Service Architecture & Hosting",
      "definition": "OCI Generative AI is a fully managed service providing customizable large language models for text generation, summarization, and embeddings.",
      "characteristics": [
        "Offers pre-trained foundational models from providers like Cohere and Meta.",
        "Deploys models on Dedicated AI Clusters for guaranteed throughput.",
        "Integrates natively with OCI IAM, Vault, and Object Storage."
      ],
      "examTip": "Remember that Dedicated AI Clusters are required for hosting fine-tuned custom models and maintaining isolated enterprise workloads.",
      "commonTrap": "Assuming you can fine-tune models directly on shared, multi-tenant endpoints without provisioning a Dedicated AI Cluster.",
      "quickCheck": {
        "question": "What OCI resource must you provision to host custom fine-tuned models or guarantee dedicated GPU capacity?",
        "answer": "Dedicated AI Cluster"
      }
    },
    {
      "id": "ocigenai-06",
      "domain": "OCI Generative AI Service",
      "title": "Fine-Tuning Custom Models",
      "definition": "The supervised training process of adapting a base foundation model using domain-specific datasets stored in OCI Object Storage.",
      "characteristics": [
        "Requires training and validation datasets formatted in JSONlines.",
        "Executed on dedicated cluster units designated for hosting and tuning.",
        "Produces a custom model endpoint for targeted inference calls."
      ],
      "examTip": "When a business requirement mandates training an LLM on proprietary internal HR data, select fine-tuning using OCI Generative AI custom models.",
      "commonTrap": "Confusing fine-tuning with RAG; fine-tuning modifies weights for style/format, whereas RAG supplies external factual knowledge.",
      "quickCheck": {
        "question": "Where must your training dataset be stored when initiating a custom fine-tuning job in OCI Generative AI?",
        "answer": "OCI Object Storage"
      }
    },
    {
      "id": "ocigenai-07",
      "domain": "OCI Generative AI Service",
      "title": "API Endpoints and Inference Parameters",
      "definition": "The runtime controls used when invoking OCI Generative AI service endpoints to dictate response creativity, length, and randomness.",
      "characteristics": [
        "Temperature controls the randomness of token selection.",
        "Top-p limits token sampling to a cumulative probability threshold.",
        "Maximum token limits constrain the length of the generated response."
      ],
      "examTip": "If an exam question mentions needing highly deterministic, factual answers (e.g., code generation or data extraction), set Temperature close to 0.",
      "commonTrap": "Setting both temperature and top-p to maximum values when precision is required, leading to incoherent hallucinations.",
      "quickCheck": {
        "question": "Which inference parameter should you lower to make model outputs more deterministic and repetitive?",
        "answer": "Temperature"
      }
    },
    {
      "id": "ocigenai-08",
      "domain": "Security, Governance, and Evaluation",
      "title": "Data Privacy and Compliance in OCI",
      "definition": "Security measures ensuring customer data isolation, encryption at rest and in transit, and adherence to enterprise compliance standards.",
      "characteristics": [
        "Customer prompts and training data are never used to retrain base models.",
        "Data encrypted using keys managed via OCI Vault and KMS.",
        "Role-Based Access Control (RBAC) enforced strictly via OCI IAM policies."
      ],
      "examTip": "Whenever the exam asks if cloud providers use your enterprise prompts to train public models, the correct security stance for enterprise tiers is absolute isolation.",
      "commonTrap": "Assuming public API endpoints keep data secure without configuring proper OCI IAM compartment boundaries and encryption keys.",
      "quickCheck": {
        "question": "Are customer prompts and fine-tuning datasets used by Oracle to train base foundation models?",
        "answer": "No, data isolation is strictly maintained"
      }
    },
    {
      "id": "ocigenai-09",
      "domain": "Security, Governance, and Evaluation",
      "title": "LLM Guardrails and Toxicity Filtering",
      "definition": "Mechanisms implemented to detect and block harmful, toxic, biased, or prompt-injection content before processing or responding.",
      "characteristics": [
        "Evaluates incoming user prompts for malicious jailbreak attempts.",
        "Filters outgoing model completions for hate speech or PII leaks.",
        "Configurable thresholds to balance strictness and usability."
      ],
      "examTip": "When designing secure enterprise chatbots that must prevent users from extracting system prompts, prioritize input guardrails and moderation filters.",
      "commonTrap": "Relying solely on system prompt instructions to stop malicious jailbreaks instead of implementing programmatic guardrail filters.",
      "quickCheck": {
        "question": "What mechanism intercepts and blocks malicious user prompts or toxic model responses?",
        "answer": "Guardrails / Content moderation filters"
      }
    },
    {
      "id": "ocigenai-10",
      "domain": "Security, Governance, and Evaluation",
      "title": "LLM Evaluation Frameworks",
      "definition": "Systematic methodologies and metrics used to assess model performance, accuracy, hallucination rates, and alignment.",
      "characteristics": [
        "Utilizes automated evaluation benchmarks like Ragas or TruLens.",
        "Measures faithfulness, answer relevance, and context precision in RAG.",
        "Combines human-in-the-loop review with LLM-as-a-judge approaches."
      ],
      "examTip": "In RAG pipeline evaluations, if generated answers contain facts not present in the retrieved source documents, the model fails the faithfulness metric.",
      "commonTrap": "Measuring only raw response speed while ignoring semantic accuracy, hallucination frequency, and grounding metrics.",
      "quickCheck": {
        "question": "Which evaluation metric measures whether the generated answer is strictly derived from the retrieved context?",
        "answer": "Faithfulness"
      }
    }
  ]
};
export default guide;

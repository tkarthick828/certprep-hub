export const track = {
  "id": "oci-genai",
  "slug": "oci-genai",
  "code": "OCI-GENAI",
  "title": "Oracle Cloud Infrastructure Generative AI Professional",
  "provider": "Oracle",
  "interactiveItems": [
    {
      "id": "oci-genai-cli-1",
      "title": "VCN CIDR Allocation",
      "category": "CLI",
      "codeSnippet": "oci network vcn create --compartment-id ocid1.compartment... --cidr-block 10.0.0.0/16 --display-name prod-vcn",
      "tokens": [
        {
          "fragment": "--cidr-block",
          "label": "VCN CIDR Allocation",
          "explanation": "Defines the private IPv4 address space for the Virtual Cloud Network.",
          "examTrap": "Use Service Gateway for private OCI Object Storage access, not NAT Gateway."
        }
      ],
      "relatedDomain": "Building RAG & LangChain Applications on OCI"
    },
    {
      "id": "oci-genai-cli-2",
      "title": "OCI IAM Aggregate Resource-Type",
      "category": "CLI",
      "codeSnippet": "oci iam policy create --compartment-id <tenancy-ocid> --statements '[\"Allow group NetAdmins to manage virtual-network-family in compartment Prod\"]'",
      "tokens": [
        {
          "fragment": "virtual-network-family",
          "label": "OCI IAM Aggregate Resource-Type",
          "explanation": "Grants permissions across VCNs, subnets, route tables, and security lists.",
          "examTrap": "OCI IAM denies by default; explicit Allow statements are required."
        }
      ],
      "relatedDomain": "Large Language Models (LLM) Fundamentals"
    },
    {
      "id": "oci-genai-cli-3",
      "title": "OCI GenAI Serving Mode",
      "category": "Prompt / Config",
      "codeSnippet": "oci generative-ai-inference chat-result --compartment-id <ocid> --serving-mode ON_DEMAND",
      "tokens": [
        {
          "fragment": "ON_DEMAND",
          "label": "OCI GenAI Serving Mode",
          "explanation": "Pay-per-token shared inference for standard foundation models.",
          "examTrap": "T-Few fine-tuning and guaranteed SLA throughput require DEDICATED AI clusters."
        }
      ],
      "relatedDomain": "Large Language Models (LLM) Fundamentals"
    },
    {
      "id": "oci-genai-rule-1",
      "title": "OCI Generative AI Agents, Dedicated AI Clusters & Vector Search",
      "category": "Architecture Rule",
      "codeSnippet": "OCI Generative AI provides on-demand and Dedicated AI Clusters for Cohere/Llama models, paired with OCI Generative AI Agents (managed RAG) and Oracle Database 23ai AI Vector Search.",
      "tokens": [
        {
          "fragment": "Building RAG & LangChain Applications on OCI",
          "label": "OCI Generative AI Agents, Dedicated AI Clusters & Vector Search",
          "explanation": "Dedicated AI Clusters provide isolated GPU capacity for fine-tuning (T-Few / LoRA) and predictable high-throughput inference.",
          "examTrap": "Using on-demand shared endpoints when the requirement specifies custom fine-tuning or dedicated GPU isolation."
        }
      ],
      "relatedDomain": "Building RAG & LangChain Applications on OCI"
    },
    {
      "id": "oci-genai-rule-2",
      "title": "Transformer Attention Mechanism",
      "category": "Architecture Rule",
      "codeSnippet": "The core architectural foundation of modern LLMs that computes relationships between tokens across input sequences simultaneously.",
      "tokens": [
        {
          "fragment": "Large Language Models (LLM) Fundamentals",
          "label": "Transformer Attention Mechanism",
          "explanation": "Relies on self-attention to weigh contextual importance.",
          "examTrap": "Confusing attention mechanisms with simple memory caching or assuming attention only looks at immediately preceding tokens."
        }
      ],
      "relatedDomain": "Large Language Models (LLM) Fundamentals"
    },
    {
      "id": "oci-genai-rule-3",
      "title": "Tokenization and Context Window",
      "category": "Architecture Rule",
      "codeSnippet": "The process of converting raw text strings into numerical token IDs and the strict limit on total input-plus-output tokens a model can process.",
      "tokens": [
        {
          "fragment": "Large Language Models (LLM) Fundamentals",
          "label": "Tokenization and Context Window",
          "explanation": "Subword tokenization breaks rare words into smaller fragments.",
          "examTrap": "Assuming word count equals token count; remember that average English text yields roughly 0.75 words per token."
        }
      ],
      "relatedDomain": "Large Language Models (LLM) Fundamentals"
    },
    {
      "id": "oci-genai-rule-4",
      "title": "Prompt Engineering Strategies",
      "category": "Architecture Rule",
      "codeSnippet": "The practice of structuring natural language instructions to guide LLMs toward producing desired accurate outputs without modifying model weights.",
      "tokens": [
        {
          "fragment": "Large Language Models (LLM) Fundamentals",
          "label": "Prompt Engineering Strategies",
          "explanation": "Zero-shot prompting provides tasks without prior examples.",
          "examTrap": "Thinking few-shot prompting performs weight updates like fine-tuning; it only influences the immediate inference context."
        }
      ],
      "relatedDomain": "Large Language Models (LLM) Fundamentals"
    },
    {
      "id": "oci-genai-rule-5",
      "title": "Managed Service Architecture & Hosting",
      "category": "Architecture Rule",
      "codeSnippet": "OCI Generative AI is a fully managed service providing customizable large language models for text generation, summarization, and embeddings.",
      "tokens": [
        {
          "fragment": "OCI Generative AI Service",
          "label": "Managed Service Architecture & Hosting",
          "explanation": "Offers pre-trained foundational models from providers like Cohere and Meta.",
          "examTrap": "Assuming you can fine-tune models directly on shared, multi-tenant endpoints without provisioning a Dedicated AI Cluster."
        }
      ],
      "relatedDomain": "OCI Generative AI Service"
    }
  ],
  "interviewScenarios": [
    {
      "id": "oci-genai-sc-1",
      "question": "Which OCI GenAI deployment option is required for fine-tuning a foundation model with T-Few?",
      "contextTags": [
        "OCI-GENAI",
        "Building RAG & LangChain Applications on OCI"
      ],
      "keySignals": [
        "Dedicated AI Clusters provide isolated GPU capacity for fine-tuni",
        "OCI Generative AI Agents connect to Object Storage, OCI OpenSearc"
      ],
      "detailedAnswer": "A Dedicated AI Cluster. OCI Generative AI provides on-demand and Dedicated AI Clusters for Cohere/Llama models, paired with OCI Generative AI Agents (managed RAG) and Oracle Database 23ai AI Vector Search.",
      "commonMistake": "Using on-demand shared endpoints when the requirement specifies custom fine-tuning or dedicated GPU isolation."
    },
    {
      "id": "oci-genai-sc-2",
      "question": "What primary architectural innovation allows Transformers to process input sequences in parallel rather than sequentially?",
      "contextTags": [
        "OCI-GENAI",
        "Large Language Models (LLM) Fundamentals"
      ],
      "keySignals": [
        "Relies on self-attention to weigh contextual importance",
        "Eliminates sequential processing limits of RNNs"
      ],
      "detailedAnswer": "Self-attention mechanism The core architectural foundation of modern LLMs that computes relationships between tokens across input sequences simultaneously.",
      "commonMistake": "Confusing attention mechanisms with simple memory caching or assuming attention only looks at immediately preceding tokens."
    },
    {
      "id": "oci-genai-sc-3",
      "question": "Does the maximum context window of an LLM count only input tokens or both input and output tokens?",
      "contextTags": [
        "OCI-GENAI",
        "Large Language Models (LLM) Fundamentals"
      ],
      "keySignals": [
        "Subword tokenization breaks rare words into smaller fragments",
        "Context window includes both prompt and generated completion toke"
      ],
      "detailedAnswer": "Both input and output tokens combined The process of converting raw text strings into numerical token IDs and the strict limit on total input-plus-output tokens a model can process.",
      "commonMistake": "Assuming word count equals token count; remember that average English text yields roughly 0.75 words per token."
    },
    {
      "id": "oci-genai-sc-4",
      "question": "Which prompt engineering technique encourages the model to explain intermediate reasoning steps before giving a final answer?",
      "contextTags": [
        "OCI-GENAI",
        "Large Language Models (LLM) Fundamentals"
      ],
      "keySignals": [
        "Zero-shot prompting provides tasks without prior examples",
        "Few-shot prompting includes exemplar input-output pairs"
      ],
      "detailedAnswer": "Chain-of-Thought (CoT) prompting The practice of structuring natural language instructions to guide LLMs toward producing desired accurate outputs without modifying model weights.",
      "commonMistake": "Thinking few-shot prompting performs weight updates like fine-tuning; it only influences the immediate inference context."
    },
    {
      "id": "oci-genai-sc-5",
      "question": "What OCI resource must you provision to host custom fine-tuned models or guarantee dedicated GPU capacity?",
      "contextTags": [
        "OCI-GENAI",
        "OCI Generative AI Service"
      ],
      "keySignals": [
        "Offers pre-trained foundational models from providers like Cohere",
        "Deploys models on Dedicated AI Clusters for guaranteed throughput"
      ],
      "detailedAnswer": "Dedicated AI Cluster OCI Generative AI is a fully managed service providing customizable large language models for text generation, summarization, and embeddings.",
      "commonMistake": "Assuming you can fine-tune models directly on shared, multi-tenant endpoints without provisioning a Dedicated AI Cluster."
    },
    {
      "id": "oci-genai-sc-6",
      "question": "Where must your training dataset be stored when initiating a custom fine-tuning job in OCI Generative AI?",
      "contextTags": [
        "OCI-GENAI",
        "OCI Generative AI Service"
      ],
      "keySignals": [
        "Requires training and validation datasets formatted in JSONlines",
        "Executed on dedicated cluster units designated for hosting and tu"
      ],
      "detailedAnswer": "OCI Object Storage The supervised training process of adapting a base foundation model using domain-specific datasets stored in OCI Object Storage.",
      "commonMistake": "Confusing fine-tuning with RAG; fine-tuning modifies weights for style/format, whereas RAG supplies external factual knowledge."
    }
  ]
};
export default track;

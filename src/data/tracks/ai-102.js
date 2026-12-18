export const track = {
  "id": "ai-102",
  "slug": "ai-102",
  "code": "AI-102",
  "title": "Microsoft Certified: Azure AI Engineer Associate",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "ai-102-cli-1",
      "title": "AI Service Authentication",
      "category": "CLI",
      "codeSnippet": "az cognitiveservices account keys list -n my-ai -g AiRG",
      "tokens": [
        {
          "fragment": "keys list",
          "label": "AI Service Authentication",
          "explanation": "Retrieves subscription keys; prefer Microsoft Entra ID / Managed Identity in production.",
          "examTrap": "Rotating keys without updating Key Vault references causes 401 outages."
        }
      ],
      "relatedDomain": "Plan and manage an Azure AI solution"
    },
    {
      "id": "ai-102-cli-2",
      "title": "RAG Retrieval Pipeline",
      "category": "Prompt / Config",
      "codeSnippet": "Azure AI Search: Vector + Keyword Hybrid Search + Semantic Ranker",
      "tokens": [
        {
          "fragment": "Semantic Ranker",
          "label": "RAG Retrieval Pipeline",
          "explanation": "Combines BM25 keyword, vector similarity, and L2 semantic reranking.",
          "examTrap": "Vector-only search misses exact product codes/SKUs; use hybrid search."
        }
      ],
      "relatedDomain": "Implement content moderation solutions"
    },
    {
      "id": "ai-102-cli-3",
      "title": "Guardrail Moderation",
      "category": "Prompt / Config",
      "codeSnippet": "Azure AI Content Safety: Hate, SelfHarm, Sexual, Violence (Severity 0-6)",
      "tokens": [
        {
          "fragment": "Content Safety",
          "label": "Guardrail Moderation",
          "explanation": "Filters harmful prompts and completions before returning responses to users.",
          "examTrap": "Always apply Content Safety on both user inputs and model outputs."
        }
      ],
      "relatedDomain": "Implement computer vision solutions"
    }
  ],
  "interviewScenarios": [
    {
      "id": "ai-102-sc-1",
      "question": "How should AI-102 workloads authenticate to Azure services in Plan and manage an Azure AI solution?",
      "contextTags": [
        "AI-102",
        "Plan and manage an Azure AI solution"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Plan and manage an Azure AI solution.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Plan and manage an Azure AI solution accounts for 20% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-sc-2",
      "question": "How should AI-102 workloads authenticate to Azure services in Implement content moderation solutions?",
      "contextTags": [
        "AI-102",
        "Implement content moderation solutions"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement content moderation solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Implement content moderation solutions accounts for 10% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-sc-3",
      "question": "How should AI-102 workloads authenticate to Azure services in Implement computer vision solutions?",
      "contextTags": [
        "AI-102",
        "Implement computer vision solutions"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement computer vision solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Implement computer vision solutions accounts for 15% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-sc-4",
      "question": "How should AI-102 workloads authenticate to Azure services in Implement natural language processing solutions?",
      "contextTags": [
        "AI-102",
        "Implement natural language processing solutions"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement natural language processing solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Implement natural language processing solutions accounts for 25% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-sc-5",
      "question": "How should AI-102 workloads authenticate to Azure services in Implement knowledge mining and document intelligence solutions?",
      "contextTags": [
        "AI-102",
        "Implement knowledge mining and document intelligence solutions"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement knowledge mining and document intelligence solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Implement knowledge mining and document intelligence solutions accounts for 15% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-sc-6",
      "question": "How should AI-102 workloads authenticate to Azure services in Implement generative AI solutions?",
      "contextTags": [
        "AI-102",
        "Implement generative AI solutions"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement generative AI solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Implement generative AI solutions accounts for 15% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    }
  ]
};
export default track;

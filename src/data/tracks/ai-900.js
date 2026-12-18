export const track = {
  "id": "ai-900",
  "slug": "ai-900",
  "code": "AI-900",
  "title": "Microsoft Certified: Azure AI Fundamentals",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "ai-900-cli-1",
      "title": "Microsoft Responsible AI",
      "category": "Architecture Rule",
      "codeSnippet": "Responsible AI: Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, Accountability",
      "tokens": [
        {
          "fragment": "Accountability",
          "label": "Microsoft Responsible AI",
          "explanation": "Defines the 6 core principles governing AI systems on Azure.",
          "examTrap": "Transparency means users should know when they are interacting with AI and how it works."
        }
      ],
      "relatedDomain": "Describe Artificial Intelligence workloads and considerations"
    },
    {
      "id": "ai-900-cli-2",
      "title": "Computer Vision Workloads",
      "category": "Prompt / Config",
      "codeSnippet": "Azure AI Vision: Image Analysis | OCR | Face Detection",
      "tokens": [
        {
          "fragment": "OCR",
          "label": "Computer Vision Workloads",
          "explanation": "Extracts printed and handwritten text from images and documents.",
          "examTrap": "Use Azure AI Document Intelligence for structured forms/invoices, not basic OCR."
        }
      ],
      "relatedDomain": "Describe fundamental principles of machine learning on Azure"
    },
    {
      "id": "ai-900-cli-3",
      "title": "Azure OpenAI Resource",
      "category": "CLI",
      "codeSnippet": "az cognitiveservices account create -n my-ai -g AiRG --kind OpenAI --sku S0 -l eastus",
      "tokens": [
        {
          "fragment": "--kind OpenAI",
          "label": "Azure OpenAI Resource",
          "explanation": "Provisions an Azure OpenAI Service endpoint in a supported region.",
          "examTrap": "Azure OpenAI requires applying for access and selecting a supported region."
        }
      ],
      "relatedDomain": "Describe features of computer vision workloads on Azure"
    }
  ],
  "interviewScenarios": [
    {
      "id": "ai-900-sc-1",
      "question": "How should AI-900 workloads authenticate to Azure services in Describe Artificial Intelligence workloads and considerations?",
      "contextTags": [
        "AI-900",
        "Describe Artificial Intelligence workloads and considerations"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Describe Artificial Intelligence workloads and considerations.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Describe Artificial Intelligence workloads and considerations accounts for 20% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-sc-2",
      "question": "How should AI-900 workloads authenticate to Azure services in Describe fundamental principles of machine learning on Azure?",
      "contextTags": [
        "AI-900",
        "Describe fundamental principles of machine learning on Azure"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Describe fundamental principles of machine learning on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Describe fundamental principles of machine learning on Azure accounts for 20% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-sc-3",
      "question": "How should AI-900 workloads authenticate to Azure services in Describe features of computer vision workloads on Azure?",
      "contextTags": [
        "AI-900",
        "Describe features of computer vision workloads on Azure"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Describe features of computer vision workloads on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Describe features of computer vision workloads on Azure accounts for 15% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-sc-4",
      "question": "How should AI-900 workloads authenticate to Azure services in Describe features of Natural Language Processing (NLP) workloads on Azure?",
      "contextTags": [
        "AI-900",
        "Describe features of Natural Language Processing (NLP) workloads on Azure"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Describe features of Natural Language Processing (NLP) workloads on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Describe features of Natural Language Processing (NLP) workloads on Azure accounts for 15% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-sc-5",
      "question": "How should AI-900 workloads authenticate to Azure services in Describe features of generative AI workloads on Azure?",
      "contextTags": [
        "AI-900",
        "Describe features of generative AI workloads on Azure"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Describe features of generative AI workloads on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Describe features of generative AI workloads on Azure accounts for 30% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    }
  ]
};
export default track;

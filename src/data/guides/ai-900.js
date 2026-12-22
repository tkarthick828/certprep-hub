export const guide = {
  "id": "ai-900",
  "code": "AI-900",
  "title": "Microsoft Certified: Azure AI Fundamentals",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "ai-900-t-1",
      "domain": "Describe Artificial Intelligence workloads and considerations",
      "title": "Describe Artificial Intelligence workloads and considerations Core Patterns",
      "definition": "Describe Artificial Intelligence workloads and considerations accounts for 20% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe Artificial Intelligence workloads and considerations.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe Artificial Intelligence workloads and considerations (20% weight).",
      "quickCheck": {
        "question": "How should AI-900 workloads authenticate to Azure services in Describe Artificial Intelligence workloads and considerations?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-t-2",
      "domain": "Describe fundamental principles of machine learning on Azure",
      "title": "Describe fundamental principles of machine learning on Azure Core Patterns",
      "definition": "Describe fundamental principles of machine learning on Azure accounts for 20% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe fundamental principles of machine learning on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe fundamental principles of machine learning on Azure (20% weight).",
      "quickCheck": {
        "question": "How should AI-900 workloads authenticate to Azure services in Describe fundamental principles of machine learning on Azure?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-t-3",
      "domain": "Describe features of computer vision workloads on Azure",
      "title": "Describe features of computer vision workloads on Azure Core Patterns",
      "definition": "Describe features of computer vision workloads on Azure accounts for 15% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe features of computer vision workloads on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe features of computer vision workloads on Azure (15% weight).",
      "quickCheck": {
        "question": "How should AI-900 workloads authenticate to Azure services in Describe features of computer vision workloads on Azure?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-t-4",
      "domain": "Describe features of Natural Language Processing (NLP) workloads on Azure",
      "title": "Describe features of Natural Language Processing (NLP) workloads on Azure Core Patterns",
      "definition": "Describe features of Natural Language Processing (NLP) workloads on Azure accounts for 15% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe features of Natural Language Processing (NLP) workloads on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe features of Natural Language Processing (NLP) workloads on Azure (15% weight).",
      "quickCheck": {
        "question": "How should AI-900 workloads authenticate to Azure services in Describe features of Natural Language Processing (NLP) workloads on Azure?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-t-5",
      "domain": "Describe features of generative AI workloads on Azure",
      "title": "Describe features of generative AI workloads on Azure Core Patterns",
      "definition": "Describe features of generative AI workloads on Azure accounts for 30% of the AI-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe features of generative AI workloads on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe features of generative AI workloads on Azure (30% weight).",
      "quickCheck": {
        "question": "How should AI-900 workloads authenticate to Azure services in Describe features of generative AI workloads on Azure?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-900-t-6",
      "domain": "Describe Artificial Intelligence workloads and considerations",
      "title": "A multinational shipping company needs to build a real-time…",
      "definition": "Custom Translator allows organizations to build translation systems that understand terminology used in their specific business domain by utilizing parallel documents and custom glossaries. This ensures the required legal consistency.",
      "characteristics": [
        "Best Practice: Custom Translator feature with parallel training documents and specialized domain glossaries.",
        "Why distractors fail: The standard REST API does not support persistent domain terminology customization without glossaries.",
        "Why distractors fail: Language classification is used for categorizing text, not for generating custom translations."
      ],
      "examTip": "Custom Translator feature with parallel training documents and specialized domain glossaries.",
      "quickCheck": {
        "question": "A multinational shipping company needs to build a real-time translation tool for customer support agents using Azure AI Translator. The legal department mandates that domain-specific shipping terminology must remain completely consistent across translations and never be mistranslated by the base models. Which specific capability must the integration engineering team implement to satisfy this mandate?",
        "answer": "Custom Translator feature with parallel training documents and specialized domain glossaries."
      },
      "commonTrap": "The standard REST API does not support persistent domain terminology customization without glossaries."
    },
    {
      "id": "ai-900-t-7",
      "domain": "Describe fundamental principles of machine learning on Azure",
      "title": "A financial auditing firm needs to evaluate an automated…",
      "definition": "Model interpretability tools in Azure Machine Learning provide insights into feature importance, helping stakeholders understand how individual predictions are derived.",
      "characteristics": [
        "Best Practice: Use model interpretability features to calculate feature importance and explain individual model predictions.",
        "Why distractors fail: Hyperparameter tuning optimizes model performance metrics rather than explaining feature impact.",
        "Why distractors fail: Clustering reorganizes data points but does not explain feature contributions for specific predictions."
      ],
      "examTip": "Use model interpretability features to calculate feature importance and explain individual model predictions.",
      "quickCheck": {
        "question": "A financial auditing firm needs to evaluate an automated machine learning model deployed in Azure before approving it for production regulatory reporting. The auditors require transparency into how the model generated specific credit risk predictions for individual applicants. Which capability should the data science team use to explain feature contributions and model decisions?",
        "answer": "Use model interpretability features to calculate feature importance and explain individual model predictions."
      },
      "commonTrap": "Hyperparameter tuning optimizes model performance metrics rather than explaining feature impact."
    },
    {
      "id": "ai-900-t-8",
      "domain": "Describe features of computer vision workloads on Azure",
      "title": "A retail chain needs to extract pricing and product…",
      "definition": "Document Intelligence is specifically optimized for extracting structured data like key-value pairs and tables from diverse document layouts. It handles varied fonts and languages better than a standard OCR-only approach in this context.",
      "characteristics": [
        "Best Practice: Deploy Azure AI Document Intelligence to leverage pre-trained models capable of reading text, tables, and keys from diverse document types.",
        "Why distractors fail: While the Read API extracts text, Document Intelligence is better suited for the structural extraction of key-value pairs on labels.",
        "Why distractors fail: Azure AI Search is an indexing and retrieval engine, not a tool for extracting raw text and data values from unstructured image files."
      ],
      "examTip": "Deploy Azure AI Document Intelligence to leverage pre-trained models capable of reading text, tables, and keys from diverse document types.",
      "quickCheck": {
        "question": "A retail chain needs to extract pricing and product names from thousands of varying physical shelf labels across multiple international stores. The labels use inconsistent fonts, different language scripts, and varying layouts. The solution must support high-throughput extraction while ensuring the service can identify both machine-printed text and handwritten annotations on these labels. Which Azure service should the company deploy to best handle this diverse document extraction requirement?",
        "answer": "Deploy Azure AI Document Intelligence to leverage pre-trained models capable of reading text, tables, and keys from diverse document types."
      },
      "commonTrap": "While the Read API extracts text, Document Intelligence is better suited for the structural extraction of key-value pairs on labels."
    },
    {
      "id": "ai-900-t-9",
      "domain": "Describe features of Natural Language Processing (NLP) workloads on Azure",
      "title": "Your financial services company is integrating Azure AI Language…",
      "definition": "Customer-Managed Keys (CMK) allow organizations to maintain control over the encryption keys used for service data. Using Azure Key Vault provides the necessary infrastructure to manage and rotate these keys securely.",
      "characteristics": [
        "Best Practice: Configure the Azure AI Language resource to use Customer-Managed Keys (CMK) stored in an Azure Key Vault instance with proper access policies.",
        "Why distractors fail: Azure Information Protection applies labels for classification but does not handle the encryption of data at rest for the AI service.",
        "Why distractors fail: Platform-Managed Keys are managed by Microsoft, failing the requirement for internal control over key management."
      ],
      "examTip": "Configure the Azure AI Language resource to use Customer-Managed Keys (CMK) stored in an Azure Key Vault instance with proper access policies.",
      "quickCheck": {
        "question": "Your financial services company is integrating Azure AI Language to extract entities from customer transaction records. The security team requires that the encryption keys used to protect the data at rest are managed and rotated by the company's internal security team. You must configure the Azure AI Language service to support this requirement while ensuring the service remains functional for the existing internal application pipeline.",
        "answer": "Configure the Azure AI Language resource to use Customer-Managed Keys (CMK) stored in an Azure Key Vault instance with proper access policies."
      },
      "commonTrap": "Azure Information Protection applies labels for classification but does not handle the encryption of data at rest for the AI service."
    },
    {
      "id": "ai-900-t-10",
      "domain": "Describe features of generative AI workloads on Azure",
      "title": "An e-commerce platform needs to provide personalized shopping recommendations…",
      "definition": "RAG enables the model to access external, real-time data sources to ground its responses, which is the most effective way to prevent hallucinations for dynamic inventory. This approach is more cost-effective and accurate than full fine-tuning for frequently changing data.",
      "characteristics": [
        "Best Practice: Implement the Retrieval-Augmented Generation (RAG) pattern to ground model responses in real-time inventory database information.",
        "Why distractors fail: Full fine-tuning is inefficient for dynamic data like inventory and does not guarantee the model will access current stock levels.",
        "Why distractors fail: Prompt engineering cannot reliably predict real-time stock levels, leading to high rates of hallucination and inaccurate results."
      ],
      "examTip": "Implement the Retrieval-Augmented Generation (RAG) pattern to ground model responses in real-time inventory database information.",
      "quickCheck": {
        "question": "An e-commerce platform needs to provide personalized shopping recommendations based on historical customer purchase data. They plan to use Azure OpenAI but require the model to incorporate private, domain-specific inventory context that is not included in the original training set. The architecture must minimize hallucinations and ensure the responses are grounded in current stock levels. Which approach should the developers implement to ensure the model remains accurate and contextually relevant?",
        "answer": "Implement the Retrieval-Augmented Generation (RAG) pattern to ground model responses in real-time inventory database information."
      },
      "commonTrap": "Full fine-tuning is inefficient for dynamic data like inventory and does not guarantee the model will access current stock levels."
    }
  ]
};
export default guide;

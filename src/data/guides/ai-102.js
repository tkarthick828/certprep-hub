export const guide = {
  "id": "ai-102",
  "code": "AI-102",
  "title": "Microsoft Certified: Azure AI Engineer Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "ai-102-t-1",
      "domain": "Plan and manage an Azure AI solution",
      "title": "Plan and manage an Azure AI solution Core Patterns",
      "definition": "Plan and manage an Azure AI solution accounts for 20% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Plan and manage an Azure AI solution.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Plan and manage an Azure AI solution (20% weight).",
      "quickCheck": {
        "question": "How should AI-102 workloads authenticate to Azure services in Plan and manage an Azure AI solution?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-t-2",
      "domain": "Implement content moderation solutions",
      "title": "Implement content moderation solutions Core Patterns",
      "definition": "Implement content moderation solutions accounts for 10% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement content moderation solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement content moderation solutions (10% weight).",
      "quickCheck": {
        "question": "How should AI-102 workloads authenticate to Azure services in Implement content moderation solutions?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-t-3",
      "domain": "Implement computer vision solutions",
      "title": "Implement computer vision solutions Core Patterns",
      "definition": "Implement computer vision solutions accounts for 15% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement computer vision solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement computer vision solutions (15% weight).",
      "quickCheck": {
        "question": "How should AI-102 workloads authenticate to Azure services in Implement computer vision solutions?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-t-4",
      "domain": "Implement natural language processing solutions",
      "title": "Implement natural language processing solutions Core Patterns",
      "definition": "Implement natural language processing solutions accounts for 25% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement natural language processing solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement natural language processing solutions (25% weight).",
      "quickCheck": {
        "question": "How should AI-102 workloads authenticate to Azure services in Implement natural language processing solutions?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-t-5",
      "domain": "Implement knowledge mining and document intelligence solutions",
      "title": "Implement knowledge mining and document intelligence solutions Core Patterns",
      "definition": "Implement knowledge mining and document intelligence solutions accounts for 15% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement knowledge mining and document intelligence solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement knowledge mining and document intelligence solutions (15% weight).",
      "quickCheck": {
        "question": "How should AI-102 workloads authenticate to Azure services in Implement knowledge mining and document intelligence solutions?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-t-6",
      "domain": "Implement generative AI solutions",
      "title": "Implement generative AI solutions Core Patterns",
      "definition": "Implement generative AI solutions accounts for 15% of the AI-102 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement generative AI solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement generative AI solutions (15% weight).",
      "quickCheck": {
        "question": "How should AI-102 workloads authenticate to Azure services in Implement generative AI solutions?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "ai-102-t-7",
      "domain": "Implement content moderation solutions",
      "title": "Your media streaming company requires an automated content moderation…",
      "definition": "Synchronous integration via Event Grid and Content Safety provides the lowest latency for immediate content moderation. This architecture ensures that harmful content is identified and flagged directly at the point of ingestion.",
      "characteristics": [
        "Best Practice: Utilize Azure AI Content Safety API with synchronous REST calls triggered by an Event Grid subscription to scan images immediately upon upload.",
        "Why distractors fail: Periodic polling introduces significant latency and overhead, failing the real-time requirement.",
        "Why distractors fail: Maintaining an open-source model incurs high operational complexity and lacks built-in safety features."
      ],
      "examTip": "Utilize Azure AI Content Safety API with synchronous REST calls triggered by an Event Grid subscription to scan images immediately upon upload.",
      "quickCheck": {
        "question": "Your media streaming company requires an automated content moderation solution for user-uploaded profile pictures to detect PII and offensive imagery. You must ensure low latency during the upload process and provide a mechanism to immediately flag images violating community standards before they reach the database. Given the requirement for high-throughput processing and integration with existing Azure Blob Storage, which configuration best satisfies your compliance and performance mandates?",
        "answer": "Utilize Azure AI Content Safety API with synchronous REST calls triggered by an Event Grid subscription to scan images immediately upon upload."
      },
      "commonTrap": "Periodic polling introduces significant latency and overhead, failing the real-time requirement."
    },
    {
      "id": "ai-102-t-8",
      "domain": "Implement computer vision solutions",
      "title": "An enterprise developer hardcoded an Azure AI Vision subscription…",
      "definition": "Regenerating the compromised key immediately invalidates it, preventing unauthorized external access while you update your application configuration to use the secondary key or a new credential.",
      "characteristics": [
        "Best Practice: Regenerate the compromised key in the Azure portal or via Azure CLI to instantly invalidate the exposed credential.",
        "Why distractors fail: Revoking Microsoft Entra roles does not invalidate static subscription keys used for basic authentication.",
        "Why distractors fail: Deleting the entire resource group is an overly disruptive measure when key regeneration resolves the exposure."
      ],
      "examTip": "Regenerate the compromised key in the Azure portal or via Azure CLI to instantly invalidate the exposed credential.",
      "quickCheck": {
        "question": "An enterprise developer hardcoded an Azure AI Vision subscription key into a script that was accidentally committed to a public GitHub repository. Security systems detected the exposed key immediately. What is the immediate first remediation step you must take to secure the environment?",
        "answer": "Regenerate the compromised key in the Azure portal or via Azure CLI to instantly invalidate the exposed credential."
      },
      "commonTrap": "Revoking Microsoft Entra roles does not invalidate static subscription keys used for basic authentication."
    },
    {
      "id": "ai-102-t-9",
      "domain": "Implement natural language processing solutions",
      "title": "A global news agency is developing a dashboard that…",
      "definition": "The Sentiment Analysis feature is specifically designed to handle multi-language input and provide both document and sentence-level scores. It is optimized for the low-latency, high-frequency requirements of a real-time dashboard application.",
      "characteristics": [
        "Best Practice: Deploy the Azure AI Language Sentiment Analysis feature which supports multi-language text and provides granular sentence-level scoring.",
        "Why distractors fail: Training a custom ML model is unnecessary overhead when a managed pre-built service already fulfills the latency and functionality criteria.",
        "Why distractors fail: Opinion mining provides granular aspect-based sentiment, but it is computationally heavier and slower than standard sentiment analysis."
      ],
      "examTip": "Deploy the Azure AI Language Sentiment Analysis feature which supports multi-language text and provides granular sentence-level scoring.",
      "quickCheck": {
        "question": "A global news agency is developing a dashboard that displays real-time sentiment trends for various international topics. The application must process high-frequency text streams from multiple sources in different languages. You must select an Azure AI Language feature that provides a sentiment score for each sentence and the overall document, while minimizing latency to ensure the dashboard remains responsive during peak traffic periods without needing manual language detection.",
        "answer": "Deploy the Azure AI Language Sentiment Analysis feature which supports multi-language text and provides granular sentence-level scoring."
      },
      "commonTrap": "Training a custom ML model is unnecessary overhead when a managed pre-built service already fulfills the latency and functionality criteria."
    },
    {
      "id": "ai-102-t-10",
      "domain": "Implement knowledge mining and document intelligence solutions",
      "title": "An enterprise search team configures an Azure AI Search…",
      "definition": "Chunking large documents into smaller text fragments using splitting skills prevents custom WebApi payloads from exceeding payload limits and execution timeouts. This guarantees reliable execution within stateless API constraints.",
      "characteristics": [
        "Best Practice: Refactor the skillset pipeline to utilize document splitting cognitive skills and chunk text payloads prior to calling the custom WebApi.",
        "Why distractors fail: Azure AI Search does not permit manual adjustment of internal WebApi skill execution timeout thresholds beyond predefined system limits.",
        "Why distractors fail: Processing payloads synchronously within a single request exacerbates timeout errors when handling massive document strings."
      ],
      "examTip": "Refactor the skillset pipeline to utilize document splitting cognitive skills and chunk text payloads prior to calling the custom WebApi.",
      "quickCheck": {
        "question": "An enterprise search team configures an Azure AI Search index to ingest unstructured technical manuals stored in Azure Blob Storage using a custom skillset. During execution, the cognitive skillset fails intermittently because a custom WebApi skill times out when processing exceptionally large documents containing thousands of paragraphs. What is the most resilient architectural remediation for this timeout bottleneck?",
        "answer": "Refactor the skillset pipeline to utilize document splitting cognitive skills and chunk text payloads prior to calling the custom WebApi."
      },
      "commonTrap": "Azure AI Search does not permit manual adjustment of internal WebApi skill execution timeout thresholds beyond predefined system limits."
    }
  ]
};
export default guide;

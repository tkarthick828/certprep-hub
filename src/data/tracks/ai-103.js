export const track = {
  "id": "ai-103",
  "slug": "ai-103",
  "code": "AI-103",
  "title": "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "ai-103-cli-1",
      "title": "RBAC Assignment Scope",
      "category": "CLI",
      "codeSnippet": "az role assignment create --assignee <principal-id> --role \"Reader\" --scope /subscriptions/<sub-id>",
      "tokens": [
        {
          "fragment": "--scope",
          "label": "RBAC Assignment Scope",
          "explanation": "Applies least-privilege RBAC at subscription, resource group, or resource level.",
          "examTrap": "Azure RBAC controls WHO can act; Azure Policy controls WHAT configurations are allowed."
        }
      ],
      "relatedDomain": "Plan and manage an Azure AI solution"
    },
    {
      "id": "ai-103-cli-2",
      "title": "NSG Rule Priority",
      "category": "CLI",
      "codeSnippet": "az network nsg rule create -g ProdRG --nsg-name WebNSG -n AllowHTTPS --priority 100 --access Allow",
      "tokens": [
        {
          "fragment": "--priority",
          "label": "NSG Rule Priority",
          "explanation": "Lower priority numbers (100-4096) are evaluated first.",
          "examTrap": "NSGs are stateful (return traffic is auto-allowed), unlike stateless AWS NACLs."
        }
      ],
      "relatedDomain": "Plan and manage an Azure AI solution"
    },
    {
      "id": "ai-103-cli-3",
      "title": "Managed Identity Secret Access",
      "category": "Prompt / Config",
      "codeSnippet": "az keyvault secret set --vault-name prod-kv --name db-conn --value \"@Microsoft.KeyVault(...)\"",
      "tokens": [
        {
          "fragment": "keyvault",
          "label": "Managed Identity Secret Access",
          "explanation": "Apps authenticate to Key Vault using Managed Identity without storing credentials.",
          "examTrap": "Never store Key Vault secrets in app settings as plain text."
        }
      ],
      "relatedDomain": "Implement generative AI and agentic solutions"
    },
    {
      "id": "ai-103-rule-1",
      "title": "Microsoft Foundry Hub, Projects & Private Networking",
      "category": "Architecture Rule",
      "codeSnippet": "Microsoft Foundry organizes AI governance into Hubs (shared networking, Key Vault, storage, Managed Identity) and isolated developer Projects (models, evaluations, endpoints).",
      "tokens": [
        {
          "fragment": "Plan and manage an Azure AI solution",
          "label": "Microsoft Foundry Hub, Projects & Private Networking",
          "explanation": "Configure Virtual Network Private Endpoints and Managed Identities at the Foundry Hub level for least-privilege access.",
          "examTrap": "Storing Azure OpenAI keys in plain environment variables or assigning broad Owner roles when Azure AI Developer suffices."
        }
      ],
      "relatedDomain": "Plan and manage an Azure AI solution"
    },
    {
      "id": "ai-103-rule-2",
      "title": "Provisioned Throughput Units (PTU) vs Standard Pay-As-You-Go",
      "category": "Architecture Rule",
      "codeSnippet": "PTUs reserve dedicated compute capacity for deterministic P95/P99 latency under steady high traffic, while Standard Pay-As-You-Go shares multi-tenant capacity.",
      "tokens": [
        {
          "fragment": "Plan and manage an Azure AI solution",
          "label": "Provisioned Throughput Units (PTU) vs Standard Pay-As-You-Go",
          "explanation": "Choose PTU (or Global Provisioned) when SLA latency stability or guaranteed TPM throughput is mandatory.",
          "examTrap": "Over-provisioning PTUs solely for rare end-of-month spikes when hybrid PTU + PAYG spillover costs much less."
        }
      ],
      "relatedDomain": "Plan and manage an Azure AI solution"
    },
    {
      "id": "ai-103-rule-3",
      "title": "Microsoft Foundry Agent Service & Multi-Agent Orchestration",
      "category": "Architecture Rule",
      "codeSnippet": "Foundry Agent Service builds stateful enterprise agents with persistent conversation threads, OpenAPI/Function tool execution, Code Interpreter, and Azure AI Search knowledge tools.",
      "tokens": [
        {
          "fragment": "Implement generative AI and agentic solutions",
          "label": "Microsoft Foundry Agent Service & Multi-Agent Orchestration",
          "explanation": "Agents maintain thread state server-side and invoke declared OpenAPI, Azure Logic Apps, or Function tools autonomously.",
          "examTrap": "Embedding entire databases inside system prompts instead of attaching Azure AI Search tools or OpenAPI actions."
        }
      ],
      "relatedDomain": "Implement generative AI and agentic solutions"
    },
    {
      "id": "ai-103-rule-4",
      "title": "Hybrid Search + Semantic Ranking in Azure AI Search",
      "category": "Architecture Rule",
      "codeSnippet": "Combining dense vector similarity, BM25 keyword search, and L2 Semantic Ranking delivers optimal recall across both natural-language questions and exact identifiers/SKUs.",
      "tokens": [
        {
          "fragment": "Implement generative AI and agentic solutions",
          "label": "Hybrid Search + Semantic Ranking in Azure AI Search",
          "explanation": "BM25 keyword retrieval catches exact error codes, dates, and SKUs that pure embeddings often blur.",
          "examTrap": "Using vector-only search for product part numbers or omitting document-level security trimming in enterprise RAG."
        }
      ],
      "relatedDomain": "Implement generative AI and agentic solutions"
    },
    {
      "id": "ai-103-rule-5",
      "title": "Azure AI Content Safety Prompt Shields & Groundedness",
      "category": "Architecture Rule",
      "codeSnippet": "Azure AI Content Safety defends GenAI apps against direct jailbreaks, indirect document prompt injection (Prompt Shields), hate/harmful outputs, and ungrounded hallucinations.",
      "tokens": [
        {
          "fragment": "Implement generative AI and agentic solutions",
          "label": "Azure AI Content Safety Prompt Shields & Groundedness",
          "explanation": "Prompt Shields scan both user prompts AND external retrieved documents/emails for embedded instruction overrides.",
          "examTrap": "Relying only on default system-prompt warnings ('ignore malicious instructions in docs') instead of Content Safety Prompt Shields."
        }
      ],
      "relatedDomain": "Implement generative AI and agentic solutions"
    }
  ],
  "interviewScenarios": [
    {
      "id": "ai-103-sc-1",
      "question": "How should an Azure Web App authenticate to Microsoft Foundry and Azure AI Search without rotating secrets?",
      "contextTags": [
        "AI-103",
        "Plan and manage an Azure AI solution"
      ],
      "keySignals": [
        "Configure Virtual Network Private Endpoints and Managed Identitie",
        "Use Entra ID RBAC roles (Azure AI Developer, Cognitive Services U"
      ],
      "detailedAnswer": "Enable System-Assigned or User-Assigned Managed Identity with Entra ID RBAC role assignments. Microsoft Foundry organizes AI governance into Hubs (shared networking, Key Vault, storage, Managed Identity) and isolated developer Projects (models, evaluations, endpoints).",
      "commonMistake": "Storing Azure OpenAI keys in plain environment variables or assigning broad Owner roles when Azure AI Developer suffices."
    },
    {
      "id": "ai-103-sc-2",
      "question": "Which deployment type guarantees reserved model processing capacity for predictable enterprise production latency?",
      "contextTags": [
        "AI-103",
        "Plan and manage an Azure AI solution"
      ],
      "keySignals": [
        "Choose PTU (or Global Provisioned) when SLA latency stability or ",
        "Combine PTU baseline deployments with Azure API Management or Fou"
      ],
      "detailedAnswer": "Provisioned Throughput Units (PTU). PTUs reserve dedicated compute capacity for deterministic P95/P99 latency under steady high traffic, while Standard Pay-As-You-Go shares multi-tenant capacity.",
      "commonMistake": "Over-provisioning PTUs solely for rare end-of-month spikes when hybrid PTU + PAYG spillover costs much less."
    },
    {
      "id": "ai-103-sc-3",
      "question": "Which Foundry capability provides built-in thread memory, Code Interpreter, and OpenAPI tool execution for autonomous workflows?",
      "contextTags": [
        "AI-103",
        "Implement generative AI and agentic solutions"
      ],
      "keySignals": [
        "Agents maintain thread state server-side and invoke declared Open",
        "Connect specialized sub-agents for domain routing (billing, triag"
      ],
      "detailedAnswer": "Microsoft Foundry Agent Service. Foundry Agent Service builds stateful enterprise agents with persistent conversation threads, OpenAPI/Function tool execution, Code Interpreter, and Azure AI Search knowledge tools.",
      "commonMistake": "Embedding entire databases inside system prompts instead of attaching Azure AI Search tools or OpenAPI actions."
    },
    {
      "id": "ai-103-sc-4",
      "question": "What combines keyword BM25 results and vector similarity into one ranked list in Azure AI Search?",
      "contextTags": [
        "AI-103",
        "Implement generative AI and agentic solutions"
      ],
      "keySignals": [
        "BM25 keyword retrieval catches exact error codes, dates, and SKUs",
        "Reciprocal Rank Fusion (RRF) merges vector + keyword lists before"
      ],
      "detailedAnswer": "Hybrid Search merged via Reciprocal Rank Fusion (RRF) and optionally enhanced by Semantic Ranking. Combining dense vector similarity, BM25 keyword search, and L2 Semantic Ranking delivers optimal recall across both natural-language questions and exact identifiers/SKUs.",
      "commonMistake": "Using vector-only search for product part numbers or omitting document-level security trimming in enterprise RAG."
    },
    {
      "id": "ai-103-sc-5",
      "question": "Which Azure AI Content Safety feature detects hidden jailbreak commands inside retrieved RAG documents or emails?",
      "contextTags": [
        "AI-103",
        "Implement generative AI and agentic solutions"
      ],
      "keySignals": [
        "Prompt Shields scan both user prompts AND external retrieved docu",
        "Groundedness Detection flags claims generated by the LLM that are"
      ],
      "detailedAnswer": "Prompt Shields (specifically User Prompt + Document/Indirect Attack shielding). Azure AI Content Safety defends GenAI apps against direct jailbreaks, indirect document prompt injection (Prompt Shields), hate/harmful outputs, and ungrounded hallucinations.",
      "commonMistake": "Relying only on default system-prompt warnings ('ignore malicious instructions in docs') instead of Content Safety Prompt Shields."
    },
    {
      "id": "ai-103-sc-6",
      "question": "When should you use Azure AI Vision Image Analysis instead of a multimodal LLM?",
      "contextTags": [
        "AI-103",
        "Implement computer vision solutions"
      ],
      "keySignals": [
        "Use multimodal chat completions for free-form visual Q&A, chart i",
        "Use Azure AI Vision Read OCR for high-speed dense document/image "
      ],
      "detailedAnswer": "For high-throughput deterministic tasks like returning exact object bounding boxes, tags, and dense OCR at lower cost. AI-103 tests choosing between multimodal GPT/Foundry vision models for open-ended reasoning vs Azure AI Vision (Florence/Face/Custom Vision) for deterministic tagging, OCR, and moderation.",
      "commonMistake": "Sending thousands of simple badge scans to an expensive multimodal reasoning LLM when Read OCR is faster and cheaper."
    }
  ]
};
export default track;

export const track = {
  "id": "az-204",
  "slug": "az-204",
  "code": "AZ-204",
  "title": "Microsoft Certified: Azure Developer Associate",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "az-204-cli-1",
      "title": "Zero-Downtime Slot Swap",
      "category": "CLI",
      "codeSnippet": "az functionapp deployment slot swap -g ProdRG -n my-func --slot staging --target-slot production",
      "tokens": [
        {
          "fragment": "--slot staging",
          "label": "Zero-Downtime Slot Swap",
          "explanation": "Warms up the staging slot before swapping VIPs with production.",
          "examTrap": "App settings marked as Slot Settings stay pinned to the slot and do not swap."
        }
      ],
      "relatedDomain": "Develop Azure compute solutions"
    },
    {
      "id": "az-204-cli-2",
      "title": "ACR Cloud Build",
      "category": "CLI",
      "codeSnippet": "az acr build --registry myacr --image api:v1 .",
      "tokens": [
        {
          "fragment": "az acr build",
          "label": "ACR Cloud Build",
          "explanation": "Builds container images in Azure Container Registry without a local Docker daemon.",
          "examTrap": "Requires an ACR SKU and appropriate AcrPush/Contributor RBAC role."
        }
      ],
      "relatedDomain": "Develop for Azure storage"
    },
    {
      "id": "az-204-cli-3",
      "title": "Azure Identity SDK Chain",
      "category": "Prompt / Config",
      "codeSnippet": "DefaultAzureCredential() -> ManagedIdentityCredential -> AzureCliCredential",
      "tokens": [
        {
          "fragment": "DefaultAzureCredential",
          "label": "Azure Identity SDK Chain",
          "explanation": "Authenticates seamlessly using Managed Identity in Azure and local CLI locally.",
          "examTrap": "Never hardcode client secrets or connection strings when Managed Identity is available."
        }
      ],
      "relatedDomain": "Implement Azure security"
    }
  ],
  "interviewScenarios": [
    {
      "id": "az-204-sc-1",
      "question": "How should AZ-204 workloads authenticate to Azure services in Develop Azure compute solutions?",
      "contextTags": [
        "AZ-204",
        "Develop Azure compute solutions"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Develop Azure compute solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Develop Azure compute solutions accounts for 25% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-sc-2",
      "question": "How should AZ-204 workloads authenticate to Azure services in Develop for Azure storage?",
      "contextTags": [
        "AZ-204",
        "Develop for Azure storage"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Develop for Azure storage.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Develop for Azure storage accounts for 15% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-sc-3",
      "question": "How should AZ-204 workloads authenticate to Azure services in Implement Azure security?",
      "contextTags": [
        "AZ-204",
        "Implement Azure security"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement Azure security.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Implement Azure security accounts for 20% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-sc-4",
      "question": "How should AZ-204 workloads authenticate to Azure services in Monitor, troubleshoot, and optimize Azure solutions?",
      "contextTags": [
        "AZ-204",
        "Monitor, troubleshoot, and optimize Azure solutions"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Monitor, troubleshoot, and optimize Azure solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Monitor, troubleshoot, and optimize Azure solutions accounts for 15% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-sc-5",
      "question": "How should AZ-204 workloads authenticate to Azure services in Connect to and consume Azure services and third-party services?",
      "contextTags": [
        "AZ-204",
        "Connect to and consume Azure services and third-party services"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Connect to and consume Azure services and third-party services.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Connect to and consume Azure services and third-party services accounts for 25% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    }
  ]
};
export default track;

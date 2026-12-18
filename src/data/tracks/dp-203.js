export const track = {
  "id": "dp-203",
  "slug": "dp-203",
  "code": "DP-203",
  "title": "Microsoft Certified: Azure Data Engineer Associate",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "dp-203-rule-1",
      "title": "Design and implement data storage Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Design and implement data storage accounts for 20% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Design and implement data storage",
          "label": "Design and implement data storage Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Design and implement data storage.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Design and implement data storage"
    },
    {
      "id": "dp-203-rule-2",
      "title": "Develop data processing Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Develop data processing accounts for 40% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Develop data processing",
          "label": "Develop data processing Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Develop data processing.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Develop data processing"
    },
    {
      "id": "dp-203-rule-3",
      "title": "Secure, monitor, and optimize data storage and data processing Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Secure, monitor, and optimize data storage and data processing accounts for 40% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Secure, monitor, and optimize data storage and data processing",
          "label": "Secure, monitor, and optimize data storage and data processing Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Secure, monitor, and optimize data storage and data processing.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Secure, monitor, and optimize data storage and data processing"
    }
  ],
  "interviewScenarios": [
    {
      "id": "dp-203-sc-1",
      "question": "How should DP-203 workloads enforce least-privilege access in Design and implement data storage?",
      "contextTags": [
        "DP-203",
        "Design and implement data storage"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Design and implement data storage.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Design and implement data storage."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Design and implement data storage accounts for 20% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-203-sc-2",
      "question": "How should DP-203 workloads enforce least-privilege access in Develop data processing?",
      "contextTags": [
        "DP-203",
        "Develop data processing"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Develop data processing.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Develop data processing."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Develop data processing accounts for 40% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-203-sc-3",
      "question": "How should DP-203 workloads enforce least-privilege access in Secure, monitor, and optimize data storage and data processing?",
      "contextTags": [
        "DP-203",
        "Secure, monitor, and optimize data storage and data processing"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Secure, monitor, and optimize data storage and data processing.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Secure, monitor, and optimize data storage and data processing."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Secure, monitor, and optimize data storage and data processing accounts for 40% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    }
  ]
};
export default track;

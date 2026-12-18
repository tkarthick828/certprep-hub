export const track = {
  "id": "sc-200",
  "slug": "sc-200",
  "code": "SC-200",
  "title": "Microsoft Certified: Security Operations Analyst Associate",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "sc-200-rule-1",
      "title": "Manage a security operations environment Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Manage a security operations environment accounts for 25% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Manage a security operations environment",
          "label": "Manage a security operations environment Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Manage a security operations environment.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Manage a security operations environment"
    },
    {
      "id": "sc-200-rule-2",
      "title": "Configure protections and detections Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Configure protections and detections accounts for 20% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Configure protections and detections",
          "label": "Configure protections and detections Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Configure protections and detections.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Configure protections and detections"
    },
    {
      "id": "sc-200-rule-3",
      "title": "Manage incident response Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Manage incident response accounts for 35% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Manage incident response",
          "label": "Manage incident response Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Manage incident response.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Manage incident response"
    },
    {
      "id": "sc-200-rule-4",
      "title": "Perform threat hunting Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Perform threat hunting accounts for 20% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Perform threat hunting",
          "label": "Perform threat hunting Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Perform threat hunting.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Perform threat hunting"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sc-200-sc-1",
      "question": "How should SC-200 workloads enforce least-privilege access in Manage a security operations environment?",
      "contextTags": [
        "SC-200",
        "Manage a security operations environment"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Manage a security operations environment.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Manage a security operations environment."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Manage a security operations environment accounts for 25% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-200-sc-2",
      "question": "How should SC-200 workloads enforce least-privilege access in Configure protections and detections?",
      "contextTags": [
        "SC-200",
        "Configure protections and detections"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Configure protections and detections.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Configure protections and detections."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Configure protections and detections accounts for 20% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-200-sc-3",
      "question": "How should SC-200 workloads enforce least-privilege access in Manage incident response?",
      "contextTags": [
        "SC-200",
        "Manage incident response"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Manage incident response.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Manage incident response."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Manage incident response accounts for 35% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-200-sc-4",
      "question": "How should SC-200 workloads enforce least-privilege access in Perform threat hunting?",
      "contextTags": [
        "SC-200",
        "Perform threat hunting"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Perform threat hunting.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Perform threat hunting."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Perform threat hunting accounts for 20% of the SC-200 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    }
  ]
};
export default track;

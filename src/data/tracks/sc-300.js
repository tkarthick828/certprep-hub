export const track = {
  "id": "sc-300",
  "slug": "sc-300",
  "code": "SC-300",
  "title": "Microsoft Certified: Identity and Access Administrator Associate",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "sc-300-rule-1",
      "title": "Implement identities in Microsoft Entra ID Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Implement identities in Microsoft Entra ID accounts for 25% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Implement identities in Microsoft Entra ID",
          "label": "Implement identities in Microsoft Entra ID Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Implement identities in Microsoft Entra ID.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Implement identities in Microsoft Entra ID"
    },
    {
      "id": "sc-300-rule-2",
      "title": "Implement authentication and access management Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Implement authentication and access management accounts for 30% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Implement authentication and access management",
          "label": "Implement authentication and access management Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Implement authentication and access management.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Implement authentication and access management"
    },
    {
      "id": "sc-300-rule-3",
      "title": "Implement access management for applications Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Implement access management for applications accounts for 20% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Implement access management for applications",
          "label": "Implement access management for applications Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Implement access management for applications.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Implement access management for applications"
    },
    {
      "id": "sc-300-rule-4",
      "title": "Plan and implement identity governance in Microsoft Entra Core Patterns",
      "category": "Architecture Rule",
      "codeSnippet": "Plan and implement identity governance in Microsoft Entra accounts for 25% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "tokens": [
        {
          "fragment": "Plan and implement identity governance in Microsoft Entra",
          "label": "Plan and implement identity governance in Microsoft Entra Core Patterns",
          "explanation": "Prioritize Managed Identity and Azure RBAC for Plan and implement identity governance in Microsoft Entra.",
          "examTrap": "Over-provisioning subscription-level Owner/Contributor roles."
        }
      ],
      "relatedDomain": "Plan and implement identity governance in Microsoft Entra"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sc-300-sc-1",
      "question": "How should SC-300 workloads enforce least-privilege access in Implement identities in Microsoft Entra ID?",
      "contextTags": [
        "SC-300",
        "Implement identities in Microsoft Entra ID"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement identities in Microsoft Entra ID.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Implement identities in Microsoft Entra ID."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Implement identities in Microsoft Entra ID accounts for 25% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-300-sc-2",
      "question": "How should SC-300 workloads enforce least-privilege access in Implement authentication and access management?",
      "contextTags": [
        "SC-300",
        "Implement authentication and access management"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement authentication and access management.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Implement authentication and access management."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Implement authentication and access management accounts for 30% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-300-sc-3",
      "question": "How should SC-300 workloads enforce least-privilege access in Implement access management for applications?",
      "contextTags": [
        "SC-300",
        "Implement access management for applications"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Implement access management for applications.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Implement access management for applications."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Implement access management for applications accounts for 20% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-300-sc-4",
      "question": "How should SC-300 workloads enforce least-privilege access in Plan and implement identity governance in Microsoft Entra?",
      "contextTags": [
        "SC-300",
        "Plan and implement identity governance in Microsoft Entra"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Plan and implement identity governance in Microsoft Entra.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Plan and implement identity governance in Microsoft Entra."
      ],
      "detailedAnswer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC. Plan and implement identity governance in Microsoft Entra accounts for 25% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Over-provisioning subscription-level Owner/Contributor roles."
    }
  ]
};
export default track;

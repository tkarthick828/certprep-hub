export const track = {
  "id": "cism",
  "slug": "cism",
  "code": "CISM",
  "title": "Certified Information Security Manager (CISM)",
  "provider": "ISACA",
  "interactiveItems": [
    {
      "id": "cism-cli-1",
      "title": "CISM Risk & Governance Sequence",
      "category": "Architecture Rule",
      "codeSnippet": "1. Business Impact Analysis (BIA) -> 2. Risk Assessment -> 3. Strategy & Controls -> 4. Governance Reporting",
      "tokens": [
        {
          "fragment": "Business Impact Analysis",
          "label": "CISM Risk & Governance Sequence",
          "explanation": "Security managers always align controls, budgets, and recovery targets to documented business objectives first.",
          "examTrap": "Never jump straight to buying security tools before completing risk assessment and gaining executive sponsorship."
        }
      ],
      "relatedDomain": "Information Security Governance"
    },
    {
      "id": "cism-cli-2",
      "title": "Governance Metrics Framework",
      "category": "Architecture Rule",
      "codeSnippet": "KRI (Leading Risk Trend) vs. KPI (Process Performance) vs. KGI (Goal Achieved)",
      "tokens": [
        {
          "fragment": "KRI",
          "label": "Governance Metrics Framework",
          "explanation": "Key Risk Indicators warn management before risk tolerances are breached; KPIs track control execution.",
          "examTrap": "KGIs measure historical outcome achievement, not forward-looking risk exposure."
        }
      ],
      "relatedDomain": "Information Security Risk Management"
    },
    {
      "id": "cism-cli-3",
      "title": "Incident Response Lifecycle",
      "category": "Architecture Rule",
      "codeSnippet": "Incident Response: Preparation -> Identification -> Containment -> Eradication -> Recovery -> Lessons Learned",
      "tokens": [
        {
          "fragment": "Containment",
          "label": "Incident Response Lifecycle",
          "explanation": "Prioritize human safety first, then containment to stop spread while preserving forensic evidence.",
          "examTrap": "Eradicating or wiping an affected system before collecting forensic evidence destroys root-cause artifacts."
        }
      ],
      "relatedDomain": "Information Security Program"
    }
  ],
  "interviewScenarios": [
    {
      "id": "cism-sc-1",
      "question": "What is the primary exam priority in 'Information Security Governance' (17%) on CISM?",
      "contextTags": [
        "CISM",
        "Information Security Governance"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Information Security Governance.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Information Security Governance represents 17% of the CISM exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cism-sc-2",
      "question": "What is the primary exam priority in 'Information Security Risk Management' (20%) on CISM?",
      "contextTags": [
        "CISM",
        "Information Security Risk Management"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Information Security Risk Management.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Information Security Risk Management represents 20% of the CISM exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cism-sc-3",
      "question": "What is the primary exam priority in 'Information Security Program' (33%) on CISM?",
      "contextTags": [
        "CISM",
        "Information Security Program"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Information Security Program.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Information Security Program represents 33% of the CISM exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cism-sc-4",
      "question": "What is the primary exam priority in 'Incident Management' (30%) on CISM?",
      "contextTags": [
        "CISM",
        "Incident Management"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Incident Management.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Incident Management represents 30% of the CISM exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    }
  ]
};
export default track;

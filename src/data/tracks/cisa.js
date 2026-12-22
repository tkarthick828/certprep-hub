export const track = {
  "id": "cisa",
  "slug": "cisa",
  "code": "CISA",
  "title": "Certified Information Systems Auditor (CISA)",
  "provider": "ISACA",
  "interactiveItems": [
    {
      "id": "cisa-cli-1",
      "title": "Audit Testing Types",
      "category": "Architecture Rule",
      "codeSnippet": "Compliance Testing (Control operating effectively?) vs. Substantive Testing (Data/balances accurate?)",
      "tokens": [
        {
          "fragment": "Substantive Testing",
          "label": "Audit Testing Types",
          "explanation": "Compliance tests check whether controls are followed; substantive tests validate the actual accuracy of transaction data.",
          "examTrap": "If compliance testing finds weak controls, auditors must expand substantive testing."
        }
      ],
      "relatedDomain": "Information Systems Auditing Process"
    },
    {
      "id": "cisa-cli-2",
      "title": "ISACA Audit Risk Model",
      "category": "Architecture Rule",
      "codeSnippet": "Audit Risk = Inherent Risk × Control Risk × Detection Risk",
      "tokens": [
        {
          "fragment": "Detection Risk",
          "label": "ISACA Audit Risk Model",
          "explanation": "Detection risk is the only component directly controlled by the auditor via sampling and test depth.",
          "examTrap": "Lower acceptable audit risk requires more thorough substantive testing to lower detection risk."
        }
      ],
      "relatedDomain": "Governance and Management of IT"
    },
    {
      "id": "cisa-cli-3",
      "title": "Control Classification",
      "category": "Architecture Rule",
      "codeSnippet": "Preventive -> Detective -> Corrective -> Compensating Controls",
      "tokens": [
        {
          "fragment": "Compensating",
          "label": "Control Classification",
          "explanation": "Compensating controls mitigate risk when primary controls are too costly or impractical.",
          "examTrap": "An IS auditor recommends controls and verifies compliance—never implements or owns production controls."
        }
      ],
      "relatedDomain": "Information Systems Acquisition, Development, and Implementation"
    }
  ],
  "interviewScenarios": [
    {
      "id": "cisa-sc-1",
      "question": "What is the primary exam priority in 'Information Systems Auditing Process' (18%) on CISA?",
      "contextTags": [
        "CISA",
        "Information Systems Auditing Process"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Information Systems Auditing Process.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Information Systems Auditing Process represents 18% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-sc-2",
      "question": "What is the primary exam priority in 'Governance and Management of IT' (18%) on CISA?",
      "contextTags": [
        "CISA",
        "Governance and Management of IT"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Governance and Management of IT.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Governance and Management of IT represents 18% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-sc-3",
      "question": "What is the primary exam priority in 'Information Systems Acquisition, Development, and Implementation' (12%) on CISA?",
      "contextTags": [
        "CISA",
        "Information Systems Acquisition, Development, and Implementation"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Information Systems Acquisition, Development, and Implementation.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Information Systems Acquisition, Development, and Implementation represents 12% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-sc-4",
      "question": "What is the primary exam priority in 'Information Systems Operations and Business Resilience' (26%) on CISA?",
      "contextTags": [
        "CISA",
        "Information Systems Operations and Business Resilience"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Information Systems Operations and Business Resilience.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Information Systems Operations and Business Resilience represents 26% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    },
    {
      "id": "cisa-sc-5",
      "question": "What is the primary exam priority in 'Protection of Information Assets' (26%) on CISA?",
      "contextTags": [
        "CISA",
        "Protection of Information Assets"
      ],
      "keySignals": [
        "Master the core frameworks, standards, and controls tested under Protection of Information Assets.",
        "Evaluate business impact, least privilege, and operational resilience on every scenario."
      ],
      "detailedAnswer": "Applying vendor/framework best practices aligned with risk, security, and operational goals. Protection of Information Assets represents 26% of the CISA exam and emphasizes production best practices and risk-driven decisions.",
      "commonMistake": "Choosing an ad-hoc technical fix instead of the formal, policy-aligned ISACA answer."
    }
  ]
};
export default track;

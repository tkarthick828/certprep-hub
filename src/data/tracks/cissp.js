export const track = {
  "id": "cissp",
  "slug": "cissp",
  "code": "CISSP",
  "title": "Certified Information Systems Security Professional (CISSP)",
  "provider": "ISC2",
  "interactiveItems": [
    {
      "id": "cissp-cli-1",
      "title": "Quantitative Risk Formula",
      "category": "Architecture Rule",
      "codeSnippet": "SLE = AV × EF  |  ALE = SLE × ARO",
      "tokens": [
        {
          "fragment": "ALE",
          "label": "Quantitative Risk Formula",
          "explanation": "Annualized Loss Expectancy equals Single Loss Expectancy multiplied by Annualized Rate of Occurrence.",
          "examTrap": "A safeguard is only cost-effective if Annual Cost < (ALE_before − ALE_after)."
        }
      ],
      "relatedDomain": "Security and Risk Management"
    },
    {
      "id": "cissp-cli-2",
      "title": "Security Models Comparison",
      "category": "Architecture Rule",
      "codeSnippet": "Biba (No Read Down / No Write Up) -> Integrity | Bell-LaPadula (No Read Up / No Write Down) -> Confidentiality",
      "tokens": [
        {
          "fragment": "Bell-LaPadula",
          "label": "Security Models Comparison",
          "explanation": "Bell-LaPadula enforces confidentiality (*-property prevents writing down); Biba enforces data integrity.",
          "examTrap": "Never mix up Simple Security Property (read) with *-Property (write) on CISSP."
        }
      ],
      "relatedDomain": "Security Operations"
    },
    {
      "id": "cissp-cli-3",
      "title": "Business Continuity Metrics",
      "category": "Architecture Rule",
      "codeSnippet": "RTO (Max Acceptable Downtime) | RPO (Max Acceptable Data Loss) | MTD (Maximum Tolerable Downtime)",
      "tokens": [
        {
          "fragment": "RPO",
          "label": "Business Continuity Metrics",
          "explanation": "RPO determines backup/replication frequency; RTO determines failover speed; MTD must exceed RTO + WRT.",
          "examTrap": "RTO focuses on system restoration time, not data loss age."
        }
      ],
      "relatedDomain": "Communication and Network Security"
    }
  ],
  "interviewScenarios": [
    {
      "id": "cissp-sc-1",
      "question": "What is the primary exam focus of 'Security and Risk Management' (16%) on CISSP?",
      "contextTags": [
        "CISSP",
        "Security and Risk Management"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Security and Risk Management.",
        "Expect multi-step scenario questions testing Security and Risk Management under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Security and Risk Management. Security and Risk Management accounts for 16% of the CISSP exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege ISC2 standard."
    },
    {
      "id": "cissp-sc-2",
      "question": "What is the primary exam focus of 'Security Operations' (13%) on CISSP?",
      "contextTags": [
        "CISSP",
        "Security Operations"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Security Operations.",
        "Expect multi-step scenario questions testing Security Operations under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Security Operations. Security Operations accounts for 13% of the CISSP exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege ISC2 standard."
    },
    {
      "id": "cissp-sc-3",
      "question": "What is the primary exam focus of 'Communication and Network Security' (13%) on CISSP?",
      "contextTags": [
        "CISSP",
        "Communication and Network Security"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Communication and Network Security.",
        "Expect multi-step scenario questions testing Communication and Network Security under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Communication and Network Security. Communication and Network Security accounts for 13% of the CISSP exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege ISC2 standard."
    },
    {
      "id": "cissp-sc-4",
      "question": "What is the primary exam focus of 'Identity and Access Management (IAM)' (13%) on CISSP?",
      "contextTags": [
        "CISSP",
        "Identity and Access Management (IAM)"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Identity and Access Management (IAM).",
        "Expect multi-step scenario questions testing Identity and Access Management (IAM) under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Identity and Access Management (IAM). Identity and Access Management (IAM) accounts for 13% of the CISSP exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege ISC2 standard."
    },
    {
      "id": "cissp-sc-5",
      "question": "What is the primary exam focus of 'Security Architecture and Engineering' (13%) on CISSP?",
      "contextTags": [
        "CISSP",
        "Security Architecture and Engineering"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Security Architecture and Engineering.",
        "Expect multi-step scenario questions testing Security Architecture and Engineering under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Security Architecture and Engineering. Security Architecture and Engineering accounts for 13% of the CISSP exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege ISC2 standard."
    },
    {
      "id": "cissp-sc-6",
      "question": "What is the primary exam focus of 'Security Assessment and Testing' (12%) on CISSP?",
      "contextTags": [
        "CISSP",
        "Security Assessment and Testing"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Security Assessment and Testing.",
        "Expect multi-step scenario questions testing Security Assessment and Testing under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Security Assessment and Testing. Security Assessment and Testing accounts for 12% of the CISSP exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege ISC2 standard."
    },
    {
      "id": "cissp-sc-7",
      "question": "What is the primary exam focus of 'Software Development Security' (10%) on CISSP?",
      "contextTags": [
        "CISSP",
        "Software Development Security"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Software Development Security.",
        "Expect multi-step scenario questions testing Software Development Security under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Software Development Security. Software Development Security accounts for 10% of the CISSP exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege ISC2 standard."
    },
    {
      "id": "cissp-sc-8",
      "question": "What is the primary exam focus of 'Asset Security' (10%) on CISSP?",
      "contextTags": [
        "CISSP",
        "Asset Security"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Asset Security.",
        "Expect multi-step scenario questions testing Asset Security under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Asset Security. Asset Security accounts for 10% of the CISSP exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege ISC2 standard."
    }
  ]
};
export default track;

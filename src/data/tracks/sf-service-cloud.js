export const track = {
  "id": "sf-service-cloud",
  "slug": "sf-service-cloud",
  "code": "SF-SERVICE",
  "title": "Salesforce Certified Service Cloud Consultant",
  "provider": "Salesforce",
  "interactiveItems": [
    {
      "id": "sf-service-cloud-cli-1",
      "title": "Production Test Enforcement",
      "category": "CLI",
      "codeSnippet": "sf project deploy start --source-dir force-app --test-level RunLocalTests --target-org prod",
      "tokens": [
        {
          "fragment": "--test-level RunLocalTests",
          "label": "Production Test Enforcement",
          "explanation": "Runs all local Apex tests (excluding managed packages) required for production deploy.",
          "examTrap": "NoTestRun is invalid for production org deployments."
        }
      ],
      "relatedDomain": "Case Management"
    },
    {
      "id": "sf-service-cloud-cli-2",
      "title": "Selective SOQL Query",
      "category": "CLI",
      "codeSnippet": "sf data query --query \"SELECT Id, Name FROM Account WHERE CreatedDate = TODAY\" --target-org prod",
      "tokens": [
        {
          "fragment": "SOQL",
          "label": "Selective SOQL Query",
          "explanation": "Queries a single object and related records using indexed fields.",
          "examTrap": "Running SOQL or DML inside a for-loop hits Salesforce governor limits (100 SOQL / 150 DML)."
        }
      ],
      "relatedDomain": "Knowledge Management"
    },
    {
      "id": "sf-service-cloud-cli-3",
      "title": "Sharing Enforcement Keyword",
      "category": "Prompt / Config",
      "codeSnippet": "public with sharing class AccountService { /* respects org-wide defaults & sharing rules */ }",
      "tokens": [
        {
          "fragment": "with sharing",
          "label": "Sharing Enforcement Keyword",
          "explanation": "Enforces the running user's record-level sharing permissions.",
          "examTrap": "Omitting with sharing defaults to system context, risking unauthorized data exposure."
        }
      ],
      "relatedDomain": "Interaction Channels"
    },
    {
      "id": "sf-service-cloud-rule-1",
      "title": "Omni-Channel Routing, Entitlements & Milestones",
      "category": "Architecture Rule",
      "codeSnippet": "Service Cloud automates support intake via Email-to-Case/Web-to-Case, routes work to available agents with Omni-Channel, and enforces SLAs using Entitlements and Milestones.",
      "tokens": [
        {
          "fragment": "Case Management",
          "label": "Omni-Channel Routing, Entitlements & Milestones",
          "explanation": "Omni-Channel routes Cases, Chats, and Messaging sessions based on Agent Capacity, Presence Status, and Skills-Based or Queue-Based routing.",
          "examTrap": "Confusing Case Escalation Rules (time-based reassignment/notification) with Entitlement Milestones (contractual SLA tracking)."
        }
      ],
      "relatedDomain": "Case Management"
    },
    {
      "id": "sf-service-cloud-rule-2",
      "title": "Salesforce Knowledge, Data Categories & Service Console",
      "category": "Architecture Rule",
      "codeSnippet": "Salesforce Knowledge provides a structured repository of articles categorized by Data Categories and Record Types, surfaced directly inside the Lightning Service Console.",
      "tokens": [
        {
          "fragment": "Knowledge Management",
          "label": "Salesforce Knowledge, Data Categories & Service Console",
          "explanation": "Data Categories organize Knowledge articles hierarchically and control visibility across internal agents, Experience Cloud, and public portals.",
          "examTrap": "Forgetting that Knowledge authors need the 'Knowledge User' checkbox enabled on their User record."
        }
      ],
      "relatedDomain": "Knowledge Management"
    },
    {
      "id": "sf-service-cloud-rule-3",
      "title": "Digital Engagement, Web-to-Case, Email-to-Case & Contact Center Analytics",
      "category": "Architecture Rule",
      "codeSnippet": "Service Cloud unifies voice, email, web, chat, and messaging channels into the Service Console while tracking KPIs like First Contact Resolution (FCR), Average Handle Time (AHT), and CSAT.",
      "tokens": [
        {
          "fragment": "Interaction Channels",
          "label": "Digital Engagement, Web-to-Case, Email-to-Case & Contact Center Analytics",
          "explanation": "On-Demand Email-to-Case runs in the cloud (no local agent) and handles attachments up to 25 MB.",
          "examTrap": "Using Web-to-Case when daily volume exceeds 5,000 cases/day instead of the REST API or Experience Cloud."
        }
      ],
      "relatedDomain": "Interaction Channels"
    },
    {
      "id": "sf-service-cloud-rule-4",
      "title": "Contact Center KPI Framework",
      "category": "Architecture Rule",
      "codeSnippet": "The standard set of performance metrics used to measure operational efficiency, agent productivity, and customer satisfaction in service operations.",
      "tokens": [
        {
          "fragment": "Industry Knowledge",
          "label": "Contact Center KPI Framework",
          "explanation": "First Contact Resolution (FCR) measures issues resolved on the first interaction",
          "examTrap": "Assuming AHT is the primary indicator of a successful contact center, whereas reducing AHT can actually harm FCR and CSAT."
        }
      ],
      "relatedDomain": "Industry Knowledge"
    },
    {
      "id": "sf-service-cloud-rule-5",
      "title": "Contact Center Phased Deployment",
      "category": "Architecture Rule",
      "codeSnippet": "A structured project management approach that rolls out Salesforce Service Cloud capabilities incrementally to mitigate risk and manage change.",
      "tokens": [
        {
          "fragment": "Implementation Strategies",
          "label": "Contact Center Phased Deployment",
          "explanation": "Phase 1 typically focuses on core Case Management and standard agent Console setup",
          "examTrap": "Proposing an all-at-once big bang implementation for a global enterprise with multiple disparate legacy systems."
        }
      ],
      "relatedDomain": "Implementation Strategies"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sf-service-cloud-sc-1",
      "question": "A support center must guarantee a 1-hour initial response for Platinum customers and track SLA compliance on every Case. What should be configured?",
      "contextTags": [
        "SF-SERVICE",
        "Case Management"
      ],
      "keySignals": [
        "Omni-Channel routes Cases, Chats, and Messaging sessions based on",
        "Entitlement Processes define time-bound Milestones (e"
      ],
      "detailedAnswer": "Entitlements and an Entitlement Process with a First Response Milestone. Service Cloud automates support intake via Email-to-Case/Web-to-Case, routes work to available agents with Omni-Channel, and enforces SLAs using Entitlements and Milestones.",
      "commonMistake": "Confusing Case Escalation Rules (time-based reassignment/notification) with Entitlement Milestones (contractual SLA tracking)."
    },
    {
      "id": "sf-service-cloud-sc-2",
      "question": "Support agents can read Knowledge articles in the Service Console, but cannot create or publish new ones. What is the most likely missing configuration?",
      "contextTags": [
        "SF-SERVICE",
        "Knowledge Management"
      ],
      "keySignals": [
        "Data Categories organize Knowledge articles hierarchically and co",
        "Knowledge Users require the Knowledge User feature license to aut"
      ],
      "detailedAnswer": "The 'Knowledge User' feature license checkbox is not enabled on the agents' User records (or Create/Publish permissions are missing). Salesforce Knowledge provides a structured repository of articles categorized by Data Categories and Record Types, surfaced directly inside the Lightning Service Console.",
      "commonMistake": "Forgetting that Knowledge authors need the 'Knowledge User' checkbox enabled on their User record."
    },
    {
      "id": "sf-service-cloud-sc-3",
      "question": "A contact center receives 12,000 web support submissions daily. Why will Web-to-Case fail?",
      "contextTags": [
        "SF-SERVICE",
        "Interaction Channels"
      ],
      "keySignals": [
        "On-Demand Email-to-Case runs in the cloud (no local agent) and ha",
        "Web-to-Case supports up to 5,000 Cases per day and can use reCAPT"
      ],
      "detailedAnswer": "Web-to-Case has a hard limit of 5,000 Cases per 24-hour period; use Experience Cloud or the Salesforce REST API instead. Service Cloud unifies voice, email, web, chat, and messaging channels into the Service Console while tracking KPIs like First Contact Resolution (FCR), Average Handle Time (AHT), and CSAT.",
      "commonMistake": "Using Web-to-Case when daily volume exceeds 5,000 cases/day instead of the REST API or Experience Cloud."
    },
    {
      "id": "sf-service-cloud-sc-4",
      "question": "Which metric evaluates the percentage of customer issues resolved without requiring follow-up interactions?",
      "contextTags": [
        "SF-SERVICE",
        "Industry Knowledge"
      ],
      "keySignals": [
        "First Contact Resolution (FCR) measures issues resolved on the fi",
        "Average Handle Time (AHT) tracks total talk time plus hold and wr"
      ],
      "detailedAnswer": "First Contact Resolution (FCR) The standard set of performance metrics used to measure operational efficiency, agent productivity, and customer satisfaction in service operations.",
      "commonMistake": "Assuming AHT is the primary indicator of a successful contact center, whereas reducing AHT can actually harm FCR and CSAT."
    },
    {
      "id": "sf-service-cloud-sc-5",
      "question": "What is the primary benefit of deploying Service Cloud features in incremental phases?",
      "contextTags": [
        "SF-SERVICE",
        "Implementation Strategies"
      ],
      "keySignals": [
        "Phase 1 typically focuses on core Case Management and standard ag",
        "Phase 2 introduces advanced automation such as Omni-Channel, Macr"
      ],
      "detailedAnswer": "Mitigating risk and ensuring user adoption through manageable change management. A structured project management approach that rolls out Salesforce Service Cloud capabilities incrementally to mitigate risk and manage change.",
      "commonMistake": "Proposing an all-at-once big bang implementation for a global enterprise with multiple disparate legacy systems."
    },
    {
      "id": "sf-service-cloud-sc-6",
      "question": "Which feature tracks mandatory service steps and enforces time-dependent actions on a case?",
      "contextTags": [
        "SF-SERVICE",
        "Service Cloud Solution Design"
      ],
      "keySignals": [
        "Entitlement Processes define the step-by-step service levels usin",
        "Milestones represent mandatory service steps like First Response "
      ],
      "detailedAnswer": "Milestones within an Entitlement Process A framework that determines whether a customer is eligible for support based on service contracts, warranties, or specific assets.",
      "commonMistake": "Confusing Entitlement Processes with standard Case Assignment Rules or Escalation Rules."
    }
  ]
};
export default track;

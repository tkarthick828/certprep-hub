export const track = {
  "id": "sf-data-cloud",
  "slug": "sf-data-cloud",
  "code": "SF-DATA",
  "title": "Salesforce Certified Data Cloud Consultant",
  "provider": "Salesforce",
  "interactiveItems": [
    {
      "id": "sf-data-cloud-cli-1",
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
      "relatedDomain": "Data Ingestion and Modeling"
    },
    {
      "id": "sf-data-cloud-cli-2",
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
      "relatedDomain": "Identity Resolution"
    },
    {
      "id": "sf-data-cloud-cli-3",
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
      "relatedDomain": "Segmentation and Insights"
    },
    {
      "id": "sf-data-cloud-rule-1",
      "title": "Data Streams, DLOs, DMOs & Customer 360 Data Model",
      "category": "Architecture Rule",
      "codeSnippet": "Data Cloud ingests raw data via Data Streams into Data Lake Objects (DLOs) and maps them to standardized Data Model Objects (DMOs) in the Customer 360 Data Model.",
      "tokens": [
        {
          "fragment": "Data Ingestion and Modeling",
          "label": "Data Streams, DLOs, DMOs & Customer 360 Data Model",
          "explanation": "Data Streams connect to Salesforce CRM, B2C Commerce, Marketing Cloud, S3, Snowflake, and Web/Mobile SDKs.",
          "examTrap": "Creating custom DMOs for standard customer profile attributes, breaking Identity Resolution rulesets."
        }
      ],
      "relatedDomain": "Data Ingestion and Modeling"
    },
    {
      "id": "sf-data-cloud-rule-2",
      "title": "Identity Resolution Rulesets, Match & Reconciliation Rules",
      "category": "Architecture Rule",
      "codeSnippet": "Identity Resolution unifies fragmented customer records across systems into a single Unified Individual profile using Match Rules and Reconciliation Rules.",
      "tokens": [
        {
          "fragment": "Identity Resolution",
          "label": "Identity Resolution Rulesets, Match & Reconciliation Rules",
          "explanation": "Match Rules define how records are linked (e.g., Exact Email, Fuzzy Name + Exact Address, Party Identifier).",
          "examTrap": "Expecting Identity Resolution to overwrite the original source DMO records instead of creating Unified DMOs."
        }
      ],
      "relatedDomain": "Identity Resolution"
    },
    {
      "id": "sf-data-cloud-rule-3",
      "title": "Calculated Insights, Segments, Activations & Data Spaces",
      "category": "Architecture Rule",
      "codeSnippet": "Data Cloud computes multidimensional metrics via Calculated Insights, builds dynamic audience Segments, and pushes them to downstream Activation Targets—all isolated by Data Spaces.",
      "tokens": [
        {
          "fragment": "Segmentation and Insights",
          "label": "Calculated Insights, Segments, Activations & Data Spaces",
          "explanation": "Calculated Insights (SQL-based) compute metrics like Lifetime Value (LTV) or 30-day purchase count; Streaming Insights process real-time events.",
          "examTrap": "Trying to use a standard Segment filter to compute complex multi-table aggregations instead of creating a Calculated Insight first."
        }
      ],
      "relatedDomain": "Segmentation and Insights"
    },
    {
      "id": "sf-data-cloud-rule-4",
      "title": "Data Cloud Provisioning",
      "category": "Architecture Rule",
      "codeSnippet": "The foundational setup process that links a Salesforce Org to a Data Cloud instance to enable cross-platform data processing.",
      "tokens": [
        {
          "fragment": "Data Cloud Overview and Setup",
          "label": "Data Cloud Provisioning",
          "explanation": "Requires an active Salesforce Org with Data Cloud license",
          "examTrap": "Assuming Data Cloud is automatically active in all Production orgs without manual provisioning."
        }
      ],
      "relatedDomain": "Data Cloud Overview and Setup"
    },
    {
      "id": "sf-data-cloud-rule-5",
      "title": "Data Spaces",
      "category": "Architecture Rule",
      "codeSnippet": "Logical partitions within Data Cloud that allow organizations to isolate data, metadata, and processes for different business units.",
      "tokens": [
        {
          "fragment": "Data Cloud Overview and Setup",
          "label": "Data Spaces",
          "explanation": "Default data space is provided automatically",
          "examTrap": "Thinking that data in different data spaces can be easily joined or unified without cross-space configurations."
        }
      ],
      "relatedDomain": "Data Cloud Overview and Setup"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sf-data-cloud-sc-1",
      "question": "A consultant ingests a CSV of customer emails from AWS S3 into a DLO. What must be done next before Identity Resolution can match those emails?",
      "contextTags": [
        "SF-DATA",
        "Data Ingestion and Modeling"
      ],
      "keySignals": [
        "Data Streams connect to Salesforce CRM, B2C Commerce, Marketing C",
        "Every Data Stream maps a DLO to one or more DMOs (e"
      ],
      "detailedAnswer": "Map the DLO fields to the standard `Individual` and `Contact Point Email` DMOs. Data Cloud ingests raw data via Data Streams into Data Lake Objects (DLOs) and maps them to standardized Data Model Objects (DMOs) in the Customer 360 Data Model.",
      "commonMistake": "Creating custom DMOs for standard customer profile attributes, breaking Identity Resolution rulesets."
    },
    {
      "id": "sf-data-cloud-sc-2",
      "question": "A customer has different phone numbers in CRM and ERP, and the business wants the CRM phone number to always take precedence on the Unified Profile. Which rule controls this?",
      "contextTags": [
        "SF-DATA",
        "Identity Resolution"
      ],
      "keySignals": [
        "Match Rules define how records are linked (e",
        "Reconciliation Rules determine which source value wins when confl"
      ],
      "detailedAnswer": "A Source Priority Reconciliation Rule prioritizing CRM over ERP. Identity Resolution unifies fragmented customer records across systems into a single Unified Individual profile using Match Rules and Reconciliation Rules.",
      "commonMistake": "Expecting Identity Resolution to overwrite the original source DMO records instead of creating Unified DMOs."
    },
    {
      "id": "sf-data-cloud-sc-3",
      "question": "A global enterprise must keep EMEA and AMER customer data strictly separated for compliance within one Data Cloud instance. Which feature provides this?",
      "contextTags": [
        "SF-DATA",
        "Segmentation and Insights"
      ],
      "keySignals": [
        "Calculated Insights (SQL-based) compute metrics like Lifetime Val",
        "Segments filter on Unified Individual and related DMOs/Insights, "
      ],
      "detailedAnswer": "Data Spaces. Data Cloud computes multidimensional metrics via Calculated Insights, builds dynamic audience Segments, and pushes them to downstream Activation Targets—all isolated by Data Spaces.",
      "commonMistake": "Trying to use a standard Segment filter to compute complex multi-table aggregations instead of creating a Calculated Insight first."
    },
    {
      "id": "sf-data-cloud-sc-4",
      "question": "What is the primary prerequisite for Data Cloud provisioning?",
      "contextTags": [
        "SF-DATA",
        "Data Cloud Overview and Setup"
      ],
      "keySignals": [
        "Requires an active Salesforce Org with Data Cloud license",
        "Provisioning creates a dedicated Data Cloud tenant environment"
      ],
      "detailedAnswer": "A Salesforce Org with the Data Cloud license enabled. The foundational setup process that links a Salesforce Org to a Data Cloud instance to enable cross-platform data processing.",
      "commonMistake": "Assuming Data Cloud is automatically active in all Production orgs without manual provisioning."
    },
    {
      "id": "sf-data-cloud-sc-5",
      "question": "Can a single segment span multiple data spaces?",
      "contextTags": [
        "SF-DATA",
        "Data Cloud Overview and Setup"
      ],
      "keySignals": [
        "Default data space is provided automatically",
        "Data streams are assigned to a specific data space"
      ],
      "detailedAnswer": "No, segments are scoped to a single data space. Logical partitions within Data Cloud that allow organizations to isolate data, metadata, and processes for different business units.",
      "commonMistake": "Thinking that data in different data spaces can be easily joined or unified without cross-space configurations."
    },
    {
      "id": "sf-data-cloud-sc-6",
      "question": "What entity defines where the segment data is delivered?",
      "contextTags": [
        "SF-DATA",
        "Act on Data"
      ],
      "keySignals": [
        "Can be Salesforce CRM, Marketing Cloud, or external platforms",
        "Requires an authenticated connection to the target system"
      ],
      "detailedAnswer": "Activation Target. The destination endpoints where segmented data is sent to perform marketing activities or personalized engagement.",
      "commonMistake": "Confusing Activation Targets with Data Streams; targets are for outbound flow, streams are for inbound."
    }
  ]
};
export default track;

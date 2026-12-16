export const guide = {
  "id": "sf-data-cloud",
  "code": "SF-DATA",
  "title": "Salesforce Certified Data Cloud Consultant",
  "provider": "Salesforce",
  "topics": [
    {
      "id": "sfdata-01",
      "domain": "Data Ingestion and Modeling",
      "title": "Data Streams, DLOs, DMOs & Customer 360 Data Model",
      "definition": "Data Cloud ingests raw data via Data Streams into Data Lake Objects (DLOs) and maps them to standardized Data Model Objects (DMOs) in the Customer 360 Data Model.",
      "characteristics": [
        "Data Streams connect to Salesforce CRM, B2C Commerce, Marketing Cloud, S3, Snowflake, and Web/Mobile SDKs.",
        "Every Data Stream maps a DLO to one or more DMOs (e.g., Individual, Contact Point Email, Sales Order).",
        "Formula Fields on DLOs transform incoming data at ingestion before mapping to DMOs."
      ],
      "examTip": "Always map to standard Customer 360 DMOs (like `Individual` and `Contact Point Email`) so Identity Resolution and standard Calculated Insights work out of the box.",
      "commonTrap": "Creating custom DMOs for standard customer profile attributes, breaking Identity Resolution rulesets.",
      "quickCheck": {
        "question": "A consultant ingests a CSV of customer emails from AWS S3 into a DLO. What must be done next before Identity Resolution can match those emails?",
        "answer": "Map the DLO fields to the standard `Individual` and `Contact Point Email` DMOs."
      }
    },
    {
      "id": "sfdata-02",
      "domain": "Identity Resolution",
      "title": "Identity Resolution Rulesets, Match & Reconciliation Rules",
      "definition": "Identity Resolution unifies fragmented customer records across systems into a single Unified Individual profile using Match Rules and Reconciliation Rules.",
      "characteristics": [
        "Match Rules define how records are linked (e.g., Exact Email, Fuzzy Name + Exact Address, Party Identifier).",
        "Reconciliation Rules determine which source value wins when conflicting values exist (Most Frequent, Last Updated, Source Priority).",
        "Output creates Unified Individual, Unified Contact Point, and Unified Link DMOs."
      ],
      "examTip": "Match Rules = *which* records belong together. Reconciliation Rules = *which* field value wins on the Unified Profile.",
      "commonTrap": "Expecting Identity Resolution to overwrite the original source DMO records instead of creating Unified DMOs.",
      "quickCheck": {
        "question": "A customer has different phone numbers in CRM and ERP, and the business wants the CRM phone number to always take precedence on the Unified Profile. Which rule controls this?",
        "answer": "A Source Priority Reconciliation Rule prioritizing CRM over ERP."
      }
    },
    {
      "id": "sfdata-03",
      "domain": "Segmentation and Insights",
      "title": "Calculated Insights, Segments, Activations & Data Spaces",
      "definition": "Data Cloud computes multidimensional metrics via Calculated Insights, builds dynamic audience Segments, and pushes them to downstream Activation Targets—all isolated by Data Spaces.",
      "characteristics": [
        "Calculated Insights (SQL-based) compute metrics like Lifetime Value (LTV) or 30-day purchase count; Streaming Insights process real-time events.",
        "Segments filter on Unified Individual and related DMOs/Insights, then publish to Activation Targets (Marketing Cloud, S3, Meta, Google).",
        "Data Spaces logically segregate data, metadata, and processes by brand, region, or business unit within a single Data Cloud org."
      ],
      "examTip": "Need to separate European GDPR data from US data in one Data Cloud org? Use Data Spaces.",
      "commonTrap": "Trying to use a standard Segment filter to compute complex multi-table aggregations instead of creating a Calculated Insight first.",
      "quickCheck": {
        "question": "A global enterprise must keep EMEA and AMER customer data strictly separated for compliance within one Data Cloud instance. Which feature provides this?",
        "answer": "Data Spaces."
      }
    },
    {
      "id": "sfdatacloud-04",
      "domain": "Data Cloud Overview and Setup",
      "title": "Data Cloud Provisioning",
      "definition": "The foundational setup process that links a Salesforce Org to a Data Cloud instance to enable cross-platform data processing.",
      "characteristics": [
        "Requires an active Salesforce Org with Data Cloud license",
        "Provisioning creates a dedicated Data Cloud tenant environment",
        "Must enable Data Cloud permission sets for users"
      ],
      "examTip": "Always verify that the Data Cloud connector user has the appropriate system permissions before troubleshooting ingestion issues.",
      "commonTrap": "Assuming Data Cloud is automatically active in all Production orgs without manual provisioning.",
      "quickCheck": {
        "question": "What is the primary prerequisite for Data Cloud provisioning?",
        "answer": "A Salesforce Org with the Data Cloud license enabled."
      }
    },
    {
      "id": "sfdatacloud-05",
      "domain": "Data Cloud Overview and Setup",
      "title": "Data Spaces",
      "definition": "Logical partitions within Data Cloud that allow organizations to isolate data, metadata, and processes for different business units.",
      "characteristics": [
        "Default data space is provided automatically",
        "Data streams are assigned to a specific data space",
        "Segments and activations are scoped to a single data space"
      ],
      "examTip": "If a user cannot see a segment in an activation target, check if they are in the correct data space.",
      "commonTrap": "Thinking that data in different data spaces can be easily joined or unified without cross-space configurations.",
      "quickCheck": {
        "question": "Can a single segment span multiple data spaces?",
        "answer": "No, segments are scoped to a single data space."
      }
    },
    {
      "id": "sfdatacloud-06",
      "domain": "Act on Data",
      "title": "Activation Targets",
      "definition": "The destination endpoints where segmented data is sent to perform marketing activities or personalized engagement.",
      "characteristics": [
        "Can be Salesforce CRM, Marketing Cloud, or external platforms",
        "Requires an authenticated connection to the target system",
        "Supports various activation types like Contact Points or Leads"
      ],
      "examTip": "If the activation target is not appearing in the list, verify the Connector status and credentials.",
      "commonTrap": "Confusing Activation Targets with Data Streams; targets are for outbound flow, streams are for inbound.",
      "quickCheck": {
        "question": "What entity defines where the segment data is delivered?",
        "answer": "Activation Target."
      }
    },
    {
      "id": "sfdatacloud-07",
      "domain": "Act on Data",
      "title": "Activation Membership",
      "definition": "The process of determining which individual profiles belong to a specific segment at the time of activation execution.",
      "characteristics": [
        "Evaluated based on the segment criteria",
        "Can be configured to run on a schedule or triggered",
        "Includes profile attributes selected during activation creation"
      ],
      "examTip": "Always select 'Include All Attributes' or specific attributes carefully to avoid hitting payload limits for external systems.",
      "commonTrap": "Expecting real-time segment membership updates without configuring a streaming activation.",
      "quickCheck": {
        "question": "What determines the frequency of segment updates to an activation target?",
        "answer": "The activation schedule."
      }
    },
    {
      "id": "sfdatacloud-08",
      "domain": "Data Cloud Governance and Administration",
      "title": "Permission Sets",
      "definition": "The mechanism used to grant granular access to Data Cloud features, data streams, and administrative functions.",
      "characteristics": [
        "Uses standard and custom permission sets",
        "Controls access to Data Explorer and Segment Builder",
        "Required for both setup and daily operational tasks"
      ],
      "examTip": "Use the principle of least privilege; do not assign 'Data Cloud Admin' unless the user is performing system-wide configuration.",
      "commonTrap": "Assigning 'Data Cloud User' and expecting full administrative control over data stream deletion.",
      "quickCheck": {
        "question": "Which permission is required to create a new Data Stream?",
        "answer": "Data Cloud Admin or a custom set with 'Create Data Streams' permission."
      }
    },
    {
      "id": "sfdatacloud-09",
      "domain": "Data Cloud Governance and Administration",
      "title": "Data Privacy and Consent",
      "definition": "Governance framework to ensure that customer data usage complies with regulations by respecting consent flags.",
      "characteristics": [
        "Integrates with Consent API and objects",
        "Supports honoring 'Do Not Process' flags",
        "Enforces data retention policies on specific objects"
      ],
      "examTip": "When designing data models, always map the Consent objects to ensure segmentation respects user preferences.",
      "commonTrap": "Ignoring consent objects and assuming Data Cloud handles compliance automatically without mapping.",
      "quickCheck": {
        "question": "What is the primary way to respect user consent in Data Cloud?",
        "answer": "Mapping source consent data to the Data Cloud Consent data model objects."
      }
    },
    {
      "id": "sfdatacloud-10",
      "domain": "Data Cloud Governance and Administration",
      "title": "Data Explorer",
      "definition": "An administrative tool used to verify data ingestion and model mapping by inspecting raw data at the stream or model level.",
      "characteristics": [
        "Displays records from Data Lake Objects (DLOs)",
        "Displays records from Data Model Objects (DMOs)",
        "Does not allow modification of source data"
      ],
      "examTip": "Use Data Explorer as your first line of defense to verify if a Data Stream is successfully pulling records.",
      "commonTrap": "Trying to use Data Explorer to edit or delete data records directly.",
      "quickCheck": {
        "question": "Can you use Data Explorer to update a record in the source system?",
        "answer": "No, Data Explorer is read-only."
      }
    }
  ]
};
export default guide;

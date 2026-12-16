export const track = {
  "id": "sf-agentforce",
  "slug": "sf-agentforce",
  "code": "SF-AGENT",
  "title": "Salesforce Certified Agentforce Specialist",
  "provider": "Salesforce",
  "interactiveItems": [
    {
      "id": "sf-agentforce-cli-1",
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
      "relatedDomain": "AI Agents"
    },
    {
      "id": "sf-agentforce-cli-2",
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
      "relatedDomain": "AI Agents"
    },
    {
      "id": "sf-agentforce-cli-3",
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
      "relatedDomain": "Prompt Engineering"
    },
    {
      "id": "sf-agentforce-rule-1",
      "title": "Atlas Reasoning Engine, Topics & Actions Architecture",
      "category": "Architecture Rule",
      "codeSnippet": "The Atlas Reasoning Engine powers Agentforce by matching user utterances to a single active Topic and dynamically planning and executing linked Actions (Flows, Invocable Apex, Prompt Templates).",
      "tokens": [
        {
          "fragment": "AI Agents",
          "label": "Atlas Reasoning Engine, Topics & Actions Architecture",
          "explanation": "Topics group related instructions, scope boundaries, classification descriptions, and eligible Actions so the reasoning engine stays focused.",
          "examTrap": "Creating one giant catch-all Topic with 25 unrelated Actions, causing planner misrouting and context bloat."
        }
      ],
      "relatedDomain": "AI Agents"
    },
    {
      "id": "sf-agentforce-rule-2",
      "title": "Service Agent vs. Employee Agent & Running User Security",
      "category": "Architecture Rule",
      "codeSnippet": "Agentforce Service Agents serve external customers across digital channels under a dedicated Agent User profile, whereas Employee Agents assist internal CRM users while respecting each caller’s CRUD, FLS, and Sharing Rules.",
      "tokens": [
        {
          "fragment": "AI Agents",
          "label": "Service Agent vs. Employee Agent & Running User Security",
          "explanation": "Assign strict least-privilege Permission Sets to an Agentforce Service Agent User—never grant Modify All Data on unrelated objects.",
          "examTrap": "Granting System Administrator profile permissions to an external Service Agent User for convenience during debugging."
        }
      ],
      "relatedDomain": "AI Agents"
    },
    {
      "id": "sf-agentforce-rule-3",
      "title": "Prompt Builder Template Types: Sales Email, Field Gen, Flex & Summary",
      "category": "Architecture Rule",
      "codeSnippet": "Prompt Builder offers four specialized template types mapped to exact Salesforce UI triggers and data-grounding patterns.",
      "tokens": [
        {
          "fragment": "Prompt Engineering",
          "label": "Prompt Builder Template Types: Sales Email, Field Gen, Flex & Summary",
          "explanation": "Sales Email Templates draft personalized outreach using Lead/Contact merge fields; Field Generation fills a single Lightning Record Page field.",
          "examTrap": "Trying to build a multi-object custom workflow prompt inside a Sales Email or Field Generation template."
        }
      ],
      "relatedDomain": "Prompt Engineering"
    },
    {
      "id": "sf-agentforce-rule-4",
      "title": "Dynamic Grounding: Merge Fields, Flows & Record Snapshots",
      "category": "Architecture Rule",
      "codeSnippet": "Prompt Templates ground LLM completions accurately using live CRM Merge Fields, Related Lists, Flow-assembled summaries, and Data Cloud Retrievers without manual copy-paste.",
      "tokens": [
        {
          "fragment": "Prompt Engineering",
          "label": "Dynamic Grounding: Merge Fields, Flows & Record Snapshots",
          "explanation": "Always verify the invoking user or Agent User has Field-Level Security read access to every Merge Field referenced in the template.",
          "examTrap": "Assuming Prompt Builder bypasses Salesforce Field-Level Security when resolving CRM Merge Fields."
        }
      ],
      "relatedDomain": "Prompt Engineering"
    },
    {
      "id": "sf-agentforce-rule-5",
      "title": "Data 360 (Data Cloud) Unstructured Data, Search Indexes & Retrievers",
      "category": "Architecture Rule",
      "codeSnippet": "Agentforce grounds answers in enterprise PDFs, policies, and Knowledge Articles through Data 360 (Data Cloud) Search Indexes and Prompt Retrievers.",
      "tokens": [
        {
          "fragment": "Data 360 Fundamentals",
          "label": "Data 360 (Data Cloud) Unstructured Data, Search Indexes & Retrievers",
          "explanation": "Ingest unstructured files (S3, Google Drive, Knowledge, SharePoint) into Data Cloud Unstructured Data Model Objects (UDMOs).",
          "examTrap": "Hardcoding static policy manuals directly inside a Prompt Template text box instead of using a Data 360 Search Index + Retriever."
        }
      ],
      "relatedDomain": "Data 360 Fundamentals"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sf-agentforce-sc-1",
      "question": "An Agentforce agent confuses \"Return Damaged Item\" requests with \"Track Order Status\" requests. What should an Admin update first?",
      "contextTags": [
        "SF-AGENT",
        "AI Agents"
      ],
      "keySignals": [
        "Topics group related instructions, scope boundaries, classificati",
        "Write mutually exclusive Classification Descriptions across Topic"
      ],
      "detailedAnswer": "Refine the Classification Description and Scope on both Topics so their routing boundaries are distinct and non-overlapping. The Atlas Reasoning Engine powers Agentforce by matching user utterances to a single active Topic and dynamically planning and executing linked Actions (Flows, Invocable Apex, Prompt Templates).",
      "commonMistake": "Creating one giant catch-all Topic with 25 unrelated Actions, causing planner misrouting and context bloat."
    },
    {
      "id": "sf-agentforce-sc-2",
      "question": "How does an internal Agentforce Employee Agent ensure a junior sales rep cannot read executive compensation records?",
      "contextTags": [
        "SF-AGENT",
        "AI Agents"
      ],
      "keySignals": [
        "Assign strict least-privilege Permission Sets to an Agentforce Se",
        "Employee Agents inherit the logged-in Salesforce user permissions"
      ],
      "detailedAnswer": "It executes inside the logged-in user’s security context, enforcing their native Salesforce OWD, Sharing Rules, CRUD, and Field-Level Security. Agentforce Service Agents serve external customers across digital channels under a dedicated Agent User profile, whereas Employee Agents assist internal CRM users while respecting each caller’s CRUD, FLS, and Sharing Rules.",
      "commonMistake": "Granting System Administrator profile permissions to an external Service Agent User for convenience during debugging."
    },
    {
      "id": "sf-agentforce-sc-3",
      "question": "Which Prompt Builder template type should an architect use to combine Opportunity history, Invoice records, and custom ERP data inside a Flow?",
      "contextTags": [
        "SF-AGENT",
        "Prompt Engineering"
      ],
      "keySignals": [
        "Sales Email Templates draft personalized outreach using Lead/Cont",
        "Flex Prompt Templates accept up to 5 unrelated objects or externa"
      ],
      "detailedAnswer": "Flex Prompt Template (supports arbitrary multi-source inputs and Flow invocation). Prompt Builder offers four specialized template types mapped to exact Salesforce UI triggers and data-grounding patterns.",
      "commonMistake": "Trying to build a multi-object custom workflow prompt inside a Sales Email or Field Generation template."
    },
    {
      "id": "sf-agentforce-sc-4",
      "question": "A user runs a Field Generation prompt, but confidential custom object notes are silently omitted from the AI output. Why?",
      "contextTags": [
        "SF-AGENT",
        "Prompt Engineering"
      ],
      "keySignals": [
        "Always verify the invoking user or Agent User has Field-Level Sec",
        "Use Record-Triggered Flows with Flex/Field Generation templates t"
      ],
      "detailedAnswer": "Prompt Builder enforces the running user’s Field-Level Security and object permissions; grant Read access to those fields. Prompt Templates ground LLM completions accurately using live CRM Merge Fields, Related Lists, Flow-assembled summaries, and Data Cloud Retrievers without manual copy-paste.",
      "commonMistake": "Assuming Prompt Builder bypasses Salesforce Field-Level Security when resolving CRM Merge Fields."
    },
    {
      "id": "sf-agentforce-sc-5",
      "question": "What sequence enables Prompt Builder to retrieve relevant passages from 500 PDF service manuals stored in Amazon S3?",
      "contextTags": [
        "SF-AGENT",
        "Data 360 Fundamentals"
      ],
      "keySignals": [
        "Ingest unstructured files (S3, Google Drive, Knowledge, SharePoin",
        "Build a Search Index configuring chunking strategy + hybrid vecto"
      ],
      "detailedAnswer": "Ingest PDFs into Data 360 (Data Cloud) -> create a Search Index -> configure a Retriever -> bind the Retriever inside the Prompt Template. Agentforce grounds answers in enterprise PDFs, policies, and Knowledge Articles through Data 360 (Data Cloud) Search Indexes and Prompt Retrievers.",
      "commonMistake": "Hardcoding static policy manuals directly inside a Prompt Template text box instead of using a Data 360 Search Index + Retriever."
    },
    {
      "id": "sf-agentforce-sc-6",
      "question": "How does an Agentforce agent look up a caller’s unified cross-system profile and recent purchases in milliseconds without heavy ETL copies?",
      "contextTags": [
        "SF-AGENT",
        "Data 360 Fundamentals"
      ],
      "keySignals": [
        "Identity Resolution rulesets match CRM Contacts with external bil",
        "Zero-Copy integrations query Snowflake, BigQuery, or Databricks d"
      ],
      "detailedAnswer": "Query a Data 360 Data Graph built on Unified Individual profiles with Zero-Copy federation. Data 360 unifies customer profiles from CRM, billing, and external warehouses into Unified Individuals and Data Graphs for sub-second Agentforce context retrieval.",
      "commonMistake": "Running massive multi-table ETL batch exports nightly into standard Salesforce Custom Objects just to show external order status."
    }
  ]
};
export default track;

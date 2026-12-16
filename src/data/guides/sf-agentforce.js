export const guide = {
  "id": "sf-agentforce",
  "code": "SF-AGENT",
  "title": "Salesforce Certified Agentforce Specialist",
  "provider": "Salesforce",
  "topics": [
    {
      "id": "sfa-01",
      "domain": "AI Agents",
      "title": "Atlas Reasoning Engine, Topics & Actions Architecture",
      "definition": "The Atlas Reasoning Engine powers Agentforce by matching user utterances to a single active Topic and dynamically planning and executing linked Actions (Flows, Invocable Apex, Prompt Templates).",
      "characteristics": [
        "Topics group related instructions, scope boundaries, classification descriptions, and eligible Actions so the reasoning engine stays focused.",
        "Write mutually exclusive Classification Descriptions across Topics to prevent ambiguous routing between Sales, Service, and Order topics.",
        "Each Action defines structured input/output schema hints so the planner passes valid parameters deterministically."
      ],
      "examTip": "When an agent selects the wrong action or asks irrelevant clarifying questions, refine the Topic Classification Description & Topic Instructions first.",
      "commonTrap": "Creating one giant catch-all Topic with 25 unrelated Actions, causing planner misrouting and context bloat.",
      "quickCheck": {
        "question": "An Agentforce agent confuses \"Return Damaged Item\" requests with \"Track Order Status\" requests. What should an Admin update first?",
        "answer": "Refine the Classification Description and Scope on both Topics so their routing boundaries are distinct and non-overlapping."
      }
    },
    {
      "id": "sfa-02",
      "domain": "AI Agents",
      "title": "Service Agent vs. Employee Agent & Running User Security",
      "definition": "Agentforce Service Agents serve external customers across digital channels under a dedicated Agent User profile, whereas Employee Agents assist internal CRM users while respecting each caller’s CRUD, FLS, and Sharing Rules.",
      "characteristics": [
        "Assign strict least-privilege Permission Sets to an Agentforce Service Agent User—never grant Modify All Data on unrelated objects.",
        "Employee Agents inherit the logged-in Salesforce user permissions automatically so confidential records stay protected per role.",
        "Standard System Actions can be cloned and customized or combined cleanly with Autolaunched Flows."
      ],
      "examTip": "Customer-facing external chat -> Agentforce Service Agent with dedicated Agent User permissions. Internal rep copilot -> Employee Agent honoring user sharing.",
      "commonTrap": "Granting System Administrator profile permissions to an external Service Agent User for convenience during debugging.",
      "quickCheck": {
        "question": "How does an internal Agentforce Employee Agent ensure a junior sales rep cannot read executive compensation records?",
        "answer": "It executes inside the logged-in user’s security context, enforcing their native Salesforce OWD, Sharing Rules, CRUD, and Field-Level Security."
      }
    },
    {
      "id": "sfa-03",
      "domain": "Prompt Engineering",
      "title": "Prompt Builder Template Types: Sales Email, Field Gen, Flex & Summary",
      "definition": "Prompt Builder offers four specialized template types mapped to exact Salesforce UI triggers and data-grounding patterns.",
      "characteristics": [
        "Sales Email Templates draft personalized outreach using Lead/Contact merge fields; Field Generation fills a single Lightning Record Page field.",
        "Flex Prompt Templates accept up to 5 unrelated objects or external Flow/Apex JSON inputs and run from Flows, Apex, or APIs.",
        "Record Summary Templates synthesize Account/Case/Opportunity context cleanly into structured highlights."
      ],
      "examTip": "Combine multiple unrelated objects or invoke inside an Autolaunched Flow? Pick a Flex Prompt Template.",
      "commonTrap": "Trying to build a multi-object custom workflow prompt inside a Sales Email or Field Generation template.",
      "quickCheck": {
        "question": "Which Prompt Builder template type should an architect use to combine Opportunity history, Invoice records, and custom ERP data inside a Flow?",
        "answer": "Flex Prompt Template (supports arbitrary multi-source inputs and Flow invocation)."
      }
    },
    {
      "id": "sfa-04",
      "domain": "Prompt Engineering",
      "title": "Dynamic Grounding: Merge Fields, Flows & Record Snapshots",
      "definition": "Prompt Templates ground LLM completions accurately using live CRM Merge Fields, Related Lists, Flow-assembled summaries, and Data Cloud Retrievers without manual copy-paste.",
      "characteristics": [
        "Always verify the invoking user or Agent User has Field-Level Security read access to every Merge Field referenced in the template.",
        "Use Record-Triggered Flows with Flex/Field Generation templates to stamp AI classifications cleanly onto fields at save time.",
        "Constrain outputs using explicit instructions (\"Return bullet JSON only; say Not Available if field is blank\") to prevent hallucinated values."
      ],
      "examTip": "Blank or skipped merge fields in Prompt Builder outputs are almost always caused by missing FLS permissions or wrong input API names.",
      "commonTrap": "Assuming Prompt Builder bypasses Salesforce Field-Level Security when resolving CRM Merge Fields.",
      "quickCheck": {
        "question": "A user runs a Field Generation prompt, but confidential custom object notes are silently omitted from the AI output. Why?",
        "answer": "Prompt Builder enforces the running user’s Field-Level Security and object permissions; grant Read access to those fields."
      }
    },
    {
      "id": "sfa-05",
      "domain": "Data 360 Fundamentals",
      "title": "Data 360 (Data Cloud) Unstructured Data, Search Indexes & Retrievers",
      "definition": "Agentforce grounds answers in enterprise PDFs, policies, and Knowledge Articles through Data 360 (Data Cloud) Search Indexes and Prompt Retrievers.",
      "characteristics": [
        "Ingest unstructured files (S3, Google Drive, Knowledge, SharePoint) into Data Cloud Unstructured Data Model Objects (UDMOs).",
        "Build a Search Index configuring chunking strategy + hybrid vector/keyword search, then wrap it inside a Retriever.",
        "Attach the Data 360 Retriever directly inside Prompt Builder or Agent Actions so responses include verified factual grounding."
      ],
      "examTip": "See \"ground Agentforce in external SharePoint/S3 product PDFs without writing RAG code\" -> Data 360 Search Index + Retriever.",
      "commonTrap": "Hardcoding static policy manuals directly inside a Prompt Template text box instead of using a Data 360 Search Index + Retriever.",
      "quickCheck": {
        "question": "What sequence enables Prompt Builder to retrieve relevant passages from 500 PDF service manuals stored in Amazon S3?",
        "answer": "Ingest PDFs into Data 360 (Data Cloud) -> create a Search Index -> configure a Retriever -> bind the Retriever inside the Prompt Template."
      }
    },
    {
      "id": "sfa-06",
      "domain": "Data 360 Fundamentals",
      "title": "Unified Individual Data Graphs & Zero-Copy Grounding",
      "definition": "Data 360 unifies customer profiles from CRM, billing, and external warehouses into Unified Individuals and Data Graphs for sub-second Agentforce context retrieval.",
      "characteristics": [
        "Identity Resolution rulesets match CRM Contacts with external billing/web IDs into one Unified Individual record.",
        "Zero-Copy integrations query Snowflake, BigQuery, or Databricks directly without duplicating massive tables.",
        "Data Graphs pre-assemble related attributes (orders, support tickets, loyalty tier) for fast real-time consumption in Agent Builder & Prompts."
      ],
      "examTip": "Real-time low-latency cross-object customer snapshot for Agentforce -> Data Graph powered by Data Cloud Unified Individuals.",
      "commonTrap": "Running massive multi-table ETL batch exports nightly into standard Salesforce Custom Objects just to show external order status.",
      "quickCheck": {
        "question": "How does an Agentforce agent look up a caller’s unified cross-system profile and recent purchases in milliseconds without heavy ETL copies?",
        "answer": "Query a Data 360 Data Graph built on Unified Individual profiles with Zero-Copy federation."
      }
    },
    {
      "id": "sfa-07",
      "domain": "Testing, Deployment, and Maintenance",
      "title": "Agentforce Testing Center & Sandbox-to-Production Lifecycle",
      "definition": "Agentforce Testing Center automates batch regression verification of Topic routing, Action invocations, and expected responses prior to promoting Agents via Change Sets or DevOps Center.",
      "characteristics": [
        "Upload CSV suites or generate synthetic utterances checking Expected Topic, Expected Action(s), and Expected Outcome.",
        "Validate Agents inside a Sandbox populated with realistic masked test records & Knowledge articles before production release.",
        "Deploy metadata cleanly (GenAiPlanner, GenAiPlugin, GenAiFunction, Prompt Templates) via DevOps Center or Change Sets."
      ],
      "examTip": "Always choose Agentforce Testing Center when asked how to verify accuracy across 100 utterances after modifying Topic instructions.",
      "commonTrap": "Editing live production Topic Instructions directly and manually typing 3 test messages inside Agent Builder Preview.",
      "quickCheck": {
        "question": "Before deploying an updated Agentforce Service Agent to production, an admin wants automated pass/fail verification on 150 sample customer prompts. Which tool fits?",
        "answer": "Agentforce Testing Center (tests Topic matching, Action execution, and responses in bulk)."
      }
    },
    {
      "id": "sfa-08",
      "domain": "Governance and Observability",
      "title": "Einstein Trust Layer: Data Masking, Zero Data Retention & Audit Logs",
      "definition": "The Einstein Trust Layer sits between Salesforce and LLMs to mask PII/PCI data, guarantee Zero Data Retention, filter toxicity, and record compliance audit logs inside Data Cloud.",
      "characteristics": [
        "Data Masking replaces recognized SSNs, emails, and names with placeholders before LLM inference and demasks responses cleanly.",
        "Zero Data Retention (ZDR) agreements ensure partner LLMs never log prompts/completions or train foundation models on org data.",
        "Trust Layer Audit Data stores prompts, toxicity scores, masked flags, and feedback signals in Data Cloud for compliance reporting."
      ],
      "examTip": "Privacy/compliance questions mentioning SSN exposure to OpenAI/Anthropic models -> Einstein Trust Layer Data Masking + Zero Data Retention.",
      "commonTrap": "Turning off Audit Trail logging inside Data Cloud to protect PII instead of enabling Einstein Trust Layer Data Masking.",
      "quickCheck": {
        "question": "How does Agentforce allow external LLMs to draft replies referencing customer names and emails without storing PII on LLM vendor servers?",
        "answer": "The Einstein Trust Layer masks PII with placeholder tokens before LLM inference, demasks the reply, and enforces Zero Data Retention."
      }
    },
    {
      "id": "sfa-09",
      "domain": "Multi-Agent Orchestration",
      "title": "Multi-Agent Handoffs, Escalation Rules & Open Channels",
      "definition": "Enterprise Agentforce architectures coordinate specialized agents, human Service Cloud Omni-Channel escalations, and multi-channel deployment across Web, Slack, and Messaging.",
      "characteristics": [
        "Define explicit Escalation Instructions inside Topics so sensitive billing disputes or repeated failures transfer seamlessly to a live human via Omni-Channel Flow.",
        "Use Agent-to-Agent / API integrations for specialized domain tasks rather than stuffing conflicting instructions into one agent.",
        "Monitor containment rates, escalations, and latency dashboards cleanly post-launch."
      ],
      "examTip": "When an Agentforce Service Agent encounters angry fraud disputes or billing exceptions, route via Escalate action + Omni-Channel Flow to human queues.",
      "commonTrap": "Forcing an AI agent to resolve unauthenticated high-risk fraud refunds without a clear human Omni-Channel escalation path.",
      "quickCheck": {
        "question": "A customer asks for an immediate fraud chargeback that requires human supervisor review. How should Agentforce handle this smoothly?",
        "answer": "Trigger the Topic’s Escalate transition routed through an Omni-Channel Flow passing conversation context directly to a live agent queue."
      }
    },
    {
      "id": "sfagentforce-10",
      "domain": "Governance and Observability",
      "title": "Agentic Audit Logs and Observability Metrics",
      "definition": "The systematic tracking and analysis of agent actions, user interactions, and token usage to maintain compliance and debug execution paths.",
      "characteristics": [
        "Captures raw prompt inputs and model responses for compliance review.",
        "Tracks token consumption per agent session to manage operational costs.",
        "Logs tool execution successes, failures, and latency metrics in real time."
      ],
      "examTip": "When asked how to trace why an agent took a specific incorrect action, always select the Einstein Trust Layer audit logs and session event tracking.",
      "commonTrap": "Confusing standard Salesforce debug logs with Agentforce observability tools, which require specialized Einstein Trust Layer tracking views.",
      "quickCheck": {
        "question": "Where should an administrator look to audit exact prompt texts sent to a Large Language Model?",
        "answer": "Einstein Trust Layer audit logs."
      }
    }
  ]
};
export default guide;

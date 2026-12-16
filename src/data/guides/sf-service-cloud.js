export const guide = {
  "id": "sf-service-cloud",
  "code": "SF-SERVICE",
  "title": "Salesforce Certified Service Cloud Consultant",
  "provider": "Salesforce",
  "topics": [
    {
      "id": "sfsvc-01",
      "domain": "Case Management",
      "title": "Omni-Channel Routing, Entitlements & Milestones",
      "definition": "Service Cloud automates support intake via Email-to-Case/Web-to-Case, routes work to available agents with Omni-Channel, and enforces SLAs using Entitlements and Milestones.",
      "characteristics": [
        "Omni-Channel routes Cases, Chats, and Messaging sessions based on Agent Capacity, Presence Status, and Skills-Based or Queue-Based routing.",
        "Entitlement Processes define time-bound Milestones (e.g., First Response within 2 hours) with Warning and Violation actions.",
        "Case Assignment Rules run on creation/edit; Escalation Rules trigger when Cases remain unresolved past a threshold."
      ],
      "examTip": "Need skill-specific routing (e.g., Spanish + Billing) in real time? Use Omni-Channel Skills-Based Routing.",
      "commonTrap": "Confusing Case Escalation Rules (time-based reassignment/notification) with Entitlement Milestones (contractual SLA tracking).",
      "quickCheck": {
        "question": "A support center must guarantee a 1-hour initial response for Platinum customers and track SLA compliance on every Case. What should be configured?",
        "answer": "Entitlements and an Entitlement Process with a First Response Milestone."
      }
    },
    {
      "id": "sfsvc-02",
      "domain": "Knowledge Management",
      "title": "Salesforce Knowledge, Data Categories & Service Console",
      "definition": "Salesforce Knowledge provides a structured repository of articles categorized by Data Categories and Record Types, surfaced directly inside the Lightning Service Console.",
      "characteristics": [
        "Data Categories organize Knowledge articles hierarchically and control visibility across internal agents, Experience Cloud, and public portals.",
        "Knowledge Users require the Knowledge User feature license to author, publish, and manage articles.",
        "Macros and Quick Text inside the Service Console automate repetitive agent responses and field updates."
      ],
      "examTip": "To restrict which customer segments see specific Knowledge articles, combine Data Categories with Visibility settings on Profiles/Permission Sets.",
      "commonTrap": "Forgetting that Knowledge authors need the 'Knowledge User' checkbox enabled on their User record.",
      "quickCheck": {
        "question": "Support agents can read Knowledge articles in the Service Console, but cannot create or publish new ones. What is the most likely missing configuration?",
        "answer": "The 'Knowledge User' feature license checkbox is not enabled on the agents' User records (or Create/Publish permissions are missing)."
      }
    },
    {
      "id": "sfsvc-03",
      "domain": "Interaction Channels",
      "title": "Digital Engagement, Web-to-Case, Email-to-Case & Contact Center Analytics",
      "definition": "Service Cloud unifies voice, email, web, chat, and messaging channels into the Service Console while tracking KPIs like First Contact Resolution (FCR), Average Handle Time (AHT), and CSAT.",
      "characteristics": [
        "On-Demand Email-to-Case runs in the cloud (no local agent) and handles attachments up to 25 MB.",
        "Web-to-Case supports up to 5,000 Cases per day and can use reCAPTCHA to block spam.",
        "Case History Reports and Omni-Channel Supervisor provide real-time visibility into queue backlogs, agent capacity, and SLA adherence."
      ],
      "examTip": "Need to route SMS, WhatsApp, or Facebook Messenger directly into the Service Console? Use Digital Engagement (Messaging) with Omni-Channel.",
      "commonTrap": "Using Web-to-Case when daily volume exceeds 5,000 cases/day instead of the REST API or Experience Cloud.",
      "quickCheck": {
        "question": "A contact center receives 12,000 web support submissions daily. Why will Web-to-Case fail?",
        "answer": "Web-to-Case has a hard limit of 5,000 Cases per 24-hour period; use Experience Cloud or the Salesforce REST API instead."
      }
    },
    {
      "id": "sfservicecloud-04",
      "domain": "Industry Knowledge",
      "title": "Contact Center KPI Framework",
      "definition": "The standard set of performance metrics used to measure operational efficiency, agent productivity, and customer satisfaction in service operations.",
      "characteristics": [
        "First Contact Resolution (FCR) measures issues resolved on the first interaction",
        "Average Handle Time (AHT) tracks total talk time plus hold and wrap-up time",
        "Customer Satisfaction (CSAT) gauges direct feedback following case closure"
      ],
      "examTip": "When questions mention balancing speed with quality, prioritize metrics that reflect customer success over pure efficiency.",
      "commonTrap": "Assuming AHT is the primary indicator of a successful contact center, whereas reducing AHT can actually harm FCR and CSAT.",
      "quickCheck": {
        "question": "Which metric evaluates the percentage of customer issues resolved without requiring follow-up interactions?",
        "answer": "First Contact Resolution (FCR)"
      }
    },
    {
      "id": "sfservicecloud-05",
      "domain": "Implementation Strategies",
      "title": "Contact Center Phased Deployment",
      "definition": "A structured project management approach that rolls out Salesforce Service Cloud capabilities incrementally to mitigate risk and manage change.",
      "characteristics": [
        "Phase 1 typically focuses on core Case Management and standard agent Console setup",
        "Phase 2 introduces advanced automation such as Omni-Channel, Macros, and Entitlements",
        "Phase 3 incorporates complex integrations, CTI adapters, and customer-facing digital channels"
      ],
      "examTip": "Always recommend launching with standard out-of-the-box features before introducing custom code or complex integrations.",
      "commonTrap": "Proposing an all-at-once big bang implementation for a global enterprise with multiple disparate legacy systems.",
      "quickCheck": {
        "question": "What is the primary benefit of deploying Service Cloud features in incremental phases?",
        "answer": "Mitigating risk and ensuring user adoption through manageable change management."
      }
    },
    {
      "id": "sfservicecloud-06",
      "domain": "Service Cloud Solution Design",
      "title": "Entitlement Management Architecture",
      "definition": "A framework that determines whether a customer is eligible for support based on service contracts, warranties, or specific assets.",
      "characteristics": [
        "Entitlement Processes define the step-by-step service levels using milestones",
        "Milestones represent mandatory service steps like First Response and Resolution Time",
        "Entitlement Templates automatically apply entitlements to cases based on products or account coverage"
      ],
      "examTip": "Use Entitlement Processes when you need time-dependent actions and automated milestone tracking based on business hours.",
      "commonTrap": "Confusing Entitlement Processes with standard Case Assignment Rules or Escalation Rules.",
      "quickCheck": {
        "question": "Which feature tracks mandatory service steps and enforces time-dependent actions on a case?",
        "answer": "Milestones within an Entitlement Process"
      }
    },
    {
      "id": "sfservicecloud-07",
      "domain": "Contact Center Analytics",
      "title": "Service Cloud Einstein Analytics and Reports",
      "definition": "Advanced reporting and dashboard tools that provide deep visibility into contact center performance, workload trends, and agent metrics.",
      "characteristics": [
        "Standard reports track Case creation trends, closure rates, and agent workload distribution",
        "Einstein Conversation Insights analyzes voice and video interactions to surface key customer sentiment",
        "Dashboards can be filtered dynamically using running user attributes or dashboard filters"
      ],
      "examTip": "When analyzing agent performance and operational bottlenecks, recommend out-of-the-box Service Cloud reports and dashboards before custom reporting solutions.",
      "commonTrap": "Creating custom reporting objects when standard Salesforce report types for Cases, Activities, and Entitlements already meet the business requirement.",
      "quickCheck": {
        "question": "What tool analyzes voice and video interactions to identify customer sentiment and keywords?",
        "answer": "Einstein Conversation Insights"
      }
    },
    {
      "id": "sfservicecloud-08",
      "domain": "Integration and Data Management",
      "title": "CTI and Telephony Integration",
      "definition": "The architecture connecting telephony systems with Salesforce Service Cloud to enable voice interactions directly within the workspace.",
      "characteristics": [
        "Open CTI allows integration with third-party telephony providers without installing client-side software",
        "Softphone layouts control screen pops, call controls, and record matching rules",
        "Voice Call objects store native telephony metadata and transcript data for reporting"
      ],
      "examTip": "For scenarios requiring screen pops upon incoming calls, configure Softphone layouts and matching rules linked to Contact or Case records.",
      "commonTrap": "Assuming native telephony requires heavy custom API development instead of utilizing Open CTI framework components.",
      "quickCheck": {
        "question": "Which framework enables integration with third-party telephony systems entirely within the browser using JavaScript?",
        "answer": "Open CTI"
      }
    },
    {
      "id": "sfservicecloud-09",
      "domain": "Service Console",
      "title": "Console Navigation Rules and Customization",
      "definition": "The multi-tab interface configuration that allows service agents to manage multiple records and related information on a single screen.",
      "characteristics": [
        "Subtab components open related records directly underneath a parent primary tab",
        "Utility bar hosts persistent productivity tools like History, Omni-Channel, and Softphone",
        "Navigation Rules control how child records open when clicked from primary lists or reports"
      ],
      "examTip": "Prioritize the Service Console configuration when the scenario emphasizes reducing agent click fatigue and switching between tabs.",
      "commonTrap": "Building custom Lightning pages to display related records instead of leveraging the native Console subtab and workspace architecture.",
      "quickCheck": {
        "question": "Where should persistent, bottom-of-the-screen productivity widgets like Omni-Channel be placed in the Console?",
        "answer": "Utility Bar"
      }
    },
    {
      "id": "sfservicecloud-10",
      "domain": "Service Cloud Solution Design",
      "title": "Swarming and Collaboration Design",
      "definition": "A team-oriented support model that brings cross-functional experts together to resolve complex customer issues rapidly.",
      "characteristics": [
        "Service Swarming utilizes Slack or native collaboration tools to gather specialized stakeholders",
        "Swarm requests allow agents to request specific skills without transferring case ownership",
        "Swarm metrics track time-to-engage and participation effectiveness across departments"
      ],
      "examTip": "Select Swarming when complex enterprise cases require multi-tier collaboration rather than traditional linear case escalation.",
      "commonTrap": "Transferring ownership of the case repeatedly down a tier-based chain instead of keeping the owner intact while inviting experts via a swarm.",
      "quickCheck": {
        "question": "What support model enables agents to rapidly engage cross-functional experts without losing case ownership?",
        "answer": "Service Swarming"
      }
    }
  ]
};
export default guide;

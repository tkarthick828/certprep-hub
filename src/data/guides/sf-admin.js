export const guide = {
  "id": "sf-admin",
  "code": "SF-ADMIN",
  "title": "Salesforce Certified Platform Administrator",
  "provider": "Salesforce",
  "topics": [
    {
      "id": "sfadm-01",
      "domain": "Configuration and Setup",
      "title": "Salesforce Security Layers: OWD, Role Hierarchy, Sharing & Profiles",
      "definition": "Record visibility in Salesforce always starts restrictive via Org-Wide Defaults (OWD) and opens upward via Role Hierarchy, Sharing Rules, Teams, and Manual Sharing, while Profiles & Permission Sets govern Object/Field/Feature access.",
      "characteristics": [
        "Set OWD to Private for sensitive objects, then widen access cleanly with Role Hierarchy (managers see subordinates) and Criteria/Owner Sharing Rules.",
        "Use Profiles for baseline login hours, IP restrictions, and default apps; layer modular Permission Sets & Permission Set Groups for additive privileges.",
        "Field-Level Security (FLS) controls read/edit visibility globally across UI, Reports, Search, and APIs—stronger than Page Layouts."
      ],
      "examTip": "Profiles/Permission Sets CANNOT restrict record access below OWD! To hide records from peers, set OWD = Private.",
      "commonTrap": "Attempting to hide confidential Opportunities from specific users by setting OWD = Public Read Only and tweaking Page Layouts.",
      "quickCheck": {
        "question": "Sales reps must see only their own Opportunities, while their VP must see all reps’ Opportunities, and Compliance needs read-only access to Deals > $500k. How do you configure this?",
        "answer": "Set Opportunity OWD to Private (Role Hierarchy auto-grants VP upward view) and add a Criteria-Based Sharing Rule sharing Deals > $500k Read-Only with the Compliance public group."
      }
    },
    {
      "id": "sfadm-02",
      "domain": "Configuration and Setup",
      "title": "User Management, Login IP Ranges, Trusted IPs & Audit Setup",
      "definition": "Configuring org access secures authentication via Organization Login IP Ranges, Profile Login IP Ranges / Hours, Session Settings, MFA enforcement, and Setup Audit Trail tracking.",
      "characteristics": [
        "Profile Login IP Ranges strictly BLOCK logins outside approved CIDRs immediately, whereas Org Network Access Trusted IPs skip 2FA/verification codes for known CIDRs.",
        "Deactivate users (never delete!) so audit ownership history, created records, and closed opportunities remain intact.",
        "Inspect Setup Audit Trail (6 months inline, unlimited CSV retention) whenever admins need to see who changed permissions or configuration."
      ],
      "examTip": "Notice the subtle trap: Org Trusted IP Ranges do NOT block external IPs—Profile Login IP Ranges are what hard-block external access!",
      "commonTrap": "Putting corporate VPN CIDRs under Company Network Access expecting logins from home Wi-Fi to be blocked entirely.",
      "quickCheck": {
        "question": "A security mandate requires blocking Support users from logging in outside corporate office IPs altogether. Where must those IPs be set?",
        "answer": "On the Support User Profile’s Login IP Ranges (NOT Organization Trusted IP Ranges, which only exempt activation/verification prompts)."
      }
    },
    {
      "id": "sfadm-03",
      "domain": "Object Manager and Lightning App Builder",
      "title": "Master-Detail vs. Lookup, Junction Objects & Roll-Up Summaries",
      "definition": "Salesforce data modeling links Standard and Custom Objects using Master-Detail (tight ownership/cascade + Roll-Up Summary capability), Lookup (loose link), and Junction Objects (two Master-Detail fields for Many-to-Many).",
      "characteristics": [
        "Master-Detail child records inherit Parent OWD/sharing and delete when the Parent is deleted; unlocks Roll-Up Summary (`COUNT`, `SUM`, `MIN`, `MAX`) fields on Parent.",
        "Lookup relationships keep independent child ownership & sharing—ideal when child records may exist without a parent.",
        "Junction Object (`2` Master-Detail fields on one middle object) models Many-to-Many (e.g., Candidates <-> Job Postings via Job Applications)."
      ],
      "examTip": "Need a declarative `SUM` / `COUNT` Roll-Up Summary field on the parent without Flows/Apex? Must be Master-Detail! Need Many-to-Many? Junction Object.",
      "commonTrap": "Creating a Roll-Up Summary field on a Lookup relationship directly in Object Manager (only Master-Detail supports native Roll-Up Summaries).",
      "quickCheck": {
        "question": "An admin needs to associate each Project with multiple Consultants and track each Consultant across multiple Projects. Which schema solves this declaratively?",
        "answer": "Create a Junction Custom Object (e.g., Project Assignment) with two Master-Detail relationship fields—one to Project and one to Consultant."
      }
    },
    {
      "id": "sfadm-04",
      "domain": "Object Manager and Lightning App Builder",
      "title": "Dynamic Forms, Record Types, Path & Page Layouts",
      "definition": "Lightning App Builder tailors user interfaces cleanly using Dynamic Forms (conditional field/section visibility), Record Types (picklist/business process branching), and Sales/Case Paths.",
      "characteristics": [
        "Dynamic Forms move fields & sections directly onto Lightning Record Pages with visibility filters (e.g., show Close Lost Reason ONLY when Stage = Closed Lost).",
        "Use Record Types ONLY when distinct picklist values, Support/Sales Processes, or whole Page Layouts vary by record type.",
        "Remember Picklist values on Lead Status, Opportunity Stage, and Case Status are controlled by Business Processes attached to Record Types."
      ],
      "examTip": "Show/hide individual fields conditionally based on user role or field values -> Dynamic Forms. Restrict available Opportunity Stage values per business line -> Record Types + Sales Process.",
      "commonTrap": "Creating 8 separate Page Layouts and Record Types just to hide 2 fields conditionally when Dynamic Forms handles it cleanly on one Lightning Page.",
      "quickCheck": {
        "question": "Admins want the \"Discount Justification\" field to appear on the Opportunity Lightning Page only when Discount % exceeds 15%. What avoids maintaining multiple Page Layouts?",
        "answer": "Enable Dynamic Forms on the Lightning Record Page and add a Component Visibility filter (`Discount > 15%`)."
      }
    },
    {
      "id": "sfadm-05",
      "domain": "Automation",
      "title": "Salesforce Flow Types: Before-Save vs. After-Save, Screen & Scheduled",
      "definition": "Salesforce Flow is the unified declarative automation tool replacing Workflow Rules and Process Builder across record triggers, scheduled batches, and guided user wizards.",
      "characteristics": [
        "Before-Save Flows (`Fast Field Updates`) mutate fields on the triggering record prior to DB commit—zero extra DML, 10x faster than After-Save.",
        "After-Save Flows (`Actions and Related Records`) create child Tasks/Records, send emails, call external actions, or trigger async paths.",
        "Screen Flows provide interactive multi-step guided prompts launched from buttons, Utility Bar, or Lightning Pages."
      ],
      "examTip": "Updating fields on the SAME record being saved? Always pick Before-Save Fast Field Updates. Updating related/child records or sending emails? Pick After-Save.",
      "commonTrap": "Using After-Save Record-Triggered Flows or Process Builder for simple same-record field calculations or auto-stamping.",
      "quickCheck": {
        "question": "Which Flow configuration automatically stamps `SLA_Tier__c = Platinum` onto a newly created Case before commit with maximum performance?",
        "answer": "Record-Triggered Flow configured for Fast Field Updates (Before-Save)."
      }
    },
    {
      "id": "sfadm-06",
      "domain": "Data and Analytics Management",
      "title": "Data Import Wizard vs. Data Loader, Validation & Duplicate Rules",
      "definition": "Salesforce data hygiene combines bulk loading tools (`Data Import Wizard` vs `Data Loader`), formula Validation Rules, and Matching/Duplicate Rules to preserve clean CRM data.",
      "characteristics": [
        "Data Import Wizard: browser UI, <= 50,000 records, supports Accounts/Contacts/Leads/Solutions/Campaign Members/Custom Objects (NO Opportunities, NO Delete!).",
        "Data Loader: desktop/CLI app, up to 5,000,000 records, ALL standard & custom objects, supports Insert/Update/Upsert/Delete/Export.",
        "Validation Rules reject record saves whenever the Boolean error formula evaluates to TRUE!"
      ],
      "examTip": "Over 50k rows, needs Export/Delete, or loading Opportunities/Cases? Must choose Data Loader! Under 50k simple Lead/Contact dedupe? Data Import Wizard.",
      "commonTrap": "Writing a Validation Rule formula expressing the VALID condition (when it returns TRUE, Salesforce BLOCKS the save!).",
      "quickCheck": {
        "question": "An admin needs to bulk-delete 80,000 obsolete CampaignMember/Opportunity records cleanly and import 120,000 new Leads. Which tool is required?",
        "answer": "Data Loader (Data Import Wizard caps at 50,000 rows, lacks Delete, and excludes Opportunities)."
      }
    },
    {
      "id": "sfadm-07",
      "domain": "Data and Analytics Management",
      "title": "Reports (Tabular, Summary, Matrix, Joined) & Dynamic Dashboards",
      "definition": "Salesforce analytics organizes data across 4 report formats and renders role-aware visual KPIs inside Dashboards controlled by \"View Dashboard As\" permissions.",
      "characteristics": [
        "Summary Reports group by rows (needed for most Dashboards & Bucket Fields); Matrix Reports group by BOTH rows and columns; Joined Reports compare up to 5 distinct report types.",
        "Dynamic Dashboards display metrics dynamically using the logged-in user’s sharing visibility (\"Run as logged-in user\") without building duplicate per-rep dashboards.",
        "Report Types define which parent/child objects and fields appear (A with B vs A with or without B)."
      ],
      "examTip": "Need charts grouped by Region AND Quarter? Matrix Report. Need every manager to see ONLY their own team pipeline on one single dashboard? Dynamic Dashboard.",
      "commonTrap": "Picking a Tabular Report without a Row Limit when trying to embed it into a Dashboard chart component (must be Summary or Matrix).",
      "quickCheck": {
        "question": "Sales directors need one shared dashboard where each director sees metrics exclusively for records their own team owns. Which dashboard setting achieves this?",
        "answer": "Configure the Dashboard as a Dynamic Dashboard (\"Run as logged-in user\")."
      }
    },
    {
      "id": "sfadm-08",
      "domain": "Sales and Marketing Applications",
      "title": "Lead Management, Web-to-Lead, Conversion & Campaign Influence",
      "definition": "Sales Cloud automation manages top-of-funnel leads via Web-to-Lead, Lead Assignment/Auto-Response Rules, Lead Conversion into Account/Contact/Opportunity, and Opportunity Stages/Forecasting.",
      "characteristics": [
        "Web-to-Lead captures up to 500 leads/day natively; Queue assignment holds unassigned leads cleanly until claimed.",
        "Converting a Lead creates 1 Account, 1 Contact, and optionally 1 Opportunity (custom Lead fields map explicitly via Lead Field Mapping in Object Manager!).",
        "Collaborative Forecasting & Opportunity Products (Price Books) track committed revenue accurately by Close Date and Stage Probability."
      ],
      "examTip": "Always remember custom fields created on Lead do NOT automatically copy to Account/Contact/Opportunity on conversion unless explicitly mapped via Map Lead Fields!",
      "commonTrap": "Creating matching custom field names on Lead & Opportunity expecting Salesforce to transfer values automatically upon Lead Conversion.",
      "quickCheck": {
        "question": "A custom `Budget_Code__c` field populated on Leads disappears after Lead Conversion onto the new Opportunity. What did the admin forget?",
        "answer": "Configuring custom Lead Field Mapping in Object Manager (Lead -> Map Lead Fields) to target Opportunity."
      }
    },
    {
      "id": "sfadm-09",
      "domain": "Service and Support Applications",
      "title": "Service Cloud Automation: Case Queues, Escalation & Omni-Channel",
      "definition": "Service Cloud orchestrates customer support pipelines from Web-to-Case and Email-to-Case through Case Assignment Rules, Auto-Response Rules, SLA Escalation Rules, and Omni-Channel routing.",
      "characteristics": [
        "Only ONE Case Assignment Rule and ONE Escalation Rule can be active at a time per org, evaluating criteria entries strictly top-to-bottom.",
        "Web-to-Case creates up to 5,000 cases/day; On-Demand Email-to-Case links inbound attachments & email threads safely in the cloud.",
        "Omni-Channel routes Cases/Chats strictly by agent capacity, presence status, and queue priority rather than manual cherry-picking."
      ],
      "examTip": "Wait for exact limits: Web-to-Lead = 500/day vs Web-to-Case = 5,000/day. Reassign overdue high-priority tickets automatically after 2 hours = Escalation Rules.",
      "commonTrap": "Trying to activate three separate Case Assignment Rules simultaneously expecting all three to execute sequentially.",
      "quickCheck": {
        "question": "Unresolved Platinum customer Cases open > 4 hours must automatically escalate to Tier 2 Queue and notify the Support VP. Which Service feature automates this?",
        "answer": "Case Escalation Rules configured with age-over criteria, Escalation Actions, and notification emails."
      }
    },
    {
      "id": "sfadm-10",
      "domain": "Agentforce",
      "title": "Agentforce Admin Enablement, Topics & Field Security",
      "definition": "Modern Salesforce Admins enable Agentforce safely by assigning AI permission sets, grounding Prompt Builder fields, and validating that Topics honor OWD and Field-Level Security.",
      "characteristics": [
        "Assign Agentforce Permission Sets carefully so only authorized internal reps or dedicated Service Agent Users execute AI Topics & Flows.",
        "Prompt Builder and Agentforce respect existing Admin OWD, Sharing Rules, and Field-Level Security automatically.",
        "Combine Record-Triggered Flows with Flex/Field Generation Prompt Templates cleanly to summarize Accounts and Cases safely."
      ],
      "examTip": "In the new 8% Agentforce admin domain, treat Agentforce Topics & Prompt Templates like standard CRM features governed by Permission Sets & FLS.",
      "commonTrap": "Assuming Agentforce grants reps read visibility into private fields/records hidden by their Salesforce Profile/Sharing rules.",
      "quickCheck": {
        "question": "What must an Admin assign to Sales reps so they can launch internal Agentforce actions while preserving existing Opportunity OWD/FLS?",
        "answer": "Assign the appropriate Agentforce Employee Agent Permission Set while keeping existing Salesforce OWD, Sharing Rules, and Field-Level Security intact."
      }
    },
    {
      "id": "sfadm-11",
      "domain": "Productivity and Collaboration",
      "title": "Activity Timeline, Chatter Groups, Slack Integration & Mobile App",
      "definition": "Productivity and Collaboration connects teams via Tasks/Events on the Activity Timeline, Chatter Feed Tracking & Public/Private Groups, Salesforce for Slack, and customizable Salesforce Mobile Navigation.",
      "characteristics": [
        "Chatter Private/Unlisted Groups isolate sensitive deal discussions; Feed Tracking monitors up to 20 selected object fields in the Chatter feed.",
        "Configure Global Quick Actions vs. Object-Specific Quick Actions to minimize clicks on both Desktop Lightning Pages and the Salesforce Mobile App.",
        "Configure Salesforce for Slack channels and Mobile-only Lightning App Builder navigation menus without altering desktop layouts."
      ],
      "examTip": "Need cross-department collaboration where non-Salesforce-licensed external partners or confidential finance leads chat? Private/Customer Chatter Group.",
      "commonTrap": "Enabling Feed Tracking on 40 custom fields on one object expecting all 40 changes to post to Chatter (hard limit is 20 fields per object!).",
      "quickCheck": {
        "question": "An admin enables Chatter Feed Tracking on a Custom Object and gets blocked adding a 21st field. Why?",
        "answer": "Salesforce limits Chatter Feed Tracking to a maximum of 20 fields per object."
      }
    }
  ]
};
export default guide;

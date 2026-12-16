export const guide = {
  "id": "sf-sales-cloud",
  "code": "SF-SALES",
  "title": "Salesforce Certified Sales Cloud Consultant",
  "provider": "Salesforce",
  "topics": [
    {
      "id": "sfsales-01",
      "domain": "Lead Management",
      "title": "Lead Conversion, Mapping & Territory Management",
      "definition": "Sales Cloud manages top-of-funnel prospects as Leads, converting qualified Leads into Account, Contact, and optionally Opportunity records while preserving custom field mappings.",
      "characteristics": [
        "Lead Conversion creates an Account, Contact, and (optionally) Opportunity; custom Lead fields must be explicitly mapped to target fields.",
        "Enterprise Territory Management (ETM) models complex sales territories independent of the Role Hierarchy.",
        "Use Lead Assignment Rules and Queues to route inbound web-to-lead prospects automatically."
      ],
      "examTip": "When sales reps belong to multiple regions or product lines that don't match the reporting hierarchy, use Enterprise Territory Management.",
      "commonTrap": "Trying to use Role Hierarchy to model matrixed geographic + product-line territories.",
      "quickCheck": {
        "question": "A company has reps assigned to overlapping industry and regional territories that differ from their manager hierarchy. Which feature should be implemented?",
        "answer": "Enterprise Territory Management (ETM)."
      }
    },
    {
      "id": "sfsales-02",
      "domain": "Opportunity Management",
      "title": "Collaborative Forecasting, Opportunity Teams & Splits",
      "definition": "Collaborative Forecasting aggregates Opportunity amounts or quantities by Forecast Category (Pipeline, Best Case, Commit, Closed), while Opportunity Splits credit multiple reps on shared deals.",
      "characteristics": [
        "Enable Opportunity Teams + Opportunity Splits when multiple reps collaborate and share revenue/overlay credit.",
        "Products, Price Books, and Opportunity Schedules (Revenue/Quantity) track multi-year or installment-based deals.",
        "Path and Sales Processes guide reps through Stage-specific key fields and coaching."
      ],
      "examTip": "Revenue Splits must total 100% across team members; Overlay Splits can exceed 100% for supporting specialists.",
      "commonTrap": "Using Opportunity Teams alone when management needs quota credit split reporting.",
      "quickCheck": {
        "question": "Two account executives share a $200k deal 60/40 toward their quotas, and a Solutions Engineer gets 100% overlay credit. Which feature supports this?",
        "answer": "Opportunity Splits with both Revenue Splits (60/40) and Overlay Splits (100%)."
      }
    },
    {
      "id": "sfsales-03",
      "domain": "Application of Product Knowledge",
      "title": "Products, Price Books, Quotes & Account/Contact Relationships",
      "definition": "Sales Cloud models what you sell using Products and Price Books, generates customer-facing Quotes synced to Opportunities, and links Contacts to multiple Accounts via Account Contact Relationships.",
      "characteristics": [
        "Every Product must have a Standard Price Book entry before it can be added to any Custom Price Book.",
        "Syncing a Quote with an Opportunity keeps Quote Line Items and Opportunity Products automatically aligned.",
        "Enable Contacts to Multiple Accounts so a single Contact can be linked to one primary Account and multiple indirect Accounts."
      ],
      "examTip": "A single Opportunity can only use ONE Price Book at a time, and only ONE Quote can be synced to an Opportunity at a time.",
      "commonTrap": "Creating duplicate Contact records when a person sits on the board of multiple customer Accounts.",
      "quickCheck": {
        "question": "A consultant tries to add a Product to a Regional Custom Price Book, but the system blocks it. What is the prerequisite?",
        "answer": "The Product must first have an active Price Book Entry in the Standard Price Book."
      }
    },
    {
      "id": "sfsalescloud-04",
      "domain": "Sales Practices",
      "title": "Sales Methodology Alignment",
      "definition": "The structural approach organizations use to guide interactions with prospects throughout the sales cycle, aligning Salesforce features to specific qualification criteria.",
      "characteristics": [
        "Standardizes qualifying frameworks like BANT or MEDDPICC",
        "Translates stages into mandatory criteria and dependent fields",
        "Aligns sales enablement tools directly with buyer journeys"
      ],
      "examTip": "When asked how to enforce a specific sales methodology in Salesforce, look for solutions using dependent picklists, validation rules, or guided visual flows rather than custom code.",
      "commonTrap": "Assuming Sales Cloud enforces complex methodologies out of the box without customization.",
      "quickCheck": {
        "question": "What declarative feature enforces required fields when moving an Opportunity to Closed Won?",
        "answer": "Validation Rules combined with stage-dependent fields or Guidance for Success."
      }
    },
    {
      "id": "sfsalescloud-05",
      "domain": "Implementation Strategies",
      "title": "Phased Implementation Planning",
      "definition": "A deployment strategy that delivers core Sales Cloud functionality in manageable increments to reduce risk and secure early user adoption.",
      "characteristics": [
        "Prioritizes high-impact, low-complexity requirements for Phase 1",
        "Establishes a change management and user feedback loop",
        "Defines clear milestone gates before moving to subsequent phases"
      ],
      "examTip": "For global implementations, always recommend a phased rollout starting with a single pilot region or business unit to validate configurations.",
      "commonTrap": "Choosing a Big Bang approach for complex global enterprises with multiple disparate legacy systems.",
      "quickCheck": {
        "question": "What is the primary benefit of a phased implementation over a Big Bang approach?",
        "answer": "Lower risk and higher user adoption through early feedback loops."
      }
    },
    {
      "id": "sfsalescloud-06",
      "domain": "Account and Contact Management",
      "title": "Account Hierarchies & Data Access",
      "definition": "The parent-child relationship modeling of business accounts that aggregates roll-up metrics and establishes organizational structures.",
      "characteristics": [
        "Supports multi-level parent-child account associations",
        "Does not automatically inherit sharing access down the hierarchy",
        "Enables roll-up reporting of child opportunity amounts to parent accounts"
      ],
      "examTip": "Remember that account hierarchies do NOT share child records up or down automatically; use sharing rules or enterprise territory management for access.",
      "commonTrap": "Confusing Account Teams with Account Hierarchies regarding record-level sharing.",
      "quickCheck": {
        "question": "Do parent accounts automatically gain read access to child account opportunities through the standard hierarchy?",
        "answer": "No, standard account hierarchies only provide structural roll-up views, not automatic record sharing."
      }
    },
    {
      "id": "sfsalescloud-07",
      "domain": "Sales Productivity and Integration",
      "title": "Email and Calendar Integration with Einstein Activity Capture",
      "definition": "The automated synchronization of emails, events, and contacts between Microsoft or Google environments and Salesforce.",
      "characteristics": [
        "Stores email and event data outside standard Salesforce objects",
        "Limits standard reporting capabilities on captured activities without Data Cloud",
        "Matches activities to Salesforce records using backend heuristics"
      ],
      "examTip": "If the exam asks for activities that must be permanently stored in standard Salesforce storage for reporting, choose Lightning Sync or manual logging over Einstein Activity Capture.",
      "commonTrap": "Assuming Einstein Activity Capture emails and events are standard Salesforce tasks and events available in standard reports.",
      "quickCheck": {
        "question": "Where are Einstein Activity Capture emails and events stored for reporting purposes?",
        "answer": "Activity Metrics, which have limited standard reporting capabilities compared to standard tasks and events."
      }
    },
    {
      "id": "sfsalescloud-08",
      "domain": "Consulting Practices",
      "title": "Requirement Gathering & Gap Analysis",
      "definition": "The consultative process of identifying business needs, contrasting them with standard Salesforce capabilities, and documenting technical gaps.",
      "characteristics": [
        "Involves stakeholder workshops and process mapping",
        "Separates business needs ('Wants') from technical solutions ('How')",
        "Identifies constraints related to user licensing and governor limits"
      ],
      "examTip": "Always evaluate declarative configuration (Point-and-Click) before considering custom development (Code) during gap analysis.",
      "commonTrap": "Accepting custom code solutions when standard declarative features can meet the business requirement.",
      "quickCheck": {
        "question": "What should be prioritized first when addressing a functional gap during solution design?",
        "answer": "Declarative out-of-the-box Salesforce configuration."
      }
    },
    {
      "id": "sfsalescloud-09",
      "domain": "Sales Metrics, Reports, and Dashboards",
      "title": "Dynamic Dashboards and Security Context",
      "definition": "Dashboards configured to display real-time data tailored to the specific user viewing the dashboard based on their security permissions.",
      "characteristics": [
        "Executes queries using the running user's security settings for dynamic views",
        "Reduces the total number of required dashboards across different territories",
        "Supports scheduled dashboard refreshes restricted to specific running users"
      ],
      "examTip": "To show managers data only for their specific team without building individual dashboards, use a dynamic dashboard set to 'The logged-in user'.",
      "commonTrap": "Believing dynamic dashboards can be scheduled to refresh automatically when set to the logged-in user.",
      "quickCheck": {
        "question": "Can a dynamic dashboard set to the logged-in user be scheduled for automatic refresh?",
        "answer": "No, dynamic dashboards running as the logged-in user must be refreshed manually."
      }
    },
    {
      "id": "sfsalescloud-10",
      "domain": "Data Management",
      "title": "Data Migration Strategy & External ID",
      "definition": "The systematic planning and execution of moving historical data into Salesforce while maintaining data integrity and relational mapping.",
      "characteristics": [
        "Uses External ID fields to prevent duplicates and link parent-child records",
        "Deactivates validation rules, triggers, and workflow rules during massive loads",
        "Requires careful mapping of legacy picklist values to restricted Salesforce picklists"
      ],
      "examTip": "When importing related objects (e.g., Accounts and Contacts) in a single pass or sequence, always map using an External ID field for relational integrity.",
      "commonTrap": "Using Salesforce Record IDs from a sandbox during production data migration.",
      "quickCheck": {
        "question": "Which field attribute is required on a target object to perform an upsert operation during data migration?",
        "answer": "External ID"
      }
    }
  ]
};
export default guide;

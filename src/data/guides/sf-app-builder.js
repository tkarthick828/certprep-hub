export const guide = {
  "id": "sf-app-builder",
  "code": "SF-APP",
  "title": "Salesforce Certified Platform App Builder",
  "provider": "Salesforce",
  "topics": [
    {
      "id": "sfapp-01",
      "domain": "Data Modeling and Management",
      "title": "Master-Detail vs. Lookup Relationships & Roll-Up Summaries",
      "definition": "Master-Detail tightly couples child records to a parent (cascade delete, inherited sharing, required parent, Roll-Up Summary support), whereas Lookup loosely links records with independent ownership and sharing.",
      "characteristics": [
        "Roll-Up Summary fields (COUNT, SUM, MIN, MAX) only work on the master side of a Master-Detail relationship.",
        "An object can have up to 2 Master-Detail relationships and up to 40 total relationship fields.",
        "Convert Lookup to Master-Detail only after ensuring every existing child record has a populated parent value."
      ],
      "examTip": "Need Roll-Up Summary or cascade delete? Choose Master-Detail. Need independent sharing or optional parent? Choose Lookup.",
      "commonTrap": "Trying to create a Roll-Up Summary field on a Lookup relationship without using Flow or Apex.",
      "quickCheck": {
        "question": "An app builder needs to display the total value of all Expense__c records on the parent Project__c record declaratively. Which relationship is required?",
        "answer": "A Master-Detail relationship from Expense__c (detail) to Project__c (master), enabling a native SUM Roll-Up Summary field."
      }
    },
    {
      "id": "sfapp-02",
      "domain": "Business Logic and Process Automation",
      "title": "Record-Triggered Flows: Before-Save vs. After-Save",
      "definition": "Before-Save (Fast Field Updates) flows execute prior to database commit for ultra-fast same-record updates, while After-Save (Actions and Related Records) flows run post-commit for cross-object updates, emails, and callouts.",
      "characteristics": [
        "Use Before-Save flows to update fields on the triggering record—10x faster and uses zero extra DML.",
        "Use After-Save flows when creating/updating related records, sending emails, or calling invocable Apex.",
        "Use Validation Rules to enforce data quality before any save completes."
      ],
      "examTip": "Same-record field defaults or derivations = Before-Save Flow. Related record updates = After-Save Flow.",
      "commonTrap": "Using an After-Save Flow to update a field on the triggering record itself, causing unnecessary DML and recursion risk.",
      "quickCheck": {
        "question": "When a Case is created with Priority = High, an app builder must auto-populate a custom SLA_Hours__c field on that same Case. Which Flow type is best?",
        "answer": "A Before-Save (Fast Field Updates) Record-Triggered Flow on Case."
      }
    },
    {
      "id": "sfapp-03",
      "domain": "User Interface",
      "title": "Dynamic Forms, Lightning Pages & App Deployment",
      "definition": "Lightning App Builder lets builders customize Record, Home, and App pages using Dynamic Forms (field-level visibility rules) and deploy metadata cleanly via Change Sets or Sandboxes.",
      "characteristics": [
        "Dynamic Forms migrate fields/sections from Page Layouts onto the Lightning Page so fields can be conditionally shown/hidden.",
        "Full Sandboxes mirror production data + metadata for UAT; Developer/Developer Pro Sandboxes are for building and unit testing.",
        "Outbound Change Sets require an authorized Deployment Connection in the target org."
      ],
      "examTip": "Conditional field visibility on Lightning Record Pages without multiple Record Types = Dynamic Forms.",
      "commonTrap": "Creating multiple Record Types and Page Layouts just to hide one field based on a picklist value.",
      "quickCheck": {
        "question": "An app builder wants to show a 'Discount Reason' field only when Discount__c > 15% on a Lightning Record Page. What is the cleanest declarative solution?",
        "answer": "Enable Dynamic Forms on the Lightning Record Page and add a component visibility filter (Discount__c > 15) on the field."
      }
    },
    {
      "id": "sfapp-04",
      "domain": "Salesforce Fundamentals",
      "title": "AppExchange, Record Types, Business Processes & Schema Builder",
      "definition": "AppExchange provides managed/unmanaged packages for rapid capability extension, while Record Types + Business Processes (Sales, Support, Lead, Solution) tailor picklist values and Page Layouts per persona.",
      "characteristics": [
        "Managed Packages hide IP/code and allow upgrades from the publisher; Unmanaged Packages transfer editable source code with no upgrade path.",
        "Schema Builder visually creates custom objects, fields, and relationships, though fields created there still need Field-Level Security (FLS) and Page Layout placement.",
        "Always create the Business Process (e.g., Support Process) BEFORE creating the Record Type on Case, Lead, Opportunity, or Solution."
      ],
      "examTip": "Need different picklist values and Page Layouts for two teams on the same object? Use Record Types (plus a Business Process for standard process objects).",
      "commonTrap": "Forgetting that fields created in Schema Builder are hidden from all Profiles by default until FLS is granted.",
      "quickCheck": {
        "question": "An app builder creates a custom field in Schema Builder, but users report they cannot see it on the Page Layout or in Reports. Why?",
        "answer": "Schema Builder does not automatically grant Field-Level Security (FLS) or add the field to Page Layouts."
      }
    },
    {
      "id": "sfappbuilder-05",
      "domain": "App Deployment",
      "title": "Change Sets vs. Unmanaged Packages",
      "definition": "Change sets allow direct metadata migration between connected Salesforce environments, whereas unmanaged packages are used to distribute and install complete applications on the AppExchange.",
      "characteristics": [
        "Change sets require a inbound and outbound deployment connection setup.",
        "Unmanaged packages have no namespace prefix and components can be edited after installation.",
        "Change sets cannot delete components from a target org; they only add or update."
      ],
      "examTip": "If the scenario asks to migrate configuration from Sandbox to Production, always choose Outbound Change Sets.",
      "commonTrap": "Thinking change sets can be used to move configuration from a Production org down to a Developer sandbox.",
      "quickCheck": {
        "question": "Which deployment tool should you use to migrate metadata from a Developer Sandbox to Production?",
        "answer": "Outbound Change Sets"
      }
    },
    {
      "id": "sfappbuilder-06",
      "domain": "App Deployment",
      "title": "Managed Packages and Upgradeability",
      "definition": "Managed packages are tailored for AppExchange ISVs, featuring strict version control, intellectual property protection, and automated upgrades.",
      "characteristics": [
        "Includes a namespace prefix appended to all custom object and field API names.",
        "Subscriber modifications to locked components are blocked during upgrades.",
        "Must be created and uploaded exclusively from a Salesforce Developer Edition org."
      ],
      "examTip": "Look for namespace prefixes and IP protection requirements in the question prompt to identify managed packages.",
      "commonTrap": "Assuming administrators can edit underlying Apex code or custom fields inside a locked managed package.",
      "quickCheck": {
        "question": "What type of package enforces IP protection and provides automatic upgrades for AppExchange apps?",
        "answer": "Managed package"
      }
    },
    {
      "id": "sfappbuilder-07",
      "domain": "App Deployment",
      "title": "Sandbox Types and Storage Limits",
      "definition": "Sandboxes are isolated environments used for development, testing, and training, each with distinct copy frequencies and data storage quotas.",
      "characteristics": [
        "Developer and Developer Pro sandboxes include limited data storage and no production data copies.",
        "Partial Copy sandboxes include a sample of production data based on a sandbox template.",
        "Full sandboxes replicate entire production metadata and data, but have a 29-day refresh interval."
      ],
      "examTip": "For user acceptance testing (UAT) requiring a full volume of production records, Full Sandbox is always the correct choice.",
      "commonTrap": "Confusing Partial Copy sandbox storage capacity with Full sandbox storage capacity limits.",
      "quickCheck": {
        "question": "Which sandbox type includes a template-based subset of production data for testing?",
        "answer": "Partial Copy sandbox"
      }
    },
    {
      "id": "sfappbuilder-08",
      "domain": "App Deployment",
      "title": "Declarative Deployment Tools: Unmanaged Packages & Sandboxes",
      "definition": "App deployment involves moving built functionality across environments using native platform tools without writing custom deployment scripts.",
      "characteristics": [
        "Sandboxes isolate configuration work from live users to prevent operational disruption.",
        "Deployment connections must be explicitly validated and authorized before sending change sets.",
        "Target orgs must explicitly accept incoming inbound change sets before deployment execution."
      ],
      "examTip": "Always ensure dependent components (like custom fields used in validation rules) are included together in a change set.",
      "commonTrap": "Forgetting that outbound change sets must be validated in the target production org prior to actual deployment.",
      "quickCheck": {
        "question": "What must be established between two enterprise orgs before you can send an outbound change set?",
        "answer": "A deployment connection"
      }
    },
    {
      "id": "sfappbuilder-09",
      "domain": "Salesforce Fundamentals",
      "title": "Profiles vs. Permission Sets & Permission Set Groups",
      "definition": "Security architecture models built to grant users access to objects, fields, tabs, and functionality across the Salesforce platform.",
      "characteristics": [
        "Every user must be assigned to exactly one profile, which defines baseline object permissions.",
        "Permission sets extend user access beyond their profile baseline without altering the profile itself.",
        "Permission Set Groups bundle multiple permission sets together for simplified assignment."
      ],
      "examTip": "Remember the golden rule of declarative security: Profiles define what you MUST have, Permission Sets define what you CAN have.",
      "commonTrap": "Assigning multiple profiles to a single user account to grant temporary elevated access privileges.",
      "quickCheck": {
        "question": "What feature allows you to bundle multiple permission sets into a single assignable unit?",
        "answer": "Permission Set Group"
      }
    },
    {
      "id": "sfappbuilder-10",
      "domain": "Data Modeling and Management",
      "title": "External Objects & Salesforce Connect",
      "definition": "Features that allow users to view, search, and modify data stored outside of the core Salesforce database in real time.",
      "characteristics": [
        "External objects map to external data tables without consuming Salesforce data storage limits.",
        "Requires an OData adapter or custom Apex connector via Salesforce Connect.",
        "Supports standard lookup relationships connecting external objects to standard or custom objects."
      ],
      "examTip": "If an exam question mentions accessing legacy ERP data without storing it in Salesforce, choose External Objects / Salesforce Connect.",
      "commonTrap": "Believing that external objects support roll-up summary fields and master-detail relationships.",
      "quickCheck": {
        "question": "Do external objects count against your organization's core Salesforce data storage limits?",
        "answer": "No"
      }
    }
  ]
};
export default guide;

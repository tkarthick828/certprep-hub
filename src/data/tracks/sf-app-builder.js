export const track = {
  "id": "sf-app-builder",
  "slug": "sf-app-builder",
  "code": "SF-APP",
  "title": "Salesforce Certified Platform App Builder",
  "provider": "Salesforce",
  "interactiveItems": [
    {
      "id": "sf-app-builder-cli-1",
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
      "relatedDomain": "Data Modeling and Management"
    },
    {
      "id": "sf-app-builder-cli-2",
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
      "relatedDomain": "Business Logic and Process Automation"
    },
    {
      "id": "sf-app-builder-cli-3",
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
      "relatedDomain": "User Interface"
    },
    {
      "id": "sf-app-builder-rule-1",
      "title": "Master-Detail vs. Lookup Relationships & Roll-Up Summaries",
      "category": "Architecture Rule",
      "codeSnippet": "Master-Detail tightly couples child records to a parent (cascade delete, inherited sharing, required parent, Roll-Up Summary support), whereas Lookup loosely links records with independent ownership and sharing.",
      "tokens": [
        {
          "fragment": "Data Modeling and Management",
          "label": "Master-Detail vs. Lookup Relationships & Roll-Up Summaries",
          "explanation": "Roll-Up Summary fields (COUNT, SUM, MIN, MAX) only work on the master side of a Master-Detail relationship.",
          "examTrap": "Trying to create a Roll-Up Summary field on a Lookup relationship without using Flow or Apex."
        }
      ],
      "relatedDomain": "Data Modeling and Management"
    },
    {
      "id": "sf-app-builder-rule-2",
      "title": "Record-Triggered Flows: Before-Save vs. After-Save",
      "category": "Architecture Rule",
      "codeSnippet": "Before-Save (Fast Field Updates) flows execute prior to database commit for ultra-fast same-record updates, while After-Save (Actions and Related Records) flows run post-commit for cross-object updates, emails, and callouts.",
      "tokens": [
        {
          "fragment": "Business Logic and Process Automation",
          "label": "Record-Triggered Flows: Before-Save vs. After-Save",
          "explanation": "Use Before-Save flows to update fields on the triggering record—10x faster and uses zero extra DML.",
          "examTrap": "Using an After-Save Flow to update a field on the triggering record itself, causing unnecessary DML and recursion risk."
        }
      ],
      "relatedDomain": "Business Logic and Process Automation"
    },
    {
      "id": "sf-app-builder-rule-3",
      "title": "Dynamic Forms, Lightning Pages & App Deployment",
      "category": "Architecture Rule",
      "codeSnippet": "Lightning App Builder lets builders customize Record, Home, and App pages using Dynamic Forms (field-level visibility rules) and deploy metadata cleanly via Change Sets or Sandboxes.",
      "tokens": [
        {
          "fragment": "User Interface",
          "label": "Dynamic Forms, Lightning Pages & App Deployment",
          "explanation": "Dynamic Forms migrate fields/sections from Page Layouts onto the Lightning Page so fields can be conditionally shown/hidden.",
          "examTrap": "Creating multiple Record Types and Page Layouts just to hide one field based on a picklist value."
        }
      ],
      "relatedDomain": "User Interface"
    },
    {
      "id": "sf-app-builder-rule-4",
      "title": "AppExchange, Record Types, Business Processes & Schema Builder",
      "category": "Architecture Rule",
      "codeSnippet": "AppExchange provides managed/unmanaged packages for rapid capability extension, while Record Types + Business Processes (Sales, Support, Lead, Solution) tailor picklist values and Page Layouts per persona.",
      "tokens": [
        {
          "fragment": "Salesforce Fundamentals",
          "label": "AppExchange, Record Types, Business Processes & Schema Builder",
          "explanation": "Managed Packages hide IP/code and allow upgrades from the publisher; Unmanaged Packages transfer editable source code with no upgrade path.",
          "examTrap": "Forgetting that fields created in Schema Builder are hidden from all Profiles by default until FLS is granted."
        }
      ],
      "relatedDomain": "Salesforce Fundamentals"
    },
    {
      "id": "sf-app-builder-rule-5",
      "title": "Change Sets vs. Unmanaged Packages",
      "category": "Architecture Rule",
      "codeSnippet": "Change sets allow direct metadata migration between connected Salesforce environments, whereas unmanaged packages are used to distribute and install complete applications on the AppExchange.",
      "tokens": [
        {
          "fragment": "App Deployment",
          "label": "Change Sets vs. Unmanaged Packages",
          "explanation": "Change sets require a inbound and outbound deployment connection setup.",
          "examTrap": "Thinking change sets can be used to move configuration from a Production org down to a Developer sandbox."
        }
      ],
      "relatedDomain": "App Deployment"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sf-app-builder-sc-1",
      "question": "An app builder needs to display the total value of all Expense__c records on the parent Project__c record declaratively. Which relationship is required?",
      "contextTags": [
        "SF-APP",
        "Data Modeling and Management"
      ],
      "keySignals": [
        "Roll-Up Summary fields (COUNT, SUM, MIN, MAX) only work on the ma",
        "An object can have up to 2 Master-Detail relationships and up to "
      ],
      "detailedAnswer": "A Master-Detail relationship from Expense__c (detail) to Project__c (master), enabling a native SUM Roll-Up Summary field. Master-Detail tightly couples child records to a parent (cascade delete, inherited sharing, required parent, Roll-Up Summary support), whereas Lookup loosely links records with independent ownership and sharing.",
      "commonMistake": "Trying to create a Roll-Up Summary field on a Lookup relationship without using Flow or Apex."
    },
    {
      "id": "sf-app-builder-sc-2",
      "question": "When a Case is created with Priority = High, an app builder must auto-populate a custom SLA_Hours__c field on that same Case. Which Flow type is best?",
      "contextTags": [
        "SF-APP",
        "Business Logic and Process Automation"
      ],
      "keySignals": [
        "Use Before-Save flows to update fields on the triggering record—1",
        "Use After-Save flows when creating/updating related records, send"
      ],
      "detailedAnswer": "A Before-Save (Fast Field Updates) Record-Triggered Flow on Case. Before-Save (Fast Field Updates) flows execute prior to database commit for ultra-fast same-record updates, while After-Save (Actions and Related Records) flows run post-commit for cross-object updates, emails, and callouts.",
      "commonMistake": "Using an After-Save Flow to update a field on the triggering record itself, causing unnecessary DML and recursion risk."
    },
    {
      "id": "sf-app-builder-sc-3",
      "question": "An app builder wants to show a 'Discount Reason' field only when Discount__c > 15% on a Lightning Record Page. What is the cleanest declarative solution?",
      "contextTags": [
        "SF-APP",
        "User Interface"
      ],
      "keySignals": [
        "Dynamic Forms migrate fields/sections from Page Layouts onto the ",
        "Full Sandboxes mirror production data + metadata for UAT; Develop"
      ],
      "detailedAnswer": "Enable Dynamic Forms on the Lightning Record Page and add a component visibility filter (Discount__c > 15) on the field. Lightning App Builder lets builders customize Record, Home, and App pages using Dynamic Forms (field-level visibility rules) and deploy metadata cleanly via Change Sets or Sandboxes.",
      "commonMistake": "Creating multiple Record Types and Page Layouts just to hide one field based on a picklist value."
    },
    {
      "id": "sf-app-builder-sc-4",
      "question": "An app builder creates a custom field in Schema Builder, but users report they cannot see it on the Page Layout or in Reports. Why?",
      "contextTags": [
        "SF-APP",
        "Salesforce Fundamentals"
      ],
      "keySignals": [
        "Managed Packages hide IP/code and allow upgrades from the publish",
        "Schema Builder visually creates custom objects, fields, and relat"
      ],
      "detailedAnswer": "Schema Builder does not automatically grant Field-Level Security (FLS) or add the field to Page Layouts. AppExchange provides managed/unmanaged packages for rapid capability extension, while Record Types + Business Processes (Sales, Support, Lead, Solution) tailor picklist values and Page Layouts per persona.",
      "commonMistake": "Forgetting that fields created in Schema Builder are hidden from all Profiles by default until FLS is granted."
    },
    {
      "id": "sf-app-builder-sc-5",
      "question": "Which deployment tool should you use to migrate metadata from a Developer Sandbox to Production?",
      "contextTags": [
        "SF-APP",
        "App Deployment"
      ],
      "keySignals": [
        "Change sets require a inbound and outbound deployment connection ",
        "Unmanaged packages have no namespace prefix and components can be"
      ],
      "detailedAnswer": "Outbound Change Sets Change sets allow direct metadata migration between connected Salesforce environments, whereas unmanaged packages are used to distribute and install complete applications on the AppExchange.",
      "commonMistake": "Thinking change sets can be used to move configuration from a Production org down to a Developer sandbox."
    },
    {
      "id": "sf-app-builder-sc-6",
      "question": "What type of package enforces IP protection and provides automatic upgrades for AppExchange apps?",
      "contextTags": [
        "SF-APP",
        "App Deployment"
      ],
      "keySignals": [
        "Includes a namespace prefix appended to all custom object and fie",
        "Subscriber modifications to locked components are blocked during "
      ],
      "detailedAnswer": "Managed package Managed packages are tailored for AppExchange ISVs, featuring strict version control, intellectual property protection, and automated upgrades.",
      "commonMistake": "Assuming administrators can edit underlying Apex code or custom fields inside a locked managed package."
    }
  ]
};
export default track;

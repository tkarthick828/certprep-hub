export const track = {
  "id": "sf-admin",
  "slug": "sf-admin",
  "code": "SF-ADMIN",
  "title": "Salesforce Certified Platform Administrator",
  "provider": "Salesforce",
  "interactiveItems": [
    {
      "id": "sf-admin-cli-1",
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
      "relatedDomain": "Configuration and Setup"
    },
    {
      "id": "sf-admin-cli-2",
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
      "relatedDomain": "Configuration and Setup"
    },
    {
      "id": "sf-admin-cli-3",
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
      "relatedDomain": "Object Manager and Lightning App Builder"
    },
    {
      "id": "sf-admin-rule-1",
      "title": "Salesforce Security Layers: OWD, Role Hierarchy, Sharing & Profiles",
      "category": "Architecture Rule",
      "codeSnippet": "Record visibility in Salesforce always starts restrictive via Org-Wide Defaults (OWD) and opens upward via Role Hierarchy, Sharing Rules, Teams, and Manual Sharing, while Profiles & Permission Sets govern Object/Field/Feature access.",
      "tokens": [
        {
          "fragment": "Configuration and Setup",
          "label": "Salesforce Security Layers: OWD, Role Hierarchy, Sharing & Profiles",
          "explanation": "Set OWD to Private for sensitive objects, then widen access cleanly with Role Hierarchy (managers see subordinates) and Criteria/Owner Sharing Rules.",
          "examTrap": "Attempting to hide confidential Opportunities from specific users by setting OWD = Public Read Only and tweaking Page Layouts."
        }
      ],
      "relatedDomain": "Configuration and Setup"
    },
    {
      "id": "sf-admin-rule-2",
      "title": "User Management, Login IP Ranges, Trusted IPs & Audit Setup",
      "category": "Architecture Rule",
      "codeSnippet": "Configuring org access secures authentication via Organization Login IP Ranges, Profile Login IP Ranges / Hours, Session Settings, MFA enforcement, and Setup Audit Trail tracking.",
      "tokens": [
        {
          "fragment": "Configuration and Setup",
          "label": "User Management, Login IP Ranges, Trusted IPs & Audit Setup",
          "explanation": "Profile Login IP Ranges strictly BLOCK logins outside approved CIDRs immediately, whereas Org Network Access Trusted IPs skip 2FA/verification codes for known CIDRs.",
          "examTrap": "Putting corporate VPN CIDRs under Company Network Access expecting logins from home Wi-Fi to be blocked entirely."
        }
      ],
      "relatedDomain": "Configuration and Setup"
    },
    {
      "id": "sf-admin-rule-3",
      "title": "Master-Detail vs. Lookup, Junction Objects & Roll-Up Summaries",
      "category": "Architecture Rule",
      "codeSnippet": "Salesforce data modeling links Standard and Custom Objects using Master-Detail (tight ownership/cascade + Roll-Up Summary capability), Lookup (loose link), and Junction Objects (two Master-Detail fields for Many-to-Many).",
      "tokens": [
        {
          "fragment": "Object Manager and Lightning App Builder",
          "label": "Master-Detail vs. Lookup, Junction Objects & Roll-Up Summaries",
          "explanation": "Master-Detail child records inherit Parent OWD/sharing and delete when the Parent is deleted; unlocks Roll-Up Summary (`COUNT`, `SUM`, `MIN`, `MAX`) fields on Parent.",
          "examTrap": "Creating a Roll-Up Summary field on a Lookup relationship directly in Object Manager (only Master-Detail supports native Roll-Up Summaries)."
        }
      ],
      "relatedDomain": "Object Manager and Lightning App Builder"
    },
    {
      "id": "sf-admin-rule-4",
      "title": "Dynamic Forms, Record Types, Path & Page Layouts",
      "category": "Architecture Rule",
      "codeSnippet": "Lightning App Builder tailors user interfaces cleanly using Dynamic Forms (conditional field/section visibility), Record Types (picklist/business process branching), and Sales/Case Paths.",
      "tokens": [
        {
          "fragment": "Object Manager and Lightning App Builder",
          "label": "Dynamic Forms, Record Types, Path & Page Layouts",
          "explanation": "Dynamic Forms move fields & sections directly onto Lightning Record Pages with visibility filters (e.g., show Close Lost Reason ONLY when Stage = Closed Lost).",
          "examTrap": "Creating 8 separate Page Layouts and Record Types just to hide 2 fields conditionally when Dynamic Forms handles it cleanly on one Lightning Page."
        }
      ],
      "relatedDomain": "Object Manager and Lightning App Builder"
    },
    {
      "id": "sf-admin-rule-5",
      "title": "Salesforce Flow Types: Before-Save vs. After-Save, Screen & Scheduled",
      "category": "Architecture Rule",
      "codeSnippet": "Salesforce Flow is the unified declarative automation tool replacing Workflow Rules and Process Builder across record triggers, scheduled batches, and guided user wizards.",
      "tokens": [
        {
          "fragment": "Automation",
          "label": "Salesforce Flow Types: Before-Save vs. After-Save, Screen & Scheduled",
          "explanation": "Before-Save Flows (`Fast Field Updates`) mutate fields on the triggering record prior to DB commit—zero extra DML, 10x faster than After-Save.",
          "examTrap": "Using After-Save Record-Triggered Flows or Process Builder for simple same-record field calculations or auto-stamping."
        }
      ],
      "relatedDomain": "Automation"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sf-admin-sc-1",
      "question": "Sales reps must see only their own Opportunities, while their VP must see all reps’ Opportunities, and Compliance needs read-only access to Deals > $500k. How do you configure this?",
      "contextTags": [
        "SF-ADMIN",
        "Configuration and Setup"
      ],
      "keySignals": [
        "Set OWD to Private for sensitive objects, then widen access clean",
        "Use Profiles for baseline login hours, IP restrictions, and defau"
      ],
      "detailedAnswer": "Set Opportunity OWD to Private (Role Hierarchy auto-grants VP upward view) and add a Criteria-Based Sharing Rule sharing Deals > $500k Read-Only with the Compliance public group. Record visibility in Salesforce always starts restrictive via Org-Wide Defaults (OWD) and opens upward via Role Hierarchy, Sharing Rules, Teams, and Manual Sharing, while Profiles & Permission Sets govern Object/Field/Feature access.",
      "commonMistake": "Attempting to hide confidential Opportunities from specific users by setting OWD = Public Read Only and tweaking Page Layouts."
    },
    {
      "id": "sf-admin-sc-2",
      "question": "A security mandate requires blocking Support users from logging in outside corporate office IPs altogether. Where must those IPs be set?",
      "contextTags": [
        "SF-ADMIN",
        "Configuration and Setup"
      ],
      "keySignals": [
        "Profile Login IP Ranges strictly BLOCK logins outside approved CI",
        "Deactivate users (never delete!) so audit ownership history, crea"
      ],
      "detailedAnswer": "On the Support User Profile’s Login IP Ranges (NOT Organization Trusted IP Ranges, which only exempt activation/verification prompts). Configuring org access secures authentication via Organization Login IP Ranges, Profile Login IP Ranges / Hours, Session Settings, MFA enforcement, and Setup Audit Trail tracking.",
      "commonMistake": "Putting corporate VPN CIDRs under Company Network Access expecting logins from home Wi-Fi to be blocked entirely."
    },
    {
      "id": "sf-admin-sc-3",
      "question": "An admin needs to associate each Project with multiple Consultants and track each Consultant across multiple Projects. Which schema solves this declaratively?",
      "contextTags": [
        "SF-ADMIN",
        "Object Manager and Lightning App Builder"
      ],
      "keySignals": [
        "Master-Detail child records inherit Parent OWD/sharing and delete",
        "Lookup relationships keep independent child ownership & sharing—i"
      ],
      "detailedAnswer": "Create a Junction Custom Object (e.g., Project Assignment) with two Master-Detail relationship fields—one to Project and one to Consultant. Salesforce data modeling links Standard and Custom Objects using Master-Detail (tight ownership/cascade + Roll-Up Summary capability), Lookup (loose link), and Junction Objects (two Master-Detail fields for Many-to-Many).",
      "commonMistake": "Creating a Roll-Up Summary field on a Lookup relationship directly in Object Manager (only Master-Detail supports native Roll-Up Summaries)."
    },
    {
      "id": "sf-admin-sc-4",
      "question": "Admins want the \"Discount Justification\" field to appear on the Opportunity Lightning Page only when Discount % exceeds 15%. What avoids maintaining multiple Page Layouts?",
      "contextTags": [
        "SF-ADMIN",
        "Object Manager and Lightning App Builder"
      ],
      "keySignals": [
        "Dynamic Forms move fields & sections directly onto Lightning Reco",
        "Use Record Types ONLY when distinct picklist values, Support/Sale"
      ],
      "detailedAnswer": "Enable Dynamic Forms on the Lightning Record Page and add a Component Visibility filter (`Discount > 15%`). Lightning App Builder tailors user interfaces cleanly using Dynamic Forms (conditional field/section visibility), Record Types (picklist/business process branching), and Sales/Case Paths.",
      "commonMistake": "Creating 8 separate Page Layouts and Record Types just to hide 2 fields conditionally when Dynamic Forms handles it cleanly on one Lightning Page."
    },
    {
      "id": "sf-admin-sc-5",
      "question": "Which Flow configuration automatically stamps `SLA_Tier__c = Platinum` onto a newly created Case before commit with maximum performance?",
      "contextTags": [
        "SF-ADMIN",
        "Automation"
      ],
      "keySignals": [
        "Before-Save Flows (`Fast Field Updates`) mutate fields on the tri",
        "After-Save Flows (`Actions and Related Records`) create child Tas"
      ],
      "detailedAnswer": "Record-Triggered Flow configured for Fast Field Updates (Before-Save). Salesforce Flow is the unified declarative automation tool replacing Workflow Rules and Process Builder across record triggers, scheduled batches, and guided user wizards.",
      "commonMistake": "Using After-Save Record-Triggered Flows or Process Builder for simple same-record field calculations or auto-stamping."
    },
    {
      "id": "sf-admin-sc-6",
      "question": "An admin needs to bulk-delete 80,000 obsolete CampaignMember/Opportunity records cleanly and import 120,000 new Leads. Which tool is required?",
      "contextTags": [
        "SF-ADMIN",
        "Data and Analytics Management"
      ],
      "keySignals": [
        "Data Import Wizard: browser UI, <= 50,000 records, supports Accou",
        "Data Loader: desktop/CLI app, up to 5,000,000 records, ALL standa"
      ],
      "detailedAnswer": "Data Loader (Data Import Wizard caps at 50,000 rows, lacks Delete, and excludes Opportunities). Salesforce data hygiene combines bulk loading tools (`Data Import Wizard` vs `Data Loader`), formula Validation Rules, and Matching/Duplicate Rules to preserve clean CRM data.",
      "commonMistake": "Writing a Validation Rule formula expressing the VALID condition (when it returns TRUE, Salesforce BLOCKS the save!)."
    }
  ]
};
export default track;

export const track = {
  "id": "sf-sales-cloud",
  "slug": "sf-sales-cloud",
  "code": "SF-SALES",
  "title": "Salesforce Certified Sales Cloud Consultant",
  "provider": "Salesforce",
  "interactiveItems": [
    {
      "id": "sf-sales-cloud-cli-1",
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
      "relatedDomain": "Lead Management"
    },
    {
      "id": "sf-sales-cloud-cli-2",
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
      "relatedDomain": "Opportunity Management"
    },
    {
      "id": "sf-sales-cloud-cli-3",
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
      "relatedDomain": "Application of Product Knowledge"
    },
    {
      "id": "sf-sales-cloud-rule-1",
      "title": "Lead Conversion, Mapping & Territory Management",
      "category": "Architecture Rule",
      "codeSnippet": "Sales Cloud manages top-of-funnel prospects as Leads, converting qualified Leads into Account, Contact, and optionally Opportunity records while preserving custom field mappings.",
      "tokens": [
        {
          "fragment": "Lead Management",
          "label": "Lead Conversion, Mapping & Territory Management",
          "explanation": "Lead Conversion creates an Account, Contact, and (optionally) Opportunity; custom Lead fields must be explicitly mapped to target fields.",
          "examTrap": "Trying to use Role Hierarchy to model matrixed geographic + product-line territories."
        }
      ],
      "relatedDomain": "Lead Management"
    },
    {
      "id": "sf-sales-cloud-rule-2",
      "title": "Collaborative Forecasting, Opportunity Teams & Splits",
      "category": "Architecture Rule",
      "codeSnippet": "Collaborative Forecasting aggregates Opportunity amounts or quantities by Forecast Category (Pipeline, Best Case, Commit, Closed), while Opportunity Splits credit multiple reps on shared deals.",
      "tokens": [
        {
          "fragment": "Opportunity Management",
          "label": "Collaborative Forecasting, Opportunity Teams & Splits",
          "explanation": "Enable Opportunity Teams + Opportunity Splits when multiple reps collaborate and share revenue/overlay credit.",
          "examTrap": "Using Opportunity Teams alone when management needs quota credit split reporting."
        }
      ],
      "relatedDomain": "Opportunity Management"
    },
    {
      "id": "sf-sales-cloud-rule-3",
      "title": "Products, Price Books, Quotes & Account/Contact Relationships",
      "category": "Architecture Rule",
      "codeSnippet": "Sales Cloud models what you sell using Products and Price Books, generates customer-facing Quotes synced to Opportunities, and links Contacts to multiple Accounts via Account Contact Relationships.",
      "tokens": [
        {
          "fragment": "Application of Product Knowledge",
          "label": "Products, Price Books, Quotes & Account/Contact Relationships",
          "explanation": "Every Product must have a Standard Price Book entry before it can be added to any Custom Price Book.",
          "examTrap": "Creating duplicate Contact records when a person sits on the board of multiple customer Accounts."
        }
      ],
      "relatedDomain": "Application of Product Knowledge"
    },
    {
      "id": "sf-sales-cloud-rule-4",
      "title": "Sales Methodology Alignment",
      "category": "Architecture Rule",
      "codeSnippet": "The structural approach organizations use to guide interactions with prospects throughout the sales cycle, aligning Salesforce features to specific qualification criteria.",
      "tokens": [
        {
          "fragment": "Sales Practices",
          "label": "Sales Methodology Alignment",
          "explanation": "Standardizes qualifying frameworks like BANT or MEDDPICC",
          "examTrap": "Assuming Sales Cloud enforces complex methodologies out of the box without customization."
        }
      ],
      "relatedDomain": "Sales Practices"
    },
    {
      "id": "sf-sales-cloud-rule-5",
      "title": "Phased Implementation Planning",
      "category": "Architecture Rule",
      "codeSnippet": "A deployment strategy that delivers core Sales Cloud functionality in manageable increments to reduce risk and secure early user adoption.",
      "tokens": [
        {
          "fragment": "Implementation Strategies",
          "label": "Phased Implementation Planning",
          "explanation": "Prioritizes high-impact, low-complexity requirements for Phase 1",
          "examTrap": "Choosing a Big Bang approach for complex global enterprises with multiple disparate legacy systems."
        }
      ],
      "relatedDomain": "Implementation Strategies"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sf-sales-cloud-sc-1",
      "question": "A company has reps assigned to overlapping industry and regional territories that differ from their manager hierarchy. Which feature should be implemented?",
      "contextTags": [
        "SF-SALES",
        "Lead Management"
      ],
      "keySignals": [
        "Lead Conversion creates an Account, Contact, and (optionally) Opp",
        "Enterprise Territory Management (ETM) models complex sales territ"
      ],
      "detailedAnswer": "Enterprise Territory Management (ETM). Sales Cloud manages top-of-funnel prospects as Leads, converting qualified Leads into Account, Contact, and optionally Opportunity records while preserving custom field mappings.",
      "commonMistake": "Trying to use Role Hierarchy to model matrixed geographic + product-line territories."
    },
    {
      "id": "sf-sales-cloud-sc-2",
      "question": "Two account executives share a $200k deal 60/40 toward their quotas, and a Solutions Engineer gets 100% overlay credit. Which feature supports this?",
      "contextTags": [
        "SF-SALES",
        "Opportunity Management"
      ],
      "keySignals": [
        "Enable Opportunity Teams + Opportunity Splits when multiple reps ",
        "Products, Price Books, and Opportunity Schedules (Revenue/Quantit"
      ],
      "detailedAnswer": "Opportunity Splits with both Revenue Splits (60/40) and Overlay Splits (100%). Collaborative Forecasting aggregates Opportunity amounts or quantities by Forecast Category (Pipeline, Best Case, Commit, Closed), while Opportunity Splits credit multiple reps on shared deals.",
      "commonMistake": "Using Opportunity Teams alone when management needs quota credit split reporting."
    },
    {
      "id": "sf-sales-cloud-sc-3",
      "question": "A consultant tries to add a Product to a Regional Custom Price Book, but the system blocks it. What is the prerequisite?",
      "contextTags": [
        "SF-SALES",
        "Application of Product Knowledge"
      ],
      "keySignals": [
        "Every Product must have a Standard Price Book entry before it can",
        "Syncing a Quote with an Opportunity keeps Quote Line Items and Op"
      ],
      "detailedAnswer": "The Product must first have an active Price Book Entry in the Standard Price Book. Sales Cloud models what you sell using Products and Price Books, generates customer-facing Quotes synced to Opportunities, and links Contacts to multiple Accounts via Account Contact Relationships.",
      "commonMistake": "Creating duplicate Contact records when a person sits on the board of multiple customer Accounts."
    },
    {
      "id": "sf-sales-cloud-sc-4",
      "question": "What declarative feature enforces required fields when moving an Opportunity to Closed Won?",
      "contextTags": [
        "SF-SALES",
        "Sales Practices"
      ],
      "keySignals": [
        "Standardizes qualifying frameworks like BANT or MEDDPICC",
        "Translates stages into mandatory criteria and dependent fields"
      ],
      "detailedAnswer": "Validation Rules combined with stage-dependent fields or Guidance for Success. The structural approach organizations use to guide interactions with prospects throughout the sales cycle, aligning Salesforce features to specific qualification criteria.",
      "commonMistake": "Assuming Sales Cloud enforces complex methodologies out of the box without customization."
    },
    {
      "id": "sf-sales-cloud-sc-5",
      "question": "What is the primary benefit of a phased implementation over a Big Bang approach?",
      "contextTags": [
        "SF-SALES",
        "Implementation Strategies"
      ],
      "keySignals": [
        "Prioritizes high-impact, low-complexity requirements for Phase 1",
        "Establishes a change management and user feedback loop"
      ],
      "detailedAnswer": "Lower risk and higher user adoption through early feedback loops. A deployment strategy that delivers core Sales Cloud functionality in manageable increments to reduce risk and secure early user adoption.",
      "commonMistake": "Choosing a Big Bang approach for complex global enterprises with multiple disparate legacy systems."
    },
    {
      "id": "sf-sales-cloud-sc-6",
      "question": "Do parent accounts automatically gain read access to child account opportunities through the standard hierarchy?",
      "contextTags": [
        "SF-SALES",
        "Account and Contact Management"
      ],
      "keySignals": [
        "Supports multi-level parent-child account associations",
        "Does not automatically inherit sharing access down the hierarchy"
      ],
      "detailedAnswer": "No, standard account hierarchies only provide structural roll-up views, not automatic record sharing. The parent-child relationship modeling of business accounts that aggregates roll-up metrics and establishes organizational structures.",
      "commonMistake": "Confusing Account Teams with Account Hierarchies regarding record-level sharing."
    }
  ]
};
export default track;

export const track = {
  "id": "sf-pd1",
  "slug": "sf-pd1",
  "code": "SF-PD1",
  "title": "Salesforce Certified Platform Developer I",
  "provider": "Salesforce",
  "interactiveItems": [
    {
      "id": "sf-pd1-cli-1",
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
      "relatedDomain": "Process Automation and Logic"
    },
    {
      "id": "sf-pd1-cli-2",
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
      "relatedDomain": "User Interface"
    },
    {
      "id": "sf-pd1-cli-3",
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
      "relatedDomain": "Testing, Debugging, and Deployment"
    },
    {
      "id": "sf-pd1-rule-1",
      "title": "Apex Trigger Bulkification & Governor Limits",
      "category": "Architecture Rule",
      "codeSnippet": "Salesforce enforces strict multi-tenant Governor Limits per transaction (100 SOQL queries, 150 DML statements, 10s CPU time), requiring triggers to process collections (List, Set, Map) rather than single records.",
      "tokens": [
        {
          "fragment": "Process Automation and Logic",
          "label": "Apex Trigger Bulkification & Governor Limits",
          "explanation": "Never place SOQL queries or DML statements inside a `for` loop.",
          "examTrap": "Testing a trigger with only 1 record in the UI and missing bulkification failures during Data Loader imports."
        }
      ],
      "relatedDomain": "Process Automation and Logic"
    },
    {
      "id": "sf-pd1-rule-2",
      "title": "Lightning Web Components (LWC): @wire, Imperative Apex & Events",
      "category": "Architecture Rule",
      "codeSnippet": "LWC uses standard Web Components with reactive decorators (`@api`, `@wire`, `@track`) to bind data to Apex and communicate across components via CustomEvents and Lightning Message Service (LMS).",
      "tokens": [
        {
          "fragment": "User Interface",
          "label": "Lightning Web Components (LWC): @wire, Imperative Apex & Events",
          "explanation": "`@wire` automatically provisions data from cacheable Apex (`@AuraEnabled(cacheable=true)`) and refreshes reactively.",
          "examTrap": "Trying to call a DML-performing Apex method using `@wire`."
        }
      ],
      "relatedDomain": "User Interface"
    },
    {
      "id": "sf-pd1-rule-3",
      "title": "Apex Unit Testing, Test.startTest() & Mocking",
      "category": "Architecture Rule",
      "codeSnippet": "Deploying Apex to production requires at least 75% overall code coverage and every trigger to have >0% coverage, using isolated test data (`@testSetup`) and `Test.startTest()`/`Test.stopTest()`.",
      "tokens": [
        {
          "fragment": "Testing, Debugging, and Deployment",
          "label": "Apex Unit Testing, Test.startTest() & Mocking",
          "explanation": "`Test.startTest()` resets Governor Limits for the block under test; `Test.stopTest()` forces asynchronous methods (`@future`, Queueable, Batch) to execute synchronously.",
          "examTrap": "Using `SeeAllData=true` instead of creating isolated test records in `@testSetup`."
        }
      ],
      "relatedDomain": "Testing, Debugging, and Deployment"
    },
    {
      "id": "sf-pd1-rule-4",
      "title": "SOQL vs. SOSL, Sharing Keywords & Asynchronous Apex",
      "category": "Architecture Rule",
      "codeSnippet": "SOQL queries a single object and its related parent/child records, whereas SOSL performs full-text search across multiple objects; `with sharing` enforces the running user's record-level sharing rules.",
      "tokens": [
        {
          "fragment": "Developer Fundamentals",
          "label": "SOQL vs. SOSL, Sharing Keywords & Asynchronous Apex",
          "explanation": "Use `with sharing` on Apex classes to respect OWD, Role Hierarchy, and Sharing Rules; `inherited sharing` adopts the caller's sharing context.",
          "examTrap": "Assuming Apex classes enforce sharing rules by default—without `with sharing`, Apex runs in system context (`without sharing`)."
        }
      ],
      "relatedDomain": "Developer Fundamentals"
    },
    {
      "id": "sf-pd1-rule-5",
      "title": "Custom Metadata Types vs. Custom Settings",
      "category": "Architecture Rule",
      "codeSnippet": "Custom Metadata Types are developer-controlled configuration objects deployable via metadata, whereas Custom Settings are application data structures utilized for profile- or organization-specific caching.",
      "tokens": [
        {
          "fragment": "Developer Fundamentals",
          "label": "Custom Metadata Types vs. Custom Settings",
          "explanation": "Custom Metadata Types support record migration via packages and change sets.",
          "examTrap": "Assuming Custom Settings automatically support packaging deployment for developer configurations without post-install scripts."
        }
      ],
      "relatedDomain": "Developer Fundamentals"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sf-pd1-sc-1",
      "question": "A trigger queries related Contacts inside a `for (Account a : Trigger.new)` loop. What happens when 200 Accounts are inserted via Data Loader?",
      "contextTags": [
        "SF-PD1",
        "Process Automation and Logic"
      ],
      "keySignals": [
        "Never place SOQL queries or DML statements inside a `for` loop",
        "Collect IDs in a `Set<Id>`, query once into a `Map<Id, SObject>`,"
      ],
      "detailedAnswer": "It throws a `System.LimitException: Too many SOQL queries: 101` because the 100-SOQL limit is exceeded. Salesforce enforces strict multi-tenant Governor Limits per transaction (100 SOQL queries, 150 DML statements, 10s CPU time), requiring triggers to process collections (List, Set, Map) rather than single records.",
      "commonMistake": "Testing a trigger with only 1 record in the UI and missing bulkification failures during Data Loader imports."
    },
    {
      "id": "sf-pd1-sc-2",
      "question": "An LWC needs to insert a new Task when a user clicks a 'Create Follow-Up' button. How should the Apex method be invoked?",
      "contextTags": [
        "SF-PD1",
        "User Interface"
      ],
      "keySignals": [
        "`@wire` automatically provisions data from cacheable Apex (`@Aura",
        "Use imperative Apex calls (Promise-based) for DML operations or a"
      ],
      "detailedAnswer": "Call the `@AuraEnabled` Apex method imperatively in the button's click handler (not via `@wire`). LWC uses standard Web Components with reactive decorators (`@api`, `@wire`, `@track`) to bind data to Apex and communicate across components via CustomEvents and Lightning Message Service (LMS).",
      "commonMistake": "Trying to call a DML-performing Apex method using `@wire`."
    },
    {
      "id": "sf-pd1-sc-3",
      "question": "A developer's unit test calls a `@future` method and immediately asserts the updated record, but the assertion fails. Why?",
      "contextTags": [
        "SF-PD1",
        "Testing, Debugging, and Deployment"
      ],
      "keySignals": [
        "`Test",
        "Always use `System"
      ],
      "detailedAnswer": "The `@future` call was not wrapped in `Test.startTest()` and `Test.stopTest()`, so it did not execute before the assertion. Deploying Apex to production requires at least 75% overall code coverage and every trigger to have >0% coverage, using isolated test data (`@testSetup`) and `Test.startTest()`/`Test.stopTest()`.",
      "commonMistake": "Using `SeeAllData=true` instead of creating isolated test records in `@testSetup`."
    },
    {
      "id": "sf-pd1-sc-4",
      "question": "A batch job needs to chain a second asynchronous job after completion and pass a List of custom SObjects. Which async Apex feature should be used?",
      "contextTags": [
        "SF-PD1",
        "Developer Fundamentals"
      ],
      "keySignals": [
        "Use `with sharing` on Apex classes to respect OWD, Role Hierarchy",
        "Use `Database"
      ],
      "detailedAnswer": "Queueable Apex (`System.enqueueJob`), because it supports SObject parameters and job chaining. SOQL queries a single object and its related parent/child records, whereas SOSL performs full-text search across multiple objects; `with sharing` enforces the running user's record-level sharing rules.",
      "commonMistake": "Assuming Apex classes enforce sharing rules by default—without `with sharing`, Apex runs in system context (`without sharing`)."
    },
    {
      "id": "sf-pd1-sc-5",
      "question": "Which configuration feature allows records to be included in managed packages and migrated via change sets?",
      "contextTags": [
        "SF-PD1",
        "Developer Fundamentals"
      ],
      "keySignals": [
        "Custom Metadata Types support record migration via packages and c",
        "Custom Settings load into application cache for high-frequency ac"
      ],
      "detailedAnswer": "Custom Metadata Types Custom Metadata Types are developer-controlled configuration objects deployable via metadata, whereas Custom Settings are application data structures utilized for profile- or organization-specific caching.",
      "commonMistake": "Assuming Custom Settings automatically support packaging deployment for developer configurations without post-install scripts."
    },
    {
      "id": "sf-pd1-sc-6",
      "question": "What must a custom exception class extend in Apex?",
      "contextTags": [
        "SF-PD1",
        "Developer Fundamentals"
      ],
      "keySignals": [
        "Custom exceptions must extend the built-in Exception class",
        "The finally block always executes regardless of whether an except"
      ],
      "detailedAnswer": "The built-in Exception class Apex handles runtime errors using try-catch-finally blocks and allows developers to extend the built-in Exception class to build domain-specific error handling.",
      "commonMistake": "Catching a generic Exception and failing to log or rethrow, which masks critical failures and complicates debugging."
    }
  ]
};
export default track;

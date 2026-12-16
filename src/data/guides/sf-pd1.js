export const guide = {
  "id": "sf-pd1",
  "code": "SF-PD1",
  "title": "Salesforce Certified Platform Developer I",
  "provider": "Salesforce",
  "topics": [
    {
      "id": "sfpd1-01",
      "domain": "Process Automation and Logic",
      "title": "Apex Trigger Bulkification & Governor Limits",
      "definition": "Salesforce enforces strict multi-tenant Governor Limits per transaction (100 SOQL queries, 150 DML statements, 10s CPU time), requiring triggers to process collections (List, Set, Map) rather than single records.",
      "characteristics": [
        "Never place SOQL queries or DML statements inside a `for` loop.",
        "Collect IDs in a `Set<Id>`, query once into a `Map<Id, SObject>`, and perform a single bulk DML operation outside the loop.",
        "Use `before insert` / `before update` to modify `Trigger.new` without extra DML; use `after` triggers to access generated IDs or update related objects."
      ],
      "examTip": "If you see SOQL or DML inside a `for` loop in an exam snippet, it will hit Governor Limits on bulk data loads (200 records per batch).",
      "commonTrap": "Testing a trigger with only 1 record in the UI and missing bulkification failures during Data Loader imports.",
      "quickCheck": {
        "question": "A trigger queries related Contacts inside a `for (Account a : Trigger.new)` loop. What happens when 200 Accounts are inserted via Data Loader?",
        "answer": "It throws a `System.LimitException: Too many SOQL queries: 101` because the 100-SOQL limit is exceeded."
      }
    },
    {
      "id": "sfpd1-02",
      "domain": "User Interface",
      "title": "Lightning Web Components (LWC): @wire, Imperative Apex & Events",
      "definition": "LWC uses standard Web Components with reactive decorators (`@api`, `@wire`, `@track`) to bind data to Apex and communicate across components via CustomEvents and Lightning Message Service (LMS).",
      "characteristics": [
        "`@wire` automatically provisions data from cacheable Apex (`@AuraEnabled(cacheable=true)`) and refreshes reactively.",
        "Use imperative Apex calls (Promise-based) for DML operations or actions triggered by button clicks.",
        "Child-to-parent communication uses `dispatchEvent(new CustomEvent(...))`; unrelated components use Lightning Message Service (LMS)."
      ],
      "examTip": "`@wire` requires `@AuraEnabled(cacheable=true)` on the Apex method; DML methods cannot be `cacheable=true` and must be called imperatively.",
      "commonTrap": "Trying to call a DML-performing Apex method using `@wire`.",
      "quickCheck": {
        "question": "An LWC needs to insert a new Task when a user clicks a 'Create Follow-Up' button. How should the Apex method be invoked?",
        "answer": "Call the `@AuraEnabled` Apex method imperatively in the button's click handler (not via `@wire`)."
      }
    },
    {
      "id": "sfpd1-03",
      "domain": "Testing, Debugging, and Deployment",
      "title": "Apex Unit Testing, Test.startTest() & Mocking",
      "definition": "Deploying Apex to production requires at least 75% overall code coverage and every trigger to have >0% coverage, using isolated test data (`@testSetup`) and `Test.startTest()`/`Test.stopTest()`.",
      "characteristics": [
        "`Test.startTest()` resets Governor Limits for the block under test; `Test.stopTest()` forces asynchronous methods (`@future`, Queueable, Batch) to execute synchronously.",
        "Always use `System.assertEquals()` / `Assert.areEqual()` to verify behavior, not just code coverage.",
        "Use `Test.setMock(HttpCalloutMock.class, ...)` to test HTTP callouts without hitting external endpoints."
      ],
      "examTip": "Need to test async Apex (`@future` or Queueable) in a unit test? Wrap the call in `Test.startTest()` and `Test.stopTest()` before asserting.",
      "commonTrap": "Using `SeeAllData=true` instead of creating isolated test records in `@testSetup`.",
      "quickCheck": {
        "question": "A developer's unit test calls a `@future` method and immediately asserts the updated record, but the assertion fails. Why?",
        "answer": "The `@future` call was not wrapped in `Test.startTest()` and `Test.stopTest()`, so it did not execute before the assertion."
      }
    },
    {
      "id": "sfpd1-04",
      "domain": "Developer Fundamentals",
      "title": "SOQL vs. SOSL, Sharing Keywords & Asynchronous Apex",
      "definition": "SOQL queries a single object and its related parent/child records, whereas SOSL performs full-text search across multiple objects; `with sharing` enforces the running user's record-level sharing rules.",
      "characteristics": [
        "Use `with sharing` on Apex classes to respect OWD, Role Hierarchy, and Sharing Rules; `inherited sharing` adopts the caller's sharing context.",
        "Use `Database.insert(list, false)` for partial success (AllOrNone = false) and inspect `Database.SaveResult` errors.",
        "Choose Queueable Apex over `@future` when you need job chaining, non-primitive parameters (SObjects), or an `AsyncApexJob` ID."
      ],
      "examTip": "Searching a keyword across Accounts, Contacts, and Leads at once? Use SOSL (`FIND {term} IN ALL FIELDS RETURNING ...`).",
      "commonTrap": "Assuming Apex classes enforce sharing rules by default—without `with sharing`, Apex runs in system context (`without sharing`).",
      "quickCheck": {
        "question": "A batch job needs to chain a second asynchronous job after completion and pass a List of custom SObjects. Which async Apex feature should be used?",
        "answer": "Queueable Apex (`System.enqueueJob`), because it supports SObject parameters and job chaining."
      }
    },
    {
      "id": "sfpd1-05",
      "domain": "Developer Fundamentals",
      "title": "Custom Metadata Types vs. Custom Settings",
      "definition": "Custom Metadata Types are developer-controlled configuration objects deployable via metadata, whereas Custom Settings are application data structures utilized for profile- or organization-specific caching.",
      "characteristics": [
        "Custom Metadata Types support record migration via packages and change sets.",
        "Custom Settings load into application cache for high-frequency access.",
        "Custom Metadata Types do not count against SOQL governor limits when queried."
      ],
      "examTip": "When the scenario requires configuration data to be migrated seamlessly across environments in packages, always choose Custom Metadata Types.",
      "commonTrap": "Assuming Custom Settings automatically support packaging deployment for developer configurations without post-install scripts.",
      "quickCheck": {
        "question": "Which configuration feature allows records to be included in managed packages and migrated via change sets?",
        "answer": "Custom Metadata Types"
      }
    },
    {
      "id": "sfpd1-06",
      "domain": "Developer Fundamentals",
      "title": "Apex Exception Handling & Custom Exceptions",
      "definition": "Apex handles runtime errors using try-catch-finally blocks and allows developers to extend the built-in Exception class to build domain-specific error handling.",
      "characteristics": [
        "Custom exceptions must extend the built-in Exception class.",
        "The finally block always executes regardless of whether an exception was thrown.",
        "DML operations require proper handling of DmlException to inspect individual record failure results."
      ],
      "examTip": "Always inspect specific exception types (like QueryException or DmlException) rather than catching generic Exception blocks unless necessary.",
      "commonTrap": "Catching a generic Exception and failing to log or rethrow, which masks critical failures and complicates debugging.",
      "quickCheck": {
        "question": "What must a custom exception class extend in Apex?",
        "answer": "The built-in Exception class"
      }
    },
    {
      "id": "sfpd1-07",
      "domain": "Process Automation and Logic",
      "title": "Invocable Methods in Apex",
      "definition": "Invocable methods allow Apex code to be called from declarative automation tools like Flows and REST APIs by annotating methods with @InvocableMethod.",
      "characteristics": [
        "Methods must be public or global and static.",
        "Parameters and return types must support Lists of primitive types, sObjects, or custom wrapper classes.",
        "Each Flow can invoke a single invocable method that processes lists to support bulk execution."
      ],
      "examTip": "Look for answers that use List<T> as input and output parameters when designing @InvocableMethod to prevent bulkification runtime faults.",
      "commonTrap": "Using single non-list variables as parameters for invocable methods, which fails when Flows process multiple records in bulk.",
      "quickCheck": {
        "question": "What annotation exposes an Apex method to Salesforce Flow?",
        "answer": "@InvocableMethod"
      }
    },
    {
      "id": "sfpd1-08",
      "domain": "Process Automation and Logic",
      "title": "Scheduled Apex & System.schedule",
      "definition": "Scheduled Apex allows developers to run Apex classes at specified intervals using the Schedulable interface and CRON expressions.",
      "characteristics": [
        "The class must implement the Schedulable interface with a single execute method.",
        "Scheduled jobs are scheduled using the System.schedule method.",
        "Asynchronous callouts cannot be made directly from a scheduled apex execute method without queuing an asynchronous job."
      ],
      "examTip": "If a scheduled job needs to perform an HTTP callout, it must chain or call a Queueable class implementing Database.AllowsCallouts.",
      "commonTrap": "Attempting a direct web service callout inside the execute method of a Schedulable class.",
      "quickCheck": {
        "question": "What interface must an Apex class implement to be executed via a cron schedule?",
        "answer": "Schedulable"
      }
    },
    {
      "id": "sfpd1-09",
      "domain": "User Interface",
      "title": "LWC Component Communication: PubSub & LMS",
      "definition": "Lightning Message Service (LMS) and custom PubSub patterns allow disparate components on a page to communicate across DOM boundaries without direct parent-child relationships.",
      "characteristics": [
        "Lightning Message Service works across standard pages, custom LWC, and Aura components.",
        "PubSub patterns rely on standard JavaScript event dispatching or custom pub-sub utility libraries.",
        "LMS requires an XML metadata configuration file to define message channels."
      ],
      "examTip": "Use Lightning Message Service when communication needs to span across Visualforce, Aura, and LWC on the same Lightning page.",
      "commonTrap": "Using complex custom PubSub modules when Lightning Message Service is natively supported and recommended across mixed component models.",
      "quickCheck": {
        "question": "What feature enables communication between Visualforce, Aura, and LWC?",
        "answer": "Lightning Message Service (LMS)"
      }
    },
    {
      "id": "sfpd1-10",
      "domain": "Testing, Debugging, and Deployment",
      "title": "Platform Cache Partitions & Test Setup",
      "definition": "Platform Cache allows temporary storage of values to improve transaction performance, requiring careful handling during unit testing since cache partitions may be empty.",
      "characteristics": [
        "Cache partitions must be allocated organization space before use.",
        "Unit tests cannot rely on pre-populated cache data without explicit initialization.",
        "Cache.OrgPartition methods are used to put and get cached session or org data."
      ],
      "examTip": "Ensure unit tests handle cache misses gracefully by providing fallback logic to query the database when cache retrieval returns null.",
      "commonTrap": "Assuming cache partitions contain data in test context without explicit setup, causing unexpected null pointer exceptions.",
      "quickCheck": {
        "question": "How must unit tests handle Platform Cache data that may not exist in test context?",
        "answer": "With fallback logic that queries the database upon a cache miss"
      }
    }
  ]
};
export default guide;

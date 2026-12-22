export const guide = {
  "id": "dp-900",
  "code": "DP-900",
  "title": "Microsoft Certified: Azure Data Fundamentals",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "dp-900-t-1",
      "domain": "Describe core data concepts",
      "title": "Describe core data concepts Core Patterns",
      "definition": "Describe core data concepts accounts for 25% of the DP-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe core data concepts.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe core data concepts (25% weight).",
      "quickCheck": {
        "question": "How should DP-900 workloads authenticate to Azure services in Describe core data concepts?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "dp-900-t-2",
      "domain": "Identify considerations for relational data on Azure",
      "title": "Identify considerations for relational data on Azure Core Patterns",
      "definition": "Identify considerations for relational data on Azure accounts for 20% of the DP-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Identify considerations for relational data on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Identify considerations for relational data on Azure (20% weight).",
      "quickCheck": {
        "question": "How should DP-900 workloads authenticate to Azure services in Identify considerations for relational data on Azure?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "dp-900-t-3",
      "domain": "Describe considerations for working with non-relational data on Azure",
      "title": "Describe considerations for working with non-relational data on Azure Core Patterns",
      "definition": "Describe considerations for working with non-relational data on Azure accounts for 15% of the DP-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe considerations for working with non-relational data on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe considerations for working with non-relational data on Azure (15% weight).",
      "quickCheck": {
        "question": "How should DP-900 workloads authenticate to Azure services in Describe considerations for working with non-relational data on Azure?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "dp-900-t-4",
      "domain": "Describe an analytics workload on Azure",
      "title": "Describe an analytics workload on Azure Core Patterns",
      "definition": "Describe an analytics workload on Azure accounts for 40% of the DP-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe an analytics workload on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe an analytics workload on Azure (40% weight).",
      "quickCheck": {
        "question": "How should DP-900 workloads authenticate to Azure services in Describe an analytics workload on Azure?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "dp-900-t-5",
      "domain": "Describe core data concepts",
      "title": "A financial application must guarantee that when a customer…",
      "definition": "Atomicity is the 'A' in ACID. It guarantees that multi-step operations (like a bank transfer) are atomic, meaning they cannot be partially completed; if any part fails, the entire transaction is rolled back.",
      "characteristics": [
        "Best Practice: Atomicity ensures that a transaction is treated as a single unit, which either succeeds completely or fails completely.",
        "Why distractors fail: Isolation deals with how transactions see each other's changes concurrently, not whether a single transaction completes partially.",
        "Why distractors fail: Consistency refers to the validity of data against constraints, not the indivisibility of the transaction steps."
      ],
      "examTip": "Atomicity ensures that a transaction is treated as a single unit, which either succeeds completely or fails completely.",
      "quickCheck": {
        "question": "A financial application must guarantee that when a customer transfers money between two accounts, either both the withdrawal from the first account and the deposit to the second account succeed, or neither happens. Which property of the ACID model ensures this 'all-or-nothing' behavior for transactions?",
        "answer": "Atomicity ensures that a transaction is treated as a single unit, which either succeeds completely or fails completely."
      },
      "commonTrap": "Isolation deals with how transactions see each other's changes concurrently, not whether a single transaction completes partially."
    },
    {
      "id": "dp-900-t-6",
      "domain": "Identify considerations for relational data on Azure",
      "title": "A research laboratory manages a large-scale simulation database that…",
      "definition": "The Serverless compute tier for Azure SQL Database is designed specifically for bursty workloads and allows the database to pause, effectively stopping compute costs during idle periods. This aligns perfectly with the laboratory's need for cost optimization and automatic resource management.",
      "characteristics": [
        "Best Practice: Utilize Azure SQL Database Serverless compute tier to automatically scale resources based on demand and pause during periods of inactivity.",
        "Why distractors fail: Manual scaling is inefficient and fails to address the requirement for automatic resource adjustment during bursts.",
        "Why distractors fail: Managed Instance does not support auto-pausing, leading to unnecessary costs during inactive periods."
      ],
      "examTip": "Utilize Azure SQL Database Serverless compute tier to automatically scale resources based on demand and pause during periods of inactivity.",
      "quickCheck": {
        "question": "A research laboratory manages a large-scale simulation database that experiences unpredictable, bursty traffic patterns throughout the academic year. The budget is strictly capped, and the database remains completely idle during summer months. They require a relational solution that supports SQL Server compatibility, minimizes costs during inactivity, and allows for rapid scaling during active research phases without requiring manual intervention or complex infrastructure reconfiguration.",
        "answer": "Utilize Azure SQL Database Serverless compute tier to automatically scale resources based on demand and pause during periods of inactivity."
      },
      "commonTrap": "Manual scaling is inefficient and fails to address the requirement for automatic resource adjustment during bursts."
    },
    {
      "id": "dp-900-t-7",
      "domain": "Describe considerations for working with non-relational data on Azure",
      "title": "A retail organization is migrating their legacy product catalog…",
      "definition": "Azure Cosmos DB is a globally distributed, multi-model database designed for low-latency access and flexible, schema-agnostic document storage. It perfectly handles the requirement for high availability and horizontal scaling without the management overhead of virtual machines.",
      "characteristics": [
        "Best Practice: Provision an Azure Cosmos DB account using the Core (SQL) API to leverage its schema-agnostic indexing and global distribution features.",
        "Why distractors fail: SQL Server on VMs requires manual patching and infrastructure management, conflicting with the requirement for low administrative overhead.",
        "Why distractors fail: Table storage lacks advanced indexing and complex query capabilities required for sophisticated document-based catalog operations."
      ],
      "examTip": "Provision an Azure Cosmos DB account using the Core (SQL) API to leverage its schema-agnostic indexing and global distribution features.",
      "quickCheck": {
        "question": "A retail organization is migrating their legacy product catalog to Azure. The data is stored in semi-structured JSON documents that require high availability and low-latency access for a global web application. The schema changes frequently as new product attributes are added. You need a database service that provides guaranteed single-digit millisecond latency, automated horizontal scaling, and native support for document-based queries while minimizing administrative overhead for the infrastructure team.",
        "answer": "Provision an Azure Cosmos DB account using the Core (SQL) API to leverage its schema-agnostic indexing and global distribution features."
      },
      "commonTrap": "SQL Server on VMs requires manual patching and infrastructure management, conflicting with the requirement for low administrative overhead."
    },
    {
      "id": "dp-900-t-8",
      "domain": "Describe considerations for working with non-relational data on Azure",
      "title": "An agricultural startup tracks soil moisture sensors across thousands…",
      "definition": "Azure Table Storage performance is limited by the partition key; redistributing data prevents hotspots by spreading the load across nodes. This change optimizes performance without incurring the higher costs associated with upgrading tiers or migrating services.",
      "characteristics": [
        "Best Practice: Redesign the partition key strategy to distribute entities across multiple partitions instead of grouping them by a single sensor ID.",
        "Why distractors fail: Migrating to Cosmos DB is a major architectural shift that is unnecessary when simple schema design changes can resolve performance.",
        "Why distractors fail: Premium storage increases costs significantly and does not address the fundamental issue of inefficient partition key distribution."
      ],
      "examTip": "Redesign the partition key strategy to distribute entities across multiple partitions instead of grouping them by a single sensor ID.",
      "quickCheck": {
        "question": "An agricultural startup tracks soil moisture sensors across thousands of remote fields. The sensor data is stored in Azure Table Storage to minimize costs. Recently, the volume of incoming data has increased significantly, leading to partition key hotspots. You must optimize the design to eliminate performance bottlenecks while continuing to leverage the cost-effective nature of Table Storage for massive, structured, non-relational datasets without requiring a database engine change.",
        "answer": "Redesign the partition key strategy to distribute entities across multiple partitions instead of grouping them by a single sensor ID."
      },
      "commonTrap": "Migrating to Cosmos DB is a major architectural shift that is unnecessary when simple schema design changes can resolve performance."
    },
    {
      "id": "dp-900-t-9",
      "domain": "Describe an analytics workload on Azure",
      "title": "A global logistics firm needs to perform sentiment analysis…",
      "definition": "Azure Functions provides the event-driven triggering needed for file arrival, and Azure AI Language services provide the pre-built, scalable intelligence for translation and sentiment analysis.",
      "characteristics": [
        "Best Practice: Azure Functions to trigger processing on file arrival and Azure AI Language services to perform translation and sentiment analysis on the text.",
        "Why distractors fail: SQL Database is not designed to perform text translation or sentiment analysis on email attachments.",
        "Why distractors fail: Stream Analytics is for streaming event data, not for processing file-based email content and translations."
      ],
      "examTip": "Azure Functions to trigger processing on file arrival and Azure AI Language services to perform translation and sentiment analysis on the text.",
      "quickCheck": {
        "question": "A global logistics firm needs to perform sentiment analysis on customer feedback emails stored in a central repository. The emails are in various languages and include attachments. The team needs to translate, extract text, and perform sentiment analysis. They require a scalable way to process these files as they arrive. Which combination of services should they use to handle the file processing and the language-based analytical tasks?",
        "answer": "Azure Functions to trigger processing on file arrival and Azure AI Language services to perform translation and sentiment analysis on the text."
      },
      "commonTrap": "SQL Database is not designed to perform text translation or sentiment analysis on email attachments."
    },
    {
      "id": "dp-900-t-10",
      "domain": "Describe an analytics workload on Azure",
      "title": "A manufacturing enterprise needs to orchestrate a complex data…",
      "definition": "Azure Data Factory is designed for orchestrating complex data workflows across diverse environments using chained activities, linked services, and robust monitoring capabilities.",
      "characteristics": [
        "Best Practice: Implement an Azure Data Factory pipeline with chained activities, linked services, and comprehensive status monitoring.",
        "Why distractors fail: Azure Stream Analytics is built for continuous stream ingestion, not for orchestrating multi-step file movement and ML tasks.",
        "Why distractors fail: Serverless SQL pools are query engines for data in storage and cannot orchestrate complex dependency-driven workflows."
      ],
      "examTip": "Implement an Azure Data Factory pipeline with chained activities, linked services, and comprehensive status monitoring.",
      "quickCheck": {
        "question": "A manufacturing enterprise needs to orchestrate a complex data pipeline that extracts CAD design files from an on-premises server, loads them into Azure storage, triggers a machine learning scoring script, and logs execution results.",
        "answer": "Implement an Azure Data Factory pipeline with chained activities, linked services, and comprehensive status monitoring."
      },
      "commonTrap": "Azure Stream Analytics is built for continuous stream ingestion, not for orchestrating multi-step file movement and ML tasks."
    }
  ]
};
export default guide;

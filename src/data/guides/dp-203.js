export const guide = {
  "id": "dp-203",
  "code": "DP-203",
  "title": "Microsoft Certified: Azure Data Engineer Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "dp-203-t-1",
      "domain": "Design and implement data storage",
      "title": "Design and implement data storage Core Patterns",
      "definition": "Design and implement data storage accounts for 20% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Design and implement data storage.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Design and implement data storage."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Design and implement data storage (20% weight).",
      "quickCheck": {
        "question": "How should DP-203 workloads enforce least-privilege access in Design and implement data storage?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-203-t-2",
      "domain": "Develop data processing",
      "title": "Develop data processing Core Patterns",
      "definition": "Develop data processing accounts for 40% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Develop data processing.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Develop data processing."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Develop data processing (40% weight).",
      "quickCheck": {
        "question": "How should DP-203 workloads enforce least-privilege access in Develop data processing?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-203-t-3",
      "domain": "Secure, monitor, and optimize data storage and data processing",
      "title": "Secure, monitor, and optimize data storage and data processing Core Patterns",
      "definition": "Secure, monitor, and optimize data storage and data processing accounts for 40% of the DP-203 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Secure, monitor, and optimize data storage and data processing.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Secure, monitor, and optimize data storage and data processing."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Secure, monitor, and optimize data storage and data processing (40% weight).",
      "quickCheck": {
        "question": "How should DP-203 workloads enforce least-privilege access in Secure, monitor, and optimize data storage and data processing?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-203-t-4",
      "domain": "Design and implement data storage",
      "title": "Your team manages an Azure Data Factory pipeline that…",
      "definition": "Configuring time-to-live (TTL) on the Azure Integration Runtime keeps the underlying Spark cluster warm between pipeline runs, eliminating cold-start latency and accelerating data flow execution.",
      "characteristics": [
        "Best Practice: Configure time-to-live settings on the integration runtime to keep the Spark cluster warm and reduce startup latency.",
        "Why distractors fail: Scaling down core counts reduces compute capacity, worsening performance degradation on large datasets.",
        "Why distractors fail: Converting data flows to Azure Functions introduces massive code maintenance overhead and poor big data throughput."
      ],
      "examTip": "Configure time-to-live settings on the integration runtime to keep the Spark cluster warm and reduce startup latency.",
      "quickCheck": {
        "question": "Your team manages an Azure Data Factory pipeline that executes daily transformations using a Mapping Data Flow. The data flow performance degrades severely as data volumes grow, and cluster startup times introduce unacceptable latency to the overall schedule.",
        "answer": "Configure time-to-live settings on the integration runtime to keep the Spark cluster warm and reduce startup latency."
      },
      "commonTrap": "Scaling down core counts reduces compute capacity, worsening performance degradation on large datasets."
    },
    {
      "id": "dp-203-t-5",
      "domain": "Develop data processing",
      "title": "You are designing an incremental data pipeline in Azure…",
      "definition": "Change Data Capture (CDC) tracks database row-level modifications efficiently, allowing pipelines to ingest delta changes without expensive full table scans. Azure Data Factory mapping data flows natively support native CDC integration sources.",
      "characteristics": [
        "Best Practice: Implement Change Data Capture (CDC) on the source database and use Data Factory mapping data flows with CDC support.",
        "Why distractors fail: Dropping and recreating the destination schema destroys historical data and is an unacceptable enterprise anti-pattern.",
        "Why distractors fail: Full table scans defeat the purpose of incremental loading and severely degrade source database and pipeline performance."
      ],
      "examTip": "Implement Change Data Capture (CDC) on the source database and use Data Factory mapping data flows with CDC support.",
      "quickCheck": {
        "question": "You are designing an incremental data pipeline in Azure Data Factory. The source is a transactional database where records are updated frequently. You need to capture only the new and modified records since the last pipeline execution without performing full table scans.",
        "answer": "Implement Change Data Capture (CDC) on the source database and use Data Factory mapping data flows with CDC support."
      },
      "commonTrap": "Dropping and recreating the destination schema destroys historical data and is an unacceptable enterprise anti-pattern."
    },
    {
      "id": "dp-203-t-6",
      "domain": "Develop data processing",
      "title": "Your data engineering team is configuring an Azure Event…",
      "definition": "Customizing the file name format string in Event Hubs capture allows you to control the exact folder structure and naming convention. This ensures downstream frameworks can easily discover partitions without custom recursive scripts.",
      "characteristics": [
        "Best Practice: Customize the custom file name format string in the Event Hubs capture settings to enforce proper date and partition path structures.",
        "Why distractors fail: Deploying an Azure Function for file renaming introduces unnecessary latency, cost, and architecture complexity.",
        "Why distractors fail: Modifying downstream code to recursively scan unstructured folders severely degrades query performance and wastes compute."
      ],
      "examTip": "Customize the custom file name format string in the Event Hubs capture settings to enforce proper date and partition path structures.",
      "quickCheck": {
        "question": "Your data engineering team is configuring an Azure Event Hubs capture feature to automatically dump streaming telemetry data into an Azure Data Lake Storage Gen2 account in Avro format. Downstream analytics pipelines fail to read the captured files because the folder hierarchy naming convention does not match expected partition paths. How should you adjust the capture configuration to match standard hierarchical expectations?",
        "answer": "Customize the custom file name format string in the Event Hubs capture settings to enforce proper date and partition path structures."
      },
      "commonTrap": "Deploying an Azure Function for file renaming introduces unnecessary latency, cost, and architecture complexity."
    },
    {
      "id": "dp-203-t-7",
      "domain": "Develop data processing",
      "title": "An Azure Stream Analytics job reads streaming clickstream telemetry…",
      "definition": "Configuring a proper refresh interval and utilizing memory caching for reference data minimizes repetitive storage reads. This drastically reduces join latency and improves real-time stream processing performance.",
      "characteristics": [
        "Best Practice: Configure the reference data input with an appropriate refresh interval and ensure it is cached in streaming memory nodes.",
        "Why distractors fail: Mounting a local file share on a VM introduces single-point-of-failure risks and fails to leverage cloud-native caching.",
        "Why distractors fail: Converting reference data into an unbounded stream violates the static nature required for stream-reference join semantics."
      ],
      "examTip": "Configure the reference data input with an appropriate refresh interval and ensure it is cached in streaming memory nodes.",
      "quickCheck": {
        "question": "An Azure Stream Analytics job reads streaming clickstream telemetry from an Azure Event Hub and writes reference-joined output to an Azure Synapse Analytics dedicated SQL pool. The reference data is stored in an Azure Blob Storage CSV file. During peak traffic hours, the reference join causes significant latency spikes because the reference data is re-read frequently. You must optimize the reference data lookup mechanism.",
        "answer": "Configure the reference data input with an appropriate refresh interval and ensure it is cached in streaming memory nodes."
      },
      "commonTrap": "Mounting a local file share on a VM introduces single-point-of-failure risks and fails to leverage cloud-native caching."
    },
    {
      "id": "dp-203-t-8",
      "domain": "Develop data processing",
      "title": "Your organization uses an Azure Synapse Analytics workspace to…",
      "definition": "Dynamic Data Masking obfuscates sensitive data at the column level for non-privileged users while permitting access to structured views. Combining this with precise SQL GRANT statements enforces robust least-privilege access control within dedicated SQL pools.",
      "characteristics": [
        "Best Practice: Implement Dynamic Data Masking on sensitive columns and use SQL GRANT statements to restrict direct table access, ensuring junior engineers only see masked views.",
        "Why distractors fail: Granting storage contributor permissions on the underlying data lake bypasses SQL security entirely and exposes raw files directly to unauthorized users.",
        "Why distractors fail: Duplicating enterprise databases into separate unmasked workspaces creates massive data sprawl and severe security vulnerabilities regarding sensitive records."
      ],
      "examTip": "Implement Dynamic Data Masking on sensitive columns and use SQL GRANT statements to restrict direct table access, ensuring junior engineers only see masked views.",
      "quickCheck": {
        "question": "Your organization uses an Azure Synapse Analytics workspace to process sensitive payroll data. Compliance requirements dictate that junior data engineers can query aggregated reporting tables but must be completely blocked from accessing raw, unmasked employee records in dedicated SQL pools. What is the most effective approach to implement this granular security model?",
        "answer": "Implement Dynamic Data Masking on sensitive columns and use SQL GRANT statements to restrict direct table access, ensuring junior engineers only see masked views."
      },
      "commonTrap": "Granting storage contributor permissions on the underlying data lake bypasses SQL security entirely and exposes raw files directly to unauthorized users."
    },
    {
      "id": "dp-203-t-9",
      "domain": "Secure, monitor, and optimize data storage and data processing",
      "title": "Your team manages an Azure Data Lake Storage Gen2…",
      "definition": "POSIX-compliant Access Control Lists enable fine-grained access control down to individual files and folders within Azure Data Lake Storage Gen2. This satisfies departmental segregation requirements securely.",
      "characteristics": [
        "Best Practice: Apply POSIX-compliant Access Control Lists directly to the specific target directories and individual files.",
        "Why distractors fail: Subscription-level IAM roles are far too broad and fail to provide the required file-level granularity.",
        "Why distractors fail: SAS tokens with indefinite expiration create severe security vulnerabilities and bypass identity governance."
      ],
      "examTip": "Apply POSIX-compliant Access Control Lists directly to the specific target directories and individual files.",
      "quickCheck": {
        "question": "Your team manages an Azure Data Lake Storage Gen2 account storing sensitive regional sales reports. Compliance regulations dictate that file access must be restricted to specific organizational departments using fine-grained permissions. You need to configure authorization using Azure role-based access control and Access Control Lists. Which configuration approach provides the most granular access control mechanism for individual directories?",
        "answer": "Apply POSIX-compliant Access Control Lists directly to the specific target directories and individual files."
      },
      "commonTrap": "Subscription-level IAM roles are far too broad and fail to provide the required file-level granularity."
    },
    {
      "id": "dp-203-t-10",
      "domain": "Secure, monitor, and optimize data storage and data processing",
      "title": "Your enterprise data platform ingests raw telemetry files into…",
      "definition": "Blob storage immutable storage with time-based retention policies locks data so it cannot be modified or deleted by any user, including root administrators, for the specified retention period, satisfying compliance mandates.",
      "characteristics": [
        "Best Practice: Configure time-based retention immutability policies in immutable storage on the blob container level.",
        "Why distractors fail: Auditing and key rotation track access and secure credentials, but do not provide write-once-read-many immutability enforcement.",
        "Why distractors fail: RBAC role assignments can be modified by subscription administrators, failing the requirement that even admins cannot delete files."
      ],
      "examTip": "Configure time-based retention immutability policies in immutable storage on the blob container level.",
      "quickCheck": {
        "question": "Your enterprise data platform ingests raw telemetry files into an Azure Data Lake Storage Gen2 account. A compliance policy requires that no user or application, including administrators, can delete or modify ingested raw files for a mandatory retention period of 365 days. Which storage feature enforces this immutability requirement?",
        "answer": "Configure time-based retention immutability policies in immutable storage on the blob container level."
      },
      "commonTrap": "Auditing and key rotation track access and secure credentials, but do not provide write-once-read-many immutability enforcement."
    }
  ]
};
export default guide;

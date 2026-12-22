export const guide = {
  "id": "dp-300",
  "code": "DP-300",
  "title": "Microsoft Certified: Azure Database Administrator Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "dp-300-t-1",
      "domain": "Plan and implement data platform resources",
      "title": "Plan and implement data platform resources Core Patterns",
      "definition": "Plan and implement data platform resources accounts for 20% of the DP-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Plan and implement data platform resources.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Plan and implement data platform resources."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Plan and implement data platform resources (20% weight).",
      "quickCheck": {
        "question": "How should DP-300 workloads enforce least-privilege access in Plan and implement data platform resources?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-300-t-2",
      "domain": "Implement a secure environment",
      "title": "Implement a secure environment Core Patterns",
      "definition": "Implement a secure environment accounts for 20% of the DP-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement a secure environment.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Implement a secure environment."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement a secure environment (20% weight).",
      "quickCheck": {
        "question": "How should DP-300 workloads enforce least-privilege access in Implement a secure environment?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-300-t-3",
      "domain": "Monitor, configure, and optimize database resources",
      "title": "Monitor, configure, and optimize database resources Core Patterns",
      "definition": "Monitor, configure, and optimize database resources accounts for 20% of the DP-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Monitor, configure, and optimize database resources.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Monitor, configure, and optimize database resources."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Monitor, configure, and optimize database resources (20% weight).",
      "quickCheck": {
        "question": "How should DP-300 workloads enforce least-privilege access in Monitor, configure, and optimize database resources?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-300-t-4",
      "domain": "Configure and manage automation of tasks",
      "title": "Configure and manage automation of tasks Core Patterns",
      "definition": "Configure and manage automation of tasks accounts for 15% of the DP-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Configure and manage automation of tasks.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Configure and manage automation of tasks."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Configure and manage automation of tasks (15% weight).",
      "quickCheck": {
        "question": "How should DP-300 workloads enforce least-privilege access in Configure and manage automation of tasks?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-300-t-5",
      "domain": "Plan and configure a high availability and disaster recovery (HA/DR) environment",
      "title": "Plan and configure a high availability and disaster recovery (HA/DR) environment Core Patterns",
      "definition": "Plan and configure a high availability and disaster recovery (HA/DR) environment accounts for 25% of the DP-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Plan and configure a high availability and disaster recovery (HA/DR) environment.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Plan and configure a high availability and disaster recovery (HA/DR) environment."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Plan and configure a high availability and disaster recovery (HA/DR) environment (25% weight).",
      "quickCheck": {
        "question": "How should DP-300 workloads enforce least-privilege access in Plan and configure a high availability and disaster recovery (HA/DR) environment?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "dp-300-t-6",
      "domain": "Plan and implement data platform resources",
      "title": "Your security team discovers that database administrators are occasionally…",
      "definition": "Revoking ALTER permissions from human database users ensures that schema modifications can only be performed by the authorized deployment principal holding the correct grants, stopping unauthorized manual changes.",
      "characteristics": [
        "Best Practice: Revoke ALTER permission on the database from all database users except the authorized deployment principal.",
        "Why distractors fail: Azure Policy governs Azure resource configurations, not individual SQL query execution commands inside databases.",
        "Why distractors fail: Always Encrypted protects data confidentiality and does not prevent administrators from altering database schemas."
      ],
      "examTip": "Revoke ALTER permission on the database from all database users except the authorized deployment principal.",
      "quickCheck": {
        "question": "Your security team discovers that database administrators are occasionally executing unauthorized schema modifications in the production Azure SQL Database. You must implement a governance control that restricts schema changes to specific authorized deployment pipelines while allowing normal database operations.",
        "answer": "Revoke ALTER permission on the database from all database users except the authorized deployment principal."
      },
      "commonTrap": "Azure Policy governs Azure resource configurations, not individual SQL query execution commands inside databases."
    },
    {
      "id": "dp-300-t-7",
      "domain": "Implement a secure environment",
      "title": "Your security architecture requires that all database management actions…",
      "definition": "Enforcing individual Microsoft Entra logins ensures accountability by mapping every administrative action to a distinct user identity, eliminating the traceability gaps inherent in shared accounts.",
      "characteristics": [
        "Best Practice: Enforce individual Microsoft Entra logins for all database administrators and disable shared SQL logins.",
        "Why distractors fail: A public load balancer records network routing data rather than individual database user actions.",
        "Why distractors fail: Sharing a single SQL password violates basic security accountability and compliance standards."
      ],
      "examTip": "Enforce individual Microsoft Entra logins for all database administrators and disable shared SQL logins.",
      "quickCheck": {
        "question": "Your security architecture requires that all database management actions performed on Azure SQL databases must be traceable to individual administrators rather than shared service accounts.",
        "answer": "Enforce individual Microsoft Entra logins for all database administrators and disable shared SQL logins."
      },
      "commonTrap": "A public load balancer records network routing data rather than individual database user actions."
    },
    {
      "id": "dp-300-t-8",
      "domain": "Monitor, configure, and optimize database resources",
      "title": "An Azure SQL Database instance experiences severe performance degradation…",
      "definition": "Scaling up the vCores in the General Purpose tier directly provides more raw processing power to handle the high CPU utilization without requiring architectural changes or application rewrites. This approach immediately resolves CPU bottlenecks caused by high logical reads from concurrent stored procedure executions.",
      "characteristics": [
        "Best Practice: Scale up the compute resources to a higher vCore tier within the same family to instantly increase available processor capacity.",
        "Why distractors fail: Hyperscale does not inherently solve CPU exhaustion for compute-bound queries unless higher vCores are also explicitly purchased.",
        "Why distractors fail: Elastic pools are designed for managing multiple databases with variable workloads, not a single heavily constrained database instance."
      ],
      "examTip": "Scale up the compute resources to a higher vCore tier within the same family to instantly increase available processor capacity.",
      "quickCheck": {
        "question": "An Azure SQL Database instance experiences severe performance degradation during a high-volume nightly batch import. Real-time monitoring shows CPU utilization consistently pinned at 98%, while blocking sessions remain extremely low. Query Store highlights a massive increase in logical reads originating from multiple concurrent executions of a heavily parameterized analytical stored procedure. The current service tier is General Purpose with 8 vCores. What is the most cost-effective architectural remediation to resolve this CPU saturation?",
        "answer": "Scale up the compute resources to a higher vCore tier within the same family to instantly increase available processor capacity."
      },
      "commonTrap": "Hyperscale does not inherently solve CPU exhaustion for compute-bound queries unless higher vCores are also explicitly purchased."
    },
    {
      "id": "dp-300-t-9",
      "domain": "Configure and manage automation of tasks",
      "title": "You are configuring alerts for an Azure SQL Managed…",
      "definition": "Advanced Threat Protection for Azure SQL detects anomalous activities, potential SQL injection, and brute-force attacks. It automatically generates security alerts and integrates with security management tools for rapid incident response.",
      "characteristics": [
        "Best Practice: Advanced Threat Protection configured to analyze database telemetry and send notifications via security center alerts.",
        "Why distractors fail: Transparent Data Encryption protects data at rest against physical media theft, not against SQL injection or active attacks.",
        "Why distractors fail: Dynamic Data Masking obscures sensitive columns from unauthorized users, but it does not provide threat detection capabilities."
      ],
      "examTip": "Advanced Threat Protection configured to analyze database telemetry and send notifications via security center alerts.",
      "quickCheck": {
        "question": "You are configuring alerts for an Azure SQL Managed Instance to detect potential SQL injection attacks and unauthorized data access attempts. Which security feature should you enable and configure to generate automated security alerts based on anomalous database activities?",
        "answer": "Advanced Threat Protection configured to analyze database telemetry and send notifications via security center alerts."
      },
      "commonTrap": "Transparent Data Encryption protects data at rest against physical media theft, not against SQL injection or active attacks."
    },
    {
      "id": "dp-300-t-10",
      "domain": "Plan and configure a high availability and disaster recovery (HA/DR) environment",
      "title": "Your database development team uses an Azure DevOps CI/CD…",
      "definition": "Auto-failover group listener endpoints automatically route connection requests to the current primary database. Directing CI/CD deployment pipelines to use this listener ensures DDL scripts always target the active write replica.",
      "characteristics": [
        "Best Practice: Configure the deployment script to connect exclusively to the auto-failover group read-write listener endpoint instead of replicas.",
        "Why distractors fail: Suspending the auto-failover group breaks disaster recovery protection unnecessarily during deployments.",
        "Why distractors fail: Direct storage account access is unsupported for modifying Azure SQL Database schema definitions."
      ],
      "examTip": "Configure the deployment script to connect exclusively to the auto-failover group read-write listener endpoint instead of replicas.",
      "quickCheck": {
        "question": "Your database development team uses an Azure DevOps CI/CD pipeline to deploy schema updates to an Azure SQL Database production instance protected by an auto-failover group. During deployment, the pipeline fails because DDL scripts attempt to modify objects on the secondary replica. How should you modify the pipeline deployment script to handle auto-failover group architectures correctly?",
        "answer": "Configure the deployment script to connect exclusively to the auto-failover group read-write listener endpoint instead of replicas."
      },
      "commonTrap": "Suspending the auto-failover group breaks disaster recovery protection unnecessarily during deployments."
    }
  ]
};
export default guide;

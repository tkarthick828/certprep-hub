export const track = {
  "id": "az-305",
  "slug": "az-305",
  "code": "AZ-305",
  "title": "Microsoft Certified: Azure Solutions Architect Expert",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "az-305-cli-1",
      "title": "RBAC Assignment Scope",
      "category": "CLI",
      "codeSnippet": "az role assignment create --assignee <principal-id> --role \"Reader\" --scope /subscriptions/<sub-id>",
      "tokens": [
        {
          "fragment": "--scope",
          "label": "RBAC Assignment Scope",
          "explanation": "Applies least-privilege RBAC at subscription, resource group, or resource level.",
          "examTrap": "Azure RBAC controls WHO can act; Azure Policy controls WHAT configurations are allowed."
        }
      ],
      "relatedDomain": "Design Identity, Governance, and Monitoring Solutions"
    },
    {
      "id": "az-305-cli-2",
      "title": "NSG Rule Priority",
      "category": "CLI",
      "codeSnippet": "az network nsg rule create -g ProdRG --nsg-name WebNSG -n AllowHTTPS --priority 100 --access Allow",
      "tokens": [
        {
          "fragment": "--priority",
          "label": "NSG Rule Priority",
          "explanation": "Lower priority numbers (100-4096) are evaluated first.",
          "examTrap": "NSGs are stateful (return traffic is auto-allowed), unlike stateless AWS NACLs."
        }
      ],
      "relatedDomain": "Design Data Storage Solutions"
    },
    {
      "id": "az-305-cli-3",
      "title": "Managed Identity Secret Access",
      "category": "Prompt / Config",
      "codeSnippet": "az keyvault secret set --vault-name prod-kv --name db-conn --value \"@Microsoft.KeyVault(...)\"",
      "tokens": [
        {
          "fragment": "keyvault",
          "label": "Managed Identity Secret Access",
          "explanation": "Apps authenticate to Key Vault using Managed Identity without storing credentials.",
          "examTrap": "Never store Key Vault secrets in app settings as plain text."
        }
      ],
      "relatedDomain": "Design Data Storage Solutions"
    },
    {
      "id": "az-305-rule-1",
      "title": "Azure Landing Zones, Management Groups & Azure Policy",
      "category": "Architecture Rule",
      "codeSnippet": "Enterprise Azure governance organizes subscriptions under hierarchical Management Groups, enforcing compliance guardrails with Azure Policy and role-based access via Entra ID.",
      "tokens": [
        {
          "fragment": "Design Identity, Governance, and Monitoring Solutions",
          "label": "Azure Landing Zones, Management Groups & Azure Policy",
          "explanation": "Management Groups nest up to 6 levels deep; Policies and RBAC inherit downward to Subscriptions and Resource Groups.",
          "examTrap": "Using RBAC alone to restrict resource types or regions instead of Azure Policy."
        }
      ],
      "relatedDomain": "Design Identity, Governance, and Monitoring Solutions"
    },
    {
      "id": "az-305-rule-2",
      "title": "Azure Blob Storage Tiering Strategies",
      "category": "Architecture Rule",
      "codeSnippet": "Automating the movement of blob data across Hot, Cool, Cold, and Archive tiers based on access patterns to minimize storage costs.",
      "tokens": [
        {
          "fragment": "Design Data Storage Solutions",
          "label": "Azure Blob Storage Tiering Strategies",
          "explanation": "Hot and Cool tiers support real-time data access with varying latency and storage versus transaction costs.",
          "examTrap": "Assuming immediate read access for Archive data without accounting for the mandatory rehydration time and associated retrieval costs."
        }
      ],
      "relatedDomain": "Design Data Storage Solutions"
    },
    {
      "id": "az-305-rule-3",
      "title": "Azure SQL Database Service Tiers and Deployment Options",
      "category": "Architecture Rule",
      "codeSnippet": "Selecting the right deployment model (Single Database, Elastic Pool, or Managed Instance) and purchasing model (DTU vs vCore) for application workloads.",
      "tokens": [
        {
          "fragment": "Design Data Storage Solutions",
          "label": "Azure SQL Database Service Tiers and Deployment Options",
          "explanation": "Elastic Pools share resources among multiple databases, ideal for multi-tenant SaaS applications with fluctuating usage.",
          "examTrap": "Proposing a standard single Azure SQL database when multiple databases with unpredictable spikes need to share a pooled resource budget."
        }
      ],
      "relatedDomain": "Design Data Storage Solutions"
    },
    {
      "id": "az-305-rule-4",
      "title": "Azure Cosmos DB Consistency Models",
      "category": "Architecture Rule",
      "codeSnippet": "Choosing the appropriate consistency level to balance data read performance, availability, and global latency in distributed NoSQL workloads.",
      "tokens": [
        {
          "fragment": "Design Data Storage Solutions",
          "label": "Azure Cosmos DB Consistency Models",
          "explanation": "Strong consistency guarantees linearizability and monotonic reads but increases latency and reduces availability.",
          "examTrap": "Selecting Strong consistency by default for global applications, which severely harms global write latency and multi-region availability."
        }
      ],
      "relatedDomain": "Design Data Storage Solutions"
    },
    {
      "id": "az-305-rule-5",
      "title": "Azure Backup and Recovery Services Vaults",
      "category": "Architecture Rule",
      "codeSnippet": "Designing comprehensive backup strategies for Azure VMs, SQL databases, and file shares using Recovery Services or Backup vaults.",
      "tokens": [
        {
          "fragment": "Design Business Continuity Solutions",
          "label": "Azure Backup and Recovery Services Vaults",
          "explanation": "Recovery Services Vault manages backups for Azure VMs, SQL in Azure VMs, Azure Files, and on-premises workloads via MARS.",
          "examTrap": "Assuming Recovery Services Vault supports all modern operational backup targets without checking vault compatibility limits."
        }
      ],
      "relatedDomain": "Design Business Continuity Solutions"
    }
  ],
  "interviewScenarios": [
    {
      "id": "az-305-sc-1",
      "question": "An architect must prevent teams from creating Public IP addresses across 15 subscriptions. What is the cleanest solution?",
      "contextTags": [
        "AZ-305",
        "Design Identity, Governance, and Monitoring Solutions"
      ],
      "keySignals": [
        "Management Groups nest up to 6 levels deep; Policies and RBAC inh",
        "Use Entra ID Privileged Identity Management (PIM) for just-in-tim"
      ],
      "detailedAnswer": "Assign a Deny Azure Policy at the parent Management Group. Enterprise Azure governance organizes subscriptions under hierarchical Management Groups, enforcing compliance guardrails with Azure Policy and role-based access via Entra ID.",
      "commonMistake": "Using RBAC alone to restrict resource types or regions instead of Azure Policy."
    },
    {
      "id": "az-305-sc-2",
      "question": "What is the minimum storage duration required for data placed in the Azure Blob Cold tier?",
      "contextTags": [
        "AZ-305",
        "Design Data Storage Solutions"
      ],
      "keySignals": [
        "Hot and Cool tiers support real-time data access with varying lat",
        "Cold tier is optimized for infrequently accessed data that needs "
      ],
      "detailedAnswer": "90 days Automating the movement of blob data across Hot, Cool, Cold, and Archive tiers based on access patterns to minimize storage costs.",
      "commonMistake": "Assuming immediate read access for Archive data without accounting for the mandatory rehydration time and associated retrieval costs."
    },
    {
      "id": "az-305-sc-3",
      "question": "Which Azure SQL deployment option supports native cross-database queries and SQL Agent jobs?",
      "contextTags": [
        "AZ-305",
        "Design Data Storage Solutions"
      ],
      "keySignals": [
        "Elastic Pools share resources among multiple databases, ideal for",
        "Azure SQL Managed Instance provides near 100% compatibility with "
      ],
      "detailedAnswer": "Azure SQL Managed Instance Selecting the right deployment model (Single Database, Elastic Pool, or Managed Instance) and purchasing model (DTU vs vCore) for application workloads.",
      "commonMistake": "Proposing a standard single Azure SQL database when multiple databases with unpredictable spikes need to share a pooled resource budget."
    },
    {
      "id": "az-305-sc-4",
      "question": "Which Cosmos DB consistency level guarantees that reads will never lag behind writes by more than a specified time interval?",
      "contextTags": [
        "AZ-305",
        "Design Data Storage Solutions"
      ],
      "keySignals": [
        "Strong consistency guarantees linearizability and monotonic reads",
        "Eventual consistency offers the lowest latency and highest availa"
      ],
      "detailedAnswer": "Bounded Staleness Choosing the appropriate consistency level to balance data read performance, availability, and global latency in distributed NoSQL workloads.",
      "commonMistake": "Selecting Strong consistency by default for global applications, which severely harms global write latency and multi-region availability."
    },
    {
      "id": "az-305-sc-5",
      "question": "Which vault type must be used to configure backups for Azure Managed Disks?",
      "contextTags": [
        "AZ-305",
        "Design Business Continuity Solutions"
      ],
      "keySignals": [
        "Recovery Services Vault manages backups for Azure VMs, SQL in Azu",
        "Backup Vault is a newer resource type designed for backing up ope"
      ],
      "detailedAnswer": "Backup Vault Designing comprehensive backup strategies for Azure VMs, SQL databases, and file shares using Recovery Services or Backup vaults.",
      "commonMistake": "Assuming Recovery Services Vault supports all modern operational backup targets without checking vault compatibility limits."
    },
    {
      "id": "az-305-sc-6",
      "question": "Does running a test failover in Azure Site Recovery interrupt ongoing production data replication?",
      "contextTags": [
        "AZ-305",
        "Design Business Continuity Solutions"
      ],
      "keySignals": [
        "ASR supports replication of physical servers, VMware, Hyper-V, an",
        "Recovery Plan objects allow sequencing the startup order of multi"
      ],
      "detailedAnswer": "No Replicating workloads from a primary site to a secondary target region to ensure business continuity during catastrophic infrastructure failures.",
      "commonMistake": "Confusing Backup (snapshots and vault storage) with Site Recovery (near-continuous live replication and orchestration)."
    }
  ]
};
export default track;

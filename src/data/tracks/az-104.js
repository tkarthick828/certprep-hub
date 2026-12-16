export const track = {
  "id": "az-104",
  "slug": "az-104",
  "code": "AZ-104",
  "title": "Microsoft Certified: Azure Administrator Associate",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "az-104-cli-1",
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
      "relatedDomain": "Manage Azure identities and governance"
    },
    {
      "id": "az-104-cli-2",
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
      "relatedDomain": "Manage Azure identities and governance"
    },
    {
      "id": "az-104-cli-3",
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
      "relatedDomain": "Implement and manage storage"
    },
    {
      "id": "az-104-rule-1",
      "title": "Microsoft Entra ID Roles vs. Azure RBAC & Scope Inheritance",
      "category": "Architecture Rule",
      "codeSnippet": "Microsoft Entra ID roles govern directory identities (users, groups, MFA, SSPR, app registrations), while Azure RBAC custom/built-in roles govern Azure infrastructure scopes (Management Group → Subscription → Resource Group → Resource).",
      "tokens": [
        {
          "fragment": "Manage Azure identities and governance",
          "label": "Microsoft Entra ID Roles vs. Azure RBAC & Scope Inheritance",
          "explanation": "Assign Entra roles inside Administrative Units (AUs) to delegate user/password administration for a single department without org-wide tenant access.",
          "examTrap": "Assigning Subscription Contributor RBAC expecting an engineer to manage Microsoft Entra user password resets."
        }
      ],
      "relatedDomain": "Manage Azure identities and governance"
    },
    {
      "id": "az-104-rule-2",
      "title": "Azure Policy Enforcement, Resource Locks & Cost Governance",
      "category": "Architecture Rule",
      "codeSnippet": "Azure Policy guarantees resource compliance regardless of RBAC Contributor access, while Resource Locks (`CanNotDelete`, `ReadOnly`) protect critical infrastructure against accidental changes.",
      "tokens": [
        {
          "fragment": "Manage Azure identities and governance",
          "label": "Azure Policy Enforcement, Resource Locks & Cost Governance",
          "explanation": "Azure Policy `Deny`, `Append`, `Modify`, and `DeployIfNotExists` effects control allowed regions, VM SKUs, required tags, and diagnostic settings.",
          "examTrap": "Relying on RBAC Contributor limits alone to stop engineers from accidentally deleting production Storage Accounts."
        }
      ],
      "relatedDomain": "Manage Azure identities and governance"
    },
    {
      "id": "az-104-rule-3",
      "title": "Storage Security: Private Endpoints, SAS Tokens & Stored Access Policies",
      "category": "Architecture Rule",
      "codeSnippet": "Securing Azure Storage replaces shared account keys with Entra ID RBAC, time-limited Shared Access Signatures (SAS), Stored Access Policies (revocable), and Azure Private Endpoints.",
      "tokens": [
        {
          "fragment": "Implement and manage storage",
          "label": "Storage Security: Private Endpoints, SAS Tokens & Stored Access Policies",
          "explanation": "Prefer User Delegation SAS (signed via Microsoft Entra ID credentials) over Account/Service SAS signed with shared storage account keys.",
          "examTrap": "Issuing ad-hoc 1-year Service SAS URLs without a Stored Access Policy—impossible to revoke early without rotating account keys and breaking other apps."
        }
      ],
      "relatedDomain": "Implement and manage storage"
    },
    {
      "id": "az-104-rule-4",
      "title": "Azure Files, Blob Lifecycle Management & Storage Redundancy",
      "category": "Architecture Rule",
      "codeSnippet": "Azure Storage services split between object Blobs (Hot/Cool/Cold/Archive lifecycle tiers) and managed SMB/NFS File Shares (Azure Files + Azure File Sync for hybrid Windows servers).",
      "tokens": [
        {
          "fragment": "Implement and manage storage",
          "label": "Azure Files, Blob Lifecycle Management & Storage Redundancy",
          "explanation": "Blob Lifecycle Management automatically moves aged blobs from Hot → Cool (30d min) → Cold (90d min) → Archive (180d min; requires rehydration before reading!).",
          "examTrap": "Moving actively queried compliance logs directly into Blob Archive expecting instant millisecond downloads without rehydration."
        }
      ],
      "relatedDomain": "Implement and manage storage"
    },
    {
      "id": "az-104-rule-5",
      "title": "Azure VMs: Availability Zones, VMSS & Encryption / Extensions",
      "category": "Architecture Rule",
      "codeSnippet": "Highly available Azure compute separates VMs across physically independent Availability Zones (99.99% SLA), autoscales via Virtual Machine Scale Sets (VMSS), and automates setup via Bicep & Extensions.",
      "tokens": [
        {
          "fragment": "Deploy and manage Azure compute resources",
          "label": "Azure VMs: Availability Zones, VMSS & Encryption / Extensions",
          "explanation": "Availability Zones protect against datacenter-level power/cooling failures (99.99% SLA); Availability Sets protect only within one datacenter across fault/update domains (99.95% SLA).",
          "examTrap": "Putting two web VMs inside a single Availability Set when the requirement explicitly demands 99.99% uptime SLA."
        }
      ],
      "relatedDomain": "Deploy and manage Azure compute resources"
    }
  ],
  "interviewScenarios": [
    {
      "id": "az-104-sc-1",
      "question": "How do you allow a regional IT lead to manage password resets ONLY for members of the EMEA Sales team in Microsoft Entra ID?",
      "contextTags": [
        "AZ-104",
        "Manage Azure identities and governance"
      ],
      "keySignals": [
        "Assign Entra roles inside Administrative Units (AUs) to delegate ",
        "Azure RBAC permissions are additive and flow top-down from Manage"
      ],
      "detailedAnswer": "Create a Microsoft Entra ID Administrative Unit containing EMEA Sales users and assign the Password Administrator role scoped to that AU. Microsoft Entra ID roles govern directory identities (users, groups, MFA, SSPR, app registrations), while Azure RBAC custom/built-in roles govern Azure infrastructure scopes (Management Group → Subscription → Resource Group → Resource).",
      "commonMistake": "Assigning Subscription Contributor RBAC expecting an engineer to manage Microsoft Entra user password resets."
    },
    {
      "id": "az-104-sc-2",
      "question": "An owner of a subscription tries to delete a critical Storage Account inside a locked Resource Group and gets blocked. Why?",
      "contextTags": [
        "AZ-104",
        "Manage Azure identities and governance"
      ],
      "keySignals": [
        "Azure Policy `Deny`, `Append`, `Modify`, and `DeployIfNotExists` ",
        "Resource Locks override EVEN Subscription Owners—you must explici"
      ],
      "detailedAnswer": "A CanNotDelete (or ReadOnly) Resource Lock overrides all RBAC permissions, including Owner, until the lock itself is removed. Azure Policy guarantees resource compliance regardless of RBAC Contributor access, while Resource Locks (`CanNotDelete`, `ReadOnly`) protect critical infrastructure against accidental changes.",
      "commonMistake": "Relying on RBAC Contributor limits alone to stop engineers from accidentally deleting production Storage Accounts."
    },
    {
      "id": "az-104-sc-3",
      "question": "Security mandates disabling public network access to Blob Storage while letting VMs inside `VNet-Prod` read blobs over a private IP. What should you deploy?",
      "contextTags": [
        "AZ-104",
        "Implement and manage storage"
      ],
      "keySignals": [
        "Prefer User Delegation SAS (signed via Microsoft Entra ID credent",
        "Associate a Service SAS with a Stored Access Policy so admins can"
      ],
      "detailedAnswer": "An Azure Private Endpoint on the Storage Account linked to a Private DNS Zone. Securing Azure Storage replaces shared account keys with Entra ID RBAC, time-limited Shared Access Signatures (SAS), Stored Access Policies (revocable), and Azure Private Endpoints.",
      "commonMistake": "Issuing ad-hoc 1-year Service SAS URLs without a Stored Access Policy—impossible to revoke early without rotating account keys and breaking other apps."
    },
    {
      "id": "az-104-sc-4",
      "question": "A developer tries to download an audit report moved to Azure Blob Archive tier and receives a BlobArchived error. What is required?",
      "contextTags": [
        "AZ-104",
        "Implement and manage storage"
      ],
      "keySignals": [
        "Blob Lifecycle Management automatically moves aged blobs from Hot",
        "Azure File Sync caches hot SMB shares on local Windows servers wh"
      ],
      "detailedAnswer": "Rehydrate the blob back to the Hot or Cool tier before reading. Azure Storage services split between object Blobs (Hot/Cool/Cold/Archive lifecycle tiers) and managed SMB/NFS File Shares (Azure Files + Azure File Sync for hybrid Windows servers).",
      "commonMistake": "Moving actively queried compliance logs directly into Blob Archive expecting instant millisecond downloads without rehydration."
    },
    {
      "id": "az-104-sc-5",
      "question": "Which compute high-availability option provides a 99.99% VM uptime SLA by isolating instances across physically separate Azure datacenters?",
      "contextTags": [
        "AZ-104",
        "Deploy and manage Azure compute resources"
      ],
      "keySignals": [
        "Availability Zones protect against datacenter-level power/cooling",
        "Virtual Machine Scale Sets (Uniform or Flexible orchestration) sc"
      ],
      "detailedAnswer": "Deploying at least two VMs across separate Azure Availability Zones in the same region. Highly available Azure compute separates VMs across physically independent Availability Zones (99.99% SLA), autoscales via Virtual Machine Scale Sets (VMSS), and automates setup via Bicep & Extensions.",
      "commonMistake": "Putting two web VMs inside a single Availability Set when the requirement explicitly demands 99.99% uptime SLA."
    },
    {
      "id": "az-104-sc-6",
      "question": "A team runs an App Service on the Basic (`B1`) tier and wants staging Deployment Slots with instant production swap. What must they do first?",
      "contextTags": [
        "AZ-104",
        "Deploy and manage Azure compute resources"
      ],
      "keySignals": [
        "App Service Deployment Slots (available on Standard/Premium/Isola",
        "App Service custom TLS domains and VNet integration require Basic"
      ],
      "detailedAnswer": "Scale up the App Service Plan to at least the Standard (`S1`) or Premium tier. PaaS compute on Azure spans App Service (with zero-downtime staging slots), serverless Azure Container Instances (ACI), Container Apps, and full Kubernetes orchestration via AKS.",
      "commonMistake": "Trying to configure Deployment Slots or auto-scale rules on a Free (`F1`) or Basic (`B1`) App Service Plan."
    }
  ]
};
export default track;

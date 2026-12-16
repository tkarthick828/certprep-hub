export const guide = {
  "id": "az-104",
  "code": "AZ-104",
  "title": "Microsoft Certified: Azure Administrator Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "az104-01",
      "domain": "Manage Azure identities and governance",
      "title": "Microsoft Entra ID Roles vs. Azure RBAC & Scope Inheritance",
      "definition": "Microsoft Entra ID roles govern directory identities (users, groups, MFA, SSPR, app registrations), while Azure RBAC custom/built-in roles govern Azure infrastructure scopes (Management Group → Subscription → Resource Group → Resource).",
      "characteristics": [
        "Assign Entra roles inside Administrative Units (AUs) to delegate user/password administration for a single department without org-wide tenant access.",
        "Azure RBAC permissions are additive and flow top-down from Management Groups to child Resource Groups.",
        "Use Custom RBAC JSON (`Actions`, `NotActions`, `AssignableScopes`) when built-in Reader/Contributor/Owner roles are too broad."
      ],
      "examTip": "Directory password resets for one department = Microsoft Entra ID Administrative Unit. Infrastructure VM restart in one project = Azure RBAC on Resource Group.",
      "commonTrap": "Assigning Subscription Contributor RBAC expecting an engineer to manage Microsoft Entra user password resets.",
      "quickCheck": {
        "question": "How do you allow a regional IT lead to manage password resets ONLY for members of the EMEA Sales team in Microsoft Entra ID?",
        "answer": "Create a Microsoft Entra ID Administrative Unit containing EMEA Sales users and assign the Password Administrator role scoped to that AU."
      }
    },
    {
      "id": "az104-02",
      "domain": "Manage Azure identities and governance",
      "title": "Azure Policy Enforcement, Resource Locks & Cost Governance",
      "definition": "Azure Policy guarantees resource compliance regardless of RBAC Contributor access, while Resource Locks (`CanNotDelete`, `ReadOnly`) protect critical infrastructure against accidental changes.",
      "characteristics": [
        "Azure Policy `Deny`, `Append`, `Modify`, and `DeployIfNotExists` effects control allowed regions, VM SKUs, required tags, and diagnostic settings.",
        "Resource Locks override EVEN Subscription Owners—you must explicitly remove the lock before deleting or modifying locked resources.",
        "Combine Azure Budgets with Action Groups to alert or invoke Azure Automation/Functions when spend exceeds monthly thresholds."
      ],
      "examTip": "Remember: Locks block deletion even by Subscription Owners; Azure Policy stops non-compliant SKU/location deployments.",
      "commonTrap": "Relying on RBAC Contributor limits alone to stop engineers from accidentally deleting production Storage Accounts.",
      "quickCheck": {
        "question": "An owner of a subscription tries to delete a critical Storage Account inside a locked Resource Group and gets blocked. Why?",
        "answer": "A CanNotDelete (or ReadOnly) Resource Lock overrides all RBAC permissions, including Owner, until the lock itself is removed."
      }
    },
    {
      "id": "az104-03",
      "domain": "Implement and manage storage",
      "title": "Storage Security: Private Endpoints, SAS Tokens & Stored Access Policies",
      "definition": "Securing Azure Storage replaces shared account keys with Entra ID RBAC, time-limited Shared Access Signatures (SAS), Stored Access Policies (revocable), and Azure Private Endpoints.",
      "characteristics": [
        "Prefer User Delegation SAS (signed via Microsoft Entra ID credentials) over Account/Service SAS signed with shared storage account keys.",
        "Associate a Service SAS with a Stored Access Policy so admins can revoke or extend expiration dates immediately without rotating storage keys.",
        "Configure Azure Private Endpoint + Private DNS Zone (`privatelink.blob.core.windows.net`) whenever public network access must be completely disabled."
      ],
      "examTip": "Need revocable Blob SAS access? Stored Access Policy. Need zero public internet exposure? Private Endpoint. Need Entra-backed SAS? User Delegation SAS.",
      "commonTrap": "Issuing ad-hoc 1-year Service SAS URLs without a Stored Access Policy—impossible to revoke early without rotating account keys and breaking other apps.",
      "quickCheck": {
        "question": "Security mandates disabling public network access to Blob Storage while letting VMs inside `VNet-Prod` read blobs over a private IP. What should you deploy?",
        "answer": "An Azure Private Endpoint on the Storage Account linked to a Private DNS Zone."
      }
    },
    {
      "id": "az104-04",
      "domain": "Implement and manage storage",
      "title": "Azure Files, Blob Lifecycle Management & Storage Redundancy",
      "definition": "Azure Storage services split between object Blobs (Hot/Cool/Cold/Archive lifecycle tiers) and managed SMB/NFS File Shares (Azure Files + Azure File Sync for hybrid Windows servers).",
      "characteristics": [
        "Blob Lifecycle Management automatically moves aged blobs from Hot → Cool (30d min) → Cold (90d min) → Archive (180d min; requires rehydration before reading!).",
        "Azure File Sync caches hot SMB shares on local Windows servers while tiering cold files cleanly to Azure.",
        "Pick ZRS (3 AZs in 1 region, 12 9s), GRS (paired region failover), or GZRS/RA-GZRS (zone + geo redundancy + secondary reads)."
      ],
      "examTip": "Archive tier blobs CANNOT be read directly—they must be rehydrated first (Standard takes up to 15 hours; High priority under 1 hour).",
      "commonTrap": "Moving actively queried compliance logs directly into Blob Archive expecting instant millisecond downloads without rehydration.",
      "quickCheck": {
        "question": "A developer tries to download an audit report moved to Azure Blob Archive tier and receives a BlobArchived error. What is required?",
        "answer": "Rehydrate the blob back to the Hot or Cool tier before reading."
      }
    },
    {
      "id": "az104-05",
      "domain": "Deploy and manage Azure compute resources",
      "title": "Azure VMs: Availability Zones, VMSS & Encryption / Extensions",
      "definition": "Highly available Azure compute separates VMs across physically independent Availability Zones (99.99% SLA), autoscales via Virtual Machine Scale Sets (VMSS), and automates setup via Bicep & Extensions.",
      "characteristics": [
        "Availability Zones protect against datacenter-level power/cooling failures (99.99% SLA); Availability Sets protect only within one datacenter across fault/update domains (99.95% SLA).",
        "Virtual Machine Scale Sets (Uniform or Flexible orchestration) scale identical VM instances automatically based on CPU/queue metrics.",
        "Use Custom Script Extensions or `cloud-init` for bootstrap scripts and Bicep / ARM templates for repeatable resource deployments."
      ],
      "examTip": "99.99% VM SLA requires deploying >=2 VMs across Availability Zones—never Availability Sets.",
      "commonTrap": "Putting two web VMs inside a single Availability Set when the requirement explicitly demands 99.99% uptime SLA.",
      "quickCheck": {
        "question": "Which compute high-availability option provides a 99.99% VM uptime SLA by isolating instances across physically separate Azure datacenters?",
        "answer": "Deploying at least two VMs across separate Azure Availability Zones in the same region."
      }
    },
    {
      "id": "az104-06",
      "domain": "Deploy and manage Azure compute resources",
      "title": "Azure App Service Plans, Deployment Slots & Containers (ACI / Container Apps / AKS)",
      "definition": "PaaS compute on Azure spans App Service (with zero-downtime staging slots), serverless Azure Container Instances (ACI), Container Apps, and full Kubernetes orchestration via AKS.",
      "characteristics": [
        "App Service Deployment Slots (available on Standard/Premium/Isolated tiers) allow staging validation and instant zero-downtime swap + rollback to Production.",
        "App Service custom TLS domains and VNet integration require Basic/Standard+ SKUs (check Free/Shared limits!).",
        "Azure Container Instances = rapid single-pod serverless bursts; AKS = full multi-node Kubernetes control with VNet CNI & scaling."
      ],
      "examTip": "See \"zero-downtime web app release + instant rollback\" -> App Service Deployment Slots on Standard/Premium plan.",
      "commonTrap": "Trying to configure Deployment Slots or auto-scale rules on a Free (`F1`) or Basic (`B1`) App Service Plan.",
      "quickCheck": {
        "question": "A team runs an App Service on the Basic (`B1`) tier and wants staging Deployment Slots with instant production swap. What must they do first?",
        "answer": "Scale up the App Service Plan to at least the Standard (`S1`) or Premium tier."
      }
    },
    {
      "id": "az104-07",
      "domain": "Implement and manage virtual networking",
      "title": "VNet Subnets, NSGs, ASGs & Custom Routing (UDRs)",
      "definition": "Azure Virtual Networks isolate subnets while enforcing stateful L3/L4 traffic filtering through Network Security Groups (NSGs), logical Application Security Groups (ASGs), and User Defined Routes (UDRs).",
      "characteristics": [
        "NSG rules execute by ascending Priority number (`100` beats `200`, up to `4096`); inbound traffic is checked at subnet NSG first, then NIC NSG.",
        "Use Application Security Groups (ASGs) to reference VMs dynamically by role (`WebServers` -> `SqlServers`) instead of brittle IP lists.",
        "Assign User Defined Routes (UDRs with `NextHopType = VirtualAppliance` and IP forwarding enabled!) to force traffic through Azure Firewall / NVAs."
      ],
      "examTip": "Remember: Both Subnet NSG AND NIC NSG must allow traffic for a packet to reach an inbound VM!",
      "commonTrap": "Forgetting to enable **IP Forwarding** on a Linux NVA virtual machine NIC when routing UDR traffic through it.",
      "quickCheck": {
        "question": "A subnet NSG allows TCP 443 at priority 150, while a VM NIC NSG denies TCP 443 at priority 120. Will HTTPS traffic reach the VM?",
        "answer": "No. Inbound packets must be allowed by BOTH the subnet NSG and the NIC NSG independently."
      }
    },
    {
      "id": "az104-08",
      "domain": "Implement and manage virtual networking",
      "title": "VNet Peering, Azure Bastion & Load Balancer vs. Application Gateway",
      "definition": "Hybrid and multi-VNet traffic engineering uses non-transitive VNet Peering, browser-based RDP/SSH via Azure Bastion (zero public VM IPs), L4 Load Balancers, and L7 Application Gateways.",
      "characteristics": [
        "VNet Peering is NON-transitive (A<->B and B<->C does not allow A<->C) unless hub B uses Gateway Transit / NVA routing.",
        "Azure Bastion sits in dedicated `AzureBastionSubnet` (`>= /26`) providing TLS browser SSH/RDP without exposing public IPs on VMs.",
        "Standard Load Balancer (L4 TCP/UDP, closed by default until NSG allows!) vs Application Gateway (L7 path/host routing + WAF + TLS termination)."
      ],
      "examTip": "Standard Azure Load Balancer blocks all inbound traffic by default unless you attach an explicit Allow NSG rule on the backend pool subnet/NICs!",
      "commonTrap": "Assuming `AzureBastionSubnet` works with a tiny `/29` CIDR or upgrading from Basic to Standard Load Balancer without adding an NSG Allow rule.",
      "quickCheck": {
        "question": "Which subnet naming and minimum CIDR size are mandatory when deploying Azure Bastion into a Virtual Network?",
        "answer": "The subnet must be named exactly `AzureBastionSubnet` with a prefix size of `/26` or larger."
      }
    },
    {
      "id": "az104-09",
      "domain": "Monitor and maintain Azure resources",
      "title": "Azure Monitor, Log Analytics KQL, Action Groups & Network Watcher",
      "definition": "Operational observability centralizes metrics and guest logs into Log Analytics workspaces queried with KQL, triggers Action Group notifications/webhooks, and diagnoses packet drops via Network Watcher.",
      "characteristics": [
        "Metric Alerts evaluate near-real-time numeric time-series (<1 min); Log Search Alerts run KQL queries across diagnostic/VM logs.",
        "Action Groups define reusable targets (Email, SMS, Webhook, Logic App, Azure Function) attached across Alert Rules.",
        "Network Watcher IP Flow Verify checks NSG block reasons instantly; Next Hop & Connection Troubleshoot isolate asymmetric routing bugs."
      ],
      "examTip": "Need to immediately prove WHICH NSG rule is blocking port 1433 on VM-DB? Use Azure Network Watcher → IP Flow Verify.",
      "commonTrap": "Enabling Boot Diagnostics alone when trying to trace live packet filtering between two subnets (use Network Watcher IP Flow Verify / NSG Flow Logs).",
      "quickCheck": {
        "question": "An admin suspects an NSG rule is dropping packets between two VMs on port 8080. Which Network Watcher tool identifies the exact rule blocking traffic?",
        "answer": "IP Flow Verify (simulates a packet and names the exact security rule allowing or denying it)."
      }
    },
    {
      "id": "az104-10",
      "domain": "Monitor and maintain Azure resources",
      "title": "Azure Backup (MARS / Vault) vs. Azure Site Recovery (ASR)",
      "definition": "Azure separates point-in-time data recovery (Azure Backup in Recovery Services Vaults) from automated cross-region VM failover orchestration (Azure Site Recovery).",
      "characteristics": [
        "Azure Backup protects VMs, Azure Files, and SQL databases with soft-delete (14-day safety window) and immutable retention vaults.",
        "Use MARS agent for direct file/folder backups from on-premises Windows machines without deploying a full DPM/MABS server.",
        "Azure Site Recovery (ASR) replicates live VM disks across Azure regions with Recovery Plans for automated multi-tier region failover."
      ],
      "examTip": "Restore accidentally deleted files or DB point-in-time? Azure Backup. Automated regional DR failover in minutes? Azure Site Recovery.",
      "commonTrap": "Deploying Azure Site Recovery when the requirement only calls for retaining daily VM snapshots for 90 days in a vault.",
      "quickCheck": {
        "question": "A company needs automated orchestrated failover of 20 multi-tier VMs from East US to West US during a region outage with RPO < 15 minutes. Which service meets this?",
        "answer": "Azure Site Recovery (ASR) with Recovery Plans."
      }
    }
  ]
};
export default guide;

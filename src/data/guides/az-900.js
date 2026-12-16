export const guide = {
  "id": "az-900",
  "code": "AZ-900",
  "title": "Microsoft Certified: Azure Fundamentals",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "az-01",
      "domain": "Describe Azure architecture and services",
      "title": "Azure Governance Scope Hierarchy",
      "definition": "Azure organizes cloud resources in a four-level hierarchy where RBAC roles and Azure Policies inherit downward.",
      "characteristics": [
        "Exact order: Management Groups → Subscriptions → Resource Groups → Individual Resources.",
        "A resource belongs to only one Resource Group, but resources inside the same group can live in different Azure regions.",
        "Resource Locks (CanNotDelete or ReadOnly) block deletion/modification even for users with Owner RBAC permissions."
      ],
      "examTip": "Deleting a Resource Group deletes EVERY resource inside it simultaneously.",
      "quickCheck": {
        "question": "Can an Azure Resource Group in East US contain a Virtual Machine deployed in West Europe?",
        "answer": "Yes—Resource Groups store metadata in their home region but can contain resources from any region."
      },
      "commonTrap": "Assuming deleting a Resource Group leaves contained resources running (deleting an RG deletes everything inside)."
    },
    {
      "id": "az-02",
      "domain": "Describe Azure architecture and services",
      "title": "Availability Zones vs. Region Pairs",
      "definition": "Azure isolates physical infrastructure failures both inside a single region and across geographic regions.",
      "characteristics": [
        "Availability Zones are physically separate datacenters within an Azure region with independent power, cooling, and networking.",
        "Region Pairs link two regions at least 300 miles apart within the same geography for sequential updates and GRS storage replication.",
        "Deploying VMs across 2+ Availability Zones raises Azure SLA uptime to 99.99%."
      ],
      "examTip": "Availability Zones protect against datacenter failure; Region Pairs protect against regional natural disasters.",
      "quickCheck": {
        "question": "Which Azure resilience feature protects an application if an entire datacenter loses power within a single region?",
        "answer": "Availability Zones."
      },
      "commonTrap": "Placing single-datacenter Availability Sets as protection against an entire datacenter power/flood event."
    },
    {
      "id": "az-03",
      "domain": "Describe cloud concepts",
      "title": "CapEx vs. OpEx & Shared Responsibility Model",
      "definition": "Cloud migration shifts upfront Capital Expenditure (CapEx) to pay-as-you-go Operational Expenditure (OpEx) while splitting security duties.",
      "characteristics": [
        "Physical datacenter, host network, and hypervisor security are ALWAYS Microsoft’s responsibility.",
        "Customer data, accounts/identities, and endpoints are ALWAYS the customer’s responsibility.",
        "In IaaS (Azure VMs), the customer patches the guest OS; in PaaS (App Service) and SaaS (M365), Microsoft patches the OS."
      ],
      "examTip": "Under IaaS, OS patching is YOUR job; under PaaS/SaaS, OS patching is MICROSOFT’s job.",
      "quickCheck": {
        "question": "Who is responsible for patching the Windows Server OS on an Azure Virtual Machine (IaaS)?",
        "answer": "The customer."
      },
      "commonTrap": "Assuming Microsoft patches OS packages inside an IaaS Virtual Machine (OS patching is the customer’s job)."
    },
    {
      "id": "az-04",
      "domain": "Describe Azure management and governance",
      "title": "Azure Policy vs. Role-Based Access Control (RBAC)",
      "definition": "RBAC controls WHO can perform actions on resources, while Azure Policy enforces WHAT properties resources must comply with.",
      "characteristics": [
        "Use RBAC to grant a developer Contributor access to a specific Resource Group.",
        "Use Azure Policy to enforce allowed VM SKUs, require cost-center tags, or restrict deployments to approved regions.",
        "Non-compliant existing resources are flagged in the Azure Policy compliance dashboard and can be auto-remediated."
      ],
      "examTip": "Who can do what = RBAC; Which regions/SKUs/tags are allowed = Azure Policy.",
      "quickCheck": {
        "question": "How do you prevent even Subscription Owners from deploying expensive GPU VMs in unauthorized regions?",
        "answer": "Assign an Azure Policy restricting allowed VM SKUs and allowed locations."
      },
      "commonTrap": "Expecting RBAC roles to stop developers from provisioning forbidden GPU VM SKUs (Azure Policy handles governance)."
    },
    {
      "id": "az-05",
      "domain": "Describe Azure architecture and services",
      "title": "Microsoft Entra ID, MFA & Conditional Access",
      "definition": "Microsoft Entra ID (formerly Azure AD) is Azure’s cloud identity provider enforcing Zero Trust authentication.",
      "characteristics": [
        "Single Sign-On (SSO) lets users authenticate once to access Azure, Microsoft 365, and third-party SaaS apps.",
        "Multi-Factor Authentication (MFA) requires two or more verification factors (password + authenticator app/biometric).",
        "Conditional Access evaluates signals (user risk, device compliance, IP location) to allow, require MFA, or block sign-in."
      ],
      "examTip": "Conditional Access = \"If signing in from an unmanaged device or unfamiliar country, require MFA or block\".",
      "quickCheck": {
        "question": "Which Entra ID feature blocks sign-ins from non-compliant devices outside corporate IP ranges?",
        "answer": "Conditional Access."
      },
      "commonTrap": "Disabling MFA during off-site logins instead of enforcing Risk-Based Conditional Access policies."
    },
    {
      "id": "az-06",
      "domain": "Describe Azure management and governance",
      "title": "Azure Pricing Calculator vs. TCO Calculator",
      "definition": "Azure provides distinct cost-planning tools for estimating new cloud builds versus comparing on-premises migrations.",
      "characteristics": [
        "Azure Pricing Calculator estimates monthly OpEx for specific configured Azure services (VMs, Storage, Bandwidth).",
        "Total Cost of Ownership (TCO) Calculator compares existing on-premises datacenter costs (power, cooling, hardware, IT labor) against Azure.",
        "Azure Reservations (1 or 3 years) and Azure Hybrid Benefit (reusing Windows/SQL licenses) lower ongoing compute costs."
      ],
      "examTip": "Compare on-prem vs. Azure = TCO Calculator; Estimate cost of new Azure VMs = Pricing Calculator.",
      "quickCheck": {
        "question": "A CFO wants to see 5-year savings of shutting down an on-premises datacenter and moving to Azure. Which tool do you use?",
        "answer": "Azure Total Cost of Ownership (TCO) Calculator."
      },
      "commonTrap": "Using the Pricing Calculator to model existing on-premises datacenter electricity/hardware savings (use TCO Calculator)."
    },
    {
      "id": "az-07",
      "domain": "Describe Azure architecture and services",
      "title": "Azure Storage Redundancy (LRS, ZRS, GRS, GZRS)",
      "definition": "Azure Storage replicates data synchronously locally and optionally asynchronously to a paired secondary region.",
      "characteristics": [
        "LRS (Locally Redundant): 3 synchronous copies inside a single datacenter (lowest cost, no AZ protection).",
        "ZRS (Zone-Redundant): 3 synchronous copies across 3 Availability Zones in the primary region.",
        "GRS / GZRS: replicates to a paired region 300+ miles away; add RA-GRS for read access to the secondary region."
      ],
      "examTip": "Minimum durability in a single datacenter = LRS; survive full region outage = GRS or GZRS.",
      "quickCheck": {
        "question": "Which Azure Storage redundancy option keeps 3 synchronous copies across separate Availability Zones in one region?",
        "answer": "Zone-Redundant Storage (ZRS)."
      },
      "commonTrap": "Expecting standard GRS to allow live application reads from the secondary region prior to Microsoft/user failover."
    },
    {
      "id": "az-08",
      "domain": "Describe Azure management and governance",
      "title": "Azure Portal, CLI, PowerShell & ARM / Bicep",
      "definition": "Azure Resource Manager (ARM) is the unified deployment layer behind every portal click, CLI command, and IaC template.",
      "characteristics": [
        "Azure CLI (bash) and Azure PowerShell automate cross-platform administration tasks.",
        "ARM Templates (JSON) and Azure Bicep provide declarative Infrastructure as Code (IaC) for repeatable deployments.",
        "Azure Arc extends Azure governance, Policy, and Defender management to on-premises and multi-cloud servers."
      ],
      "examTip": "Manage on-premises or AWS servers from the Azure control plane = Azure Arc.",
      "quickCheck": {
        "question": "Which Azure service lets you apply Azure Policy and monitoring to Windows/Linux servers running in your on-premises datacenter?",
        "answer": "Azure Arc."
      },
      "commonTrap": "Writing manual Portal click checklists for repeatable multi-environment deployments instead of Bicep/ARM IaC."
    },
    {
      "id": "az-09",
      "domain": "Describe cloud concepts",
      "title": "Azure Networking Basics: VNet Peering, VPN Gateway & ExpressRoute",
      "definition": "Azure networking connects cloud workloads via Virtual Networks (VNets), private VNet Peering across regions, encrypted public-internet VPN Gateways, and private dedicated ExpressRoute circuits.",
      "characteristics": [
        "Azure ExpressRoute provides dedicated private fiber WAN connectivity between on-prem and Azure datacenters — never traverses public internet.",
        "Azure VPN Gateway sends encrypted IPsec/IKE traffic securely across the public internet at lower cost.",
        "Network Security Groups (NSGs) act as stateful L3/L4 port/IP allow/deny rules on subnets or VM NICs."
      ],
      "examTip": "See \"private dedicated connection NOT over public internet + predictable high SLA\" -> Azure ExpressRoute. See \"encrypted tunnel over internet\" -> VPN Gateway.",
      "commonTrap": "Confusing Azure ExpressRoute (private dedicated WAN link) with Site-to-Site VPN Gateway (encrypted public internet).",
      "quickCheck": {
        "question": "A bank requires a hybrid connection from its datacenter to Azure that guarantees strict bandwidth SLAs and NEVER traverses the public internet. Which service meets this?",
        "answer": "Azure ExpressRoute (private Layer 3 connectivity through a connectivity provider)."
      }
    },
    {
      "id": "az900-10",
      "domain": "Describe cloud concepts",
      "title": "Cloud Deployment Models (Public, Private, Hybrid, Multi-cloud)",
      "definition": "Cloud deployment models define where your data is stored and who controls the infrastructure, categorizing environments based on ownership and accessibility.",
      "characteristics": [
        "Public cloud is owned by a third-party provider and shared across multiple tenants",
        "Private cloud is exclusively used by a single business entity for maximum security and control",
        "Hybrid cloud connects public and private infrastructures to allow data and app sharing"
      ],
      "examTip": "If a scenario asks for a model that maintains an on-premises legacy system while utilizing cloud bursting, always choose Hybrid cloud.",
      "commonTrap": "Confusing private cloud with a traditional on-premises datacenter; a private cloud still incorporates cloud operating principles like self-service and virtualization.",
      "quickCheck": {
        "question": "Which deployment model involves utilizing cloud services from more than one public cloud provider?",
        "answer": "Multi-cloud"
      }
    }
  ]
};
export default guide;

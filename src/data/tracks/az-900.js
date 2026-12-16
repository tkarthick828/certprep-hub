export const track = {
  "id": "az-900",
  "slug": "az-900",
  "code": "AZ-900",
  "title": "Microsoft Certified: Azure Fundamentals",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "az-900-cli-1",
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
      "relatedDomain": "Describe Azure architecture and services"
    },
    {
      "id": "az-900-cli-2",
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
      "relatedDomain": "Describe Azure architecture and services"
    },
    {
      "id": "az-900-cli-3",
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
      "relatedDomain": "Describe cloud concepts"
    },
    {
      "id": "az-900-rule-1",
      "title": "Azure Governance Scope Hierarchy",
      "category": "Architecture Rule",
      "codeSnippet": "Azure organizes cloud resources in a four-level hierarchy where RBAC roles and Azure Policies inherit downward.",
      "tokens": [
        {
          "fragment": "Describe Azure architecture and services",
          "label": "Azure Governance Scope Hierarchy",
          "explanation": "Exact order: Management Groups → Subscriptions → Resource Groups → Individual Resources.",
          "examTrap": "Assuming deleting a Resource Group leaves contained resources running (deleting an RG deletes everything inside)."
        }
      ],
      "relatedDomain": "Describe Azure architecture and services"
    },
    {
      "id": "az-900-rule-2",
      "title": "Availability Zones vs. Region Pairs",
      "category": "Architecture Rule",
      "codeSnippet": "Azure isolates physical infrastructure failures both inside a single region and across geographic regions.",
      "tokens": [
        {
          "fragment": "Describe Azure architecture and services",
          "label": "Availability Zones vs. Region Pairs",
          "explanation": "Availability Zones are physically separate datacenters within an Azure region with independent power, cooling, and networking.",
          "examTrap": "Placing single-datacenter Availability Sets as protection against an entire datacenter power/flood event."
        }
      ],
      "relatedDomain": "Describe Azure architecture and services"
    },
    {
      "id": "az-900-rule-3",
      "title": "CapEx vs. OpEx & Shared Responsibility Model",
      "category": "Architecture Rule",
      "codeSnippet": "Cloud migration shifts upfront Capital Expenditure (CapEx) to pay-as-you-go Operational Expenditure (OpEx) while splitting security duties.",
      "tokens": [
        {
          "fragment": "Describe cloud concepts",
          "label": "CapEx vs. OpEx & Shared Responsibility Model",
          "explanation": "Physical datacenter, host network, and hypervisor security are ALWAYS Microsoft’s responsibility.",
          "examTrap": "Assuming Microsoft patches OS packages inside an IaaS Virtual Machine (OS patching is the customer’s job)."
        }
      ],
      "relatedDomain": "Describe cloud concepts"
    },
    {
      "id": "az-900-rule-4",
      "title": "Azure Policy vs. Role-Based Access Control (RBAC)",
      "category": "Architecture Rule",
      "codeSnippet": "RBAC controls WHO can perform actions on resources, while Azure Policy enforces WHAT properties resources must comply with.",
      "tokens": [
        {
          "fragment": "Describe Azure management and governance",
          "label": "Azure Policy vs. Role-Based Access Control (RBAC)",
          "explanation": "Use RBAC to grant a developer Contributor access to a specific Resource Group.",
          "examTrap": "Expecting RBAC roles to stop developers from provisioning forbidden GPU VM SKUs (Azure Policy handles governance)."
        }
      ],
      "relatedDomain": "Describe Azure management and governance"
    },
    {
      "id": "az-900-rule-5",
      "title": "Microsoft Entra ID, MFA & Conditional Access",
      "category": "Architecture Rule",
      "codeSnippet": "Microsoft Entra ID (formerly Azure AD) is Azure’s cloud identity provider enforcing Zero Trust authentication.",
      "tokens": [
        {
          "fragment": "Describe Azure architecture and services",
          "label": "Microsoft Entra ID, MFA & Conditional Access",
          "explanation": "Single Sign-On (SSO) lets users authenticate once to access Azure, Microsoft 365, and third-party SaaS apps.",
          "examTrap": "Disabling MFA during off-site logins instead of enforcing Risk-Based Conditional Access policies."
        }
      ],
      "relatedDomain": "Describe Azure architecture and services"
    }
  ],
  "interviewScenarios": [
    {
      "id": "az-900-sc-1",
      "question": "Can an Azure Resource Group in East US contain a Virtual Machine deployed in West Europe?",
      "contextTags": [
        "AZ-900",
        "Describe Azure architecture and services"
      ],
      "keySignals": [
        "Exact order: Management Groups → Subscriptions → Resource Groups ",
        "A resource belongs to only one Resource Group, but resources insi"
      ],
      "detailedAnswer": "Yes—Resource Groups store metadata in their home region but can contain resources from any region. Azure organizes cloud resources in a four-level hierarchy where RBAC roles and Azure Policies inherit downward.",
      "commonMistake": "Assuming deleting a Resource Group leaves contained resources running (deleting an RG deletes everything inside)."
    },
    {
      "id": "az-900-sc-2",
      "question": "Which Azure resilience feature protects an application if an entire datacenter loses power within a single region?",
      "contextTags": [
        "AZ-900",
        "Describe Azure architecture and services"
      ],
      "keySignals": [
        "Availability Zones are physically separate datacenters within an ",
        "Region Pairs link two regions at least 300 miles apart within the"
      ],
      "detailedAnswer": "Availability Zones. Azure isolates physical infrastructure failures both inside a single region and across geographic regions.",
      "commonMistake": "Placing single-datacenter Availability Sets as protection against an entire datacenter power/flood event."
    },
    {
      "id": "az-900-sc-3",
      "question": "Who is responsible for patching the Windows Server OS on an Azure Virtual Machine (IaaS)?",
      "contextTags": [
        "AZ-900",
        "Describe cloud concepts"
      ],
      "keySignals": [
        "Physical datacenter, host network, and hypervisor security are AL",
        "Customer data, accounts/identities, and endpoints are ALWAYS the "
      ],
      "detailedAnswer": "The customer. Cloud migration shifts upfront Capital Expenditure (CapEx) to pay-as-you-go Operational Expenditure (OpEx) while splitting security duties.",
      "commonMistake": "Assuming Microsoft patches OS packages inside an IaaS Virtual Machine (OS patching is the customer’s job)."
    },
    {
      "id": "az-900-sc-4",
      "question": "How do you prevent even Subscription Owners from deploying expensive GPU VMs in unauthorized regions?",
      "contextTags": [
        "AZ-900",
        "Describe Azure management and governance"
      ],
      "keySignals": [
        "Use RBAC to grant a developer Contributor access to a specific Re",
        "Use Azure Policy to enforce allowed VM SKUs, require cost-center "
      ],
      "detailedAnswer": "Assign an Azure Policy restricting allowed VM SKUs and allowed locations. RBAC controls WHO can perform actions on resources, while Azure Policy enforces WHAT properties resources must comply with.",
      "commonMistake": "Expecting RBAC roles to stop developers from provisioning forbidden GPU VM SKUs (Azure Policy handles governance)."
    },
    {
      "id": "az-900-sc-5",
      "question": "Which Entra ID feature blocks sign-ins from non-compliant devices outside corporate IP ranges?",
      "contextTags": [
        "AZ-900",
        "Describe Azure architecture and services"
      ],
      "keySignals": [
        "Single Sign-On (SSO) lets users authenticate once to access Azure",
        "Multi-Factor Authentication (MFA) requires two or more verificati"
      ],
      "detailedAnswer": "Conditional Access. Microsoft Entra ID (formerly Azure AD) is Azure’s cloud identity provider enforcing Zero Trust authentication.",
      "commonMistake": "Disabling MFA during off-site logins instead of enforcing Risk-Based Conditional Access policies."
    },
    {
      "id": "az-900-sc-6",
      "question": "A CFO wants to see 5-year savings of shutting down an on-premises datacenter and moving to Azure. Which tool do you use?",
      "contextTags": [
        "AZ-900",
        "Describe Azure management and governance"
      ],
      "keySignals": [
        "Azure Pricing Calculator estimates monthly OpEx for specific conf",
        "Total Cost of Ownership (TCO) Calculator compares existing on-pre"
      ],
      "detailedAnswer": "Azure Total Cost of Ownership (TCO) Calculator. Azure provides distinct cost-planning tools for estimating new cloud builds versus comparing on-premises migrations.",
      "commonMistake": "Using the Pricing Calculator to model existing on-premises datacenter electricity/hardware savings (use TCO Calculator)."
    }
  ]
};
export default track;

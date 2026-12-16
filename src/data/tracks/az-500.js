export const track = {
  "id": "az-500",
  "slug": "az-500",
  "code": "AZ-500",
  "title": "Microsoft Certified: Azure Security Engineer Associate",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "az-500-cli-1",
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
      "relatedDomain": "Manage Identity and Access"
    },
    {
      "id": "az-500-cli-2",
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
      "relatedDomain": "Secure Networking"
    },
    {
      "id": "az-500-cli-3",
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
      "relatedDomain": "Secure Networking"
    },
    {
      "id": "az-500-rule-1",
      "title": "Entra ID Conditional Access, PIM & Key Vault",
      "category": "Architecture Rule",
      "codeSnippet": "Azure security centers on Zero Trust: Entra ID Conditional Access evaluates user/device/location signals, PIM enforces just-in-time admin roles, and Key Vault secures keys, secrets, and certificates.",
      "tokens": [
        {
          "fragment": "Manage Identity and Access",
          "label": "Entra ID Conditional Access, PIM & Key Vault",
          "explanation": "Enable Soft Delete and Purge Protection on Azure Key Vault to prevent permanent secret/key loss.",
          "examTrap": "Confusing Defender for Cloud (CSPM/CWPP) with Microsoft Sentinel (SIEM/SOAR)."
        }
      ],
      "relatedDomain": "Manage Identity and Access"
    },
    {
      "id": "az-500-rule-2",
      "title": "Azure Firewall vs Network Security Groups",
      "category": "Architecture Rule",
      "codeSnippet": "Azure Firewall is a managed, stateful network security service that protects Azure Virtual Network resources, whereas Network Security Groups filter network traffic to and from Azure resources within a virtual network.",
      "tokens": [
        {
          "fragment": "Secure Networking",
          "label": "Azure Firewall vs Network Security Groups",
          "explanation": "Azure Firewall supports FQDN-based outbound network traffic filtering",
          "examTrap": "Assuming NSGs can inspect application-layer traffic or filter outbound traffic based on website domain names."
        }
      ],
      "relatedDomain": "Secure Networking"
    },
    {
      "id": "az-500-rule-3",
      "title": "Azure DDoS Protection Standard",
      "category": "Architecture Rule",
      "codeSnippet": "A managed network protection service tuned specifically to defend Azure resources against distributed denial of service attacks.",
      "tokens": [
        {
          "fragment": "Secure Networking",
          "label": "Azure DDoS Protection Standard",
          "explanation": "Provides always-on traffic monitoring and automatic mitigation",
          "examTrap": "Thinking Azure DDoS Standard must be manually triggered or configured with explicit thresholds for every backend virtual machine."
        }
      ],
      "relatedDomain": "Secure Networking"
    },
    {
      "id": "az-500-rule-4",
      "title": "Microsegmentation with Application Security Groups",
      "category": "Architecture Rule",
      "codeSnippet": "ASGs enable you to group network security policies logically by application structure, allowing you to reuse NSG rules without explicit IP addresses.",
      "tokens": [
        {
          "fragment": "Secure Networking",
          "label": "Microsegmentation with Application Security Groups",
          "explanation": "ASGs are referenced directly inside Network Security Group rules",
          "examTrap": "Creating individual NSG rules for every new backend database VM IP address instead of leveraging ASGs."
        }
      ],
      "relatedDomain": "Secure Networking"
    },
    {
      "id": "az-500-rule-5",
      "title": "Azure Disk Encryption and Confidential Computing",
      "category": "Architecture Rule",
      "codeSnippet": "Azure Disk Encryption secures OS and data disks using BitLocker for Windows and DM-Crypt for Linux, while Confidential Computing protects data in use.",
      "tokens": [
        {
          "fragment": "Secure Compute, Storage, and Databases",
          "label": "Azure Disk Encryption and Confidential Computing",
          "explanation": "Integrates with Azure Key Vault to safeguard disk encryption keys and secrets",
          "examTrap": "Confusing storage-at-rest encryption (SSE) with disk-level encryption (ADE) or memory encryption (Confidential VMs)."
        }
      ],
      "relatedDomain": "Secure Compute, Storage, and Databases"
    }
  ],
  "interviewScenarios": [
    {
      "id": "az-500-sc-1",
      "question": "Which Azure Key Vault setting prevents an administrator from permanently deleting a key before its retention period expires?",
      "contextTags": [
        "AZ-500",
        "Manage Identity and Access"
      ],
      "keySignals": [
        "Enable Soft Delete and Purge Protection on Azure Key Vault to pre",
        "Use Private Endpoints for Key Vault and Storage Accounts to elimi"
      ],
      "detailedAnswer": "Purge Protection (alongside Soft Delete). Azure security centers on Zero Trust: Entra ID Conditional Access evaluates user/device/location signals, PIM enforces just-in-time admin roles, and Key Vault secures keys, secrets, and certificates.",
      "commonMistake": "Confusing Defender for Cloud (CSPM/CWPP) with Microsoft Sentinel (SIEM/SOAR)."
    },
    {
      "id": "az-500-sc-2",
      "question": "Which service should you use to restrict outbound VM traffic to specific FQDNs like *.update.microsoft.com?",
      "contextTags": [
        "AZ-500",
        "Secure Networking"
      ],
      "keySignals": [
        "Azure Firewall supports FQDN-based outbound network traffic filte",
        "NSGs operate at layer 4 using IP addresses, ports, and protocols"
      ],
      "detailedAnswer": "Azure Firewall Azure Firewall is a managed, stateful network security service that protects Azure Virtual Network resources, whereas Network Security Groups filter network traffic to and from Azure resources within a virtual network.",
      "commonMistake": "Assuming NSGs can inspect application-layer traffic or filter outbound traffic based on website domain names."
    },
    {
      "id": "az-500-sc-3",
      "question": "Does Azure DDoS Protection Standard require manual activation of mitigation rules during an active attack?",
      "contextTags": [
        "AZ-500",
        "Secure Networking"
      ],
      "keySignals": [
        "Provides always-on traffic monitoring and automatic mitigation",
        "Integrated natively into Azure Virtual Networks and applied per V"
      ],
      "detailedAnswer": "No, mitigation is applied automatically based on traffic profiling. A managed network protection service tuned specifically to defend Azure resources against distributed denial of service attacks.",
      "commonMistake": "Thinking Azure DDoS Standard must be manually triggered or configured with explicit thresholds for every backend virtual machine."
    },
    {
      "id": "az-500-sc-4",
      "question": "What object allows you to group virtual machines together to apply unified NSG rules without managing explicit IP addresses?",
      "contextTags": [
        "AZ-500",
        "Secure Networking"
      ],
      "keySignals": [
        "ASGs are referenced directly inside Network Security Group rules",
        "VMs can be added to or removed from an ASG without modifying NSG "
      ],
      "detailedAnswer": "Application Security Group (ASG) ASGs enable you to group network security policies logically by application structure, allowing you to reuse NSG rules without explicit IP addresses.",
      "commonMistake": "Creating individual NSG rules for every new backend database VM IP address instead of leveraging ASGs."
    },
    {
      "id": "az-500-sc-5",
      "question": "Which technology protects data in use within the virtual machine memory from hypervisor-level inspection?",
      "contextTags": [
        "AZ-500",
        "Secure Compute, Storage, and Databases"
      ],
      "keySignals": [
        "Integrates with Azure Key Vault to safeguard disk encryption keys",
        "Confidential VMs use hardware-based Trusted Execution Environment"
      ],
      "detailedAnswer": "Azure Confidential Computing Azure Disk Encryption secures OS and data disks using BitLocker for Windows and DM-Crypt for Linux, while Confidential Computing protects data in use.",
      "commonMistake": "Confusing storage-at-rest encryption (SSE) with disk-level encryption (ADE) or memory encryption (Confidential VMs)."
    },
    {
      "id": "az-500-sc-6",
      "question": "What type of SAS token provides the highest security by tying permissions directly to an Azure AD user identity?",
      "contextTags": [
        "AZ-500",
        "Secure Compute, Storage, and Databases"
      ],
      "keySignals": [
        "Account-level public blob access can be completely disabled via c",
        "User Delegation SAS tokens are secured using Azure AD credentials"
      ],
      "detailedAnswer": "User Delegation SAS Azure Storage security involves disabling public access, enforcing HTTPS-only, and utilizing Managed Identities or RBAC alongside time-bound Shared Access Signatures.",
      "commonMistake": "Using account access keys in application code when managing service-to-service authentication."
    }
  ]
};
export default track;

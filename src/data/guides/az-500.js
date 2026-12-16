export const guide = {
  "id": "az-500",
  "code": "AZ-500",
  "title": "Microsoft Certified: Azure Security Engineer Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "az500-01",
      "domain": "Manage Identity and Access",
      "title": "Entra ID Conditional Access, PIM & Key Vault",
      "definition": "Azure security centers on Zero Trust: Entra ID Conditional Access evaluates user/device/location signals, PIM enforces just-in-time admin roles, and Key Vault secures keys, secrets, and certificates.",
      "characteristics": [
        "Enable Soft Delete and Purge Protection on Azure Key Vault to prevent permanent secret/key loss.",
        "Use Private Endpoints for Key Vault and Storage Accounts to eliminate public internet exposure.",
        "Microsoft Defender for Cloud provides CSPM (Secure Score) and workload protection; Microsoft Sentinel provides cloud-native SIEM/SOAR."
      ],
      "examTip": "Need to detect and respond to cross-resource security incidents with automated playbooks? Use Microsoft Sentinel.",
      "commonTrap": "Confusing Defender for Cloud (CSPM/CWPP) with Microsoft Sentinel (SIEM/SOAR).",
      "quickCheck": {
        "question": "Which Azure Key Vault setting prevents an administrator from permanently deleting a key before its retention period expires?",
        "answer": "Purge Protection (alongside Soft Delete)."
      }
    },
    {
      "id": "az500-02",
      "domain": "Secure Networking",
      "title": "Azure Firewall vs Network Security Groups",
      "definition": "Azure Firewall is a managed, stateful network security service that protects Azure Virtual Network resources, whereas Network Security Groups filter network traffic to and from Azure resources within a virtual network.",
      "characteristics": [
        "Azure Firewall supports FQDN-based outbound network traffic filtering",
        "NSGs operate at layer 4 using IP addresses, ports, and protocols",
        "Azure Firewall can be deployed in a Hub-and-Spoke architecture as a centralized firewall"
      ],
      "examTip": "When the question requires filtering traffic based on domain names (FQDN) or requires centralized logging across spokes, choose Azure Firewall over NSGs.",
      "commonTrap": "Assuming NSGs can inspect application-layer traffic or filter outbound traffic based on website domain names.",
      "quickCheck": {
        "question": "Which service should you use to restrict outbound VM traffic to specific FQDNs like *.update.microsoft.com?",
        "answer": "Azure Firewall"
      }
    },
    {
      "id": "az500-03",
      "domain": "Secure Networking",
      "title": "Azure DDoS Protection Standard",
      "definition": "A managed network protection service tuned specifically to defend Azure resources against distributed denial of service attacks.",
      "characteristics": [
        "Provides always-on traffic monitoring and automatic mitigation",
        "Integrated natively into Azure Virtual Networks and applied per VNet",
        "Generates mitigation reports, metrics, and flow logs for forensic analysis"
      ],
      "examTip": "DDoS IP Protection is for single public IPs, while DDoS Network Protection covers an entire VNet and offers cost protection during attacks.",
      "commonTrap": "Thinking Azure DDoS Standard must be manually triggered or configured with explicit thresholds for every backend virtual machine.",
      "quickCheck": {
        "question": "Does Azure DDoS Protection Standard require manual activation of mitigation rules during an active attack?",
        "answer": "No, mitigation is applied automatically based on traffic profiling."
      }
    },
    {
      "id": "az500-04",
      "domain": "Secure Networking",
      "title": "Microsegmentation with Application Security Groups",
      "definition": "ASGs enable you to group network security policies logically by application structure, allowing you to reuse NSG rules without explicit IP addresses.",
      "characteristics": [
        "ASGs are referenced directly inside Network Security Group rules",
        "VMs can be added to or removed from an ASG without modifying NSG rules",
        "Both source and destination can be defined using ASGs in a single rule"
      ],
      "examTip": "Use ASGs whenever the exam scenario asks to secure multi-tier applications (e.g., Web tier talking to DB tier) where VMs scale up and down frequently.",
      "commonTrap": "Creating individual NSG rules for every new backend database VM IP address instead of leveraging ASGs.",
      "quickCheck": {
        "question": "What object allows you to group virtual machines together to apply unified NSG rules without managing explicit IP addresses?",
        "answer": "Application Security Group (ASG)"
      }
    },
    {
      "id": "az500-05",
      "domain": "Secure Compute, Storage, and Databases",
      "title": "Azure Disk Encryption and Confidential Computing",
      "definition": "Azure Disk Encryption secures OS and data disks using BitLocker for Windows and DM-Crypt for Linux, while Confidential Computing protects data in use.",
      "characteristics": [
        "Integrates with Azure Key Vault to safeguard disk encryption keys and secrets",
        "Confidential VMs use hardware-based Trusted Execution Environments (TEEs)",
        "Supports encryption of both unmanaged and managed virtual machine disks"
      ],
      "examTip": "If the exam emphasizes protecting data while it is actively being processed by the CPU, select Confidential Computing / AMD SEV-SNP.",
      "commonTrap": "Confusing storage-at-rest encryption (SSE) with disk-level encryption (ADE) or memory encryption (Confidential VMs).",
      "quickCheck": {
        "question": "Which technology protects data in use within the virtual machine memory from hypervisor-level inspection?",
        "answer": "Azure Confidential Computing"
      }
    },
    {
      "id": "az500-06",
      "domain": "Secure Compute, Storage, and Databases",
      "title": "Storage Account Security and Shared Access Signatures",
      "definition": "Azure Storage security involves disabling public access, enforcing HTTPS-only, and utilizing Managed Identities or RBAC alongside time-bound Shared Access Signatures.",
      "characteristics": [
        "Account-level public blob access can be completely disabled via configuration",
        "User Delegation SAS tokens are secured using Azure AD credentials rather than storage account keys",
        "Storage Firewall restricts access based on specific virtual networks and IP address ranges"
      ],
      "examTip": "Always prefer Azure AD authentication and RBAC for storage access over Account Access Keys or stored access policies.",
      "commonTrap": "Using account access keys in application code when managing service-to-service authentication.",
      "quickCheck": {
        "question": "What type of SAS token provides the highest security by tying permissions directly to an Azure AD user identity?",
        "answer": "User Delegation SAS"
      }
    },
    {
      "id": "az500-07",
      "domain": "Secure Compute, Storage, and Databases",
      "title": "Azure SQL Database Security Features",
      "definition": "A comprehensive suite of features including Transparent Data Encryption (TDE), Dynamic Data Masking, and Advanced Threat Protection to secure databases.",
      "characteristics": [
        "Transparent Data Encryption protects data at rest in real time using Customer-Managed Keys (CMK)",
        "Advanced Threat Protection detects anomalous database activities like SQL injection",
        "Vulnerability Assessment scans databases for security misconfigurations"
      ],
      "examTip": "To hide sensitive user data (like credit card numbers) from non-privileged application users without altering backend tables, use Dynamic Data Masking.",
      "commonTrap": "Assuming Transparent Data Encryption protects data while it is in transit or during query execution.",
      "quickCheck": {
        "question": "Which Azure SQL feature automatically masks sensitive data in query result sets for non-admin users?",
        "answer": "Dynamic Data Masking"
      }
    },
    {
      "id": "az500-08",
      "domain": "Manage Security Operations",
      "title": "Microsoft Defender for Cloud Architecture",
      "definition": "A Cloud Workstation Protection Platform (CWPP) and Cloud Security Posture Management (CSPM) solution that strengthens cloud resource security.",
      "characteristics": [
        "Calculates an overall Secure Score based on applied security recommendations",
        "Enables automatic provisioning of the Microsoft Defender agent on new virtual machines",
        "Provides multi-cloud protection covering AWS and GCP environments"
      ],
      "examTip": "Remember that Defender for Cloud provides both posture management (hardening) and threat protection (alerts) across hybrid resources.",
      "commonTrap": "Confusing Microsoft Defender for Cloud recommendations (posture) with security alerts (active threats).",
      "quickCheck": {
        "question": "What metric in Microsoft Defender for Cloud measures your progress in implementing recommended security controls?",
        "answer": "Secure Score"
      }
    },
    {
      "id": "az500-09",
      "domain": "Manage Security Operations",
      "title": "Microsoft Sentinel Incident Response and Automation",
      "definition": "A cloud-native SIEM and SOAR solution that ingests security telemetry and orchestrates automated incident response using playbooks.",
      "characteristics": [
        "Playbooks are powered by Azure Logic Apps to execute automated remediation steps",
        "Analytics rules detect threats and automatically generate security incidents",
        "Fusion engine correlates disparate alerts using machine learning to reduce alert fatigue"
      ],
      "examTip": "When the exam asks how to automatically remediate an isolated compromised VM, look for Microsoft Sentinel Playbooks using Logic Apps.",
      "commonTrap": "Thinking Sentinel data connectors are used for active packet inspection instead of log ingestion and normalization.",
      "quickCheck": {
        "question": "Which Azure service executes automated remediation workflows triggered by Microsoft Sentinel security alerts?",
        "answer": "Azure Logic Apps (via Sentinel Playbooks)"
      }
    },
    {
      "id": "az500-10",
      "domain": "Manage Security Operations",
      "title": "Just-In-Time VM Access",
      "definition": "A Defender for Cloud feature that locks down inbound traffic to Azure VMs, reducing exposure to brute-force attacks by granting temporary access.",
      "characteristics": [
        "Temporarily opens Network Security Group rules upon authorized user request",
        "Access is automatically revoked after a configurable expiration time window",
        "Requires appropriate Azure RBAC permissions to request access"
      ],
      "examTip": "If an exam question asks how to eliminate permanent open management ports (like RDP 3389 or SSH 22) on VMs, select Just-In-Time (JIT) VM access.",
      "commonTrap": "Configuring static inbound NSG rules for administrative access instead of implementing JIT access.",
      "quickCheck": {
        "question": "How does JIT VM access protect management ports on Azure virtual machines?",
        "answer": "By keeping management ports closed in NSGs and only opening them temporarily upon approved request."
      }
    }
  ]
};
export default guide;

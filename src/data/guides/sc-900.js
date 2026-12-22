export const guide = {
  "id": "sc-900",
  "code": "SC-900",
  "title": "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "sc-900-t-1",
      "domain": "Describe the concepts of security, compliance, and identity",
      "title": "Describe the concepts of security, compliance, and identity Core Patterns",
      "definition": "Describe the concepts of security, compliance, and identity accounts for 15% of the SC-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe the concepts of security, compliance, and identity.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Describe the concepts of security, compliance, and identity."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe the concepts of security, compliance, and identity (15% weight).",
      "quickCheck": {
        "question": "How should SC-900 workloads enforce least-privilege access in Describe the concepts of security, compliance, and identity?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-900-t-2",
      "domain": "Describe the capabilities of Microsoft Entra",
      "title": "Describe the capabilities of Microsoft Entra Core Patterns",
      "definition": "Describe the capabilities of Microsoft Entra accounts for 25% of the SC-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe the capabilities of Microsoft Entra.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Describe the capabilities of Microsoft Entra."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe the capabilities of Microsoft Entra (25% weight).",
      "quickCheck": {
        "question": "How should SC-900 workloads enforce least-privilege access in Describe the capabilities of Microsoft Entra?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-900-t-3",
      "domain": "Describe the capabilities of Microsoft security solutions",
      "title": "Describe the capabilities of Microsoft security solutions Core Patterns",
      "definition": "Describe the capabilities of Microsoft security solutions accounts for 35% of the SC-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe the capabilities of Microsoft security solutions.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Describe the capabilities of Microsoft security solutions."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe the capabilities of Microsoft security solutions (35% weight).",
      "quickCheck": {
        "question": "How should SC-900 workloads enforce least-privilege access in Describe the capabilities of Microsoft security solutions?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-900-t-4",
      "domain": "Describe the capabilities of Microsoft compliance solutions",
      "title": "Describe the capabilities of Microsoft compliance solutions Core Patterns",
      "definition": "Describe the capabilities of Microsoft compliance solutions accounts for 25% of the SC-900 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Describe the capabilities of Microsoft compliance solutions.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Describe the capabilities of Microsoft compliance solutions."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Describe the capabilities of Microsoft compliance solutions (25% weight).",
      "quickCheck": {
        "question": "How should SC-900 workloads enforce least-privilege access in Describe the capabilities of Microsoft compliance solutions?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-900-t-5",
      "domain": "Describe the concepts of security, compliance, and identity",
      "title": "During a routine security audit, investigators discover that an…",
      "definition": "Privileged Identity Management (PIM) provides time-based and approval-based activation of privileged roles to mitigate the risks of standing administrative access.",
      "characteristics": [
        "Best Practice: Privileged identity management enables time-bound activation of administrative roles with approval.",
        "Why distractors fail: MFA adds authentication factors but does not govern temporary administrative role activation.",
        "Why distractors fail: Conditional access controls session conditions but does not provide time-bound role elevation."
      ],
      "examTip": "Privileged identity management enables time-bound activation of administrative roles with approval.",
      "quickCheck": {
        "question": "During a routine security audit, investigators discover that an administrator account with global privileges was compromised due to a phishing attack. The security team wants to ensure that elevated permissions are never granted permanently, but instead require approval and expire automatically after a specified timeframe. Which feature should be implemented?",
        "answer": "Privileged identity management enables time-bound activation of administrative roles with approval."
      },
      "commonTrap": "MFA adds authentication factors but does not govern temporary administrative role activation."
    },
    {
      "id": "sc-900-t-6",
      "domain": "Describe the capabilities of Microsoft Entra",
      "title": "Your security team needs to implement a solution in…",
      "definition": "Configuring guest user access restrictions directly limits what external users can see within the directory, satisfying privacy goals. This native setting restricts guests from viewing group memberships and other users' details.",
      "characteristics": [
        "Best Practice: Configure guest user access restrictions to limit guest visibility to properties and memberships of directory objects.",
        "Why distractors fail: Inbound trust configurations manage authentication and federation trust, not internal directory object visibility.",
        "Why distractors fail: Conditional Access targets authentication and access sessions, not fine-grained directory enumeration permissions."
      ],
      "examTip": "Configure guest user access restrictions to limit guest visibility to properties and memberships of directory objects.",
      "quickCheck": {
        "question": "Your security team needs to implement a solution in Microsoft Entra ID to restrict external guest users from discovering internal corporate group memberships and directory structures. Which specific feature must you configure within the Microsoft Entra external collaboration settings to enforce this visibility restriction?",
        "answer": "Configure guest user access restrictions to limit guest visibility to properties and memberships of directory objects."
      },
      "commonTrap": "Inbound trust configurations manage authentication and federation trust, not internal directory object visibility."
    },
    {
      "id": "sc-900-t-7",
      "domain": "Describe the capabilities of Microsoft security solutions",
      "title": "A retail enterprise is facing numerous automated credential-stuffing attacks…",
      "definition": "Azure Web Application Firewall provides centralized protection of web applications from common exploits, vulnerabilities, and bot traffic. It secures web services deployed on Azure application gateways or content delivery networks.",
      "characteristics": [
        "Best Practice: Azure Web Application Firewall, which protects web applications and APIs from common web exploits and bots.",
        "Why distractors fail: Defender for Endpoint protects physical and virtual workstations rather than securing web applications and API gateways.",
        "Why distractors fail: Microsoft Sentinel aggregates log data for SIEM investigations instead of acting as an inline web application firewall."
      ],
      "examTip": "Azure Web Application Firewall, which protects web applications and APIs from common web exploits and bots.",
      "quickCheck": {
        "question": "A retail enterprise is facing numerous automated credential-stuffing attacks against customer-facing and employee web portals. The security team needs a service that can analyze traffic patterns, challenge suspicious requests, and protect web applications and APIs from common exploits and bot attacks. Which Microsoft security solution provides this application-layer protection?",
        "answer": "Azure Web Application Firewall, which protects web applications and APIs from common web exploits and bots."
      },
      "commonTrap": "Defender for Endpoint protects physical and virtual workstations rather than securing web applications and API gateways."
    },
    {
      "id": "sc-900-t-8",
      "domain": "Describe the capabilities of Microsoft security solutions",
      "title": "A financial services firm needs to protect its relational…",
      "definition": "Advanced Threat Protection for Azure SQL Database detects anomalous database activities, potential vulnerabilities, and SQL injection attacks in real time. This directly satisfies the requirement for database-specific threat detection.",
      "characteristics": [
        "Best Practice: Advanced Threat Protection for Azure SQL Database to detect anomalous activities.",
        "Why distractors fail: Azure Firewall filters network traffic at the perimeter but does not inspect internal database query semantics.",
        "Why distractors fail: Azure Key Vault manages encryption keys for data at rest rather than performing real-time database threat detection."
      ],
      "examTip": "Advanced Threat Protection for Azure SQL Database to detect anomalous activities.",
      "quickCheck": {
        "question": "A financial services firm needs to protect its relational databases hosted on Azure SQL Database against SQL injection attacks, anomalous data access patterns, and potential data exfiltration attempts. Which security feature should the database administrator enable to provide real-time threat detection alerts directly within the database management plane?",
        "answer": "Advanced Threat Protection for Azure SQL Database to detect anomalous activities."
      },
      "commonTrap": "Azure Firewall filters network traffic at the perimeter but does not inspect internal database query semantics."
    },
    {
      "id": "sc-900-t-9",
      "domain": "Describe the capabilities of Microsoft security solutions",
      "title": "An enterprise organization wants to eliminate the maintenance overhead…",
      "definition": "Microsoft Entra passwordless authentication enables users to sign in using secure, phishing-resistant methods such as FIDO2 security keys, Windows Hello for Business, and authenticator app passkeys, eliminating password risks.",
      "characteristics": [
        "Best Practice: Microsoft Entra passwordless authentication utilizes FIDO2 security keys and passkeys to eliminate vulnerable passwords.",
        "Why distractors fail: Defender for Cloud Apps is designed for cloud access security broker functions rather than user authentication methods.",
        "Why distractors fail: Purview Compliance Manager manages regulatory data frameworks instead of handling user sign-in credential types."
      ],
      "examTip": "Microsoft Entra passwordless authentication utilizes FIDO2 security keys and passkeys to eliminate vulnerable passwords.",
      "quickCheck": {
        "question": "An enterprise organization wants to eliminate the maintenance overhead of managing passwords for cloud applications while significantly reducing credential-based attacks through phishing-resistant authentication methods. Which Microsoft Entra capability should be enabled?",
        "answer": "Microsoft Entra passwordless authentication utilizes FIDO2 security keys and passkeys to eliminate vulnerable passwords."
      },
      "commonTrap": "Defender for Cloud Apps is designed for cloud access security broker functions rather than user authentication methods."
    },
    {
      "id": "sc-900-t-10",
      "domain": "Describe the capabilities of Microsoft compliance solutions",
      "title": "Your human resources department needs to ensure that employee…",
      "definition": "Microsoft Purview auto-labeling policies scan SharePoint libraries and apply sensitivity labels automatically based on content patterns, fulfilling the requirement for automated classification. This removes the reliance on manual employee labeling.",
      "characteristics": [
        "Best Practice: Configure Microsoft Purview auto-labeling policies to scan SharePoint document libraries and apply sensitivity labels based on sensitive content.",
        "Why distractors fail: Compliance Manager evaluates regulatory frameworks and scores, but it does not scan repositories to apply classification labels to files.",
        "Why distractors fail: eDiscovery holds preserve data against deletion for litigation, but they do not apply sensitivity classification or metadata labels to documents."
      ],
      "examTip": "Configure Microsoft Purview auto-labeling policies to scan SharePoint document libraries and apply sensitivity labels based on sensitive content.",
      "quickCheck": {
        "question": "Your human resources department needs to ensure that employee performance reviews and compensation documents stored in SharePoint are automatically identified and classified as highly confidential. The classification mechanism must function without relying on employees to manually select labels, applying protection based on content patterns. Which Microsoft Purview capability should you implement?",
        "answer": "Configure Microsoft Purview auto-labeling policies to scan SharePoint document libraries and apply sensitivity labels based on sensitive content."
      },
      "commonTrap": "Compliance Manager evaluates regulatory frameworks and scores, but it does not scan repositories to apply classification labels to files."
    }
  ]
};
export default guide;

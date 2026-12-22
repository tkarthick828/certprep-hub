export const guide = {
  "id": "sc-300",
  "code": "SC-300",
  "title": "Microsoft Certified: Identity and Access Administrator Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "sc-300-t-1",
      "domain": "Implement identities in Microsoft Entra ID",
      "title": "Implement identities in Microsoft Entra ID Core Patterns",
      "definition": "Implement identities in Microsoft Entra ID accounts for 25% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement identities in Microsoft Entra ID.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Implement identities in Microsoft Entra ID."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement identities in Microsoft Entra ID (25% weight).",
      "quickCheck": {
        "question": "How should SC-300 workloads enforce least-privilege access in Implement identities in Microsoft Entra ID?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-300-t-2",
      "domain": "Implement authentication and access management",
      "title": "Implement authentication and access management Core Patterns",
      "definition": "Implement authentication and access management accounts for 30% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement authentication and access management.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Implement authentication and access management."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement authentication and access management (30% weight).",
      "quickCheck": {
        "question": "How should SC-300 workloads enforce least-privilege access in Implement authentication and access management?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-300-t-3",
      "domain": "Implement access management for applications",
      "title": "Implement access management for applications Core Patterns",
      "definition": "Implement access management for applications accounts for 20% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement access management for applications.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Implement access management for applications."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement access management for applications (20% weight).",
      "quickCheck": {
        "question": "How should SC-300 workloads enforce least-privilege access in Implement access management for applications?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-300-t-4",
      "domain": "Plan and implement identity governance in Microsoft Entra",
      "title": "Plan and implement identity governance in Microsoft Entra Core Patterns",
      "definition": "Plan and implement identity governance in Microsoft Entra accounts for 25% of the SC-300 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Plan and implement identity governance in Microsoft Entra.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Plan and implement identity governance in Microsoft Entra."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Plan and implement identity governance in Microsoft Entra (25% weight).",
      "quickCheck": {
        "question": "How should SC-300 workloads enforce least-privilege access in Plan and implement identity governance in Microsoft Entra?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "sc-300-t-5",
      "domain": "Implement identities in Microsoft Entra ID",
      "title": "You manage a large-scale Microsoft Entra ID environment with…",
      "definition": "Implementing exponential backoff is the standard design pattern for handling API throttling in Microsoft Entra ID. This approach gracefully manages traffic spikes and ensures compliance with service limits without requiring external infrastructure modifications.",
      "characteristics": [
        "Best Practice: Implement exponential backoff logic within your automation scripts to handle 429 status codes and retry requests at appropriate intervals.",
        "Why distractors fail: Switching to the PowerShell SDK does not fundamentally change the underlying API rate limits or throttling behavior.",
        "Why distractors fail: Microsoft does not offer manual throughput increases for standard tenant API limits via support tickets."
      ],
      "examTip": "Implement exponential backoff logic within your automation scripts to handle 429 status codes and retry requests at appropriate intervals.",
      "quickCheck": {
        "question": "You manage a large-scale Microsoft Entra ID environment with 150,000 users. Your automation scripts for group membership updates are frequently hitting API throttling limits, causing intermittent synchronization failures during peak provisioning windows. You need to implement a solution that maintains service reliability while minimizing API call volume during high-concurrency periods without upgrading your existing tenant subscription levels or deploying additional complex infrastructure components.",
        "answer": "Implement exponential backoff logic within your automation scripts to handle 429 status codes and retry requests at appropriate intervals."
      },
      "commonTrap": "Switching to the PowerShell SDK does not fundamentally change the underlying API rate limits or throttling behavior."
    },
    {
      "id": "sc-300-t-6",
      "domain": "Implement authentication and access management",
      "title": "An administrator needs to implement passwordless authentication across an…",
      "definition": "FIDO2 security keys provide strong passwordless authentication using public-key cryptography bound to physical hardware, preventing phishing and credential replay. Configuring them via the authentication methods policy enables this securely.",
      "characteristics": [
        "Best Practice: Deploy FIDO2 security keys and configure the Microsoft Entra ID authentication methods policy to allow their usage for secure sign-in.",
        "Why distractors fail: SMS-based authentication is vulnerable to interception, SIM swapping, and phishing attacks, failing modern passwordless security mandates.",
        "Why distractors fail: Voice call verification is similarly susceptible to telephony-based social engineering attacks and does not utilize public-key cryptography."
      ],
      "examTip": "Deploy FIDO2 security keys and configure the Microsoft Entra ID authentication methods policy to allow their usage for secure sign-in.",
      "quickCheck": {
        "question": "An administrator needs to implement passwordless authentication across an organization using Microsoft Entra ID. Security mandates that the chosen method must rely on public-key cryptography bound to a specific physical hardware device, preventing credential replay attacks entirely.",
        "answer": "Deploy FIDO2 security keys and configure the Microsoft Entra ID authentication methods policy to allow their usage for secure sign-in."
      },
      "commonTrap": "SMS-based authentication is vulnerable to interception, SIM swapping, and phishing attacks, failing modern passwordless security mandates."
    },
    {
      "id": "sc-300-t-7",
      "domain": "Implement authentication and access management",
      "title": "Your organization uses a CI/CD pipeline in GitHub Actions…",
      "definition": "The Application Developer role provides the exact permissions needed for a service principal to register and modify applications without granting broader directory-wide administrative rights. This adheres to the principle of least privilege by scoping the identity to only the tasks required for CI/CD operations.",
      "characteristics": [
        "Best Practice: Assign the Application Developer role to the service principal, which allows for managing application registrations and properties.",
        "Why distractors fail: Cloud Application Administrator is overly permissive for a pipeline as it includes capabilities for managing all tenant application objects.",
        "Why distractors fail: Privileged Role Administrator is excessive and dangerous, as it allows the service principal to modify privileged roles, violating security policies."
      ],
      "examTip": "Assign the Application Developer role to the service principal, which allows for managing application registrations and properties.",
      "quickCheck": {
        "question": "Your organization uses a CI/CD pipeline in GitHub Actions to deploy Microsoft Entra enterprise applications. You need to ensure that the deployment service principal has the minimum necessary permissions to create and configure Service Principals and App Registrations in the production tenant. You must avoid using Global Administrator or Application Administrator roles for the pipeline identity to adhere to the principle of least privilege while ensuring successful automated deployments across environments.",
        "answer": "Assign the Application Developer role to the service principal, which allows for managing application registrations and properties."
      },
      "commonTrap": "Cloud Application Administrator is overly permissive for a pipeline as it includes capabilities for managing all tenant application objects."
    },
    {
      "id": "sc-300-t-8",
      "domain": "Implement access management for applications",
      "title": "An enterprise web application registered in Microsoft Entra ID…",
      "definition": "The aud claim in access tokens typically matches the application ID URI when API permissions are requested, whereas ID tokens use the client ID. Updating the application identifier URIs aligns expectations between token issuer and validator.",
      "characteristics": [
        "Best Practice: Update the application registration identifier URIs and application manifest to correctly align the expected audience value.",
        "Why distractors fail: Re-registering as multi-tenant changes tenancy scope but does not inherently alter the standard audience claim rules.",
        "Why distractors fail: Claims mapping policies cannot arbitrarily rewrite core security tokens' audience claims without violating protocol specs."
      ],
      "examTip": "Update the application registration identifier URIs and application manifest to correctly align the expected audience value.",
      "quickCheck": {
        "question": "An enterprise web application registered in Microsoft Entra ID uses OpenID Connect and requires strict audience validation. During testing, tokens issued by the identity provider are being rejected by the application because the aud claim contains the application ID URI instead of the application client ID. How should you resolve this audience mismatch?",
        "answer": "Update the application registration identifier URIs and application manifest to correctly align the expected audience value."
      },
      "commonTrap": "Re-registering as multi-tenant changes tenancy scope but does not inherently alter the standard audience claim rules."
    },
    {
      "id": "sc-300-t-9",
      "domain": "Implement access management for applications",
      "title": "An automated provisioning service fails to synchronize user attributes…",
      "definition": "Editing the provisioning attribute mapping schema with custom expressions allows administrators to transform or combine existing attributes to satisfy target requirements. This resolves synchronization errors without modifying base directory objects.",
      "characteristics": [
        "Best Practice: Edit the provisioning attribute mapping schema to add an expression mapping that populates the target attribute correctly.",
        "Why distractors fail: Extending the base directory schema is unnecessary when existing attributes can be transformed using standard provisioning expressions.",
        "Why distractors fail: Claims mapping policies affect runtime authentication tokens, whereas user provisioning handles SCIM synchronization cycles independently."
      ],
      "examTip": "Edit the provisioning attribute mapping schema to add an expression mapping that populates the target attribute correctly.",
      "quickCheck": {
        "question": "An automated provisioning service fails to synchronize user attributes from Microsoft Entra ID to a third-party SaaS application. Reviewing the provisioning logs reveals an error indicating that a mandatory target attribute is missing from the source schema mapping. You need to resolve this mapping error without altering the underlying user objects in the directory.",
        "answer": "Edit the provisioning attribute mapping schema to add an expression mapping that populates the target attribute correctly."
      },
      "commonTrap": "Extending the base directory schema is unnecessary when existing attributes can be transformed using standard provisioning expressions."
    },
    {
      "id": "sc-300-t-10",
      "domain": "Plan and implement identity governance in Microsoft Entra",
      "title": "An identity administrator configures Microsoft Entra Privileged Identity Management…",
      "definition": "PIM role settings allow administrators to enforce the requirement for justification and incident/ticket numbers during role activation directly within the role's configuration rules.",
      "characteristics": [
        "Best Practice: Configure the ticket requirement settings within the specific PIM role assignment configuration and activation rules.",
        "Why distractors fail: Enterprise application properties govern SSO and provisioning, not PIM role activation validation workflows.",
        "Why distractors fail: Global tenant properties do not host ITSM webhook configurations for PIM role activation requirements."
      ],
      "examTip": "Configure the ticket requirement settings within the specific PIM role assignment configuration and activation rules.",
      "quickCheck": {
        "question": "An identity administrator configures Microsoft Entra Privileged Identity Management (PIM) for Azure resources. A project lead needs to activate the Owner role on a subscription for a scheduled maintenance window. When the project lead attempts activation, PIM requires ticket details from an external ticketing system. Where do you configure this integration?",
        "answer": "Configure the ticket requirement settings within the specific PIM role assignment configuration and activation rules."
      },
      "commonTrap": "Enterprise application properties govern SSO and provisioning, not PIM role activation validation workflows."
    }
  ]
};
export default guide;

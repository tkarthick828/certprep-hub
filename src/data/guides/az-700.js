export const guide = {
  "id": "az-700",
  "code": "AZ-700",
  "title": "Microsoft Certified: Azure Network Engineer Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "az-700-t-1",
      "domain": "Design and implement core networking infrastructure",
      "title": "Design and implement core networking infrastructure Core Patterns",
      "definition": "Design and implement core networking infrastructure accounts for 25% of the AZ-700 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Design and implement core networking infrastructure.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Design and implement core networking infrastructure."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Design and implement core networking infrastructure (25% weight).",
      "quickCheck": {
        "question": "How should AZ-700 workloads enforce least-privilege access in Design and implement core networking infrastructure?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "az-700-t-2",
      "domain": "Design, implement, and manage connectivity services",
      "title": "Design, implement, and manage connectivity services Core Patterns",
      "definition": "Design, implement, and manage connectivity services accounts for 25% of the AZ-700 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Design, implement, and manage connectivity services.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Design, implement, and manage connectivity services."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Design, implement, and manage connectivity services (25% weight).",
      "quickCheck": {
        "question": "How should AZ-700 workloads enforce least-privilege access in Design, implement, and manage connectivity services?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "az-700-t-3",
      "domain": "Design and implement application delivery services",
      "title": "Design and implement application delivery services Core Patterns",
      "definition": "Design and implement application delivery services accounts for 20% of the AZ-700 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Design and implement application delivery services.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Design and implement application delivery services."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Design and implement application delivery services (20% weight).",
      "quickCheck": {
        "question": "How should AZ-700 workloads enforce least-privilege access in Design and implement application delivery services?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "az-700-t-4",
      "domain": "Design and implement private access to Azure services",
      "title": "Design and implement private access to Azure services Core Patterns",
      "definition": "Design and implement private access to Azure services accounts for 15% of the AZ-700 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Design and implement private access to Azure services.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Design and implement private access to Azure services."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Design and implement private access to Azure services (15% weight).",
      "quickCheck": {
        "question": "How should AZ-700 workloads enforce least-privilege access in Design and implement private access to Azure services?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "az-700-t-5",
      "domain": "Secure network connectivity to Azure resources",
      "title": "Secure network connectivity to Azure resources Core Patterns",
      "definition": "Secure network connectivity to Azure resources accounts for 15% of the AZ-700 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Secure network connectivity to Azure resources.",
        "Use Azure Monitor and Defender/Sentinel telemetry for Secure network connectivity to Azure resources."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Secure network connectivity to Azure resources (15% weight).",
      "quickCheck": {
        "question": "How should AZ-700 workloads enforce least-privilege access in Secure network connectivity to Azure resources?",
        "answer": "Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC."
      },
      "commonTrap": "Over-provisioning subscription-level Owner/Contributor roles."
    },
    {
      "id": "az-700-t-6",
      "domain": "Design and implement core networking infrastructure",
      "title": "You manage a hub-and-spoke Azure network where spoke virtual…",
      "definition": "The 'az network nic show-effective-route-table' command retrieves the complete effective route table applied to a network interface. This displays all active system, user-defined, and BGP routes for diagnostic evaluation.",
      "characteristics": [
        "Best Practice: az network nic show-effective-route-table --name <nic-name> --resource-group <rg-name>",
        "Why distractors fail: Listing route tables only shows the static route table resource definitions, not the effective routes evaluated on NICs.",
        "Why distractors fail: Listing firewall policy rule collection groups provides firewall configuration details, not virtual machine routing tables."
      ],
      "examTip": "az network nic show-effective-route-table --name <nic-name> --resource-group <rg-name>",
      "quickCheck": {
        "question": "You manage a hub-and-spoke Azure network where spoke virtual networks are provisioned using Azure DevOps pipelines. A recent pipeline update deployed a spoke route table that omitted the default route pointing to the hub firewall, resulting in asymmetric routing for outbound internet traffic. Which Azure CLI command should you run from a pipeline diagnostic task to inspect the effective routes on a test VM interface?",
        "answer": "az network nic show-effective-route-table --name <nic-name> --resource-group <rg-name>"
      },
      "commonTrap": "Listing route tables only shows the static route table resource definitions, not the effective routes evaluated on NICs."
    },
    {
      "id": "az-700-t-7",
      "domain": "Design, implement, and manage connectivity services",
      "title": "Your enterprise deploys Azure Private Link to connect to…",
      "definition": "When using custom DNS servers in a VNet, the servers must be configured to forward queries for the specific Private Link FQDN to the Azure DNS recursive resolver (168.63.129.16). Without this conditional forwarding, the custom DNS server fails to resolve the internal IP address.",
      "characteristics": [
        "Best Practice: The virtual network is using a custom DNS server that does not have a conditional forwarder configured for the azure.com zone.",
        "Why distractors fail: Auto-registration only works for VM-based records, not for Private Endpoints which are managed by Azure platform services.",
        "Why distractors fail: There is no 'Disabled' mode for a Private DNS Zone link; the link simply connects the VNet to the zone for resolution."
      ],
      "examTip": "The virtual network is using a custom DNS server that does not have a conditional forwarder configured for the azure.com zone.",
      "quickCheck": {
        "question": "Your enterprise deploys Azure Private Link to connect to an Azure SQL Database. The database must be accessed only from a specific subnet in your Virtual Network. You have configured the Private Endpoint, but the application intermittently fails to resolve the database's FQDN. You verify the Private DNS Zone is linked to the VNet. What is the most likely cause and the correct resolution for this intermittent name resolution failure?",
        "answer": "The virtual network is using a custom DNS server that does not have a conditional forwarder configured for the azure.com zone."
      },
      "commonTrap": "Auto-registration only works for VM-based records, not for Private Endpoints which are managed by Azure platform services."
    },
    {
      "id": "az-700-t-8",
      "domain": "Design and implement application delivery services",
      "title": "Your company manages an Azure Application Gateway v2 SKU…",
      "definition": "When using end-to-end TLS, Application Gateway validates the backend certificate against the hostname defined in the HTTP settings. If the certificate CN or SAN does not match the specified backend hostname, the probe will fail regardless of the CA trust.",
      "characteristics": [
        "Best Practice: The backend server's certificate does not match the FQDN configured in the backend settings, so you must update the backend host name setting.",
        "Why distractors fail: The issue is related to certificate validation, not the protocol selection itself.",
        "Why distractors fail: Application Gateway v2 supports self-signed certificates provided the root is uploaded to the HTTP settings."
      ],
      "examTip": "The backend server's certificate does not match the FQDN configured in the backend settings, so you must update the backend host name setting.",
      "quickCheck": {
        "question": "Your company manages an Azure Application Gateway v2 SKU serving a sensitive internal API. To comply with security audits, you must implement end-to-end TLS encryption. The backend servers utilize self-signed certificates for internal communication. After uploading the root certificate to the Application Gateway HTTP settings, the health probes continue to report a 502 Bad Gateway status. What is the most likely cause for this probe failure, and how can you remediate this issue effectively?",
        "answer": "The backend server's certificate does not match the FQDN configured in the backend settings, so you must update the backend host name setting."
      },
      "commonTrap": "The issue is related to certificate validation, not the protocol selection itself."
    },
    {
      "id": "az-700-t-9",
      "domain": "Design and implement application delivery services",
      "title": "You are designing the ingress architecture for a containerized…",
      "definition": "The Application Gateway Ingress Controller (AGIC) allows an AKS cluster to leverage Azure Application Gateway v2 for Layer 7 load balancing, TLS termination, and path-based routing. This provides tight integration and native management of containerized ingress traffic.",
      "characteristics": [
        "Best Practice: Azure Application Gateway integrated with the Application Gateway Ingress Controller for AKS.",
        "Why distractors fail: Azure CDN is designed for caching static content and does not provide the sophisticated ingress and path-based routing required for microservices.",
        "Why distractors fail: Using Front Door Standard with internal load balancers lacks direct Kubernetes controller integration and complicates container ingress routing rules."
      ],
      "examTip": "Azure Application Gateway integrated with the Application Gateway Ingress Controller for AKS.",
      "quickCheck": {
        "question": "You are designing the ingress architecture for a containerized microservices application deployed in an Azure Kubernetes Service cluster. The security architecture requires terminating TLS at the edge and performing advanced path-based routing before forwarding traffic to internal cluster services. Which Azure native service combination provides the most optimal and manageable solution for this requirement?",
        "answer": "Azure Application Gateway integrated with the Application Gateway Ingress Controller for AKS."
      },
      "commonTrap": "Azure CDN is designed for caching static content and does not provide the sophisticated ingress and path-based routing required for microservices."
    },
    {
      "id": "az-700-t-10",
      "domain": "Design and implement private access to Azure services",
      "title": "A healthcare provider is deploying Azure AI Search to…",
      "definition": "Disabling public network access and provisioning a private endpoint ensures that all search queries travel exclusively over private IPs, blocking public access.",
      "characteristics": [
        "Best Practice: Set public network access to disabled on the Azure AI Search service and provision a private endpoint.",
        "Why distractors fail: Azure AI Search does not support traditional virtual network service endpoints for securing data plane access.",
        "Why distractors fail: Application Gateway does not solve the requirement to block public network access on the backend service."
      ],
      "examTip": "Set public network access to disabled on the Azure AI Search service and provision a private endpoint.",
      "quickCheck": {
        "question": "A healthcare provider is deploying Azure AI Search to index sensitive patient records. The service must be accessed privately from an internal application subnet using a private endpoint. Security policies dictate that all public query traffic must be rejected. How should the network engineer configure the AI Search resource?",
        "answer": "Set public network access to disabled on the Azure AI Search service and provision a private endpoint."
      },
      "commonTrap": "Azure AI Search does not support traditional virtual network service endpoints for securing data plane access."
    }
  ]
};
export default guide;

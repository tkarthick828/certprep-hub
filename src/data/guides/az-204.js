export const guide = {
  "id": "az-204",
  "code": "AZ-204",
  "title": "Microsoft Certified: Azure Developer Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "az-204-t-1",
      "domain": "Develop Azure compute solutions",
      "title": "Develop Azure compute solutions Core Patterns",
      "definition": "Develop Azure compute solutions accounts for 25% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Develop Azure compute solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Develop Azure compute solutions (25% weight).",
      "quickCheck": {
        "question": "How should AZ-204 workloads authenticate to Azure services in Develop Azure compute solutions?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-t-2",
      "domain": "Develop for Azure storage",
      "title": "Develop for Azure storage Core Patterns",
      "definition": "Develop for Azure storage accounts for 15% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Develop for Azure storage.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Develop for Azure storage (15% weight).",
      "quickCheck": {
        "question": "How should AZ-204 workloads authenticate to Azure services in Develop for Azure storage?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-t-3",
      "domain": "Implement Azure security",
      "title": "Implement Azure security Core Patterns",
      "definition": "Implement Azure security accounts for 20% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Implement Azure security.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Implement Azure security (20% weight).",
      "quickCheck": {
        "question": "How should AZ-204 workloads authenticate to Azure services in Implement Azure security?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-t-4",
      "domain": "Monitor, troubleshoot, and optimize Azure solutions",
      "title": "Monitor, troubleshoot, and optimize Azure solutions Core Patterns",
      "definition": "Monitor, troubleshoot, and optimize Azure solutions accounts for 15% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Monitor, troubleshoot, and optimize Azure solutions.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Monitor, troubleshoot, and optimize Azure solutions (15% weight).",
      "quickCheck": {
        "question": "How should AZ-204 workloads authenticate to Azure services in Monitor, troubleshoot, and optimize Azure solutions?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-t-5",
      "domain": "Connect to and consume Azure services and third-party services",
      "title": "Connect to and consume Azure services and third-party services Core Patterns",
      "definition": "Connect to and consume Azure services and third-party services accounts for 25% of the AZ-204 exam and focuses on production-grade Azure implementation.",
      "characteristics": [
        "Prioritize Managed Identity and Azure RBAC for Connect to and consume Azure services and third-party services.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "examTip": "Expect scenario questions testing trade-offs in Connect to and consume Azure services and third-party services (25% weight).",
      "quickCheck": {
        "question": "How should AZ-204 workloads authenticate to Azure services in Connect to and consume Azure services and third-party services?",
        "answer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings."
      },
      "commonTrap": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "az-204-t-6",
      "domain": "Develop Azure compute solutions",
      "title": "You are developing a C# service on Azure App…",
      "definition": "A system-assigned managed identity is the most secure and streamlined approach for App Service to access Azure resources. Assigning the Key Vault Secrets User role follows the principle of least privilege by restricting actions to secret retrieval only.",
      "characteristics": [
        "Best Practice: Enable a system-assigned managed identity on the App Service and assign the Key Vault Secrets User role to the app identity.",
        "Why distractors fail: Key Vault access policies are legacy; RBAC is preferred for granular control.",
        "Why distractors fail: Storing client secrets in environment variables is insecure and violates policy."
      ],
      "examTip": "Enable a system-assigned managed identity on the App Service and assign the Key Vault Secrets User role to the app identity.",
      "quickCheck": {
        "question": "You are developing a C# service on Azure App Service that authenticates users via Microsoft Entra ID. The security policy mandates that the application must access an Azure Key Vault to retrieve a database connection string without using persistent credentials stored in the application settings. You must ensure the identity is managed by Azure and follows the principle of least privilege while maintaining high availability for the secret retrieval process during peak traffic.",
        "answer": "Enable a system-assigned managed identity on the App Service and assign the Key Vault Secrets User role to the app identity."
      },
      "commonTrap": "Key Vault access policies are legacy; RBAC is preferred for granular control."
    },
    {
      "id": "az-204-t-7",
      "domain": "Develop for Azure storage",
      "title": "A global healthcare application stores patient diagnostic images in…",
      "definition": "Azure Storage supports customer-managed keys (CMK) via Key Vault, which allows for automatic key rotation without needing to re-encrypt existing data. This satisfies the audit requirement while maintaining the native storage encryption performance benefits.",
      "characteristics": [
        "Best Practice: Enable encryption using customer-managed keys with automatic rotation enabled in the storage account settings referencing the Key Vault.",
        "Why distractors fail: Customer-provided keys (CPK) require the client to manage key availability, which is not suitable for large-scale enterprise storage.",
        "Why distractors fail: Service-managed keys do not provide the level of control required by strict compliance standards regarding customer-owned keys."
      ],
      "examTip": "Enable encryption using customer-managed keys with automatic rotation enabled in the storage account settings referencing the Key Vault.",
      "quickCheck": {
        "question": "A global healthcare application stores patient diagnostic images in Azure Blob Storage. Recent security audits require that all data at rest be encrypted using customer-managed keys (CMK) stored in Azure Key Vault. Furthermore, the architecture must ensure that the encryption key can be rotated without re-encrypting the existing data in the storage account. Which configuration should you implement to meet these strict security and compliance requirements?",
        "answer": "Enable encryption using customer-managed keys with automatic rotation enabled in the storage account settings referencing the Key Vault."
      },
      "commonTrap": "Customer-provided keys (CPK) require the client to manage key availability, which is not suitable for large-scale enterprise storage."
    },
    {
      "id": "az-204-t-8",
      "domain": "Implement Azure security",
      "title": "Your enterprise team is developing a cloud-native microservices application…",
      "definition": "Deploying a service mesh transparently injects sidecar proxies to handle mutual TLS and encryption in transit without altering source code. This satisfies all compliance requirements by operating at the infrastructure layer.",
      "characteristics": [
        "Best Practice: Deploy a service mesh like Istio or Linkerd to automatically manage mTLS policies and encryption in transit across all pods.",
        "Why distractors fail: Manually configuring application-level certificates inside every container violates the constraint against modifying application code.",
        "Why distractors fail: Azure Application Gateway manages traffic entering the cluster but does not provide pod-to-pod mTLS encryption within the cluster."
      ],
      "examTip": "Deploy a service mesh like Istio or Linkerd to automatically manage mTLS policies and encryption in transit across all pods.",
      "quickCheck": {
        "question": "Your enterprise team is developing a cloud-native microservices application deployed on Azure Kubernetes Service (AKS). To satisfy strict compliance mandates, all service-to-service HTTP communication within the cluster must be cryptographically encrypted in transit, and client workloads must be authenticated using mutual TLS (mTLS) without modifying application source code. Which architectural mechanism should you implement to meet these enterprise constraints efficiently?",
        "answer": "Deploy a service mesh like Istio or Linkerd to automatically manage mTLS policies and encryption in transit across all pods."
      },
      "commonTrap": "Manually configuring application-level certificates inside every container violates the constraint against modifying application code."
    },
    {
      "id": "az-204-t-9",
      "domain": "Monitor, troubleshoot, and optimize Azure solutions",
      "title": "Your development team is configuring distributed tracing for an…",
      "definition": "Initializing the Azure Monitor OpenTelemetry exporter with the correct connection string inside the application code enables standard distributed tracing collection. This correctly correlates telemetry across microservice boundaries for Application Insights.",
      "characteristics": [
        "Best Practice: Configure the application code to initialize the Azure Monitor OpenTelemetry exporter and supply the appropriate connection string.",
        "Why distractors fail: Ingress controllers manage incoming traffic routing and TLS termination, but they do not handle internal application-level telemetry tracing.",
        "Why distractors fail: Azure Container Apps does not feature a built-in Application Insights agent toggle at the environment level for OpenTelemetry auto-instrumentation."
      ],
      "examTip": "Configure the application code to initialize the Azure Monitor OpenTelemetry exporter and supply the appropriate connection string.",
      "quickCheck": {
        "question": "Your development team is configuring distributed tracing for an enterprise microservices architecture deployed to Azure Container Apps. You need to capture end-to-end request latencies and correlate logs across distinct container boundaries using OpenTelemetry standards. Which configuration step is required to enable seamless Application Insights integration?",
        "answer": "Configure the application code to initialize the Azure Monitor OpenTelemetry exporter and supply the appropriate connection string."
      },
      "commonTrap": "Ingress controllers manage incoming traffic routing and TLS termination, but they do not handle internal application-level telemetry tracing."
    },
    {
      "id": "az-204-t-10",
      "domain": "Connect to and consume Azure services and third-party services",
      "title": "You are developing an Azure Function that processes high-frequency…",
      "definition": "Implementing exponential backoff with Polly specifically addresses 429 errors by allowing the client to wait before retrying. This pattern effectively manages transient throttling without requiring permanent increases in provisioned throughput costs.",
      "characteristics": [
        "Best Practice: Implement a transient fault handling policy using the Polly library to perform exponential backoff retries on 429 status code responses.",
        "Why distractors fail: Increasing throughput increases costs without addressing the root cause of the retry logic required for transient load spikes.",
        "Why distractors fail: A singleton client is a best practice for connectivity but does not natively handle 429 throttling or implement retry logic."
      ],
      "examTip": "Implement a transient fault handling policy using the Polly library to perform exponential backoff retries on 429 status code responses.",
      "quickCheck": {
        "question": "You are developing an Azure Function that processes high-frequency telemetry data from IoT devices. The function currently writes data to an Azure Cosmos DB container using the SDK. During peak load, you observe significant latency and frequent 429 Request Rate Too Large errors. You need to implement an efficient, resilient pattern to handle these transient failures while minimizing overall execution time and resource consumption within the cost constraints of your production environment.",
        "answer": "Implement a transient fault handling policy using the Polly library to perform exponential backoff retries on 429 status code responses."
      },
      "commonTrap": "Increasing throughput increases costs without addressing the root cause of the retry logic required for transient load spikes."
    }
  ]
};
export default guide;

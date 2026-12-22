export const guide = {
  "id": "cka",
  "code": "CKA",
  "title": "Certified Kubernetes Administrator (CKA)",
  "provider": "CNCF",
  "topics": [
    {
      "id": "cka-t-1",
      "domain": "Troubleshooting",
      "title": "Troubleshooting Core Patterns",
      "definition": "Troubleshooting accounts for 30% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Troubleshooting.",
        "Expect multi-step scenario questions testing Troubleshooting under constraints."
      ],
      "examTip": "Allocate study time proportionally: Troubleshooting represents 30% of CKA.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Troubleshooting' (30%) on CKA?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Troubleshooting."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-t-2",
      "domain": "Cluster Architecture, Installation & Configuration",
      "title": "Cluster Architecture, Installation & Configuration Core Patterns",
      "definition": "Cluster Architecture, Installation & Configuration accounts for 25% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Cluster Architecture, Installation & Configuration.",
        "Expect multi-step scenario questions testing Cluster Architecture, Installation & Configuration under constraints."
      ],
      "examTip": "Allocate study time proportionally: Cluster Architecture, Installation & Configuration represents 25% of CKA.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Cluster Architecture, Installation & Configuration' (25%) on CKA?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Cluster Architecture, Installation & Configuration."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-t-3",
      "domain": "Services & Networking",
      "title": "Services & Networking Core Patterns",
      "definition": "Services & Networking accounts for 20% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Services & Networking.",
        "Expect multi-step scenario questions testing Services & Networking under constraints."
      ],
      "examTip": "Allocate study time proportionally: Services & Networking represents 20% of CKA.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Services & Networking' (20%) on CKA?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Services & Networking."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-t-4",
      "domain": "Workloads & Scheduling",
      "title": "Workloads & Scheduling Core Patterns",
      "definition": "Workloads & Scheduling accounts for 15% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Workloads & Scheduling.",
        "Expect multi-step scenario questions testing Workloads & Scheduling under constraints."
      ],
      "examTip": "Allocate study time proportionally: Workloads & Scheduling represents 15% of CKA.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Workloads & Scheduling' (15%) on CKA?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Workloads & Scheduling."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-t-5",
      "domain": "Storage",
      "title": "Storage Core Patterns",
      "definition": "Storage accounts for 10% of the CKA exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Storage.",
        "Expect multi-step scenario questions testing Storage under constraints."
      ],
      "examTip": "Allocate study time proportionally: Storage represents 10% of CKA.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Storage' (10%) on CKA?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Storage."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege CNCF standard."
    },
    {
      "id": "cka-t-6",
      "domain": "Troubleshooting",
      "title": "An enterprise deployment pipeline utilizes a GitOps tool to…",
      "definition": "Reverting the offending commit in the Git repository addresses the root cause in the single source of truth. This allows the GitOps controller to resume synchronization and deploy valid manifests.",
      "characteristics": [
        "Best Practice: Revert the offending commit in the Git repository to restore the correct API version manifests.",
        "Why distractors fail: Restarting the GitOps controller will immediately re-encounter the same invalid manifest and halt again.",
        "Why distractors fail: Deleting the resource via kubectl provides only a temporary fix; the GitOps tool will resync the error."
      ],
      "examTip": "Revert the offending commit in the Git repository to restore the correct API version manifests.",
      "quickCheck": {
        "question": "An enterprise deployment pipeline utilizes a GitOps tool to synchronize Kubernetes manifests across multi-region clusters. A recent pull request introduced an invalid API version for a Deployment resource, causing synchronization to halt indefinitely. The GitOps controller reports a reconciliation error and blocks subsequent deployments to that cluster. How should you resolve this synchronization deadlock and restore pipeline flow?",
        "answer": "Revert the offending commit in the Git repository to restore the correct API version manifests."
      },
      "commonTrap": "Restarting the GitOps controller will immediately re-encounter the same invalid manifest and halt again."
    },
    {
      "id": "cka-t-7",
      "domain": "Cluster Architecture, Installation & Configuration",
      "title": "A production cluster running Kubernetes 1.32 is encountering frequent…",
      "definition": "Setting requests and limits to the same value assigns the Guaranteed Quality of Service (QoS) class to the pod, preventing it from being reclaimed during node pressure. Combining this with a high PriorityClass ensures the scheduler prioritizes these pods during evictions.",
      "characteristics": [
        "Best Practice: Apply a PriorityClass with a higher value to the critical pods and ensure the requests and limits are set to identical values for memory.",
        "Why distractors fail: Setting limits to double the request creates Burstable QoS, which makes pods susceptible to eviction during high memory pressure.",
        "Why distractors fail: Increasing ResourceQuota limits does not stop OOMKills; it only allows more pods to start, potentially worsening node pressure."
      ],
      "examTip": "Apply a PriorityClass with a higher value to the critical pods and ensure the requests and limits are set to identical values for memory.",
      "quickCheck": {
        "question": "A production cluster running Kubernetes 1.32 is encountering frequent OOMKills on critical microservices due to sudden traffic spikes. The cluster has ResourceQuotas and LimitRanges defined, but the developers are unsure how to prevent pods from being terminated while maintaining resource efficiency. You must configure the cluster to ensure that pods are guaranteed sufficient memory during peak periods without overallocating resources that would lead to cluster-wide instability.",
        "answer": "Apply a PriorityClass with a higher value to the critical pods and ensure the requests and limits are set to identical values for memory."
      },
      "commonTrap": "Setting limits to double the request creates Burstable QoS, which makes pods susceptible to eviction during high memory pressure."
    },
    {
      "id": "cka-t-8",
      "domain": "Cluster Architecture, Installation & Configuration",
      "title": "You are managing a Kubernetes v1.32 cluster where development…",
      "definition": "Flattening and modularizing nested properties within the CRD schema reduces the overall size of the OpenAPI specification. This ensures compliance with API server limits without compromising data integrity or security validations.",
      "characteristics": [
        "Best Practice: Refactor the CustomResourceDefinition manifest to modularize and flatten nested schema properties, reducing overall OpenAPI spec size.",
        "Why distractors fail: API server request body size flags do not override the strict structural limits placed on CRD OpenAPI validation schemas.",
        "Why distractors fail: Kubernetes CRDs require structural schemas for validation; you cannot disable validation mode entirely on modern cluster versions."
      ],
      "examTip": "Refactor the CustomResourceDefinition manifest to modularize and flatten nested schema properties, reducing overall OpenAPI spec size.",
      "quickCheck": {
        "question": "You are managing a Kubernetes v1.32 cluster where development teams require custom resource definitions with complex schema validations. A recent deployment failed because the OpenAPI validation schema exceeded the maximum allowed size limit enforced by the API server admission checks.",
        "answer": "Refactor the CustomResourceDefinition manifest to modularize and flatten nested schema properties, reducing overall OpenAPI spec size."
      },
      "commonTrap": "API server request body size flags do not override the strict structural limits placed on CRD OpenAPI validation schemas."
    },
    {
      "id": "cka-t-9",
      "domain": "Services & Networking",
      "title": "Your organization requires that administrative access to the Kubernetes…",
      "definition": "Configuring OIDC flags directly on the API server enables external identity provider integration and allows deprecation of static tokens. Network policies and webhooks are not the correct mechanism for primary authentication setup.",
      "characteristics": [
        "Best Practice: Configure the API server startup flags with OIDC issuer URLs, client IDs, and username claim mappings while removing static tokens",
        "Why distractors fail: Revoking role bindings removes authorization permissions but does not configure or enable the OIDC authentication mechanism.",
        "Why distractors fail: Network policies restrict layer 4 network traffic, whereas API server authentication occurs at the application HTTP layer."
      ],
      "examTip": "Configure the API server startup flags with OIDC issuer URLs, client IDs, and username claim mappings while removing static tokens",
      "quickCheck": {
        "question": "Your organization requires that administrative access to the Kubernetes API server be restricted strictly to users authenticated via an external OpenID Connect identity provider, disabling all static bearer tokens and service account credential sharing for human operators.",
        "answer": "Configure the API server startup flags with OIDC issuer URLs, client IDs, and username claim mappings while removing static tokens"
      },
      "commonTrap": "Revoking role bindings removes authorization permissions but does not configure or enable the OIDC authentication mechanism."
    },
    {
      "id": "cka-t-10",
      "domain": "Workloads & Scheduling",
      "title": "An engineering team reports that a critical web application…",
      "definition": "Image pull secrets securely store private registry credentials and can be referenced in pod templates, allowing the kubelet to authenticate successfully. This follows security best practices without exposing credentials in plaintext.",
      "characteristics": [
        "Best Practice: Create an imagePullSecret in the namespace and reference it within the deployment pod template.",
        "Why distractors fail: Embedding credentials in environment variables exposes sensitive access tokens to anyone with read access to the pod spec.",
        "Why distractors fail: Disabling container verification across node runtimes creates severe security vulnerabilities across the entire cluster."
      ],
      "examTip": "Create an imagePullSecret in the namespace and reference it within the deployment pod template.",
      "quickCheck": {
        "question": "An engineering team reports that a critical web application deployment fails to update its container image because the kubelet cannot pull the private registry image due to missing authentication credentials. You need to configure the deployment securely.",
        "answer": "Create an imagePullSecret in the namespace and reference it within the deployment pod template."
      },
      "commonTrap": "Embedding credentials in environment variables exposes sensitive access tokens to anyone with read access to the pod spec."
    }
  ]
};
export default guide;

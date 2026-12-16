export const track = {
  "id": "gcp-pca",
  "slug": "gcp-pca",
  "code": "GCP-PCA",
  "title": "Google Cloud Professional Cloud Architect",
  "provider": "Google Cloud",
  "interactiveItems": [
    {
      "id": "gcp-pca-cli-1",
      "title": "Predefined IAM Role",
      "category": "CLI",
      "codeSnippet": "gcloud projects add-iam-policy-binding my-proj --member=\"serviceAccount:app@my-proj.iam.gserviceaccount.com\" --role=\"roles/storage.objectViewer\"",
      "tokens": [
        {
          "fragment": "roles/storage.objectViewer",
          "label": "Predefined IAM Role",
          "explanation": "Grants read-only access to GCS objects following least privilege.",
          "examTrap": "Never assign basic roles (roles/owner, roles/editor) in production."
        }
      ],
      "relatedDomain": "Designing and Planning a Cloud Solution Architecture"
    },
    {
      "id": "gcp-pca-cli-2",
      "title": "Private Cloud Run Ingress",
      "category": "CLI",
      "codeSnippet": "gcloud run deploy api-svc --image gcr.io/my-proj/api:v1 --region us-central1 --no-allow-unauthenticated",
      "tokens": [
        {
          "fragment": "--no-allow-unauthenticated",
          "label": "Private Cloud Run Ingress",
          "explanation": "Requires valid IAM OIDC/JWT token for every invocation.",
          "examTrap": "Using --allow-unauthenticated exposes internal microservices to the public internet."
        }
      ],
      "relatedDomain": "Managing and Provisioning a Solution Infrastructure"
    },
    {
      "id": "gcp-pca-cli-3",
      "title": "Shared VPC Host/Service Model",
      "category": "Prompt / Config",
      "codeSnippet": "gcloud compute networks subnets create app-sub --network=shared-vpc --region=us-central1 --range=10.10.0.0/20",
      "tokens": [
        {
          "fragment": "shared-vpc",
          "label": "Shared VPC Host/Service Model",
          "explanation": "Centralizes network administration in a Host Project across Service Projects.",
          "examTrap": "VPC Peering is non-transitive; Shared VPC is preferred for centralized enterprise governance."
        }
      ],
      "relatedDomain": "Managing and Provisioning a Solution Infrastructure"
    },
    {
      "id": "gcp-pca-rule-1",
      "title": "Shared VPC, VPC Service Controls & Compute Selection",
      "category": "Architecture Rule",
      "codeSnippet": "GCP enterprise architectures centralize networking with Shared VPC, prevent data exfiltration with VPC Service Controls, and match compute to GKE, Cloud Run, or Compute Engine.",
      "tokens": [
        {
          "fragment": "Designing and Planning a Cloud Solution Architecture",
          "label": "Shared VPC, VPC Service Controls & Compute Selection",
          "explanation": "Shared VPC lets a Host Project manage subnets/firewalls while Service Projects deploy workloads into them.",
          "examTrap": "Relying only on IAM permissions when the requirement specifically asks to prevent data exfiltration across project boundaries."
        }
      ],
      "relatedDomain": "Designing and Planning a Cloud Solution Architecture"
    },
    {
      "id": "gcp-pca-rule-2",
      "title": "Deployment Manager and Terraform State",
      "category": "Architecture Rule",
      "codeSnippet": "Infrastructure as Code (IaC) tools used for orchestrating Google Cloud resources declaratively and repeatably.",
      "tokens": [
        {
          "fragment": "Managing and Provisioning a Solution Infrastructure",
          "label": "Deployment Manager and Terraform State",
          "explanation": "Terraform uses a remote state file to map real-world resources to configuration.",
          "examTrap": "Assuming Deployment Manager supports AWS or Azure resources natively like Terraform does."
        }
      ],
      "relatedDomain": "Managing and Provisioning a Solution Infrastructure"
    },
    {
      "id": "gcp-pca-rule-3",
      "title": "Managed Instance Groups (MIGs) and Autoscaling",
      "category": "Architecture Rule",
      "codeSnippet": "Groups of identical VM instances managed as a single entity with built-in automated scaling and healing.",
      "tokens": [
        {
          "fragment": "Managing and Provisioning a Solution Infrastructure",
          "label": "Managed Instance Groups (MIGs) and Autoscaling",
          "explanation": "Autoscaling can be triggered by CPU utilization, load balancer capacity, or Cloud Monitoring metrics.",
          "examTrap": "Relying solely on internal VM heartbeats for autohealing instead of configured HTTP/S health checks."
        }
      ],
      "relatedDomain": "Managing and Provisioning a Solution Infrastructure"
    },
    {
      "id": "gcp-pca-rule-4",
      "title": "Identity and Access Management (IAM) and Service Accounts",
      "category": "Architecture Rule",
      "codeSnippet": "A security framework that enables granular access control and resource authorization across Google Cloud services.",
      "tokens": [
        {
          "fragment": "Designing for Security and Compliance",
          "label": "Identity and Access Management (IAM) and Service Accounts",
          "explanation": "Follows the principle of least privilege using predefined, custom, and primitive roles.",
          "examTrap": "Attaching user-managed service account keys directly to instances instead of using instance service account scoping."
        }
      ],
      "relatedDomain": "Designing for Security and Compliance"
    },
    {
      "id": "gcp-pca-rule-5",
      "title": "Cloud Key Management Service (Cloud KMS)",
      "category": "Architecture Rule",
      "codeSnippet": "A cloud-hosted cryptographic key management service that lets you manage encryption keys for your cloud services.",
      "tokens": [
        {
          "fragment": "Designing for Security and Compliance",
          "label": "Cloud Key Management Service (Cloud KMS)",
          "explanation": "Supports customer-managed encryption keys (CMEK) and customer-supplied encryption keys (CSEK).",
          "examTrap": "Confusing CSEK (where you provide and manage the raw key material) with CMEK (where GCP manages it via KMS)."
        }
      ],
      "relatedDomain": "Designing for Security and Compliance"
    }
  ],
  "interviewScenarios": [
    {
      "id": "gcp-pca-sc-1",
      "question": "Which GCP feature creates a service perimeter around BigQuery and Cloud Storage to block data exfiltration?",
      "contextTags": [
        "GCP-PCA",
        "Designing and Planning a Cloud Solution Architecture"
      ],
      "keySignals": [
        "Shared VPC lets a Host Project manage subnets/firewalls while Ser",
        "VPC Service Controls create a security perimeter around Cloud Sto"
      ],
      "detailedAnswer": "VPC Service Controls. GCP enterprise architectures centralize networking with Shared VPC, prevent data exfiltration with VPC Service Controls, and match compute to GKE, Cloud Run, or Compute Engine.",
      "commonMistake": "Relying only on IAM permissions when the requirement specifically asks to prevent data exfiltration across project boundaries."
    },
    {
      "id": "gcp-pca-sc-2",
      "question": "Which tool is recommended for multi-cloud infrastructure orchestration on GCP?",
      "contextTags": [
        "GCP-PCA",
        "Managing and Provisioning a Solution Infrastructure"
      ],
      "keySignals": [
        "Terraform uses a remote state file to map real-world resources to",
        "Deployment Manager uses Jinja2 and Python templates for native GC"
      ],
      "detailedAnswer": "Terraform Infrastructure as Code (IaC) tools used for orchestrating Google Cloud resources declaratively and repeatably.",
      "commonMistake": "Assuming Deployment Manager supports AWS or Azure resources natively like Terraform does."
    },
    {
      "id": "gcp-pca-sc-3",
      "question": "What type of MIG provides high availability across multiple zones?",
      "contextTags": [
        "GCP-PCA",
        "Managing and Provisioning a Solution Infrastructure"
      ],
      "keySignals": [
        "Autoscaling can be triggered by CPU utilization, load balancer ca",
        "Autohealing replaces unhealthy instances based on load balancer h"
      ],
      "detailedAnswer": "Regional MIG Groups of identical VM instances managed as a single entity with built-in automated scaling and healing.",
      "commonMistake": "Relying solely on internal VM heartbeats for autohealing instead of configured HTTP/S health checks."
    },
    {
      "id": "gcp-pca-sc-4",
      "question": "What is the recommended alternative to downloading long-lived service account keys?",
      "contextTags": [
        "GCP-PCA",
        "Designing for Security and Compliance"
      ],
      "keySignals": [
        "Follows the principle of least privilege using predefined, custom",
        "Service accounts provide programmatic access for applications and"
      ],
      "detailedAnswer": "Attached service accounts and Workload Identity A security framework that enables granular access control and resource authorization across Google Cloud services.",
      "commonMistake": "Attaching user-managed service account keys directly to instances instead of using instance service account scoping."
    },
    {
      "id": "gcp-pca-sc-5",
      "question": "Which service allows the use of dedicated hardware security modules for encryption keys?",
      "contextTags": [
        "GCP-PCA",
        "Designing for Security and Compliance"
      ],
      "keySignals": [
        "Supports customer-managed encryption keys (CMEK) and customer-sup",
        "Cloud HSM provides FIPS 140-2 Level 3 hardware security modules f"
      ],
      "detailedAnswer": "Cloud HSM A cloud-hosted cryptographic key management service that lets you manage encryption keys for your cloud services.",
      "commonMistake": "Confusing CSEK (where you provide and manage the raw key material) with CMEK (where GCP manages it via KMS)."
    },
    {
      "id": "gcp-pca-sc-6",
      "question": "Where should you export detailed billing data for complex SQL-based cost analysis?",
      "contextTags": [
        "GCP-PCA",
        "Analyzing and Optimizing Technical and Business Processes"
      ],
      "keySignals": [
        "Budgets can trigger automated Pub/Sub notifications to Cloud Func",
        "BigQuery billing export provides granular, hourly raw data for de"
      ],
      "detailedAnswer": "BigQuery Financial governance tools designed to track, forecast, and optimize Google Cloud spend across projects and departments.",
      "commonMistake": "Using project IDs exclusively for billing allocation when labels provide multi-dimensional grouping."
    }
  ]
};
export default track;

export const track = {
  "id": "gcp-devops",
  "slug": "gcp-devops",
  "code": "GCP-DEVOPS",
  "title": "Google Cloud Professional Cloud DevOps Engineer",
  "provider": "Google Cloud",
  "interactiveItems": [
    {
      "id": "gcp-devops-cli-1",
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
      "relatedDomain": "Applying Site Reliability Engineering Practices"
    },
    {
      "id": "gcp-devops-cli-2",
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
      "relatedDomain": "Building and Implementing CI/CD Pipelines"
    },
    {
      "id": "gcp-devops-cli-3",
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
      "relatedDomain": "Bootstrapping a Google Cloud Organization for DevOps"
    },
    {
      "id": "gcp-devops-rule-1",
      "title": "SLIs, SLOs, Error Budgets & Burn-Rate Alerts",
      "category": "Architecture Rule",
      "codeSnippet": "Google SRE quantifies reliability using Service Level Indicators (SLIs), Service Level Objectives (SLOs), and Error Budgets (100% − SLO) to balance feature velocity against stability.",
      "tokens": [
        {
          "fragment": "Applying Site Reliability Engineering Practices",
          "label": "SLIs, SLOs, Error Budgets & Burn-Rate Alerts",
          "explanation": "When Error Budget is exhausted, freeze non-essential feature releases and focus on reliability.",
          "examTrap": "Setting an SLO of 100%—leaving zero room for deployments, maintenance, or experimentation."
        }
      ],
      "relatedDomain": "Applying Site Reliability Engineering Practices"
    },
    {
      "id": "gcp-devops-rule-2",
      "title": "Cloud Build, Artifact Registry, Binary Authorization & Cloud Deploy",
      "category": "Architecture Rule",
      "codeSnippet": "GCP secures software delivery using Cloud Build for CI, Artifact Registry for vulnerability scanning, Binary Authorization for cryptographic attestation, and Cloud Deploy for GKE/Cloud Run progressive delivery.",
      "tokens": [
        {
          "fragment": "Building and Implementing CI/CD Pipelines",
          "label": "Cloud Build, Artifact Registry, Binary Authorization & Cloud Deploy",
          "explanation": "Binary Authorization blocks unsigned or unverified container images from running on GKE.",
          "examTrap": "Using `:latest` image tags in production GKE manifests instead of immutable SHA256 digests."
        }
      ],
      "relatedDomain": "Building and Implementing CI/CD Pipelines"
    },
    {
      "id": "gcp-devops-rule-3",
      "title": "Resource Hierarchy and IAM Best Practices",
      "category": "Architecture Rule",
      "codeSnippet": "The structural framework of an enterprise Google Cloud deployment consisting of Organizations, Folders, Projects, and Resources designed for policy inheritance and separation of duties.",
      "tokens": [
        {
          "fragment": "Bootstrapping a Google Cloud Organization for DevOps",
          "label": "Resource Hierarchy and IAM Best Practices",
          "explanation": "Policies set at parent nodes inherit down to all child nodes automatically.",
          "examTrap": "Assigning primitive roles (Owner, Editor, Viewer) at the Organization level, which grants overly broad access across all projects."
        }
      ],
      "relatedDomain": "Bootstrapping a Google Cloud Organization for DevOps"
    },
    {
      "id": "gcp-devops-rule-4",
      "title": "VPC Service Controls and Perimeter Security",
      "category": "Architecture Rule",
      "codeSnippet": "A security feature that lets organizations create security perimeters around Google Cloud service resources to mitigate data exfiltration risks.",
      "tokens": [
        {
          "fragment": "Bootstrapping a Google Cloud Organization for DevOps",
          "label": "VPC Service Controls and Perimeter Security",
          "explanation": "Protects data within managed services like Cloud Storage buckets and BigQuery datasets.",
          "examTrap": "Confusing VPC Service Controls with standard VPC Firewalls, which only control network-level IP traffic to Compute Engine instances, not API-based service calls."
        }
      ],
      "relatedDomain": "Bootstrapping a Google Cloud Organization for DevOps"
    },
    {
      "id": "gcp-devops-rule-5",
      "title": "Shared VPC and Network Admin Separation",
      "category": "Architecture Rule",
      "codeSnippet": "An architecture pattern that allows an organization to connect resources from multiple projects to a common Virtual Private Cloud network, promoting centralized network administration.",
      "tokens": [
        {
          "fragment": "Bootstrapping a Google Cloud Organization for DevOps",
          "label": "Shared VPC and Network Admin Separation",
          "explanation": "A Host Project houses the shared VPC network and subnets managed by network admins.",
          "examTrap": "Using VPC Network Peering when centralized security administration and subnet management are strictly required by enterprise compliance."
        }
      ],
      "relatedDomain": "Bootstrapping a Google Cloud Organization for DevOps"
    }
  ],
  "interviewScenarios": [
    {
      "id": "gcp-devops-sc-1",
      "question": "A service's 30-day Error Budget is completely exhausted after a bad release. What does SRE practice prescribe?",
      "contextTags": [
        "GCP-DEVOPS",
        "Applying Site Reliability Engineering Practices"
      ],
      "keySignals": [
        "When Error Budget is exhausted, freeze non-essential feature rele",
        "Multi-window, multi-burn-rate alerts catch fast outages without p"
      ],
      "detailedAnswer": "Halt non-critical feature releases and prioritize reliability/stabilization work until the budget recovers. Google SRE quantifies reliability using Service Level Indicators (SLIs), Service Level Objectives (SLOs), and Error Budgets (100% − SLO) to balance feature velocity against stability.",
      "commonMistake": "Setting an SLO of 100%—leaving zero room for deployments, maintenance, or experimentation."
    },
    {
      "id": "gcp-devops-sc-2",
      "question": "Which GCP service enforces that only cryptographically signed container images can be deployed to a production GKE cluster?",
      "contextTags": [
        "GCP-DEVOPS",
        "Building and Implementing CI/CD Pipelines"
      ],
      "keySignals": [
        "Binary Authorization blocks unsigned or unverified container imag",
        "Cloud Deploy promotes immutable releases across dev → staging → p"
      ],
      "detailedAnswer": "Binary Authorization. GCP secures software delivery using Cloud Build for CI, Artifact Registry for vulnerability scanning, Binary Authorization for cryptographic attestation, and Cloud Deploy for GKE/Cloud Run progressive delivery.",
      "commonMistake": "Using `:latest` image tags in production GKE manifests instead of immutable SHA256 digests."
    },
    {
      "id": "gcp-devops-sc-3",
      "question": "At which level of the resource hierarchy should company-wide compliance constraints be applied?",
      "contextTags": [
        "GCP-DEVOPS",
        "Bootstrapping a Google Cloud Organization for DevOps"
      ],
      "keySignals": [
        "Policies set at parent nodes inherit down to all child nodes auto",
        "Principle of Least Privilege should be applied using custom roles"
      ],
      "detailedAnswer": "Organization level. The structural framework of an enterprise Google Cloud deployment consisting of Organizations, Folders, Projects, and Resources designed for policy inheritance and separation of duties.",
      "commonMistake": "Assigning primitive roles (Owner, Editor, Viewer) at the Organization level, which grants overly broad access across all projects."
    },
    {
      "id": "gcp-devops-sc-4",
      "question": "Which tool prevents data exfiltration via API calls from Google Cloud managed services?",
      "contextTags": [
        "GCP-DEVOPS",
        "Bootstrapping a Google Cloud Organization for DevOps"
      ],
      "keySignals": [
        "Protects data within managed services like Cloud Storage buckets ",
        "Allows controlled context-aware access using access levels based "
      ],
      "detailedAnswer": "VPC Service Controls. A security feature that lets organizations create security perimeters around Google Cloud service resources to mitigate data exfiltration risks.",
      "commonMistake": "Confusing VPC Service Controls with standard VPC Firewalls, which only control network-level IP traffic to Compute Engine instances, not API-based service calls."
    },
    {
      "id": "gcp-devops-sc-5",
      "question": "Who manages the VPC network and subnets in a Shared VPC setup?",
      "contextTags": [
        "GCP-DEVOPS",
        "Bootstrapping a Google Cloud Organization for DevOps"
      ],
      "keySignals": [
        "A Host Project houses the shared VPC network and subnets managed ",
        "Service Projects contain application workloads managed by separat"
      ],
      "detailedAnswer": "Network administrators in the Host Project. An architecture pattern that allows an organization to connect resources from multiple projects to a common Virtual Private Cloud network, promoting centralized network administration.",
      "commonMistake": "Using VPC Network Peering when centralized security administration and subnet management are strictly required by enterprise compliance."
    },
    {
      "id": "gcp-devops-sc-6",
      "question": "What type of monitoring do Cloud Monitoring Uptime Checks represent?",
      "contextTags": [
        "GCP-DEVOPS",
        "Implementing Service Monitoring Strategies"
      ],
      "keySignals": [
        "Supports HTTP, HTTPS, and TCP checks targeting URLs, load balance",
        "Triggers notifications based on conditions such as failure from m"
      ],
      "detailedAnswer": "Black-box monitoring. Automated black-box probes that test the external availability and responsiveness of endpoints across global locations.",
      "commonMistake": "Relying solely on single-location uptime checks, which can result in false positives due to transient regional public internet routing anomalies."
    }
  ]
};
export default track;

export const track = {
  "id": "gcp-ace",
  "slug": "gcp-ace",
  "code": "GCP-ACE",
  "title": "Google Cloud Associate Cloud Engineer",
  "provider": "Google Cloud",
  "interactiveItems": [
    {
      "id": "gcp-ace-cli-1",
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
      "relatedDomain": "Configuring access and security"
    },
    {
      "id": "gcp-ace-cli-2",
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
      "relatedDomain": "Planning and configuring a cloud solution"
    },
    {
      "id": "gcp-ace-cli-3",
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
      "relatedDomain": "Deploying and implementing a cloud solution"
    },
    {
      "id": "gcp-ace-rule-1",
      "title": "IAM Resource Hierarchy & Service Accounts",
      "category": "Architecture Rule",
      "codeSnippet": "Google Cloud IAM binds principals to roles at Organization, Folder, Project, or Resource levels, inheriting allow permissions downward.",
      "tokens": [
        {
          "fragment": "Configuring access and security",
          "label": "IAM Resource Hierarchy & Service Accounts",
          "explanation": "Prefer Predefined or Custom IAM roles over Basic roles (Owner, Editor, Viewer) to enforce least privilege.",
          "examTrap": "Assigning primitive `roles/owner` or exporting long-lived JSON Service Account keys to laptops/VMs."
        }
      ],
      "relatedDomain": "Configuring access and security"
    },
    {
      "id": "gcp-ace-rule-2",
      "title": "Global VPC Networks & Regional Subnets",
      "category": "Architecture Rule",
      "codeSnippet": "A Google Cloud VPC is a global resource spanning all regions, while its subnets are regional IP ranges.",
      "tokens": [
        {
          "fragment": "Planning and configuring a cloud solution",
          "label": "Global VPC Networks & Regional Subnets",
          "explanation": "VMs in us-central1 and europe-west1 inside the same VPC communicate over private internal IPs without VPN or peering.",
          "examTrap": "Configuring custom subnets with overlapping CIDR blocks across VPC-peered networks."
        }
      ],
      "relatedDomain": "Planning and configuring a cloud solution"
    },
    {
      "id": "gcp-ace-rule-3",
      "title": "Cloud Run vs. GKE Autopilot vs. Compute Engine",
      "category": "Architecture Rule",
      "codeSnippet": "Google Cloud compute platforms range from full OS virtual machines to managed Kubernetes and serverless containers.",
      "tokens": [
        {
          "fragment": "Deploying and implementing a cloud solution",
          "label": "Cloud Run vs. GKE Autopilot vs. Compute Engine",
          "explanation": "Cloud Run: serverless stateless containers handling HTTP/Pub/Sub events, scaling automatically from 0 to N.",
          "examTrap": "Spinning up full GKE Standard node clusters for a simple stateless container webhook that runs 2 hours/day."
        }
      ],
      "relatedDomain": "Deploying and implementing a cloud solution"
    },
    {
      "id": "gcp-ace-rule-4",
      "title": "Cloud Storage Classes & Object Lifecycle Rules",
      "category": "Architecture Rule",
      "codeSnippet": "Google Cloud Storage offers four storage classes with the same millisecond latency and unified API, differing in minimum storage duration.",
      "tokens": [
        {
          "fragment": "Ensuring successful operation of a cloud solution",
          "label": "Cloud Storage Classes & Object Lifecycle Rules",
          "explanation": "Standard: hot data with no minimum storage duration or retrieval fees.",
          "examTrap": "Storing temporary 7-day scratch artifacts in Archive (365d min duration) and paying early-deletion penalties."
        }
      ],
      "relatedDomain": "Ensuring successful operation of a cloud solution"
    },
    {
      "id": "gcp-ace-rule-5",
      "title": "gcloud CLI Configuration & Project Context",
      "category": "Architecture Rule",
      "codeSnippet": "The gcloud CLI manages Google Cloud resources using named configurations for accounts, default projects, and compute zones.",
      "tokens": [
        {
          "fragment": "Setting up a cloud solution environment",
          "label": "gcloud CLI Configuration & Project Context",
          "explanation": "Use gcloud config configurations create/activate to switch cleanly between dev, staging, and prod projects.",
          "examTrap": "Running production gcloud deployments without verifying `gcloud config list` project/region defaults."
        }
      ],
      "relatedDomain": "Setting up a cloud solution environment"
    }
  ],
  "interviewScenarios": [
    {
      "id": "gcp-ace-sc-1",
      "question": "A Compute Engine VM needs to write objects to a Cloud Storage bucket. What is the recommended GCP IAM approach?",
      "contextTags": [
        "GCP-ACE",
        "Configuring access and security"
      ],
      "keySignals": [
        "Prefer Predefined or Custom IAM roles over Basic roles (Owner, Ed",
        "Attach Service Accounts directly to Compute Engine VMs and Cloud "
      ],
      "detailedAnswer": "Attach a dedicated Service Account with roles/storage.objectCreator directly to the VM. Google Cloud IAM binds principals to roles at Organization, Folder, Project, or Resource levels, inheriting allow permissions downward.",
      "commonMistake": "Assigning primitive `roles/owner` or exporting long-lived JSON Service Account keys to laptops/VMs."
    },
    {
      "id": "gcp-ace-sc-2",
      "question": "Do you need VPC Network Peering for a VM in Tokyo to reach a VM in Iowa inside the same Google Cloud VPC?",
      "contextTags": [
        "GCP-ACE",
        "Planning and configuring a cloud solution"
      ],
      "keySignals": [
        "VMs in us-central1 and europe-west1 inside the same VPC communica",
        "VPC firewall rules are stateful and can target VMs using network "
      ],
      "detailedAnswer": "No—Google Cloud VPCs are global, so subnets across all regions route privately by default. A Google Cloud VPC is a global resource spanning all regions, while its subnets are regional IP ranges.",
      "commonMistake": "Configuring custom subnets with overlapping CIDR blocks across VPC-peered networks."
    },
    {
      "id": "gcp-ace-sc-3",
      "question": "A team has a containerized REST API with sporadic traffic that should cost $0 when idle. Which GCP compute service fits?",
      "contextTags": [
        "GCP-ACE",
        "Deploying and implementing a cloud solution"
      ],
      "keySignals": [
        "Cloud Run: serverless stateless containers handling HTTP/Pub/Sub ",
        "GKE Autopilot: fully managed Kubernetes where Google provisions n"
      ],
      "detailedAnswer": "Cloud Run. Google Cloud compute platforms range from full OS virtual machines to managed Kubernetes and serverless containers.",
      "commonMistake": "Spinning up full GKE Standard node clusters for a simple stateless container webhook that runs 2 hours/day."
    },
    {
      "id": "gcp-ace-sc-4",
      "question": "Which Cloud Storage class is best for compliance records accessed once a year and retained for 7 years?",
      "contextTags": [
        "GCP-ACE",
        "Ensuring successful operation of a cloud solution"
      ],
      "keySignals": [
        "Standard: hot data with no minimum storage duration or retrieval ",
        "Nearline (30-day min): backups and data accessed less than once p"
      ],
      "detailedAnswer": "Archive Storage (365-day minimum duration). Google Cloud Storage offers four storage classes with the same millisecond latency and unified API, differing in minimum storage duration.",
      "commonMistake": "Storing temporary 7-day scratch artifacts in Archive (365d min duration) and paying early-deletion penalties."
    },
    {
      "id": "gcp-ace-sc-5",
      "question": "Which gcloud command creates a separate named profile for switching between production and staging projects?",
      "contextTags": [
        "GCP-ACE",
        "Setting up a cloud solution environment"
      ],
      "keySignals": [
        "Use gcloud config configurations create/activate to switch cleanl",
        "Pass --project=<PROJECT_ID> on individual commands to override th"
      ],
      "detailedAnswer": "gcloud config configurations create <name> The gcloud CLI manages Google Cloud resources using named configurations for accounts, default projects, and compute zones.",
      "commonMistake": "Running production gcloud deployments without verifying `gcloud config list` project/region defaults."
    },
    {
      "id": "gcp-ace-sc-6",
      "question": "A global banking ledger requires strongly consistent SQL transactions across 3 continents with 99.999% availability. Which database?",
      "contextTags": [
        "GCP-ACE",
        "Deploying and implementing a cloud solution"
      ],
      "keySignals": [
        "Cloud SQL: managed MySQL, PostgreSQL, and SQL Server for regional",
        "Cloud Spanner: globally distributed, strongly consistent relation"
      ],
      "detailedAnswer": "Cloud Spanner. Choosing the right GCP database depends on relational transactions, global horizontal scale, document model, or analytics.",
      "commonMistake": "Using Cloud Spanner for small single-region relational apps or BigQuery for high-QPS row-level OLTP updates."
    }
  ]
};
export default track;

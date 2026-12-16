export const guide = {
  "id": "gcp-ace",
  "code": "GCP-ACE",
  "title": "Google Cloud Associate Cloud Engineer",
  "provider": "Google Cloud",
  "topics": [
    {
      "id": "gcp-01",
      "domain": "Configuring access and security",
      "title": "IAM Resource Hierarchy & Service Accounts",
      "definition": "Google Cloud IAM binds principals to roles at Organization, Folder, Project, or Resource levels, inheriting allow permissions downward.",
      "characteristics": [
        "Prefer Predefined or Custom IAM roles over Basic roles (Owner, Editor, Viewer) to enforce least privilege.",
        "Attach Service Accounts directly to Compute Engine VMs and Cloud Run services instead of downloading JSON key files.",
        "IAM Deny policies evaluated at Organization/Folder/Project levels override any inherited Allow policies."
      ],
      "examTip": "Downloading service account JSON keys is an anti-pattern—always attach the service account to the workload.",
      "quickCheck": {
        "question": "A Compute Engine VM needs to write objects to a Cloud Storage bucket. What is the recommended GCP IAM approach?",
        "answer": "Attach a dedicated Service Account with roles/storage.objectCreator directly to the VM."
      },
      "commonTrap": "Assigning primitive `roles/owner` or exporting long-lived JSON Service Account keys to laptops/VMs."
    },
    {
      "id": "gcp-02",
      "domain": "Planning and configuring a cloud solution",
      "title": "Global VPC Networks & Regional Subnets",
      "definition": "A Google Cloud VPC is a global resource spanning all regions, while its subnets are regional IP ranges.",
      "characteristics": [
        "VMs in us-central1 and europe-west1 inside the same VPC communicate over private internal IPs without VPN or peering.",
        "VPC firewall rules are stateful and can target VMs using network tags or attached service accounts.",
        "Use Cloud NAT to provide outbound internet access for private VMs without external IP addresses."
      ],
      "examTip": "Target firewall rules by Service Account rather than network tags when strict IAM control is required.",
      "quickCheck": {
        "question": "Do you need VPC Network Peering for a VM in Tokyo to reach a VM in Iowa inside the same Google Cloud VPC?",
        "answer": "No—Google Cloud VPCs are global, so subnets across all regions route privately by default."
      },
      "commonTrap": "Configuring custom subnets with overlapping CIDR blocks across VPC-peered networks."
    },
    {
      "id": "gcp-03",
      "domain": "Deploying and implementing a cloud solution",
      "title": "Cloud Run vs. GKE Autopilot vs. Compute Engine",
      "definition": "Google Cloud compute platforms range from full OS virtual machines to managed Kubernetes and serverless containers.",
      "characteristics": [
        "Cloud Run: serverless stateless containers handling HTTP/Pub/Sub events, scaling automatically from 0 to N.",
        "GKE Autopilot: fully managed Kubernetes where Google provisions nodes, autoscaling, and security patches.",
        "Compute Engine: custom virtual machines for stateful legacy apps, custom kernels, or local SSD workloads."
      ],
      "examTip": "Stateless container + scale to zero = Cloud Run; full Kubernetes manifests/sidecars = GKE.",
      "quickCheck": {
        "question": "A team has a containerized REST API with sporadic traffic that should cost $0 when idle. Which GCP compute service fits?",
        "answer": "Cloud Run."
      },
      "commonTrap": "Spinning up full GKE Standard node clusters for a simple stateless container webhook that runs 2 hours/day."
    },
    {
      "id": "gcp-04",
      "domain": "Ensuring successful operation of a cloud solution",
      "title": "Cloud Storage Classes & Object Lifecycle Rules",
      "definition": "Google Cloud Storage offers four storage classes with the same millisecond latency and unified API, differing in minimum storage duration.",
      "characteristics": [
        "Standard: hot data with no minimum storage duration or retrieval fees.",
        "Nearline (30-day min): backups and data accessed less than once per month.",
        "Coldline (90-day min) and Archive (365-day min): disaster recovery and multi-year regulatory compliance."
      ],
      "examTip": "Unlike AWS Glacier, GCP Coldline and Archive still offer millisecond first-byte latency—the tradeoff is minimum storage days and retrieval fees.",
      "quickCheck": {
        "question": "Which Cloud Storage class is best for compliance records accessed once a year and retained for 7 years?",
        "answer": "Archive Storage (365-day minimum duration)."
      },
      "commonTrap": "Storing temporary 7-day scratch artifacts in Archive (365d min duration) and paying early-deletion penalties."
    },
    {
      "id": "gcp-05",
      "domain": "Setting up a cloud solution environment",
      "title": "gcloud CLI Configuration & Project Context",
      "definition": "The gcloud CLI manages Google Cloud resources using named configurations for accounts, default projects, and compute zones.",
      "characteristics": [
        "Use gcloud config configurations create/activate to switch cleanly between dev, staging, and prod projects.",
        "Pass --project=<PROJECT_ID> on individual commands to override the active configuration safely.",
        "Enable required service APIs per project using gcloud services enable <api>.googleapis.com."
      ],
      "examTip": "Always verify gcloud config list before running destructive resource commands.",
      "quickCheck": {
        "question": "Which gcloud command creates a separate named profile for switching between production and staging projects?",
        "answer": "gcloud config configurations create <name>"
      },
      "commonTrap": "Running production gcloud deployments without verifying `gcloud config list` project/region defaults."
    },
    {
      "id": "gcp-06",
      "domain": "Deploying and implementing a cloud solution",
      "title": "Cloud SQL vs. Cloud Spanner vs. Firestore vs. BigQuery",
      "definition": "Choosing the right GCP database depends on relational transactions, global horizontal scale, document model, or analytics.",
      "characteristics": [
        "Cloud SQL: managed MySQL, PostgreSQL, and SQL Server for regional relational workloads up to 64 TB.",
        "Cloud Spanner: globally distributed, strongly consistent relational SQL database with 99.999% SLA.",
        "BigQuery: serverless petabyte-scale SQL data warehouse for OLAP analytics (never for low-latency OLTP transactions)."
      ],
      "examTip": "Global relational transactions + strong consistency = Cloud Spanner; petabyte analytics = BigQuery.",
      "quickCheck": {
        "question": "A global banking ledger requires strongly consistent SQL transactions across 3 continents with 99.999% availability. Which database?",
        "answer": "Cloud Spanner."
      },
      "commonTrap": "Using Cloud Spanner for small single-region relational apps or BigQuery for high-QPS row-level OLTP updates."
    },
    {
      "id": "gcp-07",
      "domain": "Ensuring successful operation of a cloud solution",
      "title": "Cloud Audit Logs & Cloud Monitoring Alerts",
      "definition": "Cloud Logging and Cloud Monitoring provide tamper-evident audit trails and metric-based alerting across GCP projects.",
      "characteristics": [
        "Admin Activity logs record resource creation/IAM changes, are enabled by default, and cannot be disabled.",
        "Data Access logs record read/write operations on user data (e.g., GCS object reads) and must be explicitly enabled.",
        "Export logs long-term to Cloud Storage or BigQuery using Log Router Sinks."
      ],
      "examTip": "Admin Activity logs are always on and free; Data Access logs are off by default (except BigQuery) to control log volume.",
      "quickCheck": {
        "question": "Which Cloud Audit Log category records who modified an IAM policy or deleted a VM instance?",
        "answer": "Admin Activity Audit Logs."
      },
      "commonTrap": "Checking only Pod stdout without exporting VPC Flow Logs or Cloud Audit Logs for compliance retention."
    },
    {
      "id": "gcp-08",
      "domain": "Deploying and implementing a cloud solution",
      "title": "Managed Instance Groups (MIGs) & Global HTTP(S) Load Balancing",
      "definition": "Managed Instance Groups autoscale identical Compute Engine VMs behind a single anycast global IP address.",
      "characteristics": [
        "Regional MIGs spread VMs across multiple zones in a region for automatic zonal failover and autohealing.",
        "Global External Application Load Balancer uses a single anycast IPv4/IPv6 address and routes traffic to the closest healthy region.",
        "Perform zero-downtime rolling updates or canary rollouts via MIG instance templates."
      ],
      "examTip": "One global anycast IP routing users to the nearest GCP region = Global External Application Load Balancer.",
      "quickCheck": {
        "question": "How do you automatically recreate an unresponsive VM inside a Managed Instance Group?",
        "answer": "Configure an HTTP/HTTPS health check for MIG Autohealing."
      },
      "commonTrap": "Putting stateful local disk uploads inside ephemeral MIG instances instead of Cloud Storage."
    },
    {
      "id": "gcp-09",
      "domain": "Setting up a cloud solution environment",
      "title": "Cloud Billing Exports, Budget Alerts & Resource Quotas",
      "definition": "GCP environment setup establishes Organization/Folder hierarchy, links Cloud Billing accounts with BigQuery billing exports, and configures Budget Alerts + IAM service/quota limits.",
      "characteristics": [
        "Export Cloud Billing data to BigQuery for granular SQL cost breakdowns by project, label, and SKU (and visualize in Looker Studio).",
        "Budget Alerts notify via email/Slack or publish to a Pub/Sub topic to trigger programmatic Cloud Run safeguards—budgets alone do NOT stop spending.",
        "Manage per-region API/CPU quotas in Cloud Console IAM & Admin → Quotas before scaling Compute Engine MIGs or GKE clusters."
      ],
      "examTip": "Important GCP rule: Budget Alerts notify only; to automatically cap/disable runaway dev spending you must link Budget → Pub/Sub → Cloud Run Function.",
      "commonTrap": "Assuming setting a $500 GCP Budget Alert automatically shuts down running VMs when $500 is reached.",
      "quickCheck": {
        "question": "A finance team wants SQL-queryable daily cost breakdowns by `env` label across 25 GCP projects. What should you enable?",
        "answer": "Enable Cloud Billing Export to BigQuery (Standard/Detailed usage cost data) and query by `labels.key = \"env\"`."
      }
    },
    {
      "id": "gcpace-10",
      "domain": "Planning and configuring a cloud solution",
      "title": "Pricing Calculators & Cost Estimation",
      "definition": "Tools and strategies used to project and estimate monthly Google Cloud expenditure based on expected resource utilization.",
      "characteristics": [
        "The Google Cloud Pricing Calculator supports custom resource definitions for Compute Engine, GKE, and Cloud Storage.",
        "Estimates can be exported, shared, or saved for architectural budget reviews.",
        "SKU-level pricing must account for network egress, persistent disk types, and sustained use discounts."
      ],
      "examTip": "When asked to optimize or predict costs for a planned architecture, always select the official Google Cloud Pricing Calculator.",
      "commonTrap": "Confusing Cloud Billing Budgets (used for alerts and spending caps) with the Pricing Calculator (used for upfront cost estimation).",
      "quickCheck": {
        "question": "Which tool should you use to estimate the monthly cost of running a multi-tier application on Compute Engine before deployment?",
        "answer": "The Google Cloud Pricing Calculator."
      }
    }
  ]
};
export default guide;

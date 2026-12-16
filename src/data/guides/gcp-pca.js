export const guide = {
  "id": "gcp-pca",
  "code": "GCP-PCA",
  "title": "Google Cloud Professional Cloud Architect",
  "provider": "Google Cloud",
  "topics": [
    {
      "id": "gcppca-01",
      "domain": "Designing and Planning a Cloud Solution Architecture",
      "title": "Shared VPC, VPC Service Controls & Compute Selection",
      "definition": "GCP enterprise architectures centralize networking with Shared VPC, prevent data exfiltration with VPC Service Controls, and match compute to GKE, Cloud Run, or Compute Engine.",
      "characteristics": [
        "Shared VPC lets a Host Project manage subnets/firewalls while Service Projects deploy workloads into them.",
        "VPC Service Controls create a security perimeter around Cloud Storage and BigQuery to block unauthorized data exfiltration.",
        "Choose Cloud Run for stateless containers with scale-to-zero; GKE Autopilot for Kubernetes orchestration."
      ],
      "examTip": "Need to prevent a compromised VM or stolen credential from copying BigQuery/GCS data to an external GCP project? Use VPC Service Controls.",
      "commonTrap": "Relying only on IAM permissions when the requirement specifically asks to prevent data exfiltration across project boundaries.",
      "quickCheck": {
        "question": "Which GCP feature creates a service perimeter around BigQuery and Cloud Storage to block data exfiltration?",
        "answer": "VPC Service Controls."
      }
    },
    {
      "id": "gcppca-02",
      "domain": "Managing and Provisioning a Solution Infrastructure",
      "title": "Deployment Manager and Terraform State",
      "definition": "Infrastructure as Code (IaC) tools used for orchestrating Google Cloud resources declaratively and repeatably.",
      "characteristics": [
        "Terraform uses a remote state file to map real-world resources to configuration.",
        "Deployment Manager uses Jinja2 and Python templates for native GCP resource orchestration.",
        "Cloud Build can be integrated with triggers to automatically execute IaC deployments on git push."
      ],
      "examTip": "When asked for multi-cloud or platform-agnostic IaC, always choose Terraform over native Deployment Manager.",
      "commonTrap": "Assuming Deployment Manager supports AWS or Azure resources natively like Terraform does.",
      "quickCheck": {
        "question": "Which tool is recommended for multi-cloud infrastructure orchestration on GCP?",
        "answer": "Terraform"
      }
    },
    {
      "id": "gcppca-03",
      "domain": "Managing and Provisioning a Solution Infrastructure",
      "title": "Managed Instance Groups (MIGs) and Autoscaling",
      "definition": "Groups of identical VM instances managed as a single entity with built-in automated scaling and healing.",
      "characteristics": [
        "Autoscaling can be triggered by CPU utilization, load balancer capacity, or Cloud Monitoring metrics.",
        "Autohealing replaces unhealthy instances based on load balancer health check signals.",
        "Regional MIGs spread instances across multiple zones for high availability."
      ],
      "examTip": "Always select Regional MIGs over Zonal MIGs for high availability production architectures.",
      "commonTrap": "Relying solely on internal VM heartbeats for autohealing instead of configured HTTP/S health checks.",
      "quickCheck": {
        "question": "What type of MIG provides high availability across multiple zones?",
        "answer": "Regional MIG"
      }
    },
    {
      "id": "gcppca-04",
      "domain": "Designing for Security and Compliance",
      "title": "Identity and Access Management (IAM) and Service Accounts",
      "definition": "A security framework that enables granular access control and resource authorization across Google Cloud services.",
      "characteristics": [
        "Follows the principle of least privilege using predefined, custom, and primitive roles.",
        "Service accounts provide programmatic access for applications and VMs to interact with GCP APIs.",
        "Policy Troubleshooter helps diagnose why a specific user or service account lacks permission."
      ],
      "examTip": "Never assign primitive roles (Owner, Editor, Viewer) in production; always use granular predefined roles.",
      "commonTrap": "Attaching user-managed service account keys directly to instances instead of using instance service account scoping.",
      "quickCheck": {
        "question": "What is the recommended alternative to downloading long-lived service account keys?",
        "answer": "Attached service accounts and Workload Identity"
      }
    },
    {
      "id": "gcppca-05",
      "domain": "Designing for Security and Compliance",
      "title": "Cloud Key Management Service (Cloud KMS)",
      "definition": "A cloud-hosted cryptographic key management service that lets you manage encryption keys for your cloud services.",
      "characteristics": [
        "Supports customer-managed encryption keys (CMEK) and customer-supplied encryption keys (CSEK).",
        "Cloud HSM provides FIPS 140-2 Level 3 hardware security modules for highest compliance.",
        "Automatically rotates keys based on a configured rotation schedule."
      ],
      "examTip": "Choose CMEK when the business requires ownership and control over the rotation and lifecycle of encryption keys.",
      "commonTrap": "Confusing CSEK (where you provide and manage the raw key material) with CMEK (where GCP manages it via KMS).",
      "quickCheck": {
        "question": "Which service allows the use of dedicated hardware security modules for encryption keys?",
        "answer": "Cloud HSM"
      }
    },
    {
      "id": "gcppca-06",
      "domain": "Analyzing and Optimizing Technical and Business Processes",
      "title": "Cloud Billing Budgets, Alerts, and Exports",
      "definition": "Financial governance tools designed to track, forecast, and optimize Google Cloud spend across projects and departments.",
      "characteristics": [
        "Budgets can trigger automated Pub/Sub notifications to Cloud Functions for cost mitigation.",
        "BigQuery billing export provides granular, hourly raw data for deep financial analysis.",
        "Labels and tags allow cost allocation and attribution to specific teams or cost centers."
      ],
      "examTip": "For advanced cost analysis and custom dashboarding, recommend exporting billing data directly to BigQuery.",
      "commonTrap": "Using project IDs exclusively for billing allocation when labels provide multi-dimensional grouping.",
      "quickCheck": {
        "question": "Where should you export detailed billing data for complex SQL-based cost analysis?",
        "answer": "BigQuery"
      }
    },
    {
      "id": "gcppca-07",
      "domain": "Analyzing and Optimizing Technical and Business Processes",
      "title": "Migration Planning and Database Transfer",
      "definition": "Methodologies and services used to assess, plan, and execute workload migrations from on-premises to GCP.",
      "characteristics": [
        "Database Migration Service (DMS) enables schema and data migration for MySQL, PostgreSQL, and Oracle with minimal downtime.",
        "Migrate to Virtual Machines (formerly Velostrata) provides live migration of VMs with cutover windows.",
        "Transfer Service for On-Premises moves large datasets from local network file systems to Cloud Storage."
      ],
      "examTip": "For migrating active relational databases with near-zero downtime, always choose Database Migration Service (DMS).",
      "commonTrap": "Using manual database dumps and imports for large live databases instead of native replication via DMS.",
      "quickCheck": {
        "question": "Which service should be used for migrating PostgreSQL databases with minimal downtime?",
        "answer": "Database Migration Service"
      }
    },
    {
      "id": "gcppca-08",
      "domain": "Managing Implementation",
      "title": "Cloud Logging and Error Reporting",
      "definition": "Unified monitoring and log management tools that capture system events, application outputs, and runtime errors.",
      "characteristics": [
        "Log sinks allow exporting log streams to BigQuery, Cloud Storage, or Pub/Sub for long-term retention.",
        "Error Reporting automatically analyzes and aggregates crash stack traces from applications.",
        "Log-based metrics convert log entries into custom Cloud Monitoring metrics for alerting."
      ],
      "examTip": "To retain compliance logs for years cost-effectively, set up a log sink routing to Cloud Storage with bucket retention policies.",
      "commonTrap": "Storing high-volume debug logs indefinitely in default Cloud Logging storage without filtering or routing.",
      "quickCheck": {
        "question": "What feature should you use to export logs out of Cloud Logging to BigQuery?",
        "answer": "Log sinks"
      }
    },
    {
      "id": "gcppca-09",
      "domain": "Ensuring Solution and Operations Reliability",
      "title": "Cloud Monitoring, Uptime Checks, and Alerting",
      "definition": "Observability suite providing visibility into performance, availability, and health of cloud applications.",
      "characteristics": [
        "Uptime checks test the availability of web services from multiple global locations.",
        "Alerting policies combine multiple metric thresholds using logical conditions (AND/OR).",
        "Notification channels support PagerDuty, Slack, Webhooks, and SMS."
      ],
      "examTip": "When designing high availability architectures, always configure uptime checks combined with alerting policies tied to notification channels.",
      "commonTrap": "Creating overly sensitive alert thresholds that result in alert fatigue without checking metric anomaly detection.",
      "quickCheck": {
        "question": "What feature tests the external availability of your web application from global endpoints?",
        "answer": "Uptime checks"
      }
    },
    {
      "id": "gcppca-10",
      "domain": "Ensuring Solution and Operations Reliability",
      "title": "Disaster Recovery (DR) and RTO/RPO Strategy",
      "definition": "Architectural strategies determining how quickly systems can recover (RTO) and how much data loss is acceptable (RPO).",
      "characteristics": [
        "Backup and Recovery (cold standby) has high RTO and RPO, but lowest cost.",
        "Warm standby keeps a scaled-down version running in a secondary region for faster failover.",
        "Multi-region active-active architectures achieve near-zero RTO and RPO."
      ],
      "examTip": "Balance business continuity requirements against budget: lower RTO/RPO always increases infrastructure cost.",
      "commonTrap": "Selecting an active-active multi-region database replication strategy when the business only requires a warm standby with higher RPO.",
      "quickCheck": {
        "question": "What does RPO stand for in disaster recovery planning?",
        "answer": "Recovery Point Objective"
      }
    }
  ]
};
export default guide;

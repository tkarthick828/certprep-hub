export const guide = {
  "id": "gcp-devops",
  "code": "GCP-DEVOPS",
  "title": "Google Cloud Professional Cloud DevOps Engineer",
  "provider": "Google Cloud",
  "topics": [
    {
      "id": "gcpdev-01",
      "domain": "Applying Site Reliability Engineering Practices",
      "title": "SLIs, SLOs, Error Budgets & Burn-Rate Alerts",
      "definition": "Google SRE quantifies reliability using Service Level Indicators (SLIs), Service Level Objectives (SLOs), and Error Budgets (100% − SLO) to balance feature velocity against stability.",
      "characteristics": [
        "When Error Budget is exhausted, freeze non-essential feature releases and focus on reliability.",
        "Multi-window, multi-burn-rate alerts catch fast outages without paging on brief blips.",
        "Blameless postmortems focus on systemic fixes, action items, and preventing recurrence."
      ],
      "examTip": "Error Budget = `100% - SLO`. If SLO is 99.9% over 30 days, your Error Budget is 0.1% (~43.2 minutes).",
      "commonTrap": "Setting an SLO of 100%—leaving zero room for deployments, maintenance, or experimentation.",
      "quickCheck": {
        "question": "A service's 30-day Error Budget is completely exhausted after a bad release. What does SRE practice prescribe?",
        "answer": "Halt non-critical feature releases and prioritize reliability/stabilization work until the budget recovers."
      }
    },
    {
      "id": "gcpdev-02",
      "domain": "Building and Implementing CI/CD Pipelines",
      "title": "Cloud Build, Artifact Registry, Binary Authorization & Cloud Deploy",
      "definition": "GCP secures software delivery using Cloud Build for CI, Artifact Registry for vulnerability scanning, Binary Authorization for cryptographic attestation, and Cloud Deploy for GKE/Cloud Run progressive delivery.",
      "characteristics": [
        "Binary Authorization blocks unsigned or unverified container images from running on GKE.",
        "Cloud Deploy promotes immutable releases across dev → staging → prod with Canary or Rollout verification.",
        "Use Cloud Build private pools to access resources inside a private VPC."
      ],
      "examTip": "Need to ensure only images that passed vulnerability scanning and CI signing can deploy to GKE? Use Binary Authorization.",
      "commonTrap": "Using `:latest` image tags in production GKE manifests instead of immutable SHA256 digests.",
      "quickCheck": {
        "question": "Which GCP service enforces that only cryptographically signed container images can be deployed to a production GKE cluster?",
        "answer": "Binary Authorization."
      }
    },
    {
      "id": "gcpdevops-03",
      "domain": "Bootstrapping a Google Cloud Organization for DevOps",
      "title": "Resource Hierarchy and IAM Best Practices",
      "definition": "The structural framework of an enterprise Google Cloud deployment consisting of Organizations, Folders, Projects, and Resources designed for policy inheritance and separation of duties.",
      "characteristics": [
        "Policies set at parent nodes inherit down to all child nodes automatically.",
        "Principle of Least Privilege should be applied using custom roles or predefined roles rather than primitive roles.",
        "Service accounts must not be granted excessive cross-project admin permissions."
      ],
      "examTip": "When asked how to apply a policy across all development environments, always apply it at the corresponding Folder level rather than individual projects.",
      "commonTrap": "Assigning primitive roles (Owner, Editor, Viewer) at the Organization level, which grants overly broad access across all projects.",
      "quickCheck": {
        "question": "At which level of the resource hierarchy should company-wide compliance constraints be applied?",
        "answer": "Organization level."
      }
    },
    {
      "id": "gcpdevops-04",
      "domain": "Bootstrapping a Google Cloud Organization for DevOps",
      "title": "VPC Service Controls and Perimeter Security",
      "definition": "A security feature that lets organizations create security perimeters around Google Cloud service resources to mitigate data exfiltration risks.",
      "characteristics": [
        "Protects data within managed services like Cloud Storage buckets and BigQuery datasets.",
        "Allows controlled context-aware access using access levels based on IP or device policy.",
        "Enforces boundary controls without requiring complex network routing modifications like VPNs."
      ],
      "examTip": "If an exam question asks how to prevent authorized users from exfiltrating data to external personal Google Cloud storage buckets, choose VPC Service Controls.",
      "commonTrap": "Confusing VPC Service Controls with standard VPC Firewalls, which only control network-level IP traffic to Compute Engine instances, not API-based service calls.",
      "quickCheck": {
        "question": "Which tool prevents data exfiltration via API calls from Google Cloud managed services?",
        "answer": "VPC Service Controls."
      }
    },
    {
      "id": "gcpdevops-05",
      "domain": "Bootstrapping a Google Cloud Organization for DevOps",
      "title": "Shared VPC and Network Admin Separation",
      "definition": "An architecture pattern that allows an organization to connect resources from multiple projects to a common Virtual Private Cloud network, promoting centralized network administration.",
      "characteristics": [
        "A Host Project houses the shared VPC network and subnets managed by network admins.",
        "Service Projects contain application workloads managed by separate service project developers.",
        "Enables secure, low-latency internal communication between different projects without external IP addresses."
      ],
      "examTip": "Choose Shared VPC when distinct development and production teams need secure intra-network communication while keeping network administration centrally controlled.",
      "commonTrap": "Using VPC Network Peering when centralized security administration and subnet management are strictly required by enterprise compliance.",
      "quickCheck": {
        "question": "Who manages the VPC network and subnets in a Shared VPC setup?",
        "answer": "Network administrators in the Host Project."
      }
    },
    {
      "id": "gcpdevops-06",
      "domain": "Implementing Service Monitoring Strategies",
      "title": "Cloud Monitoring Uptime Checks and Alerting Policies",
      "definition": "Automated black-box probes that test the external availability and responsiveness of endpoints across global locations.",
      "characteristics": [
        "Supports HTTP, HTTPS, and TCP checks targeting URLs, load balancers, or IP addresses.",
        "Triggers notifications based on conditions such as failure from multiple locations or latency thresholds.",
        "Integrates directly with notification channels like PagerDuty, Slack, Webhooks, and Email."
      ],
      "examTip": "Use Uptime Checks combined with alerting policies for simple black-box availability monitoring, but pair them with Cloud Monitoring custom metrics for white-box visibility.",
      "commonTrap": "Relying solely on single-location uptime checks, which can result in false positives due to transient regional public internet routing anomalies.",
      "quickCheck": {
        "question": "What type of monitoring do Cloud Monitoring Uptime Checks represent?",
        "answer": "Black-box monitoring."
      }
    },
    {
      "id": "gcpdevops-07",
      "domain": "Implementing Service Monitoring Strategies",
      "title": "Cloud Logging Log-Based Metrics and Sinks",
      "definition": "Features that extract numeric data from incoming log streams in real time and export log entries to external storage destinations.",
      "characteristics": [
        "Log-based metrics can be counter metrics or distribution metrics used in Cloud Monitoring dashboards.",
        "Log sinks route specific log streams to BigQuery, Cloud Storage, or Pub/Sub for long-term retention and analysis.",
        "Exclusion filters can be applied to high-volume debug logs to reduce ingestion costs."
      ],
      "examTip": "When tasked with alerting on specific application error strings found inside log text payloads, create a log-based counter metric and build an alert policy on top of it.",
      "commonTrap": "Storing all verbose application logs indefinitely in Cloud Logging without applying log sinks or exclusion filters, leading to excessive billing costs.",
      "quickCheck": {
        "question": "How do you route logs to BigQuery for long-term analytics?",
        "answer": "By creating a Cloud Logging sink."
      }
    },
    {
      "id": "gcpdevops-08",
      "domain": "Implementing Service Monitoring Strategies",
      "title": "Cloud Trace and Distributed Tracing",
      "definition": "A latency analysis tool that collects latency data from applications and displays it in near-real-time to help developers debug performance bottlenecks in microservices.",
      "characteristics": [
        "Automatically gathers latency profiles from Google Cloud managed environments like App Engine and Cloud Run.",
        "Uses distributed context propagation headers to track requests across multiple service boundaries.",
        "Integrates with OpenTelemetry standards for cross-platform and multi-cloud telemetry collection."
      ],
      "examTip": "If an exam question focuses on diagnosing which specific microservice API call is introducing latency into a user request flow, recommend Cloud Trace.",
      "commonTrap": "Using Cloud Logging to debug distributed latency issues instead of Cloud Trace, which is specifically engineered for call-stack timing analysis.",
      "quickCheck": {
        "question": "Which tool is best for analyzing latency bottlenecks across a multi-tier microservices architecture?",
        "answer": "Cloud Trace."
      }
    },
    {
      "id": "gcpdevops-09",
      "domain": "Optimizing Service Performance",
      "title": "Compute Engine Rightsizing and Autoscaling",
      "definition": "The practice of matching instance types and sizes to workload performance requirements to maximize resource utilization and minimize costs.",
      "characteristics": [
        "Managed Instance Groups (MIGs) support autoscaling based on CPU utilization, load balancing capacity, or custom metrics.",
        "Recommender API provides automated, data-driven rightsizing suggestions based on historical utilization metrics.",
        "Preemptible VMs or Spot VMs offer steep discounts for fault-tolerant, batch-processing workloads."
      ],
      "examTip": "When an exam scenario highlights under-utilized production instances with low CPU and memory usage, always suggest analyzing Recommender insights to downsize instances.",
      "commonTrap": "Autoscaling solely based on hardcoded time schedules when traffic patterns are highly unpredictable and demand dynamic metric-based scaling.",
      "quickCheck": {
        "question": "What GCP service analyzes historical usage to suggest smaller instance types?",
        "answer": "Recommender (or Recommender API)."
      }
    },
    {
      "id": "gcpdevops-10",
      "domain": "Optimizing Service Performance",
      "title": "Cloud CDN and Caching Strategies",
      "definition": "A content delivery network that accelerates content delivery for websites and applications served from Google Cloud by caching content at edge locations globally.",
      "characteristics": [
        "Integrates natively with HTTP(S) Load Balancing without requiring complex proxy configurations.",
        "Supports cache invalidation to purge outdated static assets or dynamic content immediately.",
        "Utilizes signed URLs and signed cookies to grant time-limited access to private content."
      ],
      "examTip": "If a scenario mentions high egress costs and high latency for static web assets requested by users worldwide, implement Cloud CDN behind an HTTP(S) Load Balancer.",
      "commonTrap": "Placing Cloud CDN in front of backends without proper Cache-Control response headers, resulting in zero cache hits and no performance improvement.",
      "quickCheck": {
        "question": "Which GCP service accelerates content delivery by caching assets at network edge locations?",
        "answer": "Cloud CDN."
      }
    }
  ]
};
export default guide;

export const guide = {
  "id": "sap-c02",
  "code": "SAP-C02",
  "title": "AWS Certified Solutions Architect – Professional",
  "provider": "AWS",
  "topics": [
    {
      "id": "sap-01",
      "domain": "Design Solutions for Organizational Complexity",
      "title": "AWS Organizations, SCPs, Transit Gateway & RAM",
      "definition": "Multi-account AWS architectures use AWS Organizations with Service Control Policies (SCPs) for guardrails, Transit Gateway for hub-and-spoke networking, and AWS RAM to share subnets and Gateways.",
      "characteristics": [
        "SCPs define maximum available permissions (they never grant permissions) and do not affect the management account.",
        "Transit Gateway connects thousands of VPCs and Direct Connect / VPNs; use RAM to share TGW across accounts.",
        "AWS Control Tower automates multi-account Landing Zone setup with Guardrails."
      ],
      "examTip": "Need to share a single centralized NAT Gateway or Direct Connect Gateway across 50 accounts? Use Transit Gateway + AWS Resource Access Manager (RAM).",
      "commonTrap": "Assuming an SCP grants IAM permissions without an explicit Allow in the member account's IAM policy.",
      "quickCheck": {
        "question": "A company wants to share a centralized inspection VPC's Transit Gateway across all accounts in AWS Organizations. Which service shares the TGW?",
        "answer": "AWS Resource Access Manager (RAM)."
      }
    },
    {
      "id": "sapc02-02",
      "domain": "Design for New Solutions",
      "title": "Multi-Region Active-Active with DynamoDB Global Tables",
      "definition": "A high-availability architecture utilizing globally distributed databases and latency-based routing to serve users from the nearest region with multi-master replication.",
      "characteristics": [
        "Provides sub-10-millisecond read and write performance globally",
        "Uses DynamoDB streams under the hood for asynchronous multi-way replication",
        "Requires conflict resolution strategies like Last-Writer-Wins or custom application logic"
      ],
      "examTip": "Choose DynamoDB Global Tables when sub-10ms global reads and writes are mandatory without regional failover downtime.",
      "commonTrap": "Assuming Global Tables provide strong consistency globally; they offer eventual consistency across regions within one second.",
      "quickCheck": {
        "question": "What is the primary replication mechanism used by DynamoDB Global Tables?",
        "answer": "DynamoDB Streams"
      }
    },
    {
      "id": "sapc02-03",
      "domain": "Design for New Solutions",
      "title": "Serverless Event-Driven Architecture with EventBridge",
      "definition": "A decoupled integration pattern using Amazon EventBridge to route events from various sources to targets based on declarative routing rules.",
      "characteristics": [
        "Supports schema registry and discovery for payload validation",
        "Integrates natively with over 200 AWS services and third-party SaaS partners",
        "Handles up to millions of events per second with automatic scaling"
      ],
      "examTip": "Select EventBridge when building decoupled architectures that need content-based filtering across multiple third-party and custom event buses.",
      "commonTrap": "Confusing SNS/SQS point-to-point messaging with EventBridge content-based filtering and multi-destination fan-out buses.",
      "quickCheck": {
        "question": "Which service should you use for content-based event routing between decoupled SaaS applications?",
        "answer": "Amazon EventBridge"
      }
    },
    {
      "id": "sapc02-04",
      "domain": "Design for New Solutions",
      "title": "Secure Microservices with Amazon ECS and Service Connect",
      "definition": "A networking feature for Amazon ECS that simplifies service-to-service communication, service discovery, and traffic telemetry without sidecar proxies.",
      "characteristics": [
        "Manages traffic routing using an Envoy-based infrastructure managed natively by ECS",
        "Provides automatic service discovery across different Amazon VPCs and clusters",
        "Encrypts in-transit traffic automatically using AWS-managed certificates"
      ],
      "examTip": "Look for ECS Service Connect when questions require simplified inter-service communication and traffic telemetry without managing complex App Mesh setups.",
      "commonTrap": "Assuming AWS App Mesh is still the recommended default for simple ECS-only multi-service traffic management over newer native options like Service Connect.",
      "quickCheck": {
        "question": "What proxy technology powers ECS Service Connect under the hood?",
        "answer": "Envoy"
      }
    },
    {
      "id": "sapc02-05",
      "domain": "Continuous Improvement for Existing Solutions",
      "title": "Cost Optimization with Compute Savings Plans and Spot",
      "definition": "A flexible pricing model offering lower rates on compute usage in exchange for a commitment to a consistent amount of usage over a 1 or 3-year term.",
      "characteristics": [
        "Applies across EC2, Fargate, and AWS Lambda based on hourly spend commitment",
        "Automatically applies to the most cost-effective instances regardless of region, family, or size",
        "Can be combined with EC2 Spot Instances for fault-tolerant batch workloads to maximize savings"
      ],
      "examTip": "Recommend Savings Plans over Reserved Instances when workload architectures require flexibility to change instance families or regions.",
      "commonTrap": "Confusing Instance Savings Plans with Compute Savings Plans; Instance Savings Plans lock you into a specific instance family within a region.",
      "quickCheck": {
        "question": "Which Savings Plan offers the highest degree of flexibility across instance families and regions?",
        "answer": "Compute Savings Plans"
      }
    },
    {
      "id": "sapc02-06",
      "domain": "Continuous Improvement for Existing Solutions",
      "title": "Automated Remediation with AWS Config and Systems Manager",
      "definition": "A continuous compliance framework that assesses resource configurations against desired policies using automated Systems Manager Automation documents.",
      "characteristics": [
        "Triggers automatic remediation via SSM documents within seconds of a non-compliant event",
        "Supports custom AWS Config rules written in Python or Node.js via AWS Lambda",
        "Aggregates compliance data across multiple accounts and regions into a single dashboard"
      ],
      "examTip": "When asked for automated security posture correction, pair AWS Config non-compliant triggers directly with SSM Automation documents.",
      "commonTrap": "Relying solely on AWS Trusted Advisor for real-time automated resource remediation instead of AWS Config rules and SSM.",
      "quickCheck": {
        "question": "Which AWS service executes the remediation actions triggered by AWS Config?",
        "answer": "AWS Systems Manager Automation"
      }
    },
    {
      "id": "sapc02-07",
      "domain": "Continuous Improvement for Existing Solutions",
      "title": "Disaster Recovery with Pilot Light and Pilot Light Failover",
      "definition": "A disaster recovery strategy where a minimal version of an environment is always running in the secondary region, ready to be scaled up during an outage.",
      "characteristics": [
        "Core data infrastructure is continuously replicated from the primary to the secondary region",
        "Compute resources are kept turned off or scaled down to minimal capacity until a failover occurs",
        "Offers a lower Recovery Time Objective than Backup-and-Restore but higher than Warm Standby"
      ],
      "examTip": "Choose Pilot Light when the exam asks for a balance between low cost and a faster RTO than basic backup-and-restore approaches.",
      "commonTrap": "Confusing Pilot Light with Warm Standby; Warm Standby keeps a scaled-down fully functional production fleet running at all times.",
      "quickCheck": {
        "question": "Which DR strategy replicates core data constantly while keeping minimal compute infrastructure off until disaster strikes?",
        "answer": "Pilot Light"
      }
    },
    {
      "id": "sapc02-08",
      "domain": "Accelerate Workload Migration and Modernization",
      "title": "Database Migration with AWS DMS and SCT",
      "definition": "A managed service migration pattern using AWS Database Migration Service for data replication and the Schema Conversion Tool for database engine translation.",
      "characteristics": [
        "Supports heterogeneous migrations such as Oracle to Amazon Aurora PostgreSQL",
        "Enables continuous change data capture (CDC) for minimal downtime cutovers",
        "Replicates data securely using AWS Snowball Edge for petabyte-scale initial loads over high-latency networks"
      ],
      "examTip": "Always use AWS SCT for schema and code conversion first, followed by AWS DMS for the actual data migration and live CDC sync.",
      "commonTrap": "Trying to use AWS DMS to convert stored procedures, triggers, and PL/SQL code structure directly without using SCT.",
      "quickCheck": {
        "question": "Which tool should be used to convert Oracle database schemas and PL/SQL code to Amazon Aurora PostgreSQL?",
        "answer": "AWS Schema Conversion Tool (SCT)"
      }
    },
    {
      "id": "sapc02-09",
      "domain": "Accelerate Workload Migration and Modernization",
      "title": "Large-Scale Data Transfer with AWS Snow Family",
      "definition": "A collection of physical hardware devices utilized to securely transport petabytes of data into and out of AWS when network bandwidth is a bottleneck.",
      "characteristics": [
        "Snowcone offers ultra-portable edge computing, Snowball Edge provides storage and compute, and Snowmobile moves exabytes via semi-trailer truck",
        "Includes built-in hardware encryption (256-bit) and TPM tamper-evident seals",
        "Runs local AWS Lambda functions and Amazon EC2 instances via nested AMIs at the edge"
      ],
      "examTip": "Choose Snowball Edge Storage Optimized when migrating hundreds of terabytes where network upload times exceed one week.",
      "commonTrap": "Proposing AWS Direct Connect or Site-to-Site VPN for petabyte-scale data migration when time constraints make physical appliances mandatory.",
      "quickCheck": {
        "question": "What is the physical device used for exabyte-scale data migration to AWS?",
        "answer": "AWS Snowmobile"
      }
    },
    {
      "id": "sapc02-10",
      "domain": "Accelerate Workload Migration and Modernization",
      "title": "Legacy Modernization with AWS Application Discovery Service",
      "definition": "A discovery agent tool suite that gathers system configuration, usage, and behavior data from on-premises data centers to plan migration paths.",
      "characteristics": [
        "Integrates directly with AWS Migration Hub to track the status of application migrations",
        "Agentless discovery collects basic inventory data via VMware vCenter connections",
        "Agent-based discovery tracks detailed process-level network dependencies and performance metrics"
      ],
      "examTip": "Use Application Discovery Service and Migration Hub when asked to inventory, dependency-map, and plan large on-prem datacenter migrations.",
      "commonTrap": "Assuming AWS Config can map on-premises data center server dependencies prior to establishing connectivity with AWS.",
      "quickCheck": {
        "question": "Which tool helps track and manage the status of application migrations across multiple AWS and on-premises tools?",
        "answer": "AWS Migration Hub"
      }
    }
  ]
};
export default guide;

export const guide = {
  "id": "saa-c03",
  "code": "SAA-C03",
  "title": "AWS Certified Solutions Architect – Associate",
  "provider": "AWS",
  "topics": [
    {
      "id": "saa-01",
      "domain": "Design Secure Architectures",
      "title": "VPC Gateway Endpoints vs. Interface Endpoints",
      "definition": "VPC Endpoints route private-subnet traffic to AWS services privately over the AWS backbone without Internet or NAT Gateways.",
      "characteristics": [
        "Gateway Endpoints are free, update VPC route tables, and support ONLY Amazon S3 and DynamoDB.",
        "Interface Endpoints (AWS PrivateLink) attach an ENI with a private IP in your subnet for SQS, KMS, Secrets Manager, and most AWS services.",
        "Routing large S3 backups via a Gateway Endpoint eliminates expensive NAT Gateway per-GB data processing fees."
      ],
      "examTip": "S3 + DynamoDB + private subnet + cut NAT Gateway bill = VPC Gateway Endpoint.",
      "quickCheck": {
        "question": "A private EC2 fleet transfers 50 TB/month to S3 through a NAT Gateway. What is the lowest-cost fix?",
        "answer": "Create an S3 VPC Gateway Endpoint and associate it with the private subnet route table."
      },
      "commonTrap": "Sending S3/DynamoDB private-subnet traffic through NAT Gateways triggers massive needless per-GB fees."
    },
    {
      "id": "saa-02",
      "domain": "Design Resilient Architectures",
      "title": "SQS Standard vs. SQS FIFO vs. EventBridge",
      "definition": "Managed messaging services decouple producers and consumers to absorb traffic spikes and isolate failures.",
      "characteristics": [
        "SQS Standard: near-unlimited TPS, at-least-once delivery, best-effort ordering (requires idempotent consumers).",
        "SQS FIFO: strict first-in-first-out ordering within a MessageGroupId and deduplication within a 5-minute window.",
        "Amazon EventBridge: serverless event bus routing JSON events to multiple targets using content-filtering rules."
      ],
      "examTip": "Need fan-out to multiple independent subscribers? Use SNS → multiple SQS queues or EventBridge.",
      "quickCheck": {
        "question": "An order-processing pipeline requires strict sequence per customer account and zero duplicate charges. Which service fits?",
        "answer": "Amazon SQS FIFO using customer_id as the MessageGroupId."
      },
      "commonTrap": "Expecting SQS Standard queues to deliver strict FIFO ordering without deduplication or FIFO queue semantics."
    },
    {
      "id": "saa-03",
      "domain": "Design Resilient Architectures",
      "title": "RDS Multi-AZ vs. Read Replicas vs. Aurora Global",
      "definition": "Database replication modes solve distinct requirements: high availability, read scaling, or cross-region disaster recovery.",
      "characteristics": [
        "RDS Multi-AZ: synchronous replication to a standby in another AZ for automatic ~60s failover (standby does NOT serve reads).",
        "Read Replicas: asynchronous replication (same or cross-region) to offload read-heavy analytics and reporting.",
        "Aurora Global Database: storage-level cross-region replication with <1 second RPO and <1 minute RTO."
      ],
      "examTip": "Multi-AZ = High Availability (writes); Read Replica = Read Scaling; Aurora Global = Sub-second Cross-Region DR.",
      "quickCheck": {
        "question": "A reporting dashboard slows down your primary RDS PostgreSQL database every morning. How do you offload the reads?",
        "answer": "Create an RDS Read Replica and point the reporting dashboard connection string to the replica endpoint."
      },
      "commonTrap": "Choosing RDS Read Replicas expecting automatic multi-AZ write failover (Multi-AZ handles write HA)."
    },
    {
      "id": "saa-04",
      "domain": "Design Cost-Optimized Architectures",
      "title": "S3 Storage Classes & Lifecycle Policies",
      "definition": "Amazon S3 tiers optimize storage spend based on access frequency, minimum storage duration, and retrieval time.",
      "characteristics": [
        "S3 Intelligent-Tiering: automatically moves objects with unknown or changing access patterns across tiers with zero retrieval fees.",
        "S3 Glacier Instant Retrieval: millisecond retrieval for medical/compliance archives accessed once per quarter.",
        "S3 Glacier Deep Archive: lowest cost for 7–10 year regulatory retention with 12–48 hour restore times."
      ],
      "examTip": "Unpredictable access patterns = S3 Intelligent-Tiering; rare access + instant millisecond read = Glacier Instant Retrieval.",
      "quickCheck": {
        "question": "Healthcare images are rarely viewed after 30 days, but doctors need millisecond access when requested. Which tier fits?",
        "answer": "S3 Glacier Instant Retrieval."
      },
      "commonTrap": "Picking Glacier Flexible/Deep Archive when an audit requires immediate millisecond first-byte reads."
    },
    {
      "id": "saa-05",
      "domain": "Design High-Performing Architectures",
      "title": "ALB vs. NLB vs. CloudFront + S3 OAC",
      "definition": "Selecting the right load balancer and edge caching layer optimizes latency, protocol support, and origin security.",
      "characteristics": [
        "Application Load Balancer (ALB): Layer 7 HTTP/HTTPS routing based on URL path, host header, or query string.",
        "Network Load Balancer (NLB): Layer 4 TCP/UDP ultra-low latency, static Elastic IPs, millions of requests/sec.",
        "CloudFront with Origin Access Control (OAC): caches static/dynamic content globally while keeping the S3 bucket completely private."
      ],
      "examTip": "Need static IP addresses or non-HTTP TCP/UDP traffic? Choose NLB over ALB.",
      "quickCheck": {
        "question": "How do you ensure users can only access S3 media files through CloudFront and never via direct S3 URLs?",
        "answer": "Configure CloudFront Origin Access Control (OAC) and restrict the S3 bucket policy to the CloudFront distribution ARN."
      },
      "commonTrap": "Exposing S3 static website endpoints publicly instead of using CloudFront + Origin Access Control (OAC)."
    },
    {
      "id": "saa-06",
      "domain": "Design Secure Architectures",
      "title": "IAM Roles, STS AssumeRole & Cross-Account Access",
      "definition": "IAM Roles issue temporary, auto-rotated STS credentials instead of long-lived static IAM user access keys.",
      "characteristics": [
        "Attach IAM Instance Profiles to EC2 and Execution Roles to Lambda/ECS—never store access keys in code or AMIs.",
        "Use STS AssumeRole with a Trust Policy to grant cross-account access to external auditors or partner accounts.",
        "Enforce a Condition key (aws:PrincipalOrgID or sts:ExternalId) to prevent confused-deputy attacks."
      ],
      "examTip": "Whenever a question mentions long-term access keys on EC2 or third-party cross-account access, replace with an IAM Role.",
      "quickCheck": {
        "question": "A third-party SaaS monitoring tool needs read-only access to your AWS account. What is the secure AWS best practice?",
        "answer": "Create a cross-account IAM Role with a trust policy specifying the vendor’s AWS account ID and an ExternalId condition."
      },
      "commonTrap": "Generating static IAM User access keys for EC2/Lambda workloads instead of dynamic STS IAM Roles."
    },
    {
      "id": "saa-07",
      "domain": "Design Resilient Architectures",
      "title": "Disaster Recovery Strategies (RPO vs. RTO)",
      "definition": "AWS DR architectures balance infrastructure cost against Recovery Point Objective (data loss) and Recovery Time Objective (downtime).",
      "characteristics": [
        "Backup & Restore: lowest cost, hours of RTO/RPO (S3 cross-region replication + scheduled snapshots).",
        "Pilot Light: core database replicated continuously in DR region; compute servers provisioned/scaled only during failover.",
        "Warm Standby: scaled-down fully functional copy running continuously; scales up rapidly for minutes-level RTO."
      ],
      "examTip": "Pilot Light = DB running, app servers off; Warm Standby = scaled-down full stack running.",
      "quickCheck": {
        "question": "Which DR pattern keeps an Aurora Global secondary cluster active while keeping DR EC2 Auto Scaling at 0 instances until failover?",
        "answer": "Pilot Light."
      },
      "commonTrap": "Proposing Warm Standby or Multi-Site Active-Active when budget constraints allow Backup & Restore."
    },
    {
      "id": "saa-08",
      "domain": "Design High-Performing Architectures",
      "title": "EBS vs. EFS vs. FSx Storage Selection",
      "definition": "AWS block and file storage services differ by AZ scope, concurrency, and OS protocol.",
      "characteristics": [
        "Amazon EBS: high-IOPS block storage attached to a single EC2 instance within a single Availability Zone (gp3 for general, io2 for >64k IOPS).",
        "Amazon EFS: serverless elastic NFS file system shared concurrently across thousands of Linux EC2/ECS/Lambda instances across multiple AZs.",
        "Amazon FSx for Windows File Server: native SMB file system with Active Directory integration; FSx for Lustre for HPC/ML."
      ],
      "examTip": "Multiple Linux instances across multiple AZs needing a shared POSIX file system = Amazon EFS.",
      "quickCheck": {
        "question": "An Auto Scaling group of Linux web servers across 3 AZs needs a shared WordPress wp-content directory. Which storage fits?",
        "answer": "Amazon EFS."
      },
      "commonTrap": "Trying to attach a standard gp3 EBS volume concurrently across instances in different Availability Zones."
    },
    {
      "id": "saa-09",
      "domain": "Design Secure Architectures",
      "title": "KMS CMKs, Secrets Manager Rotation, WAF & Shield",
      "definition": "AWS layered security combines KMS Customer Managed Keys for auditable key control, Secrets Manager for automated credential rotation, AWS WAF for L7 app rules, and AWS Shield for DDoS protection.",
      "characteristics": [
        "Use KMS CMKs (not AWS managed keys or SSE-S3) whenever requirements mandate custom key policies, cross-account sharing, or annual automatic key rotation.",
        "Use AWS Secrets Manager (over SSM Parameter Store) whenever automatic 30/90-day RDS/Redshift credential rotation is required.",
        "Attach AWS WAF on CloudFront/ALB to block SQLi, XSS, geo-blocks, and rate-based floods."
      ],
      "examTip": "Keywords \"automatic database password rotation every 30 days\" -> AWS Secrets Manager. Keywords \"control key policy & audit rotation\" -> KMS CMK.",
      "commonTrap": "Choosing SSE-S3 or SSM Parameter Store Standard when automatic RDS rotation or custom cross-account KMS key policies are stated.",
      "quickCheck": {
        "question": "Which AWS service rotates Amazon RDS PostgreSQL passwords every 30 days natively via built-in Lambda templates with zero app downtime?",
        "answer": "AWS Secrets Manager (paired with IAM Instance Profiles / Execution Roles to fetch rotated secrets dynamically)."
      }
    },
    {
      "id": "saa-10",
      "domain": "Design High-Performing Architectures",
      "title": "Hybrid Networking: Direct Connect, Site-to-Site VPN & Transit Gateway",
      "definition": "Connecting on-premises datacenters to dozens of VPCs cleanly balances Direct Connect private dedicated bandwidth, IPsec Site-to-Site VPN encryption/failover, and Transit Gateway hub-and-spoke routing.",
      "characteristics": [
        "AWS Direct Connect gives consistent low-latency dedicated fiber (NOT encrypted by default unless paired with MACsec or IPsec VPN overlay).",
        "Site-to-Site VPN runs encrypted IPsec tunnels quickly over public internet (ideal backup failover for Direct Connect).",
        "AWS Transit Gateway replaces complex O(N²) full-mesh VPC Peering across 10+ VPCs and on-prem networks."
      ],
      "examTip": "See \"consistent high bandwidth + encrypted transit + HA failover\" -> Direct Connect + Site-to-Site VPN backup (or IPsec over DX). See \"50 VPCs\" -> Transit Gateway.",
      "commonTrap": "Assuming AWS Direct Connect natively encrypts traffic at L3 without IPsec or MACsec, or building 40 VPC Peering links manually.",
      "quickCheck": {
        "question": "An enterprise connects 30 AWS VPCs and an on-prem datacenter needing hub-and-spoke routing and redundant links. Which architecture fits best?",
        "answer": "AWS Transit Gateway connecting all 30 VPCs, paired with Direct Connect + an encrypted Site-to-Site VPN failover link."
      }
    }
  ]
};
export default guide;

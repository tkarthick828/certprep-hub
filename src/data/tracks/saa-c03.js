export const track = {
  "id": "saa-c03",
  "slug": "saa-c03",
  "code": "SAA-C03",
  "title": "AWS Certified Solutions Architect – Associate",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "saa-c03-cli-1",
      "title": "STS Temporary Credentials",
      "category": "CLI",
      "codeSnippet": "aws sts assume-role --role-arn arn:aws:iam::123456789012:role/AppRole --role-session-name prod-session",
      "tokens": [
        {
          "fragment": "assume-role",
          "label": "STS Temporary Credentials",
          "explanation": "Issues short-lived credentials instead of long-term IAM access keys.",
          "examTrap": "SCPs set maximum permissions; they never grant permissions on their own."
        }
      ],
      "relatedDomain": "Design Secure Architectures"
    },
    {
      "id": "saa-c03-cli-2",
      "title": "TLS Enforcement Condition",
      "category": "Prompt / Config",
      "codeSnippet": "{\"Effect\": \"Deny\", \"Action\": \"s3:*\", \"Condition\": {\"Bool\": {\"aws:SecureTransport\": \"false\"}}}",
      "tokens": [
        {
          "fragment": "aws:SecureTransport",
          "label": "TLS Enforcement Condition",
          "explanation": "Denies any S3 API request not using HTTPS/TLS.",
          "examTrap": "Explicit Deny always overrides any Allow in IAM or S3 bucket policies."
        }
      ],
      "relatedDomain": "Design Resilient Architectures"
    },
    {
      "id": "saa-c03-cli-3",
      "title": "Alarm Evaluation Window",
      "category": "CLI",
      "codeSnippet": "aws cloudwatch put-metric-alarm --alarm-name High5XX --evaluation-periods 2 --threshold 5",
      "tokens": [
        {
          "fragment": "--evaluation-periods",
          "label": "Alarm Evaluation Window",
          "explanation": "Requires 2 consecutive breaching periods before triggering ALARM state.",
          "examTrap": "Setting evaluation-periods to 1 causes noisy false-positive pages on transient spikes."
        }
      ],
      "relatedDomain": "Design Resilient Architectures"
    },
    {
      "id": "saa-c03-rule-1",
      "title": "VPC Gateway Endpoints vs. Interface Endpoints",
      "category": "Architecture Rule",
      "codeSnippet": "VPC Endpoints route private-subnet traffic to AWS services privately over the AWS backbone without Internet or NAT Gateways.",
      "tokens": [
        {
          "fragment": "Design Secure Architectures",
          "label": "VPC Gateway Endpoints vs. Interface Endpoints",
          "explanation": "Gateway Endpoints are free, update VPC route tables, and support ONLY Amazon S3 and DynamoDB.",
          "examTrap": "Sending S3/DynamoDB private-subnet traffic through NAT Gateways triggers massive needless per-GB fees."
        }
      ],
      "relatedDomain": "Design Secure Architectures"
    },
    {
      "id": "saa-c03-rule-2",
      "title": "SQS Standard vs. SQS FIFO vs. EventBridge",
      "category": "Architecture Rule",
      "codeSnippet": "Managed messaging services decouple producers and consumers to absorb traffic spikes and isolate failures.",
      "tokens": [
        {
          "fragment": "Design Resilient Architectures",
          "label": "SQS Standard vs. SQS FIFO vs. EventBridge",
          "explanation": "SQS Standard: near-unlimited TPS, at-least-once delivery, best-effort ordering (requires idempotent consumers).",
          "examTrap": "Expecting SQS Standard queues to deliver strict FIFO ordering without deduplication or FIFO queue semantics."
        }
      ],
      "relatedDomain": "Design Resilient Architectures"
    },
    {
      "id": "saa-c03-rule-3",
      "title": "RDS Multi-AZ vs. Read Replicas vs. Aurora Global",
      "category": "Architecture Rule",
      "codeSnippet": "Database replication modes solve distinct requirements: high availability, read scaling, or cross-region disaster recovery.",
      "tokens": [
        {
          "fragment": "Design Resilient Architectures",
          "label": "RDS Multi-AZ vs. Read Replicas vs. Aurora Global",
          "explanation": "RDS Multi-AZ: synchronous replication to a standby in another AZ for automatic ~60s failover (standby does NOT serve reads).",
          "examTrap": "Choosing RDS Read Replicas expecting automatic multi-AZ write failover (Multi-AZ handles write HA)."
        }
      ],
      "relatedDomain": "Design Resilient Architectures"
    },
    {
      "id": "saa-c03-rule-4",
      "title": "S3 Storage Classes & Lifecycle Policies",
      "category": "Architecture Rule",
      "codeSnippet": "Amazon S3 tiers optimize storage spend based on access frequency, minimum storage duration, and retrieval time.",
      "tokens": [
        {
          "fragment": "Design Cost-Optimized Architectures",
          "label": "S3 Storage Classes & Lifecycle Policies",
          "explanation": "S3 Intelligent-Tiering: automatically moves objects with unknown or changing access patterns across tiers with zero retrieval fees.",
          "examTrap": "Picking Glacier Flexible/Deep Archive when an audit requires immediate millisecond first-byte reads."
        }
      ],
      "relatedDomain": "Design Cost-Optimized Architectures"
    },
    {
      "id": "saa-c03-rule-5",
      "title": "ALB vs. NLB vs. CloudFront + S3 OAC",
      "category": "Architecture Rule",
      "codeSnippet": "Selecting the right load balancer and edge caching layer optimizes latency, protocol support, and origin security.",
      "tokens": [
        {
          "fragment": "Design High-Performing Architectures",
          "label": "ALB vs. NLB vs. CloudFront + S3 OAC",
          "explanation": "Application Load Balancer (ALB): Layer 7 HTTP/HTTPS routing based on URL path, host header, or query string.",
          "examTrap": "Exposing S3 static website endpoints publicly instead of using CloudFront + Origin Access Control (OAC)."
        }
      ],
      "relatedDomain": "Design High-Performing Architectures"
    }
  ],
  "interviewScenarios": [
    {
      "id": "saa-c03-sc-1",
      "question": "A private EC2 fleet transfers 50 TB/month to S3 through a NAT Gateway. What is the lowest-cost fix?",
      "contextTags": [
        "SAA-C03",
        "Design Secure Architectures"
      ],
      "keySignals": [
        "Gateway Endpoints are free, update VPC route tables, and support ",
        "Interface Endpoints (AWS PrivateLink) attach an ENI with a privat"
      ],
      "detailedAnswer": "Create an S3 VPC Gateway Endpoint and associate it with the private subnet route table. VPC Endpoints route private-subnet traffic to AWS services privately over the AWS backbone without Internet or NAT Gateways.",
      "commonMistake": "Sending S3/DynamoDB private-subnet traffic through NAT Gateways triggers massive needless per-GB fees."
    },
    {
      "id": "saa-c03-sc-2",
      "question": "An order-processing pipeline requires strict sequence per customer account and zero duplicate charges. Which service fits?",
      "contextTags": [
        "SAA-C03",
        "Design Resilient Architectures"
      ],
      "keySignals": [
        "SQS Standard: near-unlimited TPS, at-least-once delivery, best-ef",
        "SQS FIFO: strict first-in-first-out ordering within a MessageGrou"
      ],
      "detailedAnswer": "Amazon SQS FIFO using customer_id as the MessageGroupId. Managed messaging services decouple producers and consumers to absorb traffic spikes and isolate failures.",
      "commonMistake": "Expecting SQS Standard queues to deliver strict FIFO ordering without deduplication or FIFO queue semantics."
    },
    {
      "id": "saa-c03-sc-3",
      "question": "A reporting dashboard slows down your primary RDS PostgreSQL database every morning. How do you offload the reads?",
      "contextTags": [
        "SAA-C03",
        "Design Resilient Architectures"
      ],
      "keySignals": [
        "RDS Multi-AZ: synchronous replication to a standby in another AZ ",
        "Read Replicas: asynchronous replication (same or cross-region) to"
      ],
      "detailedAnswer": "Create an RDS Read Replica and point the reporting dashboard connection string to the replica endpoint. Database replication modes solve distinct requirements: high availability, read scaling, or cross-region disaster recovery.",
      "commonMistake": "Choosing RDS Read Replicas expecting automatic multi-AZ write failover (Multi-AZ handles write HA)."
    },
    {
      "id": "saa-c03-sc-4",
      "question": "Healthcare images are rarely viewed after 30 days, but doctors need millisecond access when requested. Which tier fits?",
      "contextTags": [
        "SAA-C03",
        "Design Cost-Optimized Architectures"
      ],
      "keySignals": [
        "S3 Intelligent-Tiering: automatically moves objects with unknown ",
        "S3 Glacier Instant Retrieval: millisecond retrieval for medical/c"
      ],
      "detailedAnswer": "S3 Glacier Instant Retrieval. Amazon S3 tiers optimize storage spend based on access frequency, minimum storage duration, and retrieval time.",
      "commonMistake": "Picking Glacier Flexible/Deep Archive when an audit requires immediate millisecond first-byte reads."
    },
    {
      "id": "saa-c03-sc-5",
      "question": "How do you ensure users can only access S3 media files through CloudFront and never via direct S3 URLs?",
      "contextTags": [
        "SAA-C03",
        "Design High-Performing Architectures"
      ],
      "keySignals": [
        "Application Load Balancer (ALB): Layer 7 HTTP/HTTPS routing based",
        "Network Load Balancer (NLB): Layer 4 TCP/UDP ultra-low latency, s"
      ],
      "detailedAnswer": "Configure CloudFront Origin Access Control (OAC) and restrict the S3 bucket policy to the CloudFront distribution ARN. Selecting the right load balancer and edge caching layer optimizes latency, protocol support, and origin security.",
      "commonMistake": "Exposing S3 static website endpoints publicly instead of using CloudFront + Origin Access Control (OAC)."
    },
    {
      "id": "saa-c03-sc-6",
      "question": "A third-party SaaS monitoring tool needs read-only access to your AWS account. What is the secure AWS best practice?",
      "contextTags": [
        "SAA-C03",
        "Design Secure Architectures"
      ],
      "keySignals": [
        "Attach IAM Instance Profiles to EC2 and Execution Roles to Lambda",
        "Use STS AssumeRole with a Trust Policy to grant cross-account acc"
      ],
      "detailedAnswer": "Create a cross-account IAM Role with a trust policy specifying the vendor’s AWS account ID and an ExternalId condition. IAM Roles issue temporary, auto-rotated STS credentials instead of long-lived static IAM user access keys.",
      "commonMistake": "Generating static IAM User access keys for EC2/Lambda workloads instead of dynamic STS IAM Roles."
    }
  ]
};
export default track;

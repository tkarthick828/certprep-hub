export const track = {
  "id": "clf-c02",
  "slug": "clf-c02",
  "code": "CLF-C02",
  "title": "AWS Certified Cloud Practitioner",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "clf-c02-cli-1",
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
      "relatedDomain": "Security and Compliance"
    },
    {
      "id": "clf-c02-cli-2",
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
      "relatedDomain": "Billing, Pricing, and Support"
    },
    {
      "id": "clf-c02-cli-3",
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
      "relatedDomain": "Cloud Concepts"
    },
    {
      "id": "clf-c02-rule-1",
      "title": "AWS Shared Responsibility Model & Core Security Services",
      "category": "Architecture Rule",
      "codeSnippet": "AWS secures the cloud (physical hardware, hypervisor, global infrastructure), while the customer secures what is IN the cloud (IAM, OS patching on EC2, security groups, and data encryption).",
      "tokens": [
        {
          "fragment": "Security and Compliance",
          "label": "AWS Shared Responsibility Model & Core Security Services",
          "explanation": "Managed services like S3, RDS, and Lambda shift OS/platform patching to AWS, leaving data & IAM with the customer.",
          "examTrap": "Assuming AWS patches the guest OS on customer-managed Amazon EC2 instances."
        }
      ],
      "relatedDomain": "Security and Compliance"
    },
    {
      "id": "clf-c02-rule-2",
      "title": "AWS Pricing Models, Cost Explorer & Support Plans",
      "category": "Architecture Rule",
      "codeSnippet": "AWS offers On-Demand, Savings Plans, Reserved Instances, and Spot Instances, alongside Cost Explorer, AWS Budgets, and tiered Support Plans (Basic, Developer, Business, Enterprise).",
      "tokens": [
        {
          "fragment": "Billing, Pricing, and Support",
          "label": "AWS Pricing Models, Cost Explorer & Support Plans",
          "explanation": "Spot Instances offer up to 90% savings for fault-tolerant, interruptible workloads.",
          "examTrap": "Confusing AWS Budgets (proactive alerts) with Cost Explorer (retrospective/forecasting visualization)."
        }
      ],
      "relatedDomain": "Billing, Pricing, and Support"
    },
    {
      "id": "clf-c02-rule-3",
      "title": "Economies of Scale",
      "category": "Architecture Rule",
      "codeSnippet": "The ability to lower costs by leveraging massive global infrastructure and purchasing power from a cloud provider.",
      "tokens": [
        {
          "fragment": "Cloud Concepts",
          "label": "Economies of Scale",
          "explanation": "Lower variable costs per unit",
          "examTrap": "Confusing Economies of Scale with High Availability; one is about cost efficiency, the other about uptime."
        }
      ],
      "relatedDomain": "Cloud Concepts"
    },
    {
      "id": "clf-c02-rule-4",
      "title": "Cloud Deployment Models",
      "category": "Architecture Rule",
      "codeSnippet": "The methods by which cloud infrastructure is hosted and accessed by organizations.",
      "tokens": [
        {
          "fragment": "Cloud Concepts",
          "label": "Cloud Deployment Models",
          "explanation": "Public Cloud: Owned/operated by AWS",
          "examTrap": "Assuming 'Private Cloud' means the cloud provider owns the hardware; it refers to dedicated access."
        }
      ],
      "relatedDomain": "Cloud Concepts"
    },
    {
      "id": "clf-c02-rule-5",
      "title": "AWS Elastic Load Balancing (ELB)",
      "category": "Architecture Rule",
      "codeSnippet": "A service that automatically distributes incoming application traffic across multiple targets like EC2 instances.",
      "tokens": [
        {
          "fragment": "Cloud Technology and Services",
          "label": "AWS Elastic Load Balancing (ELB)",
          "explanation": "Supports Application, Network, and Gateway types",
          "examTrap": "Confusing ELB with Auto Scaling; ELB routes traffic, Auto Scaling adds/removes instances."
        }
      ],
      "relatedDomain": "Cloud Technology and Services"
    }
  ],
  "interviewScenarios": [
    {
      "id": "clf-c02-sc-1",
      "question": "Which service provides on-demand access to AWS SOC 2 and ISO compliance reports?",
      "contextTags": [
        "CLF-C02",
        "Security and Compliance"
      ],
      "keySignals": [
        "Managed services like S3, RDS, and Lambda shift OS/platform patch",
        "AWS Shield Standard protects against DDoS automatically; AWS WAF "
      ],
      "detailedAnswer": "AWS Artifact. AWS secures the cloud (physical hardware, hypervisor, global infrastructure), while the customer secures what is IN the cloud (IAM, OS patching on EC2, security groups, and data encryption).",
      "commonMistake": "Assuming AWS patches the guest OS on customer-managed Amazon EC2 instances."
    },
    {
      "id": "clf-c02-sc-2",
      "question": "A startup needs 24/7 access to Cloud Support Engineers and full AWS Trusted Advisor checks at the lowest cost. Which Support Plan should they choose?",
      "contextTags": [
        "CLF-C02",
        "Billing, Pricing, and Support"
      ],
      "keySignals": [
        "Spot Instances offer up to 90% savings for fault-tolerant, interr",
        "Business Support is the lowest tier with 24/7 phone/chat access a"
      ],
      "detailedAnswer": "AWS Business Support. AWS offers On-Demand, Savings Plans, Reserved Instances, and Spot Instances, alongside Cost Explorer, AWS Budgets, and tiered Support Plans (Basic, Developer, Business, Enterprise).",
      "commonMistake": "Confusing AWS Budgets (proactive alerts) with Cost Explorer (retrospective/forecasting visualization)."
    },
    {
      "id": "clf-c02-sc-3",
      "question": "Does AWS pass the savings from Economies of Scale to customers?",
      "contextTags": [
        "CLF-C02",
        "Cloud Concepts"
      ],
      "keySignals": [
        "Lower variable costs per unit",
        "Bulk hardware purchasing discounts"
      ],
      "detailedAnswer": "Yes, through regular price reductions. The ability to lower costs by leveraging massive global infrastructure and purchasing power from a cloud provider.",
      "commonMistake": "Confusing Economies of Scale with High Availability; one is about cost efficiency, the other about uptime."
    },
    {
      "id": "clf-c02-sc-4",
      "question": "Which model provides the most control over hardware?",
      "contextTags": [
        "CLF-C02",
        "Cloud Concepts"
      ],
      "keySignals": [
        "Public Cloud: Owned/operated by AWS",
        "Private Cloud: Dedicated infrastructure for one organization"
      ],
      "detailedAnswer": "Private Cloud. The methods by which cloud infrastructure is hosted and accessed by organizations.",
      "commonMistake": "Assuming 'Private Cloud' means the cloud provider owns the hardware; it refers to dedicated access."
    },
    {
      "id": "clf-c02-sc-5",
      "question": "Does ELB work across multiple Availability Zones?",
      "contextTags": [
        "CLF-C02",
        "Cloud Technology and Services"
      ],
      "keySignals": [
        "Supports Application, Network, and Gateway types",
        "Increases fault tolerance of applications"
      ],
      "detailedAnswer": "Yes. A service that automatically distributes incoming application traffic across multiple targets like EC2 instances.",
      "commonMistake": "Confusing ELB with Auto Scaling; ELB routes traffic, Auto Scaling adds/removes instances."
    },
    {
      "id": "clf-c02-sc-6",
      "question": "Who is responsible for patching the OS in RDS?",
      "contextTags": [
        "CLF-C02",
        "Cloud Technology and Services"
      ],
      "keySignals": [
        "Automated backups and patching",
        "Supports MySQL, PostgreSQL, Oracle, SQL Server"
      ],
      "detailedAnswer": "AWS. A managed service that makes it easy to set up, operate, and scale a relational database in the cloud.",
      "commonMistake": "Thinking RDS is for unstructured data; it is strictly for relational databases."
    }
  ]
};
export default track;

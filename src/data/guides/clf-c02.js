export const guide = {
  "id": "clf-c02",
  "code": "CLF-C02",
  "title": "AWS Certified Cloud Practitioner",
  "provider": "AWS",
  "topics": [
    {
      "id": "clf-01",
      "domain": "Security and Compliance",
      "title": "AWS Shared Responsibility Model & Core Security Services",
      "definition": "AWS secures the cloud (physical hardware, hypervisor, global infrastructure), while the customer secures what is IN the cloud (IAM, OS patching on EC2, security groups, and data encryption).",
      "characteristics": [
        "Managed services like S3, RDS, and Lambda shift OS/platform patching to AWS, leaving data & IAM with the customer.",
        "AWS Shield Standard protects against DDoS automatically; AWS WAF filters Layer 7 HTTP/HTTPS traffic.",
        "AWS Artifact provides on-demand compliance reports (SOC 2, ISO 27001, PCI-DSS)."
      ],
      "examTip": "Customer = 'Security IN the cloud' (IAM, S3 bucket policies, EC2 OS). AWS = 'Security OF the cloud' (data centers, physical hosts).",
      "commonTrap": "Assuming AWS patches the guest OS on customer-managed Amazon EC2 instances.",
      "quickCheck": {
        "question": "Which service provides on-demand access to AWS SOC 2 and ISO compliance reports?",
        "answer": "AWS Artifact."
      }
    },
    {
      "id": "clf-02",
      "domain": "Billing, Pricing, and Support",
      "title": "AWS Pricing Models, Cost Explorer & Support Plans",
      "definition": "AWS offers On-Demand, Savings Plans, Reserved Instances, and Spot Instances, alongside Cost Explorer, AWS Budgets, and tiered Support Plans (Basic, Developer, Business, Enterprise).",
      "characteristics": [
        "Spot Instances offer up to 90% savings for fault-tolerant, interruptible workloads.",
        "Business Support is the lowest tier with 24/7 phone/chat access and full Trusted Advisor checks; Enterprise adds a Technical Account Manager (TAM).",
        "AWS Budgets alerts you when spend exceeds thresholds; Cost Explorer visualizes historical & forecasted spend."
      ],
      "examTip": "Need a dedicated Technical Account Manager (TAM)? Only Enterprise Support includes a TAM.",
      "commonTrap": "Confusing AWS Budgets (proactive alerts) with Cost Explorer (retrospective/forecasting visualization).",
      "quickCheck": {
        "question": "A startup needs 24/7 access to Cloud Support Engineers and full AWS Trusted Advisor checks at the lowest cost. Which Support Plan should they choose?",
        "answer": "AWS Business Support."
      }
    },
    {
      "id": "clfc02-03",
      "domain": "Cloud Concepts",
      "title": "Economies of Scale",
      "definition": "The ability to lower costs by leveraging massive global infrastructure and purchasing power from a cloud provider.",
      "characteristics": [
        "Lower variable costs per unit",
        "Bulk hardware purchasing discounts",
        "Shared infrastructure across millions of customers"
      ],
      "examTip": "Always link Economies of Scale to the AWS benefit of 'Lower variable costs' in the Cloud Value Proposition.",
      "commonTrap": "Confusing Economies of Scale with High Availability; one is about cost efficiency, the other about uptime.",
      "quickCheck": {
        "question": "Does AWS pass the savings from Economies of Scale to customers?",
        "answer": "Yes, through regular price reductions."
      }
    },
    {
      "id": "clfc02-04",
      "domain": "Cloud Concepts",
      "title": "Cloud Deployment Models",
      "definition": "The methods by which cloud infrastructure is hosted and accessed by organizations.",
      "characteristics": [
        "Public Cloud: Owned/operated by AWS",
        "Private Cloud: Dedicated infrastructure for one organization",
        "Hybrid Cloud: Connectivity between on-premises and AWS"
      ],
      "examTip": "If the question mentions 'keeping legacy data on-premises' while using cloud for bursting, it is always Hybrid.",
      "commonTrap": "Assuming 'Private Cloud' means the cloud provider owns the hardware; it refers to dedicated access.",
      "quickCheck": {
        "question": "Which model provides the most control over hardware?",
        "answer": "Private Cloud."
      }
    },
    {
      "id": "clfc02-05",
      "domain": "Cloud Technology and Services",
      "title": "AWS Elastic Load Balancing (ELB)",
      "definition": "A service that automatically distributes incoming application traffic across multiple targets like EC2 instances.",
      "characteristics": [
        "Supports Application, Network, and Gateway types",
        "Increases fault tolerance of applications",
        "Health checks monitor target status"
      ],
      "examTip": "If an exam question mentions 'distributing traffic' or 'improving availability', think ELB.",
      "commonTrap": "Confusing ELB with Auto Scaling; ELB routes traffic, Auto Scaling adds/removes instances.",
      "quickCheck": {
        "question": "Does ELB work across multiple Availability Zones?",
        "answer": "Yes."
      }
    },
    {
      "id": "clfc02-06",
      "domain": "Cloud Technology and Services",
      "title": "Amazon RDS (Relational Database Service)",
      "definition": "A managed service that makes it easy to set up, operate, and scale a relational database in the cloud.",
      "characteristics": [
        "Automated backups and patching",
        "Supports MySQL, PostgreSQL, Oracle, SQL Server",
        "Multi-AZ deployment for disaster recovery"
      ],
      "examTip": "RDS is 'managed'; you do not have SSH access to the underlying OS of the database server.",
      "commonTrap": "Thinking RDS is for unstructured data; it is strictly for relational databases.",
      "quickCheck": {
        "question": "Who is responsible for patching the OS in RDS?",
        "answer": "AWS."
      }
    },
    {
      "id": "clfc02-07",
      "domain": "Cloud Technology and Services",
      "title": "Amazon S3 Storage Classes",
      "definition": "Different tiers of storage designed for specific access patterns and cost optimization.",
      "characteristics": [
        "S3 Standard for frequent access",
        "S3 Glacier for long-term archival",
        "S3 Intelligent-Tiering for automatic movement"
      ],
      "examTip": "Choose Glacier when the scenario mentions 'archival' or 'data rarely accessed'.",
      "commonTrap": "Selecting S3 Standard for archival data; this is the most expensive option for long-term storage.",
      "quickCheck": {
        "question": "Which S3 class is best for unpredictable access patterns?",
        "answer": "S3 Intelligent-Tiering."
      }
    },
    {
      "id": "clfc02-08",
      "domain": "Cloud Technology and Services",
      "title": "AWS Lambda",
      "definition": "A serverless compute service that lets you run code without provisioning or managing servers.",
      "characteristics": [
        "Event-driven execution",
        "Pay-per-request pricing",
        "Automatic scaling"
      ],
      "examTip": "Lambda is the go-to answer for 'event-driven' or 'serverless' compute tasks.",
      "commonTrap": "Thinking you need to manage the runtime environment; AWS handles the underlying infrastructure entirely.",
      "quickCheck": {
        "question": "Does Lambda have a maximum execution time?",
        "answer": "Yes, 15 minutes."
      }
    },
    {
      "id": "clfc02-09",
      "domain": "Cloud Concepts",
      "title": "Fault Tolerance",
      "definition": "The ability of a system to remain operational even if some components fail.",
      "characteristics": [
        "Redundant components prevent single points of failure",
        "Automatic failover capabilities",
        "Often spans multiple Availability Zones"
      ],
      "examTip": "Fault tolerance implies the system 'continues to function' during a failure, not just recovers.",
      "commonTrap": "Confusing Fault Tolerance with High Availability; High Availability is the goal, Fault Tolerance is the design method.",
      "quickCheck": {
        "question": "Is a single EC2 instance fault tolerant?",
        "answer": "No."
      }
    },
    {
      "id": "clfc02-10",
      "domain": "Cloud Technology and Services",
      "title": "Amazon VPC (Virtual Private Cloud)",
      "definition": "A logically isolated section of the AWS Cloud where you can launch resources in a virtual network.",
      "characteristics": [
        "User-defined IP address range",
        "Subnets define network boundaries",
        "Security Groups act as virtual firewalls"
      ],
      "examTip": "VPC is the foundational network layer; always think of it as your 'private data center' in the cloud.",
      "commonTrap": "Thinking VPCs are global; VPCs are regional resources.",
      "quickCheck": {
        "question": "Can a VPC span multiple Regions?",
        "answer": "No."
      }
    }
  ]
};
export default guide;

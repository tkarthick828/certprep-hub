export const guide = {
  "id": "scs-c02",
  "code": "SCS-C02",
  "title": "AWS Certified Security – Specialty",
  "provider": "AWS",
  "topics": [
    {
      "id": "scs-01",
      "domain": "Data Protection",
      "title": "AWS KMS Key Policies, Grants & Cross-Account Encryption",
      "definition": "AWS KMS controls cryptographic key access via Key Policies (resource-based), IAM Policies, and Grants, requiring explicit Key Policy permission for cross-account decryption.",
      "characteristics": [
        "IAM policies alone CANNOT grant access to a KMS CMK unless the Key Policy explicitly delegates trust to the account (`arn:aws:iam::<acct>:root`).",
        "Use KMS Key Policies + `kms:ViaService` conditions to restrict key usage to specific services (e.g., S3 or EBS).",
        "Amazon GuardDuty detects threats via CloudTrail, VPC Flow Logs, and DNS logs; Security Hub aggregates findings."
      ],
      "examTip": "Cross-account S3 object decryption fails even with S3 bucket policy + IAM access? Check the KMS Key Policy in the source account.",
      "commonTrap": "Assuming an IAM policy in Account B grants access to a KMS key in Account A without updating Account A's KMS Key Policy.",
      "quickCheck": {
        "question": "Account B has full S3 read permissions to an encrypted bucket in Account A, but `GetObject` fails with AccessDenied. What is missing?",
        "answer": "Permission for Account B's IAM principal in Account A's KMS Key Policy (`kms:Decrypt`)."
      }
    },
    {
      "id": "scsc02-02",
      "domain": "Threat Detection and Incident Response",
      "title": "Amazon GuardDuty Automated Forensics",
      "definition": "Amazon GuardDuty is a continuous security monitoring service that analyzes CloudTrail logs, VPC Flow Logs, and DNS logs to identify unauthorized behavior and potential compromises.",
      "characteristics": [
        "Integrates directly with AWS Security Hub and Amazon EventBridge",
        "Analyzes S3 data events and EKS audit logs for threat patterns",
        "Uses machine learning, anomaly detection, and integrated threat intelligence"
      ],
      "examTip": "When asked to automatically isolate a compromised EC2 instance or trigger a remediation workflow upon a threat finding, combine GuardDuty with EventBridge and AWS Systems Manager Automation.",
      "commonTrap": "Assuming GuardDuty requires manual log parsing or agent installation on EC2 instances; it operates entirely out-of-band via hypervisor and service logs.",
      "quickCheck": {
        "question": "What AWS service can be paired with GuardDuty to automatically trigger a Lambda remediation function upon finding generation?",
        "answer": "Amazon EventBridge"
      }
    },
    {
      "id": "scsc02-03",
      "domain": "Threat Detection and Incident Response",
      "title": "AWS Detective Graph Analysis",
      "definition": "Amazon Detective analyzes log data from multiple AWS sources to help security teams rapidly investigate and identify the root cause of security findings or suspicious activities.",
      "characteristics": [
        "Automatically aggregates and normalizes VPC Flow Logs, CloudTrail, and GuardDuty findings",
        "Builds a unified, interactive graph model representing resource behaviors over a year",
        "Simplifies forensic timelines by visualizing entity interactions like IP addresses and IAM roles"
      ],
      "examTip": "Use GuardDuty to detect the threat, Security Hub to aggregate findings, and Amazon Detective to investigate the 'blast radius' and root cause.",
      "commonTrap": "Confusing Detective with GuardDuty; GuardDuty finds threats, whereas Detective investigates how and why the threat occurred.",
      "quickCheck": {
        "question": "Which service uses machine learning to automatically build a linked graph of AWS resource interactions for forensics?",
        "answer": "Amazon Detective"
      }
    },
    {
      "id": "scsc02-04",
      "domain": "Security Logging and Monitoring",
      "title": "AWS CloudTrail Multi-Region Trails & Log Validation",
      "definition": "CloudTrail records AWS API calls and related events for governance, compliance, operational auditing, and risk auditing across your AWS infrastructure.",
      "characteristics": [
        "Supports log file integrity validation using SHA-256 cryptographic hashing",
        "Enables multi-region trails by default to capture activities globally",
        "Integrates with Amazon CloudWatch Logs for real-time alerting and metric filtering"
      ],
      "examTip": "If an exam question asks how to prove that CloudTrail log files have not been modified or tampered with since creation, enable log file validation.",
      "commonTrap": "Believing that a standard S3 bucket versioning configuration alone protects against sophisticated log tampering without using CloudTrail built-in digest files.",
      "quickCheck": {
        "question": "What feature should you enable on CloudTrail to verify that log files were not modified after delivery?",
        "answer": "Log file validation"
      }
    },
    {
      "id": "scsc02-05",
      "domain": "Security Logging and Monitoring",
      "title": "Amazon CloudWatch Metric Filters and Alarms",
      "definition": "CloudWatch Metric Filters convert log data from CloudWatch Logs into numeric CloudWatch metrics that can trigger alarms and automated response actions.",
      "characteristics": [
        "Extracts specific patterns like unauthorized API calls or root login events from log streams",
        "Triggers CloudWatch Alarms based on threshold violations over defined evaluation periods",
        "Publishes alarm state changes to Amazon SNS topics for notification or incident ticketing"
      ],
      "examTip": "For real-time security alerts on specific CloudTrail events, use CloudWatch Log Metric Filters coupled with CloudWatch Alarms.",
      "commonTrap": "Relying solely on AWS Trusted Advisor for real-time security incident detection instead of event-driven CloudWatch log monitoring.",
      "quickCheck": {
        "question": "What component is required to turn a text pattern found in CloudWatch Logs into a value that an alarm can monitor?",
        "answer": "Metric filter"
      }
    },
    {
      "id": "scsc02-06",
      "domain": "Infrastructure Security",
      "title": "AWS Network Firewall Stateless and Stateful Rules",
      "definition": "AWS Network Firewall is a managed network security service that makes it easy to deploy essential network protections for all your Amazon VPCs.",
      "characteristics": [
        "Supports stateful rule groups that inspect traffic context across multiple packets",
        "Supports stateless rule groups for quick drop or pass actions based on single packets",
        "Integrates with Suricata-compatible open-source rule syntax for advanced payload inspection"
      ],
      "examTip": "Use AWS Network Firewall when you need centralized traffic inspection (domain name filtering, intrusion prevention) across multiple VPCs via Transit Gateway.",
      "commonTrap": "Confusing Security Groups (stateful instance-level firewalls), Network ACLs (stateless subnet-level firewalls), and AWS Network Firewall (centralized VPC-level firewall).",
      "quickCheck": {
        "question": "Which firewall rule type evaluates packets independently without regard to the packet context or connection state?",
        "answer": "Stateless rule"
      }
    },
    {
      "id": "scsc02-07",
      "domain": "Infrastructure Security",
      "title": "AWS Shield Advanced and WAF Integration",
      "definition": "AWS Shield Advanced is a managed DDoS protection service that safeguards applications running on AWS against volumetric, state exhaustion, and application-layer attacks.",
      "characteristics": [
        "Provides 24/7 access to the AWS DDoS Response Team (DRT)",
        "Protects Elastic Load Balancers, CloudFront distributions, and Route 53 zones",
        "Offers cost protection against scaling spikes resulting from DDoS attacks"
      ],
      "examTip": "Always pair AWS Shield Advanced with AWS WAF for Layer 7 protection (like SQL injection or HTTP floods) to achieve comprehensive mitigation.",
      "commonTrap": "Thinking AWS Shield Advanced is automatically configured to block all application-layer attacks without attaching a Web ACL.",
      "quickCheck": {
        "question": "What specialized AWS team can assist customers directly during an active, severe DDoS attack?",
        "answer": "AWS DDoS Response Team (DRT)"
      }
    },
    {
      "id": "scsc02-08",
      "domain": "Identity and Access Management",
      "title": "IAM Access Analyzer and External Access Findings",
      "definition": "IAM Access Analyzer helps you identify resources in your organization that are shared with external entities, utilizing automated logic-based reasoning.",
      "characteristics": [
        "Analyzes resource policies for S3 buckets, KMS keys, IAM roles, and secrets",
        "Generates findings for active external access without requiring historical access logs",
        "Validates new IAM policies against custom security policies before deployment"
      ],
      "examTip": "If a question asks how to continuously audit resource policies to ensure S3 buckets or IAM roles are not accidentally exposed to external accounts, enable IAM Access Analyzer.",
      "commonTrap": "Confusing IAM Access Analyzer with CloudTrail or GuardDuty; Access Analyzer inspects static resource-based policies using automated reasoning, not runtime behavior.",
      "quickCheck": {
        "question": "What mathematical technique does IAM Access Analyzer use to analyze resource policies for unintended access?",
        "answer": "Automated reasoning"
      }
    },
    {
      "id": "scsc02-09",
      "domain": "Identity and Access Management",
      "title": "AWS IAM Identity Center Cross-Account Architecture",
      "definition": "AWS IAM Identity Center is the central place to set up and manage SSO access to your AWS accounts and cloud applications securely.",
      "characteristics": [
        "Integrates with external identity providers (IdPs) via SAML 2.0 (e.g., Azure AD, Okta)",
        "Provisions pre-configured permission sets directly to target accounts via AWS Organizations",
        "Replaces the need for managing static IAM users or cross-account access keys"
      ],
      "examTip": "When a question requires centralized workforce authentication and fine-grained role assignment across hundreds of AWS accounts, recommend IAM Identity Center.",
      "commonTrap": "Using legacy cross-account IAM roles with static credentials instead of modern federated access through IAM Identity Center.",
      "quickCheck": {
        "question": "What protocol does IAM Identity Center use to integrate with enterprise third-party identity providers?",
        "answer": "SAML 2.0"
      }
    },
    {
      "id": "scsc02-10",
      "domain": "Management and Security Governance",
      "title": "AWS Control Tower Guardrails and Account Factory",
      "definition": "AWS Control Tower automates the setup of a new, secure multi-account AWS environment based on best practices and predefined governance rules called guardrails.",
      "characteristics": [
        "Deploys Preventative guardrails via Service Control Policies (SCPs)",
        "Deploys Detective guardrails via AWS Config rules and automated remediation",
        "Uses Account Factory to provision pre-configured, standardized AWS accounts"
      ],
      "examTip": "Choose Control Tower when an enterprise needs an automated landing zone with mandatory security guardrails across an entire AWS Organization.",
      "commonTrap": "Modifying Control Tower managed SCPs directly in the AWS Organizations console instead of updating them via Control Tower customization mechanisms.",
      "quickCheck": {
        "question": "What type of Control Tower guardrail blocks non-compliant actions from occurring using Service Control Policies?",
        "answer": "Preventative guardrail"
      }
    }
  ]
};
export default guide;

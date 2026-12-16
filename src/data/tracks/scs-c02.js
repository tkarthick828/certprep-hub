export const track = {
  "id": "scs-c02",
  "slug": "scs-c02",
  "code": "SCS-C02",
  "title": "AWS Certified Security – Specialty",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "scs-c02-cli-1",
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
      "relatedDomain": "Data Protection"
    },
    {
      "id": "scs-c02-cli-2",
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
      "relatedDomain": "Threat Detection and Incident Response"
    },
    {
      "id": "scs-c02-cli-3",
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
      "relatedDomain": "Threat Detection and Incident Response"
    },
    {
      "id": "scs-c02-rule-1",
      "title": "AWS KMS Key Policies, Grants & Cross-Account Encryption",
      "category": "Architecture Rule",
      "codeSnippet": "AWS KMS controls cryptographic key access via Key Policies (resource-based), IAM Policies, and Grants, requiring explicit Key Policy permission for cross-account decryption.",
      "tokens": [
        {
          "fragment": "Data Protection",
          "label": "AWS KMS Key Policies, Grants & Cross-Account Encryption",
          "explanation": "IAM policies alone CANNOT grant access to a KMS CMK unless the Key Policy explicitly delegates trust to the account (`arn:aws:iam::<acct>:root`).",
          "examTrap": "Assuming an IAM policy in Account B grants access to a KMS key in Account A without updating Account A's KMS Key Policy."
        }
      ],
      "relatedDomain": "Data Protection"
    },
    {
      "id": "scs-c02-rule-2",
      "title": "Amazon GuardDuty Automated Forensics",
      "category": "Architecture Rule",
      "codeSnippet": "Amazon GuardDuty is a continuous security monitoring service that analyzes CloudTrail logs, VPC Flow Logs, and DNS logs to identify unauthorized behavior and potential compromises.",
      "tokens": [
        {
          "fragment": "Threat Detection and Incident Response",
          "label": "Amazon GuardDuty Automated Forensics",
          "explanation": "Integrates directly with AWS Security Hub and Amazon EventBridge",
          "examTrap": "Assuming GuardDuty requires manual log parsing or agent installation on EC2 instances; it operates entirely out-of-band via hypervisor and service logs."
        }
      ],
      "relatedDomain": "Threat Detection and Incident Response"
    },
    {
      "id": "scs-c02-rule-3",
      "title": "AWS Detective Graph Analysis",
      "category": "Architecture Rule",
      "codeSnippet": "Amazon Detective analyzes log data from multiple AWS sources to help security teams rapidly investigate and identify the root cause of security findings or suspicious activities.",
      "tokens": [
        {
          "fragment": "Threat Detection and Incident Response",
          "label": "AWS Detective Graph Analysis",
          "explanation": "Automatically aggregates and normalizes VPC Flow Logs, CloudTrail, and GuardDuty findings",
          "examTrap": "Confusing Detective with GuardDuty; GuardDuty finds threats, whereas Detective investigates how and why the threat occurred."
        }
      ],
      "relatedDomain": "Threat Detection and Incident Response"
    },
    {
      "id": "scs-c02-rule-4",
      "title": "AWS CloudTrail Multi-Region Trails & Log Validation",
      "category": "Architecture Rule",
      "codeSnippet": "CloudTrail records AWS API calls and related events for governance, compliance, operational auditing, and risk auditing across your AWS infrastructure.",
      "tokens": [
        {
          "fragment": "Security Logging and Monitoring",
          "label": "AWS CloudTrail Multi-Region Trails & Log Validation",
          "explanation": "Supports log file integrity validation using SHA-256 cryptographic hashing",
          "examTrap": "Believing that a standard S3 bucket versioning configuration alone protects against sophisticated log tampering without using CloudTrail built-in digest files."
        }
      ],
      "relatedDomain": "Security Logging and Monitoring"
    },
    {
      "id": "scs-c02-rule-5",
      "title": "Amazon CloudWatch Metric Filters and Alarms",
      "category": "Architecture Rule",
      "codeSnippet": "CloudWatch Metric Filters convert log data from CloudWatch Logs into numeric CloudWatch metrics that can trigger alarms and automated response actions.",
      "tokens": [
        {
          "fragment": "Security Logging and Monitoring",
          "label": "Amazon CloudWatch Metric Filters and Alarms",
          "explanation": "Extracts specific patterns like unauthorized API calls or root login events from log streams",
          "examTrap": "Relying solely on AWS Trusted Advisor for real-time security incident detection instead of event-driven CloudWatch log monitoring."
        }
      ],
      "relatedDomain": "Security Logging and Monitoring"
    }
  ],
  "interviewScenarios": [
    {
      "id": "scs-c02-sc-1",
      "question": "Account B has full S3 read permissions to an encrypted bucket in Account A, but `GetObject` fails with AccessDenied. What is missing?",
      "contextTags": [
        "SCS-C02",
        "Data Protection"
      ],
      "keySignals": [
        "IAM policies alone CANNOT grant access to a KMS CMK unless the Ke",
        "Use KMS Key Policies + `kms:ViaService` conditions to restrict ke"
      ],
      "detailedAnswer": "Permission for Account B's IAM principal in Account A's KMS Key Policy (`kms:Decrypt`). AWS KMS controls cryptographic key access via Key Policies (resource-based), IAM Policies, and Grants, requiring explicit Key Policy permission for cross-account decryption.",
      "commonMistake": "Assuming an IAM policy in Account B grants access to a KMS key in Account A without updating Account A's KMS Key Policy."
    },
    {
      "id": "scs-c02-sc-2",
      "question": "What AWS service can be paired with GuardDuty to automatically trigger a Lambda remediation function upon finding generation?",
      "contextTags": [
        "SCS-C02",
        "Threat Detection and Incident Response"
      ],
      "keySignals": [
        "Integrates directly with AWS Security Hub and Amazon EventBridge",
        "Analyzes S3 data events and EKS audit logs for threat patterns"
      ],
      "detailedAnswer": "Amazon EventBridge Amazon GuardDuty is a continuous security monitoring service that analyzes CloudTrail logs, VPC Flow Logs, and DNS logs to identify unauthorized behavior and potential compromises.",
      "commonMistake": "Assuming GuardDuty requires manual log parsing or agent installation on EC2 instances; it operates entirely out-of-band via hypervisor and service logs."
    },
    {
      "id": "scs-c02-sc-3",
      "question": "Which service uses machine learning to automatically build a linked graph of AWS resource interactions for forensics?",
      "contextTags": [
        "SCS-C02",
        "Threat Detection and Incident Response"
      ],
      "keySignals": [
        "Automatically aggregates and normalizes VPC Flow Logs, CloudTrail",
        "Builds a unified, interactive graph model representing resource b"
      ],
      "detailedAnswer": "Amazon Detective Amazon Detective analyzes log data from multiple AWS sources to help security teams rapidly investigate and identify the root cause of security findings or suspicious activities.",
      "commonMistake": "Confusing Detective with GuardDuty; GuardDuty finds threats, whereas Detective investigates how and why the threat occurred."
    },
    {
      "id": "scs-c02-sc-4",
      "question": "What feature should you enable on CloudTrail to verify that log files were not modified after delivery?",
      "contextTags": [
        "SCS-C02",
        "Security Logging and Monitoring"
      ],
      "keySignals": [
        "Supports log file integrity validation using SHA-256 cryptographi",
        "Enables multi-region trails by default to capture activities glob"
      ],
      "detailedAnswer": "Log file validation CloudTrail records AWS API calls and related events for governance, compliance, operational auditing, and risk auditing across your AWS infrastructure.",
      "commonMistake": "Believing that a standard S3 bucket versioning configuration alone protects against sophisticated log tampering without using CloudTrail built-in digest files."
    },
    {
      "id": "scs-c02-sc-5",
      "question": "What component is required to turn a text pattern found in CloudWatch Logs into a value that an alarm can monitor?",
      "contextTags": [
        "SCS-C02",
        "Security Logging and Monitoring"
      ],
      "keySignals": [
        "Extracts specific patterns like unauthorized API calls or root lo",
        "Triggers CloudWatch Alarms based on threshold violations over def"
      ],
      "detailedAnswer": "Metric filter CloudWatch Metric Filters convert log data from CloudWatch Logs into numeric CloudWatch metrics that can trigger alarms and automated response actions.",
      "commonMistake": "Relying solely on AWS Trusted Advisor for real-time security incident detection instead of event-driven CloudWatch log monitoring."
    },
    {
      "id": "scs-c02-sc-6",
      "question": "Which firewall rule type evaluates packets independently without regard to the packet context or connection state?",
      "contextTags": [
        "SCS-C02",
        "Infrastructure Security"
      ],
      "keySignals": [
        "Supports stateful rule groups that inspect traffic context across",
        "Supports stateless rule groups for quick drop or pass actions bas"
      ],
      "detailedAnswer": "Stateless rule AWS Network Firewall is a managed network security service that makes it easy to deploy essential network protections for all your Amazon VPCs.",
      "commonMistake": "Confusing Security Groups (stateful instance-level firewalls), Network ACLs (stateless subnet-level firewalls), and AWS Network Firewall (centralized VPC-level firewall)."
    }
  ]
};
export default track;

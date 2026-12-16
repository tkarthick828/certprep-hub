export const track = {
  "id": "sap-c02",
  "slug": "sap-c02",
  "code": "SAP-C02",
  "title": "AWS Certified Solutions Architect – Professional",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "sap-c02-cli-1",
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
      "relatedDomain": "Design Solutions for Organizational Complexity"
    },
    {
      "id": "sap-c02-cli-2",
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
      "relatedDomain": "Design for New Solutions"
    },
    {
      "id": "sap-c02-cli-3",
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
      "relatedDomain": "Design for New Solutions"
    },
    {
      "id": "sap-c02-rule-1",
      "title": "AWS Organizations, SCPs, Transit Gateway & RAM",
      "category": "Architecture Rule",
      "codeSnippet": "Multi-account AWS architectures use AWS Organizations with Service Control Policies (SCPs) for guardrails, Transit Gateway for hub-and-spoke networking, and AWS RAM to share subnets and Gateways.",
      "tokens": [
        {
          "fragment": "Design Solutions for Organizational Complexity",
          "label": "AWS Organizations, SCPs, Transit Gateway & RAM",
          "explanation": "SCPs define maximum available permissions (they never grant permissions) and do not affect the management account.",
          "examTrap": "Assuming an SCP grants IAM permissions without an explicit Allow in the member account's IAM policy."
        }
      ],
      "relatedDomain": "Design Solutions for Organizational Complexity"
    },
    {
      "id": "sap-c02-rule-2",
      "title": "Multi-Region Active-Active with DynamoDB Global Tables",
      "category": "Architecture Rule",
      "codeSnippet": "A high-availability architecture utilizing globally distributed databases and latency-based routing to serve users from the nearest region with multi-master replication.",
      "tokens": [
        {
          "fragment": "Design for New Solutions",
          "label": "Multi-Region Active-Active with DynamoDB Global Tables",
          "explanation": "Provides sub-10-millisecond read and write performance globally",
          "examTrap": "Assuming Global Tables provide strong consistency globally; they offer eventual consistency across regions within one second."
        }
      ],
      "relatedDomain": "Design for New Solutions"
    },
    {
      "id": "sap-c02-rule-3",
      "title": "Serverless Event-Driven Architecture with EventBridge",
      "category": "Architecture Rule",
      "codeSnippet": "A decoupled integration pattern using Amazon EventBridge to route events from various sources to targets based on declarative routing rules.",
      "tokens": [
        {
          "fragment": "Design for New Solutions",
          "label": "Serverless Event-Driven Architecture with EventBridge",
          "explanation": "Supports schema registry and discovery for payload validation",
          "examTrap": "Confusing SNS/SQS point-to-point messaging with EventBridge content-based filtering and multi-destination fan-out buses."
        }
      ],
      "relatedDomain": "Design for New Solutions"
    },
    {
      "id": "sap-c02-rule-4",
      "title": "Secure Microservices with Amazon ECS and Service Connect",
      "category": "Architecture Rule",
      "codeSnippet": "A networking feature for Amazon ECS that simplifies service-to-service communication, service discovery, and traffic telemetry without sidecar proxies.",
      "tokens": [
        {
          "fragment": "Design for New Solutions",
          "label": "Secure Microservices with Amazon ECS and Service Connect",
          "explanation": "Manages traffic routing using an Envoy-based infrastructure managed natively by ECS",
          "examTrap": "Assuming AWS App Mesh is still the recommended default for simple ECS-only multi-service traffic management over newer native options like Service Connect."
        }
      ],
      "relatedDomain": "Design for New Solutions"
    },
    {
      "id": "sap-c02-rule-5",
      "title": "Cost Optimization with Compute Savings Plans and Spot",
      "category": "Architecture Rule",
      "codeSnippet": "A flexible pricing model offering lower rates on compute usage in exchange for a commitment to a consistent amount of usage over a 1 or 3-year term.",
      "tokens": [
        {
          "fragment": "Continuous Improvement for Existing Solutions",
          "label": "Cost Optimization with Compute Savings Plans and Spot",
          "explanation": "Applies across EC2, Fargate, and AWS Lambda based on hourly spend commitment",
          "examTrap": "Confusing Instance Savings Plans with Compute Savings Plans; Instance Savings Plans lock you into a specific instance family within a region."
        }
      ],
      "relatedDomain": "Continuous Improvement for Existing Solutions"
    }
  ],
  "interviewScenarios": [
    {
      "id": "sap-c02-sc-1",
      "question": "A company wants to share a centralized inspection VPC's Transit Gateway across all accounts in AWS Organizations. Which service shares the TGW?",
      "contextTags": [
        "SAP-C02",
        "Design Solutions for Organizational Complexity"
      ],
      "keySignals": [
        "SCPs define maximum available permissions (they never grant permi",
        "Transit Gateway connects thousands of VPCs and Direct Connect / V"
      ],
      "detailedAnswer": "AWS Resource Access Manager (RAM). Multi-account AWS architectures use AWS Organizations with Service Control Policies (SCPs) for guardrails, Transit Gateway for hub-and-spoke networking, and AWS RAM to share subnets and Gateways.",
      "commonMistake": "Assuming an SCP grants IAM permissions without an explicit Allow in the member account's IAM policy."
    },
    {
      "id": "sap-c02-sc-2",
      "question": "What is the primary replication mechanism used by DynamoDB Global Tables?",
      "contextTags": [
        "SAP-C02",
        "Design for New Solutions"
      ],
      "keySignals": [
        "Provides sub-10-millisecond read and write performance globally",
        "Uses DynamoDB streams under the hood for asynchronous multi-way r"
      ],
      "detailedAnswer": "DynamoDB Streams A high-availability architecture utilizing globally distributed databases and latency-based routing to serve users from the nearest region with multi-master replication.",
      "commonMistake": "Assuming Global Tables provide strong consistency globally; they offer eventual consistency across regions within one second."
    },
    {
      "id": "sap-c02-sc-3",
      "question": "Which service should you use for content-based event routing between decoupled SaaS applications?",
      "contextTags": [
        "SAP-C02",
        "Design for New Solutions"
      ],
      "keySignals": [
        "Supports schema registry and discovery for payload validation",
        "Integrates natively with over 200 AWS services and third-party Sa"
      ],
      "detailedAnswer": "Amazon EventBridge A decoupled integration pattern using Amazon EventBridge to route events from various sources to targets based on declarative routing rules.",
      "commonMistake": "Confusing SNS/SQS point-to-point messaging with EventBridge content-based filtering and multi-destination fan-out buses."
    },
    {
      "id": "sap-c02-sc-4",
      "question": "What proxy technology powers ECS Service Connect under the hood?",
      "contextTags": [
        "SAP-C02",
        "Design for New Solutions"
      ],
      "keySignals": [
        "Manages traffic routing using an Envoy-based infrastructure manag",
        "Provides automatic service discovery across different Amazon VPCs"
      ],
      "detailedAnswer": "Envoy A networking feature for Amazon ECS that simplifies service-to-service communication, service discovery, and traffic telemetry without sidecar proxies.",
      "commonMistake": "Assuming AWS App Mesh is still the recommended default for simple ECS-only multi-service traffic management over newer native options like Service Connect."
    },
    {
      "id": "sap-c02-sc-5",
      "question": "Which Savings Plan offers the highest degree of flexibility across instance families and regions?",
      "contextTags": [
        "SAP-C02",
        "Continuous Improvement for Existing Solutions"
      ],
      "keySignals": [
        "Applies across EC2, Fargate, and AWS Lambda based on hourly spend",
        "Automatically applies to the most cost-effective instances regard"
      ],
      "detailedAnswer": "Compute Savings Plans A flexible pricing model offering lower rates on compute usage in exchange for a commitment to a consistent amount of usage over a 1 or 3-year term.",
      "commonMistake": "Confusing Instance Savings Plans with Compute Savings Plans; Instance Savings Plans lock you into a specific instance family within a region."
    },
    {
      "id": "sap-c02-sc-6",
      "question": "Which AWS service executes the remediation actions triggered by AWS Config?",
      "contextTags": [
        "SAP-C02",
        "Continuous Improvement for Existing Solutions"
      ],
      "keySignals": [
        "Triggers automatic remediation via SSM documents within seconds o",
        "Supports custom AWS Config rules written in Python or Node"
      ],
      "detailedAnswer": "AWS Systems Manager Automation A continuous compliance framework that assesses resource configurations against desired policies using automated Systems Manager Automation documents.",
      "commonMistake": "Relying solely on AWS Trusted Advisor for real-time automated resource remediation instead of AWS Config rules and SSM."
    }
  ]
};
export default track;

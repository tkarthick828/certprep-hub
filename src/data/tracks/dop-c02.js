export const track = {
  "id": "dop-c02",
  "slug": "dop-c02",
  "code": "DOP-C02",
  "title": "AWS Certified DevOps Engineer – Professional",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "dop-c02-cli-1",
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
      "relatedDomain": "SDLC Automation"
    },
    {
      "id": "dop-c02-cli-2",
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
      "relatedDomain": "Configuration Management and IaC"
    },
    {
      "id": "dop-c02-cli-3",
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
      "relatedDomain": "Resilient Cloud Solutions"
    },
    {
      "id": "dop-c02-rule-1",
      "title": "CodePipeline, CodeBuild & Zero-Downtime Deployment Strategies",
      "category": "Architecture Rule",
      "codeSnippet": "AWS CodePipeline orchestrates source, build (CodeBuild), and deployment (CodeDeploy / CloudFormation) stages using Blue/Green, Canary, or Rolling strategies.",
      "tokens": [
        {
          "fragment": "SDLC Automation",
          "label": "CodePipeline, CodeBuild & Zero-Downtime Deployment Strategies",
          "explanation": "Blue/Green deployments shift traffic via ALB/Route 53 for instant rollback with zero downtime.",
          "examTrap": "Using In-Place rolling updates when the requirement demands instant traffic-shift rollback."
        }
      ],
      "relatedDomain": "SDLC Automation"
    },
    {
      "id": "dop-c02-rule-2",
      "title": "CloudFormation StackSets, Drift Detection & Parameter Store",
      "category": "Architecture Rule",
      "codeSnippet": "AWS CloudFormation provisions infrastructure as code across accounts/regions via StackSets, detects manual console changes via Drift Detection, and injects secrets via Secrets Manager / SSM Parameter Store.",
      "tokens": [
        {
          "fragment": "Configuration Management and IaC",
          "label": "CloudFormation StackSets, Drift Detection & Parameter Store",
          "explanation": "Use `DeletionPolicy: Retain` on RDS/S3 resources to prevent accidental data loss on stack deletion.",
          "examTrap": "Hardcoding database passwords in CloudFormation `Parameters` without `NoEcho: true` or dynamic references (`{{resolve:secretsmanager:...}}`)."
        }
      ],
      "relatedDomain": "Configuration Management and IaC"
    },
    {
      "id": "dop-c02-rule-3",
      "title": "Route 53 Application Recovery Controller",
      "category": "Architecture Rule",
      "codeSnippet": "A service that helps you manage and coordinate failover for applications across multiple AWS Regions to achieve high availability.",
      "tokens": [
        {
          "fragment": "Resilient Cloud Solutions",
          "label": "Route 53 Application Recovery Controller",
          "explanation": "Uses routing controls to shift traffic between regions",
          "examTrap": "Confusing ARC with simple Route 53 failover records; ARC handles complex multi-resource state management."
        }
      ],
      "relatedDomain": "Resilient Cloud Solutions"
    },
    {
      "id": "dop-c02-rule-4",
      "title": "DynamoDB Global Tables",
      "category": "Architecture Rule",
      "codeSnippet": "A fully managed, multi-region, and multi-active database that provides fast local read and write performance for globally distributed applications.",
      "tokens": [
        {
          "fragment": "Resilient Cloud Solutions",
          "label": "DynamoDB Global Tables",
          "explanation": "Uses multi-master replication across selected AWS regions",
          "examTrap": "Assuming you need to manage the replication logic; DynamoDB handles all underlying infrastructure."
        }
      ],
      "relatedDomain": "Resilient Cloud Solutions"
    },
    {
      "id": "dop-c02-rule-5",
      "title": "CloudWatch Contributor Insights",
      "category": "Architecture Rule",
      "codeSnippet": "A feature that analyzes log data to create time-series visualizations of the top contributors influencing system performance.",
      "tokens": [
        {
          "fragment": "Monitoring and Logging",
          "label": "CloudWatch Contributor Insights",
          "explanation": "Identifies top N talkers in network traffic or application logs",
          "examTrap": "Configuring standard CloudWatch Metrics when you need to parse log content for specific patterns."
        }
      ],
      "relatedDomain": "Monitoring and Logging"
    }
  ],
  "interviewScenarios": [
    {
      "id": "dop-c02-sc-1",
      "question": "A CodeDeploy ECS deployment must test the new task set on a test listener before shifting production traffic. Which deployment type supports this?",
      "contextTags": [
        "DOP-C02",
        "SDLC Automation"
      ],
      "keySignals": [
        "Blue/Green deployments shift traffic via ALB/Route 53 for instant",
        "CodeDeploy `appspec"
      ],
      "detailedAnswer": "Blue/Green deployment with ALB test and production listeners. AWS CodePipeline orchestrates source, build (CodeBuild), and deployment (CodeDeploy / CloudFormation) stages using Blue/Green, Canary, or Rolling strategies.",
      "commonMistake": "Using In-Place rolling updates when the requirement demands instant traffic-shift rollback."
    },
    {
      "id": "dop-c02-sc-2",
      "question": "An engineer suspects someone manually modified a Security Group created by CloudFormation. How do you verify?",
      "contextTags": [
        "DOP-C02",
        "Configuration Management and IaC"
      ],
      "keySignals": [
        "Use `DeletionPolicy: Retain` on RDS/S3 resources to prevent accid",
        "CloudFormation StackSets deploy stacks across multiple AWS accoun"
      ],
      "detailedAnswer": "Run CloudFormation Drift Detection on the stack. AWS CloudFormation provisions infrastructure as code across accounts/regions via StackSets, detects manual console changes via Drift Detection, and injects secrets via Secrets Manager / SSM Parameter Store.",
      "commonMistake": "Hardcoding database passwords in CloudFormation `Parameters` without `NoEcho: true` or dynamic references (`{{resolve:secretsmanager:...}}`)."
    },
    {
      "id": "dop-c02-sc-3",
      "question": "Does ARC replace standard health checks?",
      "contextTags": [
        "DOP-C02",
        "Resilient Cloud Solutions"
      ],
      "keySignals": [
        "Uses routing controls to shift traffic between regions",
        "Provides readiness checks to ensure resources are prepared for fa"
      ],
      "detailedAnswer": "No, it works alongside them to provide granular control over regional traffic routing. A service that helps you manage and coordinate failover for applications across multiple AWS Regions to achieve high availability.",
      "commonMistake": "Confusing ARC with simple Route 53 failover records; ARC handles complex multi-resource state management."
    },
    {
      "id": "dop-c02-sc-4",
      "question": "What is the conflict resolution strategy for Global Tables?",
      "contextTags": [
        "DOP-C02",
        "Resilient Cloud Solutions"
      ],
      "keySignals": [
        "Uses multi-master replication across selected AWS regions",
        "Resolves conflicts using a last-writer-wins reconciliation policy"
      ],
      "detailedAnswer": "Last-writer-wins based on the timestamp. A fully managed, multi-region, and multi-active database that provides fast local read and write performance for globally distributed applications.",
      "commonMistake": "Assuming you need to manage the replication logic; DynamoDB handles all underlying infrastructure."
    },
    {
      "id": "dop-c02-sc-5",
      "question": "Can Contributor Insights monitor custom log formats?",
      "contextTags": [
        "DOP-C02",
        "Monitoring and Logging"
      ],
      "keySignals": [
        "Identifies top N talkers in network traffic or application logs",
        "Uses automated rules to parse log streams"
      ],
      "detailedAnswer": "Yes, by defining custom log patterns using JSON or regex. A feature that analyzes log data to create time-series visualizations of the top contributors influencing system performance.",
      "commonMistake": "Configuring standard CloudWatch Metrics when you need to parse log content for specific patterns."
    },
    {
      "id": "dop-c02-sc-6",
      "question": "What is the primary prerequisite for ServiceLens?",
      "contextTags": [
        "DOP-C02",
        "Monitoring and Logging"
      ],
      "keySignals": [
        "Maps dependencies between services using X-Ray data",
        "Correlates CloudWatch alarms with specific trace segments"
      ],
      "detailedAnswer": "X-Ray instrumentation and CloudWatch logging. A tool that visualizes the health and performance of your microservices by integrating metrics, logs, and traces.",
      "commonMistake": "Thinking it is only for infrastructure metrics; it is primarily for distributed tracing and service correlation."
    }
  ]
};
export default track;

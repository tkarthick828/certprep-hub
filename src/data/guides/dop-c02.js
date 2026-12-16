export const guide = {
  "id": "dop-c02",
  "code": "DOP-C02",
  "title": "AWS Certified DevOps Engineer – Professional",
  "provider": "AWS",
  "topics": [
    {
      "id": "dop-01",
      "domain": "SDLC Automation",
      "title": "CodePipeline, CodeBuild & Zero-Downtime Deployment Strategies",
      "definition": "AWS CodePipeline orchestrates source, build (CodeBuild), and deployment (CodeDeploy / CloudFormation) stages using Blue/Green, Canary, or Rolling strategies.",
      "characteristics": [
        "Blue/Green deployments shift traffic via ALB/Route 53 for instant rollback with zero downtime.",
        "CodeDeploy `appspec.yml` hooks (`BeforeInstall`, `AfterInstall`, `ValidateService`) control EC2/ECS/Lambda lifecycle.",
        "Use Cross-Account IAM Roles and KMS-encrypted S3 artifact buckets for multi-account pipelines."
      ],
      "examTip": "Need instant rollback and zero downtime for stateful/critical releases? Choose Blue/Green.",
      "commonTrap": "Using In-Place rolling updates when the requirement demands instant traffic-shift rollback.",
      "quickCheck": {
        "question": "A CodeDeploy ECS deployment must test the new task set on a test listener before shifting production traffic. Which deployment type supports this?",
        "answer": "Blue/Green deployment with ALB test and production listeners."
      }
    },
    {
      "id": "dop-02",
      "domain": "Configuration Management and IaC",
      "title": "CloudFormation StackSets, Drift Detection & Parameter Store",
      "definition": "AWS CloudFormation provisions infrastructure as code across accounts/regions via StackSets, detects manual console changes via Drift Detection, and injects secrets via Secrets Manager / SSM Parameter Store.",
      "characteristics": [
        "Use `DeletionPolicy: Retain` on RDS/S3 resources to prevent accidental data loss on stack deletion.",
        "CloudFormation StackSets deploy stacks across multiple AWS accounts and Regions from a single template.",
        "SSM Parameter Store (SecureString) and Secrets Manager (auto-rotation) keep credentials out of templates."
      ],
      "examTip": "Multi-account, multi-region IaC rollout = CloudFormation StackSets.",
      "commonTrap": "Hardcoding database passwords in CloudFormation `Parameters` without `NoEcho: true` or dynamic references (`{{resolve:secretsmanager:...}}`).",
      "quickCheck": {
        "question": "An engineer suspects someone manually modified a Security Group created by CloudFormation. How do you verify?",
        "answer": "Run CloudFormation Drift Detection on the stack."
      }
    },
    {
      "id": "dopc02-03",
      "domain": "Resilient Cloud Solutions",
      "title": "Route 53 Application Recovery Controller",
      "definition": "A service that helps you manage and coordinate failover for applications across multiple AWS Regions to achieve high availability.",
      "characteristics": [
        "Uses routing controls to shift traffic between regions",
        "Provides readiness checks to ensure resources are prepared for failover",
        "Integrates with Route 53 health checks for automated or manual recovery"
      ],
      "examTip": "If the scenario asks for the fastest way to shift traffic between regions during a regional outage, prioritize Routing Controls.",
      "commonTrap": "Confusing ARC with simple Route 53 failover records; ARC handles complex multi-resource state management.",
      "quickCheck": {
        "question": "Does ARC replace standard health checks?",
        "answer": "No, it works alongside them to provide granular control over regional traffic routing."
      }
    },
    {
      "id": "dopc02-04",
      "domain": "Resilient Cloud Solutions",
      "title": "DynamoDB Global Tables",
      "definition": "A fully managed, multi-region, and multi-active database that provides fast local read and write performance for globally distributed applications.",
      "characteristics": [
        "Uses multi-master replication across selected AWS regions",
        "Resolves conflicts using a last-writer-wins reconciliation policy",
        "Automatically handles continuous replication of data"
      ],
      "examTip": "When asked for low-latency global writes, always choose Global Tables over manual cross-region replication.",
      "commonTrap": "Assuming you need to manage the replication logic; DynamoDB handles all underlying infrastructure.",
      "quickCheck": {
        "question": "What is the conflict resolution strategy for Global Tables?",
        "answer": "Last-writer-wins based on the timestamp."
      }
    },
    {
      "id": "dopc02-05",
      "domain": "Monitoring and Logging",
      "title": "CloudWatch Contributor Insights",
      "definition": "A feature that analyzes log data to create time-series visualizations of the top contributors influencing system performance.",
      "characteristics": [
        "Identifies top N talkers in network traffic or application logs",
        "Uses automated rules to parse log streams",
        "Reduces MTTR by pinpointing specific IP addresses or user IDs causing spikes"
      ],
      "examTip": "If the scenario mentions 'finding the top X resources causing an issue' in logs, Contributor Insights is the correct tool.",
      "commonTrap": "Configuring standard CloudWatch Metrics when you need to parse log content for specific patterns.",
      "quickCheck": {
        "question": "Can Contributor Insights monitor custom log formats?",
        "answer": "Yes, by defining custom log patterns using JSON or regex."
      }
    },
    {
      "id": "dopc02-06",
      "domain": "Monitoring and Logging",
      "title": "CloudWatch ServiceLens",
      "definition": "A tool that visualizes the health and performance of your microservices by integrating metrics, logs, and traces.",
      "characteristics": [
        "Maps dependencies between services using X-Ray data",
        "Correlates CloudWatch alarms with specific trace segments",
        "Provides a unified view of application performance bottlenecks"
      ],
      "examTip": "Use ServiceLens when you need to visualize the 'entire request flow' across multiple services.",
      "commonTrap": "Thinking it is only for infrastructure metrics; it is primarily for distributed tracing and service correlation.",
      "quickCheck": {
        "question": "What is the primary prerequisite for ServiceLens?",
        "answer": "X-Ray instrumentation and CloudWatch logging."
      }
    },
    {
      "id": "dopc02-07",
      "domain": "Incident and Event Response",
      "title": "AWS Systems Manager Incident Manager",
      "definition": "An incident management service that helps you prepare for and respond to operational incidents by automating runbooks.",
      "characteristics": [
        "Automatically engages responders via SNS or phone calls",
        "Uses SSM Automation documents to execute recovery steps",
        "Tracks incident timelines and provides post-incident analysis reports"
      ],
      "examTip": "If you see 'automated remediation' and 'on-call escalation', Incident Manager is the target service.",
      "commonTrap": "Confusing it with standard CloudWatch Alarms; Incident Manager is for the workflow *after* an alarm fires.",
      "quickCheck": {
        "question": "What triggers an Incident Manager response plan?",
        "answer": "CloudWatch Alarms or EventBridge events."
      }
    },
    {
      "id": "dopc02-08",
      "domain": "Incident and Event Response",
      "title": "EventBridge Pipes",
      "definition": "A service that creates point-to-point integrations between event producers and consumers with optional filtering and enrichment.",
      "characteristics": [
        "Provides built-in transformation and filtering capabilities",
        "Reduces code overhead by removing the need for Lambda glue code",
        "Supports various targets like SQS, Kinesis, or Step Functions"
      ],
      "examTip": "If asked to integrate two services with minimal code, choose Pipes over a Lambda-based event bridge.",
      "commonTrap": "Over-engineering with Lambda when Pipes can perform the transformation natively.",
      "quickCheck": {
        "question": "Can Pipes enrich data before sending it to a target?",
        "answer": "Yes, via Lambda or API Destinations."
      }
    },
    {
      "id": "dopc02-09",
      "domain": "Security and Compliance",
      "title": "AWS Secrets Manager Rotation",
      "definition": "A service that protects access to your applications and services by automatically rotating, managing, and retrieving database credentials and API keys.",
      "characteristics": [
        "Uses Lambda functions to orchestrate the secret rotation process",
        "Supports custom rotation logic for non-RDS databases",
        "Enforces fine-grained IAM policies for secret access"
      ],
      "examTip": "Always choose Secrets Manager over Parameter Store if the requirement includes 'automatic rotation'.",
      "commonTrap": "Manually updating secrets in code; always use the SDK to fetch the latest version dynamically.",
      "quickCheck": {
        "question": "Where does the rotation logic reside?",
        "answer": "In an AWS Lambda function associated with the secret."
      }
    },
    {
      "id": "dopc02-10",
      "domain": "Security and Compliance",
      "title": "AWS Config Remediation",
      "definition": "A feature of AWS Config that automatically corrects non-compliant resources by executing SSM Automation documents.",
      "characteristics": [
        "Triggers based on configuration change or periodic evaluation",
        "Uses SSM documents to apply corrective actions",
        "Supports auto-remediation or manual approval workflows"
      ],
      "examTip": "If the requirement is 'continuous compliance' and 'self-healing', AWS Config Remediation is the answer.",
      "commonTrap": "Enabling Config rules without remediation; the rule only flags, it does not fix unless remediation is configured.",
      "quickCheck": {
        "question": "What is the primary mechanism for auto-remediation?",
        "answer": "SSM Automation Documents."
      }
    }
  ]
};
export default guide;

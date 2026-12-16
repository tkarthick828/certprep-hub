export const track = {
  "id": "dva-c03",
  "slug": "dva-c03",
  "code": "DVA-C03",
  "title": "AWS Certified Developer – Associate",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "dva-c03-cli-1",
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
      "relatedDomain": "Development with AWS Services"
    },
    {
      "id": "dva-c03-cli-2",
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
      "relatedDomain": "Security"
    },
    {
      "id": "dva-c03-cli-3",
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
      "relatedDomain": "Deployment"
    },
    {
      "id": "dva-c03-rule-1",
      "title": "DynamoDB Partition Keys, GSIs & LSIs",
      "category": "Architecture Rule",
      "codeSnippet": "DynamoDB scales horizontally by hashing the Partition Key and supports secondary indexes for alternate query access patterns.",
      "tokens": [
        {
          "fragment": "Development with AWS Services",
          "label": "DynamoDB Partition Keys, GSIs & LSIs",
          "explanation": "Select high-cardinality partition keys (user_id, device_id) to distribute writes evenly and prevent ProvisionedThroughputExceededException.",
          "examTrap": "Trying to add a Local Secondary Index after table creation (only GSIs can be added post-creation)."
        }
      ],
      "relatedDomain": "Development with AWS Services"
    },
    {
      "id": "dva-c03-rule-2",
      "title": "Secrets Manager vs. SSM Parameter Store",
      "category": "Architecture Rule",
      "codeSnippet": "Both services decouple sensitive credentials from application code, differing in built-in rotation and cost.",
      "tokens": [
        {
          "fragment": "Security",
          "label": "Secrets Manager vs. SSM Parameter Store",
          "explanation": "AWS Secrets Manager: natively rotates RDS, Redshift, and DocumentDB passwords on a schedule using Lambda.",
          "examTrap": "Storing DB credentials in plain SSM String parameters when the exam requires automatic 30-day rotation."
        }
      ],
      "relatedDomain": "Security"
    },
    {
      "id": "dva-c03-rule-3",
      "title": "CodeDeploy Canary & Linear Traffic Shifting",
      "category": "Architecture Rule",
      "codeSnippet": "AWS CodeDeploy shifts traffic progressively to new Lambda alias versions or ECS task sets with automated CloudWatch alarm rollbacks.",
      "tokens": [
        {
          "fragment": "Deployment",
          "label": "CodeDeploy Canary & Linear Traffic Shifting",
          "explanation": "Canary (e.g., Canary10Percent5Minutes): shifts 10% immediately, waits 5 minutes, then shifts the remaining 90%.",
          "examTrap": "Shifting 100% traffic immediately (`AllAtOnce`) on stateful production APIs with strict rollback needs."
        }
      ],
      "relatedDomain": "Deployment"
    },
    {
      "id": "dva-c03-rule-4",
      "title": "Lambda Execution Context, Layers & Concurrency",
      "category": "Architecture Rule",
      "codeSnippet": "Optimizing AWS Lambda involves reusing warm execution environments, packaging shared dependencies, and controlling concurrency.",
      "tokens": [
        {
          "fragment": "Development with AWS Services",
          "label": "Lambda Execution Context, Layers & Concurrency",
          "explanation": "Initialize SDK clients and DB connections outside the handler function so warm invocations reuse them.",
          "examTrap": "Opening a brand-new database TCP connection inside the Lambda handler on every invocation."
        }
      ],
      "relatedDomain": "Development with AWS Services"
    },
    {
      "id": "dva-c03-rule-5",
      "title": "AWS X-Ray Tracing & Annotations vs. Metadata",
      "category": "Architecture Rule",
      "codeSnippet": "AWS X-Ray traces end-to-end requests across API Gateway, Lambda, SQS, and DynamoDB to isolate latency bottlenecks.",
      "tokens": [
        {
          "fragment": "Troubleshooting and Optimization",
          "label": "AWS X-Ray Tracing & Annotations vs. Metadata",
          "explanation": "Enable Active Tracing on Lambda and API Gateway and instrument downstream AWS SDK calls with the X-Ray SDK.",
          "examTrap": "Logging searchable correlation IDs in X-Ray Metadata instead of indexed Annotations."
        }
      ],
      "relatedDomain": "Troubleshooting and Optimization"
    }
  ],
  "interviewScenarios": [
    {
      "id": "dva-c03-sc-1",
      "question": "Can you add a Local Secondary Index (LSI) to an existing production DynamoDB table?",
      "contextTags": [
        "DVA-C03",
        "Development with AWS Services"
      ],
      "keySignals": [
        "Select high-cardinality partition keys (user_id, device_id) to di",
        "Global Secondary Index (GSI): created anytime, uses any partition"
      ],
      "detailedAnswer": "No—LSIs can only be defined when the table is first created; use a Global Secondary Index (GSI) instead. DynamoDB scales horizontally by hashing the Partition Key and supports secondary indexes for alternate query access patterns.",
      "commonMistake": "Trying to add a Local Secondary Index after table creation (only GSIs can be added post-creation)."
    },
    {
      "id": "dva-c03-sc-2",
      "question": "An auditor requires RDS MySQL credentials to rotate automatically every 30 days with zero custom rotation scripts. Which service?",
      "contextTags": [
        "DVA-C03",
        "Security"
      ],
      "keySignals": [
        "AWS Secrets Manager: natively rotates RDS, Redshift, and Document",
        "SSM Parameter Store: free Standard tier for hierarchical app conf"
      ],
      "detailedAnswer": "AWS Secrets Manager. Both services decouple sensitive credentials from application code, differing in built-in rotation and cost.",
      "commonMistake": "Storing DB credentials in plain SSM String parameters when the exam requires automatic 30-day rotation."
    },
    {
      "id": "dva-c03-sc-3",
      "question": "How does CodeDeploy know when to abort a Lambda canary rollout and revert traffic automatically?",
      "contextTags": [
        "DVA-C03",
        "Deployment"
      ],
      "keySignals": [
        "Canary (e",
        "Linear (e"
      ],
      "detailedAnswer": "When any CloudWatch alarm configured in the deployment group enters the ALARM state. AWS CodeDeploy shifts traffic progressively to new Lambda alias versions or ECS task sets with automated CloudWatch alarm rollbacks.",
      "commonMistake": "Shifting 100% traffic immediately (`AllAtOnce`) on stateful production APIs with strict rollback needs."
    },
    {
      "id": "dva-c03-sc-4",
      "question": "A sudden Lambda spike overwhelms a downstream RDS database connection limit. Which Lambda setting protects RDS?",
      "contextTags": [
        "DVA-C03",
        "Development with AWS Services"
      ],
      "keySignals": [
        "Initialize SDK clients and DB connections outside the handler fun",
        "Use Lambda Layers to share common libraries/runtimes across multi"
      ],
      "detailedAnswer": "Set Reserved Concurrency on the Lambda function to cap its maximum simultaneous executions (or add RDS Proxy). Optimizing AWS Lambda involves reusing warm execution environments, packaging shared dependencies, and controlling concurrency.",
      "commonMistake": "Opening a brand-new database TCP connection inside the Lambda handler on every invocation."
    },
    {
      "id": "dva-c03-sc-5",
      "question": "What is the difference between X-Ray Annotations and X-Ray Metadata?",
      "contextTags": [
        "DVA-C03",
        "Troubleshooting and Optimization"
      ],
      "keySignals": [
        "Enable Active Tracing on Lambda and API Gateway and instrument do",
        "Annotations are indexed key-value pairs (e"
      ],
      "detailedAnswer": "Annotations are indexed for search/filtering traces; Metadata is unindexed debug data. AWS X-Ray traces end-to-end requests across API Gateway, Lambda, SQS, and DynamoDB to isolate latency bottlenecks.",
      "commonMistake": "Logging searchable correlation IDs in X-Ray Metadata instead of indexed Annotations."
    },
    {
      "id": "dva-c03-sc-6",
      "question": "Which API Gateway authorizer requires no custom code to authenticate users signing in via Amazon Cognito?",
      "contextTags": [
        "DVA-C03",
        "Development with AWS Services"
      ],
      "keySignals": [
        "Cognito User Pool Authorizer validates JWT identity tokens native",
        "Lambda Authorizer executes custom bearer-token/OAuth validation a"
      ],
      "detailedAnswer": "Cognito User Pool Authorizer. Amazon API Gateway secures REST/HTTP endpoints and caches backend responses to reduce Lambda/backend load.",
      "commonMistake": "Enabling API Gateway stage caching on personalized per-user Authorization headers without cache keys."
    }
  ]
};
export default track;

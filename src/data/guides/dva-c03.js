export const guide = {
  "id": "dva-c03",
  "code": "DVA-C03",
  "title": "AWS Certified Developer – Associate",
  "provider": "AWS",
  "topics": [
    {
      "id": "dva-01",
      "domain": "Development with AWS Services",
      "title": "DynamoDB Partition Keys, GSIs & LSIs",
      "definition": "DynamoDB scales horizontally by hashing the Partition Key and supports secondary indexes for alternate query access patterns.",
      "characteristics": [
        "Select high-cardinality partition keys (user_id, device_id) to distribute writes evenly and prevent ProvisionedThroughputExceededException.",
        "Global Secondary Index (GSI): created anytime, uses any partition/sort key, has its own RCU/WCU, supports eventual consistency only.",
        "Local Secondary Index (LSI): must be created at table creation, shares the base partition key, supports strong consistency."
      ],
      "examTip": "Need a new query pattern on an existing DynamoDB table? Always use a GSI (LSIs cannot be added later).",
      "quickCheck": {
        "question": "Can you add a Local Secondary Index (LSI) to an existing production DynamoDB table?",
        "answer": "No—LSIs can only be defined when the table is first created; use a Global Secondary Index (GSI) instead."
      },
      "commonTrap": "Trying to add a Local Secondary Index after table creation (only GSIs can be added post-creation)."
    },
    {
      "id": "dva-02",
      "domain": "Security",
      "title": "Secrets Manager vs. SSM Parameter Store",
      "definition": "Both services decouple sensitive credentials from application code, differing in built-in rotation and cost.",
      "characteristics": [
        "AWS Secrets Manager: natively rotates RDS, Redshift, and DocumentDB passwords on a schedule using Lambda.",
        "SSM Parameter Store: free Standard tier for hierarchical app config (/prod/app/url) and KMS-encrypted SecureStrings.",
        "Cache fetched secrets in Lambda global execution scope with a TTL to reduce API calls and cold-start latency."
      ],
      "examTip": "Automatic 30-day database password rotation = AWS Secrets Manager.",
      "quickCheck": {
        "question": "An auditor requires RDS MySQL credentials to rotate automatically every 30 days with zero custom rotation scripts. Which service?",
        "answer": "AWS Secrets Manager."
      },
      "commonTrap": "Storing DB credentials in plain SSM String parameters when the exam requires automatic 30-day rotation."
    },
    {
      "id": "dva-03",
      "domain": "Deployment",
      "title": "CodeDeploy Canary & Linear Traffic Shifting",
      "definition": "AWS CodeDeploy shifts traffic progressively to new Lambda alias versions or ECS task sets with automated CloudWatch alarm rollbacks.",
      "characteristics": [
        "Canary (e.g., Canary10Percent5Minutes): shifts 10% immediately, waits 5 minutes, then shifts the remaining 90%.",
        "Linear (e.g., Linear10PercentEvery1Minute): shifts 10% every minute until reaching 100%.",
        "Associate CloudWatch alarms (e.g., Lambda Errors > 0) to trigger automatic instant rollback to the prior version."
      ],
      "examTip": "Lambda aliases + weighted traffic shifting + CloudWatch alarm rollback = AWS CodeDeploy.",
      "quickCheck": {
        "question": "How does CodeDeploy know when to abort a Lambda canary rollout and revert traffic automatically?",
        "answer": "When any CloudWatch alarm configured in the deployment group enters the ALARM state."
      },
      "commonTrap": "Shifting 100% traffic immediately (`AllAtOnce`) on stateful production APIs with strict rollback needs."
    },
    {
      "id": "dva-04",
      "domain": "Development with AWS Services",
      "title": "Lambda Execution Context, Layers & Concurrency",
      "definition": "Optimizing AWS Lambda involves reusing warm execution environments, packaging shared dependencies, and controlling concurrency.",
      "characteristics": [
        "Initialize SDK clients and DB connections outside the handler function so warm invocations reuse them.",
        "Use Lambda Layers to share common libraries/runtimes across multiple functions and shrink deployment zip sizes.",
        "Reserved Concurrency caps max scale (protecting downstream RDS); Provisioned Concurrency eliminates cold starts."
      ],
      "examTip": "Reserved Concurrency = throttle cap; Provisioned Concurrency = pre-warmed zero cold starts.",
      "quickCheck": {
        "question": "A sudden Lambda spike overwhelms a downstream RDS database connection limit. Which Lambda setting protects RDS?",
        "answer": "Set Reserved Concurrency on the Lambda function to cap its maximum simultaneous executions (or add RDS Proxy)."
      },
      "commonTrap": "Opening a brand-new database TCP connection inside the Lambda handler on every invocation."
    },
    {
      "id": "dva-05",
      "domain": "Troubleshooting and Optimization",
      "title": "AWS X-Ray Tracing & Annotations vs. Metadata",
      "definition": "AWS X-Ray traces end-to-end requests across API Gateway, Lambda, SQS, and DynamoDB to isolate latency bottlenecks.",
      "characteristics": [
        "Enable Active Tracing on Lambda and API Gateway and instrument downstream AWS SDK calls with the X-Ray SDK.",
        "Annotations are indexed key-value pairs (e.g., customer_tier) usable in X-Ray filter expressions.",
        "Metadata is unindexed arbitrary JSON payloads stored for debugging but not searchable in filters."
      ],
      "examTip": "Need to filter X-Ray traces by tenant_id or order_status? Use Annotations, not Metadata.",
      "quickCheck": {
        "question": "What is the difference between X-Ray Annotations and X-Ray Metadata?",
        "answer": "Annotations are indexed for search/filtering traces; Metadata is unindexed debug data."
      },
      "commonTrap": "Logging searchable correlation IDs in X-Ray Metadata instead of indexed Annotations."
    },
    {
      "id": "dva-06",
      "domain": "Development with AWS Services",
      "title": "API Gateway Authorizers & Caching",
      "definition": "Amazon API Gateway secures REST/HTTP endpoints and caches backend responses to reduce Lambda/backend load.",
      "characteristics": [
        "Cognito User Pool Authorizer validates JWT identity tokens natively with zero custom code.",
        "Lambda Authorizer executes custom bearer-token/OAuth validation and returns an IAM policy cached by TTL.",
        "Enable API Gateway Stage Caching with a TTL to serve repeated GET responses directly from the edge."
      ],
      "examTip": "Clients can bypass API Gateway cache by sending Cache-Control: max-age=0 unless blocked by IAM.",
      "quickCheck": {
        "question": "Which API Gateway authorizer requires no custom code to authenticate users signing in via Amazon Cognito?",
        "answer": "Cognito User Pool Authorizer."
      },
      "commonTrap": "Enabling API Gateway stage caching on personalized per-user Authorization headers without cache keys."
    },
    {
      "id": "dva-07",
      "domain": "Development with AWS Services",
      "title": "DynamoDB Streams + Lambda Event Source Mapping",
      "definition": "DynamoDB Streams capture an ordered sequence of item-level changes (INSERT, MODIFY, REMOVE) for 24 hours to trigger event-driven workflows.",
      "characteristics": [
        "Stream view types: KEYS_ONLY, NEW_IMAGE, OLD_IMAGE, and NEW_AND_OLD_IMAGES.",
        "Lambda polls DynamoDB Streams synchronously; configure On-Failure destination (SQS/SNS) and BisectBatchOnFunctionError to isolate poison-pill records.",
        "Ideal for real-time audit logs, materialized aggregations, and OpenSearch index synchronization."
      ],
      "examTip": "Enable BisectBatchOnFunctionError so one malformed record does not block an entire DynamoDB Stream shard.",
      "quickCheck": {
        "question": "How do you prevent a single corrupt record in a DynamoDB Stream batch from stalling Lambda retries?",
        "answer": "Enable BisectBatchOnFunctionError and configure an SQS/SNS dead-letter On-Failure destination."
      },
      "commonTrap": "Assuming DynamoDB Streams retain records forever (retention is strictly 24 hours)."
    },
    {
      "id": "dva-08",
      "domain": "Security",
      "title": "KMS Envelope Encryption & Data Keys",
      "definition": "AWS KMS uses envelope encryption to protect large payloads locally without sending entire files over the network to KMS.",
      "characteristics": [
        "Call kms:GenerateDataKey to receive a plaintext data key (to encrypt data locally via AES-256) and an encrypted data key (stored alongside ciphertext).",
        "Discard the plaintext data key from memory immediately after encrypting the payload.",
        "KMS Direct Encrypt API is limited to 4 KB payloads—use Envelope Encryption for anything larger."
      ],
      "examTip": "Payload > 4 KB = kms:GenerateDataKey (Envelope Encryption).",
      "quickCheck": {
        "question": "Why does kms:Encrypt fail on a 50 KB JSON document?",
        "answer": "Direct KMS Encrypt supports a maximum of 4 KB; use kms:GenerateDataKey for envelope encryption."
      },
      "commonTrap": "Calling KMS `Encrypt` directly on payloads larger than 4 KB instead of `GenerateDataKey` envelope encryption."
    },
    {
      "id": "dva-09",
      "domain": "Development with AWS Services",
      "title": "Step Functions (Standard vs. Express) & SQS Dead-Letter Queues",
      "definition": "Orchestrating serverless microservices reliably pairs AWS Step Functions workflows (for branching retries & saga compensation) with SQS Dead-Letter Queues (DLQs) to isolate poison messages.",
      "characteristics": [
        "Standard Workflows: up to 1-year duration, visual audit history, exact-once step execution (ideal for payments/orders).",
        "Express Workflows: >100,000 events/sec, max 5-minute duration, at-least-once/at-most-once high-volume IoT/streaming.",
        "Attach SQS Redrive Policies (`maxReceiveCount`) to move repeated failing messages cleanly into a DLQ for inspection."
      ],
      "examTip": "Need exact-once multi-day human approval or payment workflow? Standard Step Functions. Need 50,000/sec IoT ingestion <5m? Express Workflows.",
      "commonTrap": "Leaving failed SQS messages in the main queue without a DLQ—causes endless Lambda retry loops until messages expire silently.",
      "quickCheck": {
        "question": "A workflow takes up to 3 days waiting on manual compliance verification and cannot double-execute a payment step. Which Step Functions type should you pick?",
        "answer": "AWS Step Functions Standard Workflow (supports up to 1 year and exactly-once workflow execution)."
      }
    },
    {
      "id": "dvac03-10",
      "domain": "Deployment",
      "title": "AWS Elastic Beanstalk Deployment Policies",
      "definition": "Elastic Beanstalk deployment policies determine how application updates are rolled out to instances in your environment, balancing deployment speed with availability.",
      "characteristics": [
        "All at Once updates deploy the new version to all instances simultaneously, causing complete downtime during the update.",
        "Rolling updates deploy changes in batches, reducing capacity temporarily but maintaining partial application availability.",
        "Immutable deployments launch a brand-new set of instances with the new version behind a separate Auto Scaling group before terminating old instances."
      ],
      "examTip": "Choose Immutable deployment when zero downtime and instant rollback capabilities are mandatory without reducing capacity.",
      "commonTrap": "Confusing Rolling with Immutable; remember that Rolling updates reuse existing instances and reduce capacity, whereas Immutable provisions fresh instances.",
      "quickCheck": {
        "question": "Which Beanstalk deployment policy guarantees zero capacity reduction and zero downtime?",
        "answer": "Immutable"
      }
    }
  ]
};
export default guide;

export const guide = {
  "id": "mls-c01",
  "code": "MLS-C01",
  "title": "AWS Certified Machine Learning – Specialty",
  "provider": "AWS",
  "topics": [
    {
      "id": "mls-c01-t-1",
      "domain": "Modeling",
      "title": "Modeling Core Patterns",
      "definition": "Modeling accounts for 36% of the MLS-C01 exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Modeling.",
        "Expect multi-step scenario questions testing Modeling under constraints."
      ],
      "examTip": "Allocate study time proportionally: Modeling represents 36% of MLS-C01.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Modeling' (36%) on MLS-C01?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Modeling."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege AWS standard."
    },
    {
      "id": "mls-c01-t-2",
      "domain": "Exploratory Data Analysis",
      "title": "Exploratory Data Analysis Core Patterns",
      "definition": "Exploratory Data Analysis accounts for 24% of the MLS-C01 exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Exploratory Data Analysis.",
        "Expect multi-step scenario questions testing Exploratory Data Analysis under constraints."
      ],
      "examTip": "Allocate study time proportionally: Exploratory Data Analysis represents 24% of MLS-C01.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Exploratory Data Analysis' (24%) on MLS-C01?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Exploratory Data Analysis."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege AWS standard."
    },
    {
      "id": "mls-c01-t-3",
      "domain": "Data Engineering",
      "title": "Data Engineering Core Patterns",
      "definition": "Data Engineering accounts for 20% of the MLS-C01 exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Data Engineering.",
        "Expect multi-step scenario questions testing Data Engineering under constraints."
      ],
      "examTip": "Allocate study time proportionally: Data Engineering represents 20% of MLS-C01.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Data Engineering' (20%) on MLS-C01?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Data Engineering."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege AWS standard."
    },
    {
      "id": "mls-c01-t-4",
      "domain": "Machine Learning Implementation and Operations",
      "title": "Machine Learning Implementation and Operations Core Patterns",
      "definition": "Machine Learning Implementation and Operations accounts for 20% of the MLS-C01 exam and focuses on real-world production engineering and risk decisions.",
      "characteristics": [
        "Master the core operational trade-offs and security controls in Machine Learning Implementation and Operations.",
        "Expect multi-step scenario questions testing Machine Learning Implementation and Operations under constraints."
      ],
      "examTip": "Allocate study time proportionally: Machine Learning Implementation and Operations represents 20% of MLS-C01.",
      "quickCheck": {
        "question": "What is the primary exam focus of 'Machine Learning Implementation and Operations' (20%) on MLS-C01?",
        "answer": "Applying best-practice architecture, security, and operational troubleshooting in Machine Learning Implementation and Operations."
      },
      "commonTrap": "Choosing a quick manual workaround instead of the resilient, least-privilege AWS standard."
    },
    {
      "id": "mls-c01-t-5",
      "domain": "Modeling",
      "title": "A healthcare provider is training a patient readmission risk…",
      "definition": "SageMaker Processing jobs are designed specifically to handle data transformations and conversions efficiently before feeding data to the training cluster. By converting CSV to Parquet, you significantly reduce the memory footprint and I/O overhead required during the subsequent training phase.",
      "characteristics": [
        "Best Practice: Use Amazon SageMaker Processing jobs to convert the CSV files into the Apache Parquet format before starting the model training job.",
        "Why distractors fail: Increasing instance size is a costly reactive measure that does not address the underlying inefficiency of processing raw, unoptimized CSV files.",
        "Why distractors fail: Pipe mode improves startup latency but does not solve memory issues if the model architecture requires random access to the entire dataset."
      ],
      "examTip": "Use Amazon SageMaker Processing jobs to convert the CSV files into the Apache Parquet format before starting the model training job.",
      "quickCheck": {
        "question": "A healthcare provider is training a patient readmission risk model on Amazon SageMaker using a 500GB CSV dataset stored in S3. The model training job consistently fails due to insufficient memory on the compute instances during data ingestion and feature transformation. You must minimize training time while avoiding manual cluster management and preventing out-of-memory errors. Which approach provides the most efficient and scalable solution for handling this high-volume data transformation task during training?",
        "answer": "Use Amazon SageMaker Processing jobs to convert the CSV files into the Apache Parquet format before starting the model training job."
      },
      "commonTrap": "Increasing instance size is a costly reactive measure that does not address the underlying inefficiency of processing raw, unoptimized CSV files."
    },
    {
      "id": "mls-c01-t-6",
      "domain": "Modeling",
      "title": "Your enterprise compliance team mandates that all model training…",
      "definition": "Amazon SageMaker Model Registry tracks model lineage, metadata, and approval status, while AWS KMS keys and Lambda checks enforce cryptographic verification and automated governance gates before deployment.",
      "characteristics": [
        "Best Practice: Integrate Amazon SageMaker Model Registry with AWS KMS customer managed keys and automated AWS Lambda validation checks.",
        "Why distractors fail: CloudWatch Log Groups store text logs but do not provide model registry lineage tracking or cryptographic verification gates.",
        "Why distractors fail: SageMaker Clarify generates bias reports but does not inherently provide model registry approval workflows or lineage tracking."
      ],
      "examTip": "Integrate Amazon SageMaker Model Registry with AWS KMS customer managed keys and automated AWS Lambda validation checks.",
      "quickCheck": {
        "question": "Your enterprise compliance team mandates that all model training artifacts produced via Amazon SageMaker must be cryptographically verified for lineage and provenance before deployment. The pipeline must automatically block unverified models. Which service integration should you implement?",
        "answer": "Integrate Amazon SageMaker Model Registry with AWS KMS customer managed keys and automated AWS Lambda validation checks."
      },
      "commonTrap": "CloudWatch Log Groups store text logs but do not provide model registry lineage tracking or cryptographic verification gates."
    },
    {
      "id": "mls-c01-t-7",
      "domain": "Exploratory Data Analysis",
      "title": "A machine learning engineer investigates a multi-class text classification…",
      "definition": "Truncated SVD is specifically designed to efficiently handle large sparse matrices like TF-IDF vectors by reducing dimensionality. This retains semantic variance while mitigating overfitting and memory constraints during exploratory modeling.",
      "characteristics": [
        "Best Practice: Apply truncated singular value decomposition to project the sparse TF-IDF matrix into a lower-dimensional dense space.",
        "Why distractors fail: Linear discriminant analysis is prone to failure and numerical instability with extremely high sparse dimensions.",
        "Why distractors fail: Recursive feature elimination across 100,000 dimensions is computationally intractable and will crash standard kernels."
      ],
      "examTip": "Apply truncated singular value decomposition to project the sparse TF-IDF matrix into a lower-dimensional dense space.",
      "quickCheck": {
        "question": "A machine learning engineer investigates a multi-class text classification dataset where feature extraction via TF-IDF yields a sparse matrix with 100,000 dimensions. Initial exploratory modeling runs encounter severe overfitting and slow convergence. Which dimensionality reduction method should be applied during exploration?",
        "answer": "Apply truncated singular value decomposition to project the sparse TF-IDF matrix into a lower-dimensional dense space."
      },
      "commonTrap": "Linear discriminant analysis is prone to failure and numerical instability with extremely high sparse dimensions."
    },
    {
      "id": "mls-c01-t-8",
      "domain": "Exploratory Data Analysis",
      "title": "A genomics research lab maintains a 10.5TB dataset of…",
      "definition": "Converting VCF files to Parquet with coordinate-based partitioning allows Athena to prune irrelevant genomic regions. This dramatically speeds up queries and reduces data scanned costs.",
      "characteristics": [
        "Best Practice: Convert the VCF files into compressed Apache Parquet format partitioned by genomic coordinates using AWS Glue.",
        "Why distractors fail: DynamoDB is unsuitable for scanning and aggregating 10.5TB of complex genomic records for exploratory analysis.",
        "Why distractors fail: Using s3fs on EMR introduces significant file-system overhead and fails to leverage distributed query execution."
      ],
      "examTip": "Convert the VCF files into compressed Apache Parquet format partitioned by genomic coordinates using AWS Glue.",
      "quickCheck": {
        "question": "A genomics research lab maintains a 10.5TB dataset of variant call files in Amazon S3. Exploratory queries using Amazon Athena are slow and expensive because files are stored in uncompressed VCF format. What is the optimal migration path for exploratory analysis?",
        "answer": "Convert the VCF files into compressed Apache Parquet format partitioned by genomic coordinates using AWS Glue."
      },
      "commonTrap": "DynamoDB is unsuitable for scanning and aggregating 10.5TB of complex genomic records for exploratory analysis."
    },
    {
      "id": "mls-c01-t-9",
      "domain": "Data Engineering",
      "title": "A financial data science team uses Amazon SageMaker Studio…",
      "definition": "Enabling AWS CloudTrail captures all SageMaker API calls and user activities across SageMaker Studio as immutable logs that can be delivered to S3 and streamed to SIEM systems. This is the standard native mechanism for auditing cloud resource management and access.",
      "characteristics": [
        "Best Practice: Enable AWS CloudTrail for the AWS account and configure a trail to capture management and data events associated with Amazon SageMaker APIs.",
        "Why distractors fail: Capturing individual terminal commands via CloudWatch logs is not a natively supported audit feature for SageMaker Studio containers.",
        "Why distractors fail: Writing a custom daemon script is fragile, prone to failure, and bypasses standard centralized security compliance mechanisms."
      ],
      "examTip": "Enable AWS CloudTrail for the AWS account and configure a trail to capture management and data events associated with Amazon SageMaker APIs.",
      "quickCheck": {
        "question": "A financial data science team uses Amazon SageMaker Studio for exploratory analysis. Security auditors require that all user activities, notebook creations, and model deployments within the Studio domain must be continuously captured, immutable, and streamable to a centralized security information and event management system. What is the optimal architecture to achieve this?",
        "answer": "Enable AWS CloudTrail for the AWS account and configure a trail to capture management and data events associated with Amazon SageMaker APIs."
      },
      "commonTrap": "Capturing individual terminal commands via CloudWatch logs is not a natively supported audit feature for SageMaker Studio containers."
    },
    {
      "id": "mls-c01-t-10",
      "domain": "Machine Learning Implementation and Operations",
      "title": "Your company runs machine learning inference workloads on Amazon…",
      "definition": "Application Auto Scaling on ECS with target tracking on custom CloudWatch metrics directly addresses container scaling based on queue depth during peak hours.",
      "characteristics": [
        "Best Practice: Configure Application Auto Scaling on the ECS service using a target tracking scaling policy tied to a custom CloudWatch metric representing model queue backlog length.",
        "Why distractors fail: EMR batch processing introduces high latency and cannot satisfy real-time online inference requirements.",
        "Why distractors fail: Kubernetes Horizontal Pod Autoscaler requires Amazon EKS, not Amazon ECS container clusters."
      ],
      "examTip": "Configure Application Auto Scaling on the ECS service using a target tracking scaling policy tied to a custom CloudWatch metric representing model queue backlog length.",
      "quickCheck": {
        "question": "Your company runs machine learning inference workloads on Amazon ECS using custom Docker containers. Due to unpredictable diurnal traffic spikes, inference latency degrades during peak hours. The system must automatically scale container instances based on custom application metrics exposed by the model server.",
        "answer": "Configure Application Auto Scaling on the ECS service using a target tracking scaling policy tied to a custom CloudWatch metric representing model queue backlog length."
      },
      "commonTrap": "EMR batch processing introduces high latency and cannot satisfy real-time online inference requirements."
    }
  ]
};
export default guide;

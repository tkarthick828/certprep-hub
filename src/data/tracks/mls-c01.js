export const track = {
  "id": "mls-c01",
  "slug": "mls-c01",
  "code": "MLS-C01",
  "title": "AWS Certified Machine Learning – Specialty",
  "provider": "AWS",
  "interactiveItems": [
    {
      "id": "mls-c01-cli-1",
      "title": "SageMaker Pipe Mode & Spot Training",
      "category": "CLI",
      "codeSnippet": "aws sagemaker create-training-job --training-job-name prod-xgb --input-mode Pipe --enable-managed-spot-training",
      "tokens": [
        {
          "fragment": "--input-mode Pipe",
          "label": "SageMaker Pipe Mode & Spot Training",
          "explanation": "Streams training data directly from S3 into the container without downloading the entire dataset to EBS.",
          "examTrap": "Use Managed Spot Training with checkpointing to save up to 70–90% on long training runs."
        }
      ],
      "relatedDomain": "Modeling"
    },
    {
      "id": "mls-c01-cli-2",
      "title": "Evaluation Metrics Selection",
      "category": "Architecture Rule",
      "codeSnippet": "Imbalanced Classes -> Use Precision-Recall AUC / F1 Score (NOT Accuracy)",
      "tokens": [
        {
          "fragment": "F1 Score",
          "label": "Evaluation Metrics Selection",
          "explanation": "Accuracy is misleading on skewed datasets (e.g., 99% non-fraud); prioritize Recall for fraud/cancer detection.",
          "examTrap": "High training accuracy + low validation accuracy = Overfitting (apply L1/L2 regularization or dropout)."
        }
      ],
      "relatedDomain": "Exploratory Data Analysis"
    },
    {
      "id": "mls-c01-cli-3",
      "title": "SageMaker Model Monitor",
      "category": "CLI",
      "codeSnippet": "aws sagemaker create-monitoring-schedule --monitoring-schedule-name drift-check --endpoint-name prod-ep",
      "tokens": [
        {
          "fragment": "create-monitoring-schedule",
          "label": "SageMaker Model Monitor",
          "explanation": "Continuously detects data quality drift, concept drift, and feature attribution bias on live endpoints.",
          "examTrap": "Enable DataCaptureConfig on the EndpointConfig before creating a monitoring schedule."
        }
      ],
      "relatedDomain": "Data Engineering"
    }
  ],
  "interviewScenarios": [
    {
      "id": "mls-c01-sc-1",
      "question": "What is the primary exam focus of 'Modeling' (36%) on MLS-C01?",
      "contextTags": [
        "MLS-C01",
        "Modeling"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Modeling.",
        "Expect multi-step scenario questions testing Modeling under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Modeling. Modeling accounts for 36% of the MLS-C01 exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege AWS standard."
    },
    {
      "id": "mls-c01-sc-2",
      "question": "What is the primary exam focus of 'Exploratory Data Analysis' (24%) on MLS-C01?",
      "contextTags": [
        "MLS-C01",
        "Exploratory Data Analysis"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Exploratory Data Analysis.",
        "Expect multi-step scenario questions testing Exploratory Data Analysis under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Exploratory Data Analysis. Exploratory Data Analysis accounts for 24% of the MLS-C01 exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege AWS standard."
    },
    {
      "id": "mls-c01-sc-3",
      "question": "What is the primary exam focus of 'Data Engineering' (20%) on MLS-C01?",
      "contextTags": [
        "MLS-C01",
        "Data Engineering"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Data Engineering.",
        "Expect multi-step scenario questions testing Data Engineering under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Data Engineering. Data Engineering accounts for 20% of the MLS-C01 exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege AWS standard."
    },
    {
      "id": "mls-c01-sc-4",
      "question": "What is the primary exam focus of 'Machine Learning Implementation and Operations' (20%) on MLS-C01?",
      "contextTags": [
        "MLS-C01",
        "Machine Learning Implementation and Operations"
      ],
      "keySignals": [
        "Master the core operational trade-offs and security controls in Machine Learning Implementation and Operations.",
        "Expect multi-step scenario questions testing Machine Learning Implementation and Operations under constraints."
      ],
      "detailedAnswer": "Applying best-practice architecture, security, and operational troubleshooting in Machine Learning Implementation and Operations. Machine Learning Implementation and Operations accounts for 20% of the MLS-C01 exam and focuses on real-world production engineering and risk decisions.",
      "commonMistake": "Choosing a quick manual workaround instead of the resilient, least-privilege AWS standard."
    }
  ]
};
export default track;

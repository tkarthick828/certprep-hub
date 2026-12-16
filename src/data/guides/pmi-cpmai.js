export const guide = {
  "id": "pmi-cpmai",
  "code": "PMI-CPMAI",
  "title": "PMI Certified Professional in Managing AI (PMI-CPMAI)",
  "provider": "PMI",
  "topics": [
    {
      "id": "cpmai-01",
      "domain": "CPMAI Iterative AI Project Management",
      "title": "The 6-Phase CPMAI Methodology & Go/No-Go Gates",
      "definition": "CPMAI (Cognitive Project Management for AI) adapts CRISP-DM into an iterative, data-centric 6-phase lifecycle: Business Understanding, Data Understanding, Data Preparation, Model Development, Model Evaluation, and Model Operationalization.",
      "characteristics": [
        "Every phase includes explicit Go/No-Go checkpoints to fail fast if data is unavailable or ROI is unclear.",
        "AI projects are inherently probabilistic and iterative—unlike deterministic waterfall software projects.",
        "Phase I (Business Understanding) must define measurable success criteria and confirm AI is actually needed."
      ],
      "examTip": "If a stakeholder wants to jump straight to training a model before checking data quality/availability, CPMAI requires a Business & Data Understanding Go/No-Go gate first.",
      "commonTrap": "Treating AI delivery as a linear waterfall project with fixed upfront accuracy guarantees.",
      "quickCheck": {
        "question": "In CPMAI, what is the primary purpose of Go/No-Go gates between phases?",
        "answer": "To validate feasibility, data readiness, and business value early so teams can pivot or stop before wasting compute and budget."
      }
    },
    {
      "id": "cpmai-02",
      "domain": "Trustworthy AI, Ethics, Risk, and Compliance",
      "title": "Trustworthy AI: Bias, Explainability, Drift & Governance",
      "definition": "Managing AI in production requires continuous monitoring for data/concept drift, mitigating training data bias, ensuring explainability, and aligning with governance frameworks.",
      "characteristics": [
        "Data Drift = input feature distribution shifts; Concept Drift = relationship between inputs and target changes.",
        "Human-in-the-loop (HITL) oversight is essential for high-stakes decisions (healthcare, lending, hiring).",
        "Model cards, lineage tracking, and audit logs support regulatory compliance and reproducibility."
      ],
      "examTip": "A deployed model's accuracy degrades over months even though the code didn't change? Suspect Data Drift or Concept Drift and trigger retraining.",
      "commonTrap": "Assuming an AI model is 'done' once deployed to production without ongoing monitoring and retraining.",
      "quickCheck": {
        "question": "What is the difference between Data Drift and Concept Drift?",
        "answer": "Data Drift is a change in the distribution of input features; Concept Drift is a change in the underlying relationship between inputs and the target outcome."
      }
    },
    {
      "id": "pmicpmai-03",
      "domain": "AI & ML Fundamentals and Business Understanding",
      "title": "Supervised vs Unsupervised vs Reinforcement Learning",
      "definition": "The core machine learning paradigms categorized by the nature of the training data and the learning feedback loop.",
      "characteristics": [
        "Supervised learning requires labeled training data to predict discrete classes or continuous values.",
        "Unsupervised learning discovers hidden patterns or intrinsic structures in unlabeled datasets.",
        "Reinforcement learning trains agents to make sequences of decisions via trial and error using rewards and penalties."
      ],
      "examTip": "If a scenario involves predicting a continuous target or category with historical ground truth labels, always select supervised learning.",
      "commonTrap": "Confusing clustering (unsupervised) with classification (supervised) simply because both group data points.",
      "quickCheck": {
        "question": "Which learning paradigm is best suited for customer segmentation using unlabeled transaction data?",
        "answer": "Unsupervised learning"
      }
    },
    {
      "id": "pmicpmai-04",
      "domain": "AI & ML Fundamentals and Business Understanding",
      "title": "AI Use Case Feasibility and Business Value Assessment",
      "definition": "The rigorous process of evaluating proposed AI initiatives against technical feasibility, financial return, and strategic alignment before project kickoff.",
      "characteristics": [
        "Requires assessing data availability, quality, and readiness before committing resources.",
        "Demands clear alignment with key business metrics and measurable operational KPIs.",
        "Involves analyzing regulatory hurdles, implementation complexity, and potential organizational friction."
      ],
      "examTip": "Always prioritize use cases that offer high business impact combined with low-to-medium technical complexity in early project phases.",
      "commonTrap": "Initiating an AI project purely because a technology is trendy without validating if historical data actually exists to support it.",
      "quickCheck": {
        "question": "What is the primary criteria to evaluate before greenlighting an AI use case?",
        "answer": "Data readiness and strategic business value alignment"
      }
    },
    {
      "id": "pmicpmai-05",
      "domain": "AI & ML Fundamentals and Business Understanding",
      "title": "Generative AI vs Discriminative AI Models",
      "definition": "The distinction between models that create new content and those that classify or discriminate between existing data categories.",
      "characteristics": [
        "Discriminative models focus on the boundary between classes to output a probability or label.",
        "Generative models learn the joint probability distribution of the input data to synthesize novel artifacts.",
        "Generative AI typically requires massive pre-trained foundation models and extensive prompt engineering or fine-tuning."
      ],
      "examTip": "Look for keywords like 'synthesize', 'generate', or 'create' for generative models, and 'classify', 'predict', or 'categorize' for discriminative models.",
      "commonTrap": "Assuming generative models are inherently superior for all enterprise tasks, ignoring that discriminative models are often more efficient for structured tabular predictions.",
      "quickCheck": {
        "question": "Which model type is designed to distinguish between spam and non-spam emails?",
        "answer": "Discriminative model"
      }
    },
    {
      "id": "pmicpmai-06",
      "domain": "Data Understanding, Preparation, and Governance",
      "title": "Data Quality, Imputation, and Feature Engineering",
      "definition": "The essential data engineering practices applied to raw data to ensure machine learning models ingest clean, relevant, and robust inputs.",
      "characteristics": [
        "Data imputation handles missing values through statistical replacement or predictive modeling without introducing severe bias.",
        "Feature engineering transforms raw variables into informative representations that highlight underlying problem patterns.",
        "Data normalization and scaling ensure features with larger numeric ranges do not disproportionately dominate model training."
      ],
      "examTip": "Always perform data splitting before applying imputation or scaling to prevent severe data leakage from the validation set into the training set.",
      "commonTrap": "Applying normalization across the entire dataset prior to splitting, which artificially contaminates test performance metrics.",
      "quickCheck": {
        "question": "When should feature scaling and data imputation occur relative to data splitting?",
        "answer": "After splitting the data into training and testing sets"
      }
    },
    {
      "id": "pmicpmai-07",
      "domain": "Data Understanding, Preparation, and Governance",
      "title": "Data Governance, Lineage, and Data Quality Dimensions",
      "definition": "The organizational framework and technical controls ensuring data assets are accurate, secure, compliant, and traceable throughout their lifecycle.",
      "characteristics": [
        "Data lineage tracks the origin, movement, and transformation of data across systems for auditing purposes.",
        "Core quality dimensions include accuracy, completeness, consistency, timeliness, and uniqueness.",
        "Robust governance assigns clear data ownership, access policies, and stewardship responsibilities."
      ],
      "examTip": "In governance failure scenarios involving unauthorized data access or missing audit trails, look for answers that implement strict data lineage and role-based access control.",
      "commonTrap": "Treating data governance as a purely IT function rather than a cross-functional business requirement.",
      "quickCheck": {
        "question": "What mechanism allows an organization to trace a model's prediction back to the original source records?",
        "answer": "Data lineage"
      }
    },
    {
      "id": "pmicpmai-08",
      "domain": "Data Understanding, Preparation, and Governance",
      "title": "Data Splitting Strategies: Train, Validation, and Test Sets",
      "definition": "The systematic partitioning of historical datasets to train algorithms, tune hyperparameters, and evaluate final generalization performance.",
      "characteristics": [
        "The training set is used directly by the algorithm to learn weights and patterns.",
        "The validation set is used during iterative development to tune hyperparameters and prevent overfitting.",
        "The test set is kept completely isolated until final evaluation to gauge real-world generalization."
      ],
      "examTip": "If a question mentions evaluating model performance during hyperparameter tuning, the validation set is always the correct answer, never the test set.",
      "commonTrap": "Using the test set during model development or hyperparameter tuning, which leads to overly optimistic performance estimates and data leakage.",
      "quickCheck": {
        "question": "Which dataset partition must remain completely untouched until the absolute final evaluation phase?",
        "answer": "The test set"
      }
    },
    {
      "id": "pmicpmai-09",
      "domain": "AI Model Development, Evaluation, and Operationalization",
      "title": "Overfitting, Underfitting, and Regularization Techniques",
      "definition": "The common performance imbalances in machine learning where models either fail to capture underlying trends or memorize noise in training data.",
      "characteristics": [
        "Underfitting occurs when a model is too simple, showing high error on both training and validation sets.",
        "Overfitting happens when a model learns training noise too well, showing low training error but high validation error.",
        "Regularization methods like L1 (Lasso) and L2 (Ridge) add penalty terms to model complexity to prevent overfitting."
      ],
      "examTip": "High training accuracy paired with poor validation accuracy is the textbook signature of overfitting; look for regularization or acquiring more training data as the fix.",
      "commonTrap": "Assuming that achieving 100% accuracy on the training dataset means the model is ready for enterprise deployment.",
      "quickCheck": {
        "question": "What technique penalizes overly complex models during training to improve generalization?",
        "answer": "Regularization"
      }
    },
    {
      "id": "pmicpmai-10",
      "domain": "AI Model Development, Evaluation, and Operationalization",
      "title": "Model Evaluation Metrics: Precision, Recall, F1, and ROC-AUC",
      "definition": "Quantitative measures used to assess the predictive capability, accuracy, and operational tradeoffs of classification models.",
      "characteristics": [
        "Precision measures the proportion of positive identifications that were actually correct.",
        "Recall measures the proportion of actual positives that were correctly identified by the model.",
        "F1-score calculates the harmonic mean of precision and recall to provide a balanced evaluation metric."
      ],
      "examTip": "In medical diagnosis or fraud detection where false negatives are catastrophic, prioritize maximizing Recall; in spam filtering where false positives ruin user experience, prioritize Precision.",
      "commonTrap": "Relying solely on overall accuracy as an evaluation metric when dealing with severely imbalanced datasets.",
      "quickCheck": {
        "question": "Which metric should be prioritized when the cost of a false negative is extremely high?",
        "answer": "Recall"
      }
    }
  ]
};
export default guide;

export const track = {
  "id": "pmi-cpmai",
  "slug": "pmi-cpmai",
  "code": "PMI-CPMAI",
  "title": "PMI Certified Professional in Managing AI (PMI-CPMAI)",
  "provider": "PMI",
  "interactiveItems": [
    {
      "id": "pmi-cpmai-cli-1",
      "title": "Proactive Risk Management",
      "category": "Architecture Rule",
      "codeSnippet": "Risk = Uncertain Future Event | Issue = Occurred Event",
      "tokens": [
        {
          "fragment": "Risk",
          "label": "Proactive Risk Management",
          "explanation": "Risks are logged in the Risk Register with probability/impact and mitigation plans.",
          "examTrap": "Treating an active Issue as a Risk delays immediate workaround execution."
        }
      ],
      "relatedDomain": "CPMAI Iterative AI Project Management"
    },
    {
      "id": "pmi-cpmai-cli-2",
      "title": "Cost Performance Index",
      "category": "Prompt / Config",
      "codeSnippet": "CPI = EV / AC  |  SPI = EV / PV",
      "tokens": [
        {
          "fragment": "CPI",
          "label": "Cost Performance Index",
          "explanation": "CPI < 1.0 indicates over budget; SPI < 1.0 indicates behind schedule.",
          "examTrap": "Confusing CV (EV - AC) with SV (EV - PV) on earned value questions."
        }
      ],
      "relatedDomain": "Trustworthy AI, Ethics, Risk, and Compliance"
    },
    {
      "id": "pmi-cpmai-cli-3",
      "title": "Model Degradation Signal",
      "category": "Architecture Rule",
      "codeSnippet": "Data Drift (Input Distribution) vs. Concept Drift (Target Relationship)",
      "tokens": [
        {
          "fragment": "Concept Drift",
          "label": "Model Degradation Signal",
          "explanation": "Concept drift occurs when the statistical relationship between features and labels shifts.",
          "examTrap": "Retraining on stale labels without updating ground truth does not fix concept drift."
        }
      ],
      "relatedDomain": "AI & ML Fundamentals and Business Understanding"
    },
    {
      "id": "pmi-cpmai-rule-1",
      "title": "The 6-Phase CPMAI Methodology & Go/No-Go Gates",
      "category": "Architecture Rule",
      "codeSnippet": "CPMAI (Cognitive Project Management for AI) adapts CRISP-DM into an iterative, data-centric 6-phase lifecycle: Business Understanding, Data Understanding, Data Preparation, Model Development, Model Evaluation, and Model Operationalization.",
      "tokens": [
        {
          "fragment": "CPMAI Iterative AI Project Management",
          "label": "The 6-Phase CPMAI Methodology & Go/No-Go Gates",
          "explanation": "Every phase includes explicit Go/No-Go checkpoints to fail fast if data is unavailable or ROI is unclear.",
          "examTrap": "Treating AI delivery as a linear waterfall project with fixed upfront accuracy guarantees."
        }
      ],
      "relatedDomain": "CPMAI Iterative AI Project Management"
    },
    {
      "id": "pmi-cpmai-rule-2",
      "title": "Trustworthy AI: Bias, Explainability, Drift & Governance",
      "category": "Architecture Rule",
      "codeSnippet": "Managing AI in production requires continuous monitoring for data/concept drift, mitigating training data bias, ensuring explainability, and aligning with governance frameworks.",
      "tokens": [
        {
          "fragment": "Trustworthy AI, Ethics, Risk, and Compliance",
          "label": "Trustworthy AI: Bias, Explainability, Drift & Governance",
          "explanation": "Data Drift = input feature distribution shifts; Concept Drift = relationship between inputs and target changes.",
          "examTrap": "Assuming an AI model is 'done' once deployed to production without ongoing monitoring and retraining."
        }
      ],
      "relatedDomain": "Trustworthy AI, Ethics, Risk, and Compliance"
    },
    {
      "id": "pmi-cpmai-rule-3",
      "title": "Supervised vs Unsupervised vs Reinforcement Learning",
      "category": "Architecture Rule",
      "codeSnippet": "The core machine learning paradigms categorized by the nature of the training data and the learning feedback loop.",
      "tokens": [
        {
          "fragment": "AI & ML Fundamentals and Business Understanding",
          "label": "Supervised vs Unsupervised vs Reinforcement Learning",
          "explanation": "Supervised learning requires labeled training data to predict discrete classes or continuous values.",
          "examTrap": "Confusing clustering (unsupervised) with classification (supervised) simply because both group data points."
        }
      ],
      "relatedDomain": "AI & ML Fundamentals and Business Understanding"
    },
    {
      "id": "pmi-cpmai-rule-4",
      "title": "AI Use Case Feasibility and Business Value Assessment",
      "category": "Architecture Rule",
      "codeSnippet": "The rigorous process of evaluating proposed AI initiatives against technical feasibility, financial return, and strategic alignment before project kickoff.",
      "tokens": [
        {
          "fragment": "AI & ML Fundamentals and Business Understanding",
          "label": "AI Use Case Feasibility and Business Value Assessment",
          "explanation": "Requires assessing data availability, quality, and readiness before committing resources.",
          "examTrap": "Initiating an AI project purely because a technology is trendy without validating if historical data actually exists to support it."
        }
      ],
      "relatedDomain": "AI & ML Fundamentals and Business Understanding"
    },
    {
      "id": "pmi-cpmai-rule-5",
      "title": "Generative AI vs Discriminative AI Models",
      "category": "Architecture Rule",
      "codeSnippet": "The distinction between models that create new content and those that classify or discriminate between existing data categories.",
      "tokens": [
        {
          "fragment": "AI & ML Fundamentals and Business Understanding",
          "label": "Generative AI vs Discriminative AI Models",
          "explanation": "Discriminative models focus on the boundary between classes to output a probability or label.",
          "examTrap": "Assuming generative models are inherently superior for all enterprise tasks, ignoring that discriminative models are often more efficient for structured tabular predictions."
        }
      ],
      "relatedDomain": "AI & ML Fundamentals and Business Understanding"
    }
  ],
  "interviewScenarios": [
    {
      "id": "pmi-cpmai-sc-1",
      "question": "In CPMAI, what is the primary purpose of Go/No-Go gates between phases?",
      "contextTags": [
        "PMI-CPMAI",
        "CPMAI Iterative AI Project Management"
      ],
      "keySignals": [
        "Every phase includes explicit Go/No-Go checkpoints to fail fast i",
        "AI projects are inherently probabilistic and iterative—unlike det"
      ],
      "detailedAnswer": "To validate feasibility, data readiness, and business value early so teams can pivot or stop before wasting compute and budget. CPMAI (Cognitive Project Management for AI) adapts CRISP-DM into an iterative, data-centric 6-phase lifecycle: Business Understanding, Data Understanding, Data Preparation, Model Development, Model Evaluation, and Model Operationalization.",
      "commonMistake": "Treating AI delivery as a linear waterfall project with fixed upfront accuracy guarantees."
    },
    {
      "id": "pmi-cpmai-sc-2",
      "question": "What is the difference between Data Drift and Concept Drift?",
      "contextTags": [
        "PMI-CPMAI",
        "Trustworthy AI, Ethics, Risk, and Compliance"
      ],
      "keySignals": [
        "Data Drift = input feature distribution shifts; Concept Drift = r",
        "Human-in-the-loop (HITL) oversight is essential for high-stakes d"
      ],
      "detailedAnswer": "Data Drift is a change in the distribution of input features; Concept Drift is a change in the underlying relationship between inputs and the target outcome. Managing AI in production requires continuous monitoring for data/concept drift, mitigating training data bias, ensuring explainability, and aligning with governance frameworks.",
      "commonMistake": "Assuming an AI model is 'done' once deployed to production without ongoing monitoring and retraining."
    },
    {
      "id": "pmi-cpmai-sc-3",
      "question": "Which learning paradigm is best suited for customer segmentation using unlabeled transaction data?",
      "contextTags": [
        "PMI-CPMAI",
        "AI & ML Fundamentals and Business Understanding"
      ],
      "keySignals": [
        "Supervised learning requires labeled training data to predict dis",
        "Unsupervised learning discovers hidden patterns or intrinsic stru"
      ],
      "detailedAnswer": "Unsupervised learning The core machine learning paradigms categorized by the nature of the training data and the learning feedback loop.",
      "commonMistake": "Confusing clustering (unsupervised) with classification (supervised) simply because both group data points."
    },
    {
      "id": "pmi-cpmai-sc-4",
      "question": "What is the primary criteria to evaluate before greenlighting an AI use case?",
      "contextTags": [
        "PMI-CPMAI",
        "AI & ML Fundamentals and Business Understanding"
      ],
      "keySignals": [
        "Requires assessing data availability, quality, and readiness befo",
        "Demands clear alignment with key business metrics and measurable "
      ],
      "detailedAnswer": "Data readiness and strategic business value alignment The rigorous process of evaluating proposed AI initiatives against technical feasibility, financial return, and strategic alignment before project kickoff.",
      "commonMistake": "Initiating an AI project purely because a technology is trendy without validating if historical data actually exists to support it."
    },
    {
      "id": "pmi-cpmai-sc-5",
      "question": "Which model type is designed to distinguish between spam and non-spam emails?",
      "contextTags": [
        "PMI-CPMAI",
        "AI & ML Fundamentals and Business Understanding"
      ],
      "keySignals": [
        "Discriminative models focus on the boundary between classes to ou",
        "Generative models learn the joint probability distribution of the"
      ],
      "detailedAnswer": "Discriminative model The distinction between models that create new content and those that classify or discriminate between existing data categories.",
      "commonMistake": "Assuming generative models are inherently superior for all enterprise tasks, ignoring that discriminative models are often more efficient for structured tabular predictions."
    },
    {
      "id": "pmi-cpmai-sc-6",
      "question": "When should feature scaling and data imputation occur relative to data splitting?",
      "contextTags": [
        "PMI-CPMAI",
        "Data Understanding, Preparation, and Governance"
      ],
      "keySignals": [
        "Data imputation handles missing values through statistical replac",
        "Feature engineering transforms raw variables into informative rep"
      ],
      "detailedAnswer": "After splitting the data into training and testing sets The essential data engineering practices applied to raw data to ensure machine learning models ingest clean, relevant, and robust inputs.",
      "commonMistake": "Applying normalization across the entire dataset prior to splitting, which artificially contaminates test performance metrics."
    }
  ]
};
export default track;

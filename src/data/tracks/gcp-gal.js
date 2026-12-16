export const track = {
  "id": "gcp-gal",
  "slug": "gcp-gal",
  "code": "GCP-GAL",
  "title": "Google Cloud Generative AI Leader",
  "provider": "Google Cloud",
  "interactiveItems": [
    {
      "id": "gcp-gal-cli-1",
      "title": "Predefined IAM Role",
      "category": "CLI",
      "codeSnippet": "gcloud projects add-iam-policy-binding my-proj --member=\"serviceAccount:app@my-proj.iam.gserviceaccount.com\" --role=\"roles/storage.objectViewer\"",
      "tokens": [
        {
          "fragment": "roles/storage.objectViewer",
          "label": "Predefined IAM Role",
          "explanation": "Grants read-only access to GCS objects following least privilege.",
          "examTrap": "Never assign basic roles (roles/owner, roles/editor) in production."
        }
      ],
      "relatedDomain": "Google Cloud's Generative AI Offerings"
    },
    {
      "id": "gcp-gal-cli-2",
      "title": "Private Cloud Run Ingress",
      "category": "CLI",
      "codeSnippet": "gcloud run deploy api-svc --image gcr.io/my-proj/api:v1 --region us-central1 --no-allow-unauthenticated",
      "tokens": [
        {
          "fragment": "--no-allow-unauthenticated",
          "label": "Private Cloud Run Ingress",
          "explanation": "Requires valid IAM OIDC/JWT token for every invocation.",
          "examTrap": "Using --allow-unauthenticated exposes internal microservices to the public internet."
        }
      ],
      "relatedDomain": "Google Cloud's Generative AI Offerings"
    },
    {
      "id": "gcp-gal-cli-3",
      "title": "Shared VPC Host/Service Model",
      "category": "Prompt / Config",
      "codeSnippet": "gcloud compute networks subnets create app-sub --network=shared-vpc --region=us-central1 --range=10.10.0.0/20",
      "tokens": [
        {
          "fragment": "shared-vpc",
          "label": "Shared VPC Host/Service Model",
          "explanation": "Centralizes network administration in a Host Project across Service Projects.",
          "examTrap": "VPC Peering is non-transitive; Shared VPC is preferred for centralized enterprise governance."
        }
      ],
      "relatedDomain": "Fundamentals of Generative AI"
    },
    {
      "id": "gcp-gal-rule-1",
      "title": "The 4-Layer Google Cloud AI Stack & Prebuilt Gemini Apps",
      "category": "Architecture Rule",
      "codeSnippet": "Google Cloud structures AI into Infrastructure (Cloud TPUs/GPUs), Platform (Vertex AI + Model Garden), Agentic Builders (Vertex AI Agent Builder), and Out-of-the-Box Apps (Gemini for Workspace, Gemini Enterprise).",
      "tokens": [
        {
          "fragment": "Google Cloud's Generative AI Offerings",
          "label": "The 4-Layer Google Cloud AI Stack & Prebuilt Gemini Apps",
          "explanation": "Pick **Gemini for Google Workspace** when teams want immediate productivity inside Docs, Gmail, Sheets, and Meet with zero engineering.",
          "examTrap": "Proposing custom Vertex AI model training pipelines for out-of-the-box office productivity tasks."
        }
      ],
      "relatedDomain": "Google Cloud's Generative AI Offerings"
    },
    {
      "id": "gcp-gal-rule-2",
      "title": "Vertex AI Model Garden & Customer Engagement Suite",
      "category": "Architecture Rule",
      "codeSnippet": "Vertex AI Model Garden acts as a centralized catalog of 150+ Google, open-weight (Gemma, Llama, Mistral), and third-party (Anthropic Claude) models, while Customer Engagement Suite powers contact centers.",
      "tokens": [
        {
          "fragment": "Google Cloud's Generative AI Offerings",
          "label": "Vertex AI Model Garden & Customer Engagement Suite",
          "explanation": "Evaluate, fine-tune, and deploy Gemini alongside open models and Claude cleanly inside one Model Garden governance plane.",
          "examTrap": "Assuming Vertex AI customer prompts train public consumer Gemini models—enterprise Vertex AI guarantees data isolation."
        }
      ],
      "relatedDomain": "Google Cloud's Generative AI Offerings"
    },
    {
      "id": "gcp-gal-rule-3",
      "title": "Predictive ML vs Generative AI & Data Types",
      "category": "Architecture Rule",
      "codeSnippet": "Choose traditional supervised ML (regression, classification, forecasting) for structured tabular numbers, and Generative AI foundation models for unstructured text, images, audio, code, and multimodal synthesis.",
      "tokens": [
        {
          "fragment": "Fundamentals of Generative AI",
          "label": "Predictive ML vs Generative AI & Data Types",
          "explanation": "Generative models learn distributions over billions of tokens via pre-training on massive unstructured datasets to create new content.",
          "examTrap": "Using a heavyweight multimodal generative LLM to replace simple numeric regression on structured tables."
        }
      ],
      "relatedDomain": "Fundamentals of Generative AI"
    },
    {
      "id": "gcp-gal-rule-4",
      "title": "Foundation Model Limitations & Hallucinations",
      "category": "Architecture Rule",
      "codeSnippet": "Pre-trained foundation models suffer from static knowledge cutoffs, stochastic hallucinations (fluent falsehoods), and lack of private enterprise context unless paired with grounding.",
      "tokens": [
        {
          "fragment": "Fundamentals of Generative AI",
          "label": "Foundation Model Limitations & Hallucinations",
          "explanation": "LLMs predict plausible next tokens statistically—they do not inherently verify factual truth without external grounding.",
          "examTrap": "Assuming asking an LLM politely to 'only tell the truth' eliminates hallucinations without RAG or Grounding."
        }
      ],
      "relatedDomain": "Fundamentals of Generative AI"
    },
    {
      "id": "gcp-gal-rule-5",
      "title": "Prompt Engineering, Few-Shot Examples & Sampling Controls",
      "category": "Architecture Rule",
      "codeSnippet": "Start improving outputs with zero-cost prompt techniques (role assignment, zero/few-shot examples, structured JSON instructions) and sampling parameters (Temperature, Top-K, Top-P) before tuning weights.",
      "tokens": [
        {
          "fragment": "Techniques to Improve Generative AI Model Output",
          "label": "Prompt Engineering, Few-Shot Examples & Sampling Controls",
          "explanation": "Lowering **Temperature** (0.0–0.2) narrows random token selection for deterministic summaries, code, and classification.",
          "examTrap": "Jumping straight into expensive model fine-tuning just to enforce a JSON output format or change tone."
        }
      ],
      "relatedDomain": "Techniques to Improve Generative AI Model Output"
    }
  ],
  "interviewScenarios": [
    {
      "id": "gcp-gal-sc-1",
      "question": "Which Google Cloud offering gives employees instant AI writing and analysis inside Gmail, Docs, and Sheets with zero coding?",
      "contextTags": [
        "GCP-GAL",
        "Google Cloud's Generative AI Offerings"
      ],
      "keySignals": [
        "Pick **Gemini for Google Workspace** when teams want immediate pr",
        "Pick **Vertex AI Agent Builder** for no-code/low-code conversatio"
      ],
      "detailedAnswer": "Gemini for Google Workspace. Google Cloud structures AI into Infrastructure (Cloud TPUs/GPUs), Platform (Vertex AI + Model Garden), Agentic Builders (Vertex AI Agent Builder), and Out-of-the-Box Apps (Gemini for Workspace, Gemini Enterprise).",
      "commonMistake": "Proposing custom Vertex AI model training pipelines for out-of-the-box office productivity tasks."
    },
    {
      "id": "gcp-gal-sc-2",
      "question": "Where can organizations discover, compare, and deploy Google, open-weight (Gemma/Llama), and partner models (Claude) on GCP?",
      "contextTags": [
        "GCP-GAL",
        "Google Cloud's Generative AI Offerings"
      ],
      "keySignals": [
        "Evaluate, fine-tune, and deploy Gemini alongside open models and ",
        "Google Cloud's Customer Engagement Suite combines conversational "
      ],
      "detailedAnswer": "Vertex AI Model Garden. Vertex AI Model Garden acts as a centralized catalog of 150+ Google, open-weight (Gemma, Llama, Mistral), and third-party (Anthropic Claude) models, while Customer Engagement Suite powers contact centers.",
      "commonMistake": "Assuming Vertex AI customer prompts train public consumer Gemini models—enterprise Vertex AI guarantees data isolation."
    },
    {
      "id": "gcp-gal-sc-3",
      "question": "When is classical predictive machine learning typically preferred over a Generative AI LLM?",
      "contextTags": [
        "GCP-GAL",
        "Fundamentals of Generative AI"
      ],
      "keySignals": [
        "Generative models learn distributions over billions of tokens via",
        "Tabular churn or fraud scoring on clean structured BigQuery rows "
      ],
      "detailedAnswer": "Structured tabular numerical predictions such as numeric forecasting, churn scoring, or anomaly classification. Choose traditional supervised ML (regression, classification, forecasting) for structured tabular numbers, and Generative AI foundation models for unstructured text, images, audio, code, and multimodal synthesis.",
      "commonMistake": "Using a heavyweight multimodal generative LLM to replace simple numeric regression on structured tables."
    },
    {
      "id": "gcp-gal-sc-4",
      "question": "Why does an ungrounded foundation model confidently invent outdated pricing or internal company policies?",
      "contextTags": [
        "GCP-GAL",
        "Fundamentals of Generative AI"
      ],
      "keySignals": [
        "LLMs predict plausible next tokens statistically—they do not inhe",
        "Knowledge cutoff prevents an ungrounded LLM from knowing yesterda"
      ],
      "detailedAnswer": "Static pre-training cutoffs plus probabilistic next-token generation (hallucination) without live enterprise grounding. Pre-trained foundation models suffer from static knowledge cutoffs, stochastic hallucinations (fluent falsehoods), and lack of private enterprise context unless paired with grounding.",
      "commonMistake": "Assuming asking an LLM politely to 'only tell the truth' eliminates hallucinations without RAG or Grounding."
    },
    {
      "id": "gcp-gal-sc-5",
      "question": "How should you adjust the Temperature parameter when switching from brainstorming ad slogans to extracting legal contract dates?",
      "contextTags": [
        "GCP-GAL",
        "Techniques to Improve Generative AI Model Output"
      ],
      "keySignals": [
        "Lowering **Temperature** (0",
        "Adding 2–5 **few-shot input/output examples** fixes formatting an"
      ],
      "detailedAnswer": "Lower Temperature close to 0.0–0.2 so token selection stays deterministic and factual. Start improving outputs with zero-cost prompt techniques (role assignment, zero/few-shot examples, structured JSON instructions) and sampling parameters (Temperature, Top-K, Top-P) before tuning weights.",
      "commonMistake": "Jumping straight into expensive model fine-tuning just to enforce a JSON output format or change tone."
    },
    {
      "id": "gcp-gal-sc-6",
      "question": "Which technique injects real-time company HR documents and provides verifiable source citations without retraining the model?",
      "contextTags": [
        "GCP-GAL",
        "Techniques to Improve Generative AI Model Output"
      ],
      "keySignals": [
        "Grounding keeps knowledge fresh (policies updated at 9am work at ",
        "Enable **Grounding with Google Search** on Vertex AI for current "
      ],
      "detailedAnswer": "Grounding / Retrieval-Augmented Generation (RAG) via Vertex AI Search or enterprise vector stores. RAG / Grounding connects models to live, verifiable internal stores or Google Search with inline citations, whereas Supervised Fine-Tuning teaches specialized style, syntax, or reasoning behavior.",
      "commonMistake": "Recommending fine-tuning to update product inventory or daily support knowledge base articles."
    }
  ]
};
export default track;

export const guide = {
  "id": "gcp-gal",
  "code": "GCP-GAL",
  "title": "Google Cloud Generative AI Leader",
  "provider": "Google Cloud",
  "topics": [
    {
      "id": "gal-01",
      "domain": "Google Cloud's Generative AI Offerings",
      "title": "The 4-Layer Google Cloud AI Stack & Prebuilt Gemini Apps",
      "definition": "Google Cloud structures AI into Infrastructure (Cloud TPUs/GPUs), Platform (Vertex AI + Model Garden), Agentic Builders (Vertex AI Agent Builder), and Out-of-the-Box Apps (Gemini for Workspace, Gemini Enterprise).",
      "characteristics": [
        "Pick **Gemini for Google Workspace** when teams want immediate productivity inside Docs, Gmail, Sheets, and Meet with zero engineering.",
        "Pick **Vertex AI Agent Builder** for no-code/low-code conversational and enterprise search agents grounded in company data.",
        "Pick **Google Cloud Infrastructure (Cloud TPUs / A3 GPUs)** or **Vertex AI** when data science teams train custom architectures."
      ],
      "examTip": "Non-technical users needing immediate document/spreadsheet drafting -> choose **Gemini for Google Workspace** (SaaS), not Vertex AI Studio.",
      "commonTrap": "Proposing custom Vertex AI model training pipelines for out-of-the-box office productivity tasks.",
      "quickCheck": {
        "question": "Which Google Cloud offering gives employees instant AI writing and analysis inside Gmail, Docs, and Sheets with zero coding?",
        "answer": "Gemini for Google Workspace."
      }
    },
    {
      "id": "gal-02",
      "domain": "Google Cloud's Generative AI Offerings",
      "title": "Vertex AI Model Garden & Customer Engagement Suite",
      "definition": "Vertex AI Model Garden acts as a centralized catalog of 150+ Google, open-weight (Gemma, Llama, Mistral), and third-party (Anthropic Claude) models, while Customer Engagement Suite powers contact centers.",
      "characteristics": [
        "Evaluate, fine-tune, and deploy Gemini alongside open models and Claude cleanly inside one Model Garden governance plane.",
        "Google Cloud's Customer Engagement Suite combines conversational virtual agents and Agent Assist for omnichannel support.",
        "All enterprise inputs/outputs on Vertex AI stay governed under Google Cloud IAM and are NOT used to train public foundation models."
      ],
      "examTip": "Need to benchmark Gemini vs Llama vs Claude cleanly in one governed enterprise hub? Use **Vertex AI Model Garden**.",
      "commonTrap": "Assuming Vertex AI customer prompts train public consumer Gemini models—enterprise Vertex AI guarantees data isolation.",
      "quickCheck": {
        "question": "Where can organizations discover, compare, and deploy Google, open-weight (Gemma/Llama), and partner models (Claude) on GCP?",
        "answer": "Vertex AI Model Garden."
      }
    },
    {
      "id": "gal-03",
      "domain": "Fundamentals of Generative AI",
      "title": "Predictive ML vs Generative AI & Data Types",
      "definition": "Choose traditional supervised ML (regression, classification, forecasting) for structured tabular numbers, and Generative AI foundation models for unstructured text, images, audio, code, and multimodal synthesis.",
      "characteristics": [
        "Generative models learn distributions over billions of tokens via pre-training on massive unstructured datasets to create new content.",
        "Tabular churn or fraud scoring on clean structured BigQuery rows is often cheaper, faster, and more explainable with classical ML / AutoML.",
        "Data quality (freshness, deduplication, bias removal, access controls) remains critical across both classical ML and GenAI RAG."
      ],
      "examTip": "Predicting a numeric quarterly revenue KPI from clean BigQuery tabular history -> prefer **Tabular Predictive ML**, not an LLM!",
      "commonTrap": "Using a heavyweight multimodal generative LLM to replace simple numeric regression on structured tables.",
      "quickCheck": {
        "question": "When is classical predictive machine learning typically preferred over a Generative AI LLM?",
        "answer": "Structured tabular numerical predictions such as numeric forecasting, churn scoring, or anomaly classification."
      }
    },
    {
      "id": "gal-04",
      "domain": "Fundamentals of Generative AI",
      "title": "Foundation Model Limitations & Hallucinations",
      "definition": "Pre-trained foundation models suffer from static knowledge cutoffs, stochastic hallucinations (fluent falsehoods), and lack of private enterprise context unless paired with grounding.",
      "characteristics": [
        "LLMs predict plausible next tokens statistically—they do not inherently verify factual truth without external grounding.",
        "Knowledge cutoff prevents an ungrounded LLM from knowing yesterday's internal HR policy or live inventory stock.",
        "Long-context Gemini windows allow analyzing huge PDFs/videos directly while RAG keeps citations anchored across millions of docs."
      ],
      "examTip": "Fluent, confident wrong answers about proprietary company policies = **knowledge gap + hallucination**, fixed by **Grounding / RAG**.",
      "commonTrap": "Assuming asking an LLM politely to 'only tell the truth' eliminates hallucinations without RAG or Grounding.",
      "quickCheck": {
        "question": "Why does an ungrounded foundation model confidently invent outdated pricing or internal company policies?",
        "answer": "Static pre-training cutoffs plus probabilistic next-token generation (hallucination) without live enterprise grounding."
      }
    },
    {
      "id": "gal-05",
      "domain": "Techniques to Improve Generative AI Model Output",
      "title": "Prompt Engineering, Few-Shot Examples & Sampling Controls",
      "definition": "Start improving outputs with zero-cost prompt techniques (role assignment, zero/few-shot examples, structured JSON instructions) and sampling parameters (Temperature, Top-K, Top-P) before tuning weights.",
      "characteristics": [
        "Lowering **Temperature** (0.0–0.2) narrows random token selection for deterministic summaries, code, and classification.",
        "Adding 2–5 **few-shot input/output examples** fixes formatting and edge-case classification faster than complex prose rules.",
        "**System Instructions** separate persistent persona/constraints from untrusted end-user questions."
      ],
      "examTip": "Optimization escalation ladder on GCP exams: **Prompt Engineering → RAG / Grounding → Supervised Fine-Tuning**.",
      "commonTrap": "Jumping straight into expensive model fine-tuning just to enforce a JSON output format or change tone.",
      "quickCheck": {
        "question": "How should you adjust the Temperature parameter when switching from brainstorming ad slogans to extracting legal contract dates?",
        "answer": "Lower Temperature close to 0.0–0.2 so token selection stays deterministic and factual."
      }
    },
    {
      "id": "gal-06",
      "domain": "Techniques to Improve Generative AI Model Output",
      "title": "Grounding with Enterprise Data & Google Search vs Fine-Tuning",
      "definition": "RAG / Grounding connects models to live, verifiable internal stores or Google Search with inline citations, whereas Supervised Fine-Tuning teaches specialized style, syntax, or reasoning behavior.",
      "characteristics": [
        "Grounding keeps knowledge fresh (policies updated at 9am work at 9:05am) without retraining weights.",
        "Enable **Grounding with Google Search** on Vertex AI for current public facts and automatic source URL citations.",
        "Use fine-tuning only when you need custom domain style/classification behavior across thousands of labeled examples."
      ],
      "examTip": "Live changing facts or verifiable citations required -> ALWAYS pick **Grounding / RAG** over Fine-Tuning.",
      "commonTrap": "Recommending fine-tuning to update product inventory or daily support knowledge base articles.",
      "quickCheck": {
        "question": "Which technique injects real-time company HR documents and provides verifiable source citations without retraining the model?",
        "answer": "Grounding / Retrieval-Augmented Generation (RAG) via Vertex AI Search or enterprise vector stores."
      }
    },
    {
      "id": "gal-07",
      "domain": "Business Strategies for a Successful Generative AI Solution",
      "title": "High-ROI Use Case Prioritization, SAIF & Responsible AI",
      "definition": "Successful enterprise GenAI adoption balances business value vs feasibility (quick wins before moonshots), defines measurable KPIs, enforces human-in-the-loop oversight, and follows Google's SAIF security framework.",
      "characteristics": [
        "Prioritize high-volume, high-value repeatable workflows (document search, ticket summarization, agent assist) with clear baseline ROI metrics.",
        "Apply **Google's Secure AI Framework (SAIF)** alongside Vertex AI safety filters to guard privacy, access controls, and adversarial risk.",
        "Mandate **Human-in-the-Loop (HITL)** review for high-stakes medical, hiring, legal, or financial decisions."
      ],
      "examTip": "Start executive AI roadmaps with **measurable, high-feasibility internal assistive wins + human review**, backed by **SAIF** governance.",
      "commonTrap": "Deploying unmonitored autonomous customer-facing actions before validating ROI metrics, privacy boundaries, and Responsible AI guardrails.",
      "quickCheck": {
        "question": "Which Google framework provides standardized end-to-end security controls for enterprise AI systems and training/grounding data?",
        "answer": "Google's Secure AI Framework (SAIF)."
      }
    },
    {
      "id": "gal-08",
      "domain": "Techniques to Improve Generative AI Model Output",
      "title": "Long-Context Gemini Windows vs Enterprise RAG Tradeoffs",
      "definition": "Understand when large 1M–2M token context windows shine (synthesizing a single codebase, hour-long video, or entire contract packet) vs when RAG/Vertex AI Search is superior (dynamic multi-million doc corpora).",
      "characteristics": [
        "Use **long context + Context Caching** when analyzing bounded fixed artifacts repeatedly (code repos, financial filings, video streams).",
        "Use **RAG / Vertex AI Search** when corpus size exceeds millions of documents or permissions/updates change hourly.",
        "Safety settings (hate, harassment, sexually explicit, dangerous thresholds) calibrate risk tolerance separately from factuality."
      ],
      "examTip": "Analyzing one 300-page PDF merger packet repeatedly -> **Long-Context + Context Caching**; querying 2 million live HR tickets -> **Vertex AI Search RAG**.",
      "commonTrap": "Assuming giant context windows eliminate the need for permission-trimmed RAG search across large live repositories.",
      "quickCheck": {
        "question": "When is Vertex AI Search / RAG preferred over passing all company files into a single long-context prompt?",
        "answer": "When searching across thousands/millions of fast-changing documents requiring per-user ACL filtering and source citations."
      }
    },
    {
      "id": "gal-09",
      "domain": "Business Strategies for a Successful Generative AI Solution",
      "title": "Data Quality, Bias Mitigation & Adoption Change Management",
      "definition": "Enterprise GenAI ROI fails without clean, deduplicated, access-governed data and active user enablement—align training data hygiene, privacy redaction, and team adoption KPIs early.",
      "characteristics": [
        "Audit training and RAG knowledge bases for stale, contradictory, or biased source documents ('garbage in, garbage out').",
        "Enforce Cloud DLP / Sensitive Data Protection to mask PII before feeding support logs into GenAI analytics workflows.",
        "Measure concrete business metrics (handle-time reduction, CSAT, developer PR velocity) plus human adoption feedback loops."
      ],
      "examTip": "Conflicting outdated PDFs inside a knowledge base break RAG accuracy even with the best model—fix **data curation & lifecycle ownership** first.",
      "commonTrap": "Focusing 100% of executive budget on model choice while ignoring source document hygiene, PII governance, and staff training.",
      "quickCheck": {
        "question": "What happens when a Grounded RAG application indexes three outdated versions of the same HR policy alongside today's policy?",
        "answer": "Retrieval pulls stale conflicting chunks—fixing source data curation and versioning is required for reliable answers."
      }
    },
    {
      "id": "gcpgal-10",
      "domain": "Google Cloud's Generative AI Offerings",
      "title": "Vertex AI Studio & Generative AI Development Workflows",
      "definition": "Vertex AI Studio is an enterprise-ready prototyping tool designed for developers to rapidly test, customize, and deploy generative AI models without heavy infrastructure management.",
      "characteristics": [
        "Provides rapid prototyping interfaces for text, multimodal, and code generation tasks.",
        "Allows direct configuration of generation parameters like temperature, top-K, and top-P.",
        "Enables seamless transition of validated prompts directly into production-ready API code."
      ],
      "examTip": "Choose Vertex AI Studio when the question asks about a low-code UI for rapid model experimentation and prompt tuning before writing production code.",
      "commonTrap": "Confusing Vertex AI Studio with the Model Garden; Studio is for prototyping and prompt tuning, whereas Model Garden is the catalog for discovering and selecting base models.",
      "quickCheck": {
        "question": "Which Google Cloud tool provides a user interface for prototyping prompts and adjusting generation parameters without coding?",
        "answer": "Vertex AI Studio"
      }
    }
  ]
};
export default guide;

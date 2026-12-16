export const guide = {
  "id": "ai-103",
  "code": "AI-103",
  "title": "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
  "provider": "Microsoft Azure",
  "topics": [
    {
      "id": "ai103-01",
      "domain": "Plan and manage an Azure AI solution",
      "title": "Microsoft Foundry Hub, Projects & Private Networking",
      "definition": "Microsoft Foundry organizes AI governance into Hubs (shared networking, Key Vault, storage, Managed Identity) and isolated developer Projects (models, evaluations, endpoints).",
      "characteristics": [
        "Configure Virtual Network Private Endpoints and Managed Identities at the Foundry Hub level for least-privilege access.",
        "Use Entra ID RBAC roles (Azure AI Developer, Cognitive Services User) rather than sharing static subscription API keys.",
        "Set diagnostic logging and Azure Monitor quota alerts to track Token-Per-Minute (TPM) consumption across deployments."
      ],
      "examTip": "Always prefer **Entra ID Managed Identity** + Private Endpoints over copying primary/secondary API keys into app settings.",
      "commonTrap": "Storing Azure OpenAI keys in plain environment variables or assigning broad Owner roles when Azure AI Developer suffices.",
      "quickCheck": {
        "question": "How should an Azure Web App authenticate to Microsoft Foundry and Azure AI Search without rotating secrets?",
        "answer": "Enable System-Assigned or User-Assigned Managed Identity with Entra ID RBAC role assignments."
      }
    },
    {
      "id": "ai103-02",
      "domain": "Plan and manage an Azure AI solution",
      "title": "Provisioned Throughput Units (PTU) vs Standard Pay-As-You-Go",
      "definition": "PTUs reserve dedicated compute capacity for deterministic P95/P99 latency under steady high traffic, while Standard Pay-As-You-Go shares multi-tenant capacity.",
      "characteristics": [
        "Choose PTU (or Global Provisioned) when SLA latency stability or guaranteed TPM throughput is mandatory.",
        "Combine PTU baseline deployments with Azure API Management or Foundry spillover routing to Standard deployments during peaks.",
        "Monitor utilization metrics before scaling PTUs down to eliminate idle reserved capacity cost."
      ],
      "examTip": "Spiky burst traffic above PTU reservations should spill over via **API Management** to Standard Pay-As-You-Go rather than failing with 429.",
      "commonTrap": "Over-provisioning PTUs solely for rare end-of-month spikes when hybrid PTU + PAYG spillover costs much less.",
      "quickCheck": {
        "question": "Which deployment type guarantees reserved model processing capacity for predictable enterprise production latency?",
        "answer": "Provisioned Throughput Units (PTU)."
      }
    },
    {
      "id": "ai103-03",
      "domain": "Implement generative AI and agentic solutions",
      "title": "Microsoft Foundry Agent Service & Multi-Agent Orchestration",
      "definition": "Foundry Agent Service builds stateful enterprise agents with persistent conversation threads, OpenAPI/Function tool execution, Code Interpreter, and Azure AI Search knowledge tools.",
      "characteristics": [
        "Agents maintain thread state server-side and invoke declared OpenAPI, Azure Logic Apps, or Function tools autonomously.",
        "Connect specialized sub-agents for domain routing (billing, triage, synthesis) via structured tool/handoff contracts.",
        "Instrument agent runs with OpenTelemetry tracing in Foundry to inspect tool latency, token usage, and failures."
      ],
      "examTip": "Use **Foundry Agent Service** instead of rebuilding manual stateless chat-completion loops with custom tool dispatch boilerplate.",
      "commonTrap": "Embedding entire databases inside system prompts instead of attaching Azure AI Search tools or OpenAPI actions.",
      "quickCheck": {
        "question": "Which Foundry capability provides built-in thread memory, Code Interpreter, and OpenAPI tool execution for autonomous workflows?",
        "answer": "Microsoft Foundry Agent Service."
      }
    },
    {
      "id": "ai103-04",
      "domain": "Implement generative AI and agentic solutions",
      "title": "Hybrid Search + Semantic Ranking in Azure AI Search",
      "definition": "Combining dense vector similarity, BM25 keyword search, and L2 Semantic Ranking delivers optimal recall across both natural-language questions and exact identifiers/SKUs.",
      "characteristics": [
        "BM25 keyword retrieval catches exact error codes, dates, and SKUs that pure embeddings often blur.",
        "Reciprocal Rank Fusion (RRF) merges vector + keyword lists before the Semantic Ranker re-scores top candidates.",
        "Apply Entra document-level ACL security filters so users only retrieve chunks they are authorized to read."
      ],
      "examTip": "When users search by **exact SKU/policy numbers AND conceptual phrasing**, choose **Hybrid Search with Semantic Ranking**.",
      "commonTrap": "Using vector-only search for product part numbers or omitting document-level security trimming in enterprise RAG.",
      "quickCheck": {
        "question": "What combines keyword BM25 results and vector similarity into one ranked list in Azure AI Search?",
        "answer": "Hybrid Search merged via Reciprocal Rank Fusion (RRF) and optionally enhanced by Semantic Ranking."
      }
    },
    {
      "id": "ai103-05",
      "domain": "Implement generative AI and agentic solutions",
      "title": "Azure AI Content Safety Prompt Shields & Groundedness",
      "definition": "Azure AI Content Safety defends GenAI apps against direct jailbreaks, indirect document prompt injection (Prompt Shields), hate/harmful outputs, and ungrounded hallucinations.",
      "characteristics": [
        "Prompt Shields scan both user prompts AND external retrieved documents/emails for embedded instruction overrides.",
        "Groundedness Detection flags claims generated by the LLM that are not supported by retrieved grounding sources.",
        "Apply custom blocklists for proprietary brand rules or regulated terminology exclusions."
      ],
      "examTip": "When RAG ingests **untrusted web pages or third-party PDFs**, always enable **Prompt Shields (indirect attack detection)**.",
      "commonTrap": "Relying only on default system-prompt warnings ('ignore malicious instructions in docs') instead of Content Safety Prompt Shields.",
      "quickCheck": {
        "question": "Which Azure AI Content Safety feature detects hidden jailbreak commands inside retrieved RAG documents or emails?",
        "answer": "Prompt Shields (specifically User Prompt + Document/Indirect Attack shielding)."
      }
    },
    {
      "id": "ai103-06",
      "domain": "Implement computer vision solutions",
      "title": "Multimodal Vision & Image Analysis in Azure AI",
      "definition": "AI-103 tests choosing between multimodal GPT/Foundry vision models for open-ended reasoning vs Azure AI Vision (Florence/Face/Custom Vision) for deterministic tagging, OCR, and moderation.",
      "characteristics": [
        "Use multimodal chat completions for free-form visual Q&A, chart interpretation, and UI defect reasoning.",
        "Use Azure AI Vision Read OCR for high-speed dense document/image text extraction and Image Analysis 4.0 for bounding boxes.",
        "Use Spatial Analysis / Face only under strict responsible AI consent and privacy governance."
      ],
      "examTip": "Pick **Vision Read / Image Analysis** for high-throughput bounding-box coordinates or OCR; pick **multimodal LLMs** for complex reasoning over images.",
      "commonTrap": "Sending thousands of simple badge scans to an expensive multimodal reasoning LLM when Read OCR is faster and cheaper.",
      "quickCheck": {
        "question": "When should you use Azure AI Vision Image Analysis instead of a multimodal LLM?",
        "answer": "For high-throughput deterministic tasks like returning exact object bounding boxes, tags, and dense OCR at lower cost."
      }
    },
    {
      "id": "ai103-07",
      "domain": "Implement text analysis solutions",
      "title": "Azure AI Language PII Redaction, CLU & Speech Integration",
      "definition": "Combine Azure AI Language (PII detection, Conversational Language Understanding, summarization) and Azure AI Speech (real-time STT/TTS, custom pronunciation) for voice & text pipelines.",
      "characteristics": [
        "Run Azure AI Language PII entity detection before sending transcripts to external or downstream analytics stores.",
        "Use Conversational Language Understanding (CLU) for deterministic intent + slot routing with ultra-low latency.",
        "Pair Azure AI Speech real-time Voice Live / STT+TTS with Foundry agents for low-latency call-center assistants."
      ],
      "examTip": "Use **Azure AI Language PII redaction** prior to logging user chats whenever compliance mandates masking SSNs, cards, or phone numbers.",
      "commonTrap": "Training a custom NLP classifier from scratch for standard PII masking when built-in Azure AI Language PII detects entities out-of-the-box.",
      "quickCheck": {
        "question": "Which Azure service masks customer credit cards, SSNs, and addresses before storing support transcripts?",
        "answer": "Azure AI Language PII detection and redaction."
      }
    },
    {
      "id": "ai103-08",
      "domain": "Implement information extraction solutions",
      "title": "Azure Content Understanding & Document Intelligence",
      "definition": "Azure Content Understanding and Azure AI Document Intelligence extract structured JSON schemas, tables, and key-value pairs across documents, images, audio, and video.",
      "characteristics": [
        "Use prebuilt Document Intelligence models first for standard Invoices, Receipts, IDs, and W-2 forms.",
        "Use custom template/neural models when layouts vary across suppliers or span non-standard contracts.",
        "Use Azure Content Understanding for unified multi-modal extraction combining PDF/video/audio into one schema."
      ],
      "examTip": "Always pick **Prebuilt Document Intelligence models** first for standard Invoices/Receipts before investing in custom labeling.",
      "commonTrap": "Treating varied 50-vendor invoice formats with rigid coordinate-only rules instead of neural/Content Understanding schema extraction.",
      "quickCheck": {
        "question": "When extracts involve standard commercial invoices without custom field labeling first, which Azure Document Intelligence model fits best?",
        "answer": "The Prebuilt Invoice model (`prebuilt-invoice`)."
      }
    },
    {
      "id": "ai103-09",
      "domain": "Plan and manage an Azure AI solution",
      "title": "Azure AI Evaluation SDK & Pre-Production Quality Gates",
      "definition": "Before shipping prompt or agent updates on Microsoft Foundry, run quantitative evaluators (Groundedness, Relevance, Coherence, Fluency, Task Adherence) and adversarial red-team simulators in CI/CD.",
      "characteristics": [
        "Track Groundedness separately from Retrieval accuracy so you know whether RAG search or LLM synthesis is failing.",
        "Simulate indirect jailbreaks and safety edge cases with Azure AI Evaluation red-teaming agents before production rollout.",
        "Correlate App Insights OpenTelemetry agent spans with evaluation scores to catch regressions per prompt revision."
      ],
      "examTip": "Separate retrieval failures from generation hallucinations cleanly by pairing **Retrieval + Groundedness evaluators** in **Azure AI Evaluation SDK**.",
      "commonTrap": "Evaluating only string-exact BLEU/ROUGE overlap on open-ended RAG conversations where semantic groundedness matters.",
      "quickCheck": {
        "question": "Which metric specifically verifies that an Azure RAG agent's claims appear inside its retrieved source chunks?",
        "answer": "Groundedness (measured via Azure AI Evaluation SDK / Content Safety Groundedness Detection)."
      }
    },
    {
      "id": "ai103-10",
      "domain": "Implement text analysis solutions",
      "title": "Azure AI Speech Voice Live, Custom Speech & Translation",
      "definition": "Build sub-second conversational voice agents by streaming audio over Azure AI Speech real-time STT/TTS/Voice Live APIs with custom phrase lists and neural voices.",
      "characteristics": [
        "Add domain-specific phrase lists or Custom Speech acoustic/language models when call centers use proprietary SKUs or acronyms.",
        "Use Continuous Speech Translation (`TranslationRecognizer`) for live multilingual customer support streams.",
        "Respect Microsoft Custom Neural Voice gating rules—voice cloning requires verified talent consent and watermarking."
      ],
      "examTip": "Support staff hear domain product names mangled in live transcripts -> add **Phrase Lists** first, then **Custom Speech**, before retraining anything.",
      "commonTrap": "Trying to transcribe live interactive phone audio with batch Speech-to-Text REST jobs instead of streaming WebSocket SDKs.",
      "quickCheck": {
        "question": "What lightweight Speech feature boosts recognition accuracy for rare internal brand or drug names without full model retraining?",
        "answer": "Azure AI Speech Phrase Lists (or Custom Speech language data when broad vocabulary adaptation is needed)."
      }
    }
  ]
};
export default guide;

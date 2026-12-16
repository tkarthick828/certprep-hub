export const guide = {
  "id": "db-genai",
  "code": "DB-GENAI",
  "title": "Databricks Certified Generative AI Engineer Associate",
  "provider": "Databricks",
  "topics": [
    {
      "id": "db-01",
      "domain": "Design Applications",
      "title": "RAG Decomposition, Prompt Structure & Databricks Architecture Selection",
      "definition": "Designing Databricks GenAI systems translates business constraints into clean multi-stage architectures deciding between prompt engineering, Mosaic AI Vector Search RAG, Function Calling tools, and fine-tuning.",
      "characteristics": [
        "Use Prompt Engineering + RAG (Vector Search + external/internal knowledge) before considering weight fine-tuning for dynamic enterprise facts.",
        "Separate static system formatting instructions from dynamic retrieved context and untrusted user input cleanly.",
        "Match latency, token cost, and accuracy SLAs when choosing compact models vs. frontier LLMs behind Model Serving."
      ],
      "examTip": "Changing daily HR policy docs? RAG with Vector Search. Strict SQL syntax/domain style adaptation when RAG isn’t enough? Fine-tuning.",
      "commonTrap": "Proposing expensive continuous GPU pre-training to inject weekly updated product catalog prices into an LLM.",
      "quickCheck": {
        "question": "An engineering team must build a policy assistant grounded in 2,000 legal PDFs updated weekly while minimizing compute spend. What should they design first?",
        "answer": "A RAG pipeline pairing Delta Lake chunk tables + Mosaic AI Vector Search with an instruction-tuned LLM endpoint."
      }
    },
    {
      "id": "db-02",
      "domain": "Data Preparation",
      "title": "Document Extraction, Chunking Overlap & Delta Change Data Feed",
      "definition": "Preparing unstructured PDFs/HTML for GenAI retrieval cleans extracted text, splits semantically with controlled overlap, and writes chunks into a Delta table with Change Data Feed enabled.",
      "characteristics": [
        "Balance chunk size and overlap: overly large chunks dilute embedding relevance, while zero overlap cuts sentences & context across boundaries.",
        "Set `TBLPROPERTIES (delta.enableChangeDataFeed = true)` on the source Delta table—mandatory for Delta Sync Vector Search Indexes!",
        "Deduplicate source documents via content hashes prior to embedding to avoid wasted compute and duplicate top-K results."
      ],
      "examTip": "See any error creating a Delta Sync Vector Search Index on Databricks? First verify `delta.enableChangeDataFeed = true` is set on the Delta table!",
      "commonTrap": "Creating massive un-chunked 8,000-token rows or omitting Change Data Feed on Delta tables feeding Vector Search.",
      "quickCheck": {
        "question": "Which Delta Lake table property MUST be enabled before creating a Managed or Self-Managed Delta Sync Vector Search Index?",
        "answer": "`delta.enableChangeDataFeed = true`."
      }
    },
    {
      "id": "db-03",
      "domain": "Data Preparation",
      "title": "Mosaic AI Vector Search: Delta Sync vs. Direct Vector Access & Embeddings",
      "definition": "Mosaic AI Vector Search manages low-latency HNSW similarity retrieval via either auto-synced Delta Sync Indexes or API-pushed Direct Vector Access Indexes.",
      "characteristics": [
        "Delta Sync Index (Managed Embeddings): automatically computes embeddings using a Databricks Foundation Model Serving endpoint and syncs changes from Delta CDF.",
        "Delta Sync Index (Self-Managed Embeddings): computes embeddings upstream in Spark/Python and stores precomputed float vectors inside the Delta table.",
        "ALWAYS query with the exact same embedding model & normalization used during index ingestion, and tune `num_results` / metadata filters."
      ],
      "examTip": "Switching embedding models (`bge-large` -> `gte-large`) requires rebuilding & re-indexing the entire Vector Search index!",
      "commonTrap": "Trying to query a `bge-large-en` Vector Search Index using query vectors produced by a different embedding model (vector spaces don’t match!).",
      "quickCheck": {
        "question": "An assistant embeds user queries with `text-embedding-3` against an index built using `databricks-bge-large-en` and returns garbage docs. Why?",
        "answer": "Vector embeddings live in model-specific semantic spaces; queries MUST use the exact same embedding model that indexed the documents."
      }
    },
    {
      "id": "db-04",
      "domain": "Application Development",
      "title": "Agent Tool Calling, LangChain / LlamaIndex & Unity Catalog Functions",
      "definition": "Databricks GenAI applications build modular RAG and agentic tool workflows integrating LangChain/LlamaIndex with Python, Vector Search Retrievers, and governed Unity Catalog SQL/Python Functions.",
      "characteristics": [
        "Register deterministic enterprise tools (`lookup_order`, `calc_discount`) as Unity Catalog Functions (`catalog.schema.func`) so agents execute governed lookups securely.",
        "Specify crisp JSON docstrings, parameter types, and descriptions on tools so the LLM chooses the right tool reliably.",
        "Add circuit-breakers / `max_iterations` limits inside multi-step agent executors to cap runaway tool loops."
      ],
      "examTip": "Expose SQL/Python warehouse tools cleanly to Databricks AI agents? Register them as **Unity Catalog Functions**!",
      "commonTrap": "Embedding raw hardcoded DB admin connection strings inside local Python tool wrappers instead of governed UC Functions.",
      "quickCheck": {
        "question": "How should an LLM agent execute governed, reusable SQL calculations on enterprise tables with Unity Catalog RBAC & lineage?",
        "answer": "Register the logic as a Unity Catalog Function and bind it as a tool in the agent chain."
      }
    },
    {
      "id": "db-05",
      "domain": "Application Development",
      "title": "MLflow Models from Code & Tracing Complex RAG Chains",
      "definition": "Databricks recommends logging LangChain/Agent code using MLflow \"Models from Code\" (`python_model` script file) paired with MLflow Tracing (`mlflow.langchain.autolog()`) for step-by-step span inspection.",
      "characteristics": [
        "Models from Code stores raw `.py` chain definitions + `pip_requirements` rather than fragile `cloudpickle` binary closures that fail across Python/library upgrades.",
        "Enable `mlflow.langchain.autolog()` (or `@mlflow.trace`) to inspect retrieved chunk IDs, latency per step, and prompt tokens cleanly.",
        "Define explicit MLflow input/output signatures (`ModelSignature` / `infer_signature`) before promoting to Unity Catalog."
      ],
      "examTip": "Container deployment failing on pickle deserialization or unserializable Vector Search clients? Log via **MLflow Models from Code**!",
      "commonTrap": "Pickling live authenticated SDK/VectorSearchClient instances directly inside `cloudpickle` models.",
      "quickCheck": {
        "question": "Why does Databricks prefer MLflow \"Models from Code\" (`mlflow.pyfunc.log_model` with script path) over default serialization for RAG agents?",
        "answer": "It avoids `cloudpickle` serialization failures with live network clients/closures and produces clean, reproducible container builds."
      }
    },
    {
      "id": "db-06",
      "domain": "Assembling and Deploying Applications",
      "title": "Unity Catalog Model Registry & Databricks Model Serving Endpoints",
      "definition": "Production deployment registers versioned GenAI agents into Unity Catalog (`catalog.schema.model`) and serves them via Databricks Model Serving (Pay-per-token vs. Provisioned Throughput vs. External Models).",
      "characteristics": [
        "Register ALL production GenAI chains inside Unity Catalog (NOT legacy Workspace Model Registry) for ACLs, lineage, and aliases (`@Champion`).",
        "Model Serving offers Pay-per-Token (burst/low-to-medium volume Foundation Models) vs Provisioned Throughput (guaranteed TPS/tokens-per-sec SLA & custom weights).",
        "Route multiple external providers (Anthropic, OpenAI, Azure OpenAI) centrally using Mosaic AI Gateway endpoints with rate limits & fallback."
      ],
      "examTip": "Steady predictable enterprise SLA or serving custom fine-tuned Llama weights? Provisioned Throughput. Spiky dev/internal RAG on standard Llama? Pay-per-token.",
      "commonTrap": "Publishing production models to the deprecated Workspace Model Registry instead of three-level Unity Catalog (`catalog.schema.model`).",
      "quickCheck": {
        "question": "A team fine-tuned Llama 3 on proprietary code and needs dedicated GPU capacity with guaranteed tokens-per-second latency. Which Model Serving mode fits?",
        "answer": "Databricks Model Serving with Provisioned Throughput."
      }
    },
    {
      "id": "db-07",
      "domain": "Assembling and Deploying Applications",
      "title": "Mosaic AI Gateway & Inference Tables for Routing & Logging",
      "definition": "Mosaic AI Gateway enforces centralized rate limits, PII filters, traffic splitting, and fallback routing across LLMs while Inference Tables log every production payload automatically into Unity Catalog Delta tables.",
      "characteristics": [
        "Enable Inference Tables on Model Serving endpoints to write asynchronous JSON request/response payloads straight into Delta Lake with zero app latency penalty.",
        "Configure Mosaic AI Gateway rate limits per user/endpoint and fallback routes when upstream APIs throttle (HTTP 429).",
        "Query Inference Tables downstream to curate real user edge cases back into evaluation sets."
      ],
      "examTip": "Audit/capture every Model Serving prompt & response into Delta Lake automatically? Enable **Inference Tables**!",
      "commonTrap": "Writing synchronous blocking `spark.write` calls inside the real-time serving endpoint request handler to log prompts.",
      "quickCheck": {
        "question": "How can engineers automatically capture all live Model Serving requests and responses into a Delta table for offline quality auditing without slowing API latency?",
        "answer": "Enable AI Gateway / Model Serving Inference Tables on the endpoint."
      }
    },
    {
      "id": "db-08",
      "domain": "Evaluation and Monitoring",
      "title": "MLflow Evaluate (`mlflow.evaluate()`) & Mosaic AI Agent Evaluation Judges",
      "definition": "Offline and online quality assurance uses `mlflow.evaluate()` with Mosaic AI Agent Evaluation LLM-as-a-Judge metrics evaluating retrieval precision, groundedness, relevance, correctness, and safety.",
      "characteristics": [
        "Use custom retrieval judges (`context_sufficiency`, `context_precision`) separately from generation judges (`groundedness`, `answer_relevance`, `correctness`) to isolate whether failures stem from RAG chunks or LLM synthesis.",
        "Log golden evaluation datasets alongside `mlflow.evaluate()` runs in MLflow Experiments to compare prompt/chunking/model versions side by side.",
        "Pipe Lakehouse Monitoring + Inference Table slices through online LLM judges to catch semantic drift & toxicity post-deploy."
      ],
      "examTip": "Users report answers cite facts NOT in retrieved chunks -> check **Groundedness** metric. Correct docs aren’t even retrieved -> check **Retrieval / Context Precision**!",
      "commonTrap": "Testing GenAI RAG agents solely with exact string-matching (`ROUGE`/`BLEU`) or manual vibes instead of retrieval + groundedness judges in `mlflow.evaluate()`.",
      "quickCheck": {
        "question": "In `mlflow.evaluate()`, your RAG app gets 95% Context Precision (right docs retrieved) but only 55% Groundedness. What is failing?",
        "answer": "Retrieval works, but the LLM generator is hallucinating claims unsupported by the retrieved context chunks; tighten prompts or lower temperature."
      }
    },
    {
      "id": "db-09",
      "domain": "Governance",
      "title": "Unity Catalog Governance, PII Guardrails & End-to-End Lineage",
      "definition": "Databricks GenAI Governance secures every asset—PDF Volumes, Delta tables, Vector Indexes, UC Functions, Models, and Inference Tables—under Unity Catalog unified permissions, masking, and lineage.",
      "characteristics": [
        "Store raw PDFs in Unity Catalog Volumes with granular RBAC (`READ VOLUME`) rather than unmounted legacy DBFS root.",
        "Apply Unity Catalog Row Filters and Column Masks on source Delta tables so restricted PII never flows into unauthorized downstream tables.",
        "Enable Mosaic AI Gateway safety/PII guardrails to block toxic inputs/outputs at serving time and preserve complete audit lineage."
      ],
      "examTip": "Never store raw enterprise PDFs in legacy `/FileStore` or un-governed DBFS root—use **Unity Catalog Volumes**!",
      "commonTrap": "Granting all workspace users access to legacy DBFS root or exposing unmasked PII columns directly into shared Vector Search indexes.",
      "quickCheck": {
        "question": "Where should sensitive source PDFs and Markdown documents be stored before ingestion into a governed Databricks RAG pipeline?",
        "answer": "Inside Unity Catalog Volumes governed by Unity Catalog RBAC policies and lineage tracking."
      }
    },
    {
      "id": "dbgenai-10",
      "domain": "Evaluation and Monitoring",
      "title": "LLM Guardrails and Inference Monitoring",
      "definition": "Techniques and tools used to inspect input prompts and output generations for toxicity, PII leaks, and hallucination drift in production.",
      "characteristics": [
        "Monitors token usage, latency, and throughput in real-time",
        "Leverages Inference Tables to capture payload requests and responses automatically",
        "Applies deterministic regex filters alongside LLM-as-a-judge patterns"
      ],
      "examTip": "Always select Mosaic AI Inference Tables combined with MLflow monitoring when questions ask for production auditing and logging.",
      "commonTrap": "Assuming unit tests run during training are sufficient for catching live prompt injection attacks in production.",
      "quickCheck": {
        "question": "Which Databricks feature automatically logs model inputs and outputs to a Delta table for monitoring?",
        "answer": "Inference Tables"
      }
    }
  ]
};
export default guide;

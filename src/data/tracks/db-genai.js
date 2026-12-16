export const track = {
  "id": "db-genai",
  "slug": "db-genai",
  "code": "DB-GENAI",
  "title": "Databricks Certified Generative AI Engineer Associate",
  "provider": "Databricks",
  "interactiveItems": [
    {
      "id": "db-genai-cli-1",
      "title": "Unified Governance Layer",
      "category": "CLI",
      "codeSnippet": "databricks unity-catalog catalogs create --name prod_analytics --storage-root s3://lakehouse-prod/",
      "tokens": [
        {
          "fragment": "unity-catalog",
          "label": "Unified Governance Layer",
          "explanation": "Provides centralized RBAC, lineage, and audit logging across workspaces.",
          "examTrap": "Legacy Hive Metastore lacks cross-workspace fine-grained column/row masking."
        }
      ],
      "relatedDomain": "Design Applications"
    },
    {
      "id": "db-genai-cli-2",
      "title": "Data Skipping Co-location",
      "category": "Prompt / Config",
      "codeSnippet": "OPTIMIZE prod_analytics.sales.orders ZORDER BY (customer_id, order_date);",
      "tokens": [
        {
          "fragment": "ZORDER BY",
          "label": "Data Skipping Co-location",
          "explanation": "Co-locates related values in the same Parquet files to speed up selective queries.",
          "examTrap": "Running ZORDER on high-cardinality columns with too many partitions degrades write performance."
        }
      ],
      "relatedDomain": "Data Preparation"
    },
    {
      "id": "db-genai-cli-3",
      "title": "Automated Job Cluster Execution",
      "category": "CLI",
      "codeSnippet": "databricks jobs run-now --job-id 482910",
      "tokens": [
        {
          "fragment": "--job-id",
          "label": "Automated Job Cluster Execution",
          "explanation": "Runs production pipelines on ephemeral Job Compute (cheaper than All-Purpose Compute).",
          "examTrap": "Running scheduled ETL on All-Purpose clusters wastes ~2x DBU cost."
        }
      ],
      "relatedDomain": "Data Preparation"
    },
    {
      "id": "db-genai-rule-1",
      "title": "RAG Decomposition, Prompt Structure & Databricks Architecture Selection",
      "category": "Architecture Rule",
      "codeSnippet": "Designing Databricks GenAI systems translates business constraints into clean multi-stage architectures deciding between prompt engineering, Mosaic AI Vector Search RAG, Function Calling tools, and fine-tuning.",
      "tokens": [
        {
          "fragment": "Design Applications",
          "label": "RAG Decomposition, Prompt Structure & Databricks Architecture Selection",
          "explanation": "Use Prompt Engineering + RAG (Vector Search + external/internal knowledge) before considering weight fine-tuning for dynamic enterprise facts.",
          "examTrap": "Proposing expensive continuous GPU pre-training to inject weekly updated product catalog prices into an LLM."
        }
      ],
      "relatedDomain": "Design Applications"
    },
    {
      "id": "db-genai-rule-2",
      "title": "Document Extraction, Chunking Overlap & Delta Change Data Feed",
      "category": "Architecture Rule",
      "codeSnippet": "Preparing unstructured PDFs/HTML for GenAI retrieval cleans extracted text, splits semantically with controlled overlap, and writes chunks into a Delta table with Change Data Feed enabled.",
      "tokens": [
        {
          "fragment": "Data Preparation",
          "label": "Document Extraction, Chunking Overlap & Delta Change Data Feed",
          "explanation": "Balance chunk size and overlap: overly large chunks dilute embedding relevance, while zero overlap cuts sentences & context across boundaries.",
          "examTrap": "Creating massive un-chunked 8,000-token rows or omitting Change Data Feed on Delta tables feeding Vector Search."
        }
      ],
      "relatedDomain": "Data Preparation"
    },
    {
      "id": "db-genai-rule-3",
      "title": "Mosaic AI Vector Search: Delta Sync vs. Direct Vector Access & Embeddings",
      "category": "Architecture Rule",
      "codeSnippet": "Mosaic AI Vector Search manages low-latency HNSW similarity retrieval via either auto-synced Delta Sync Indexes or API-pushed Direct Vector Access Indexes.",
      "tokens": [
        {
          "fragment": "Data Preparation",
          "label": "Mosaic AI Vector Search: Delta Sync vs. Direct Vector Access & Embeddings",
          "explanation": "Delta Sync Index (Managed Embeddings): automatically computes embeddings using a Databricks Foundation Model Serving endpoint and syncs changes from Delta CDF.",
          "examTrap": "Trying to query a `bge-large-en` Vector Search Index using query vectors produced by a different embedding model (vector spaces don’t match!)."
        }
      ],
      "relatedDomain": "Data Preparation"
    },
    {
      "id": "db-genai-rule-4",
      "title": "Agent Tool Calling, LangChain / LlamaIndex & Unity Catalog Functions",
      "category": "Architecture Rule",
      "codeSnippet": "Databricks GenAI applications build modular RAG and agentic tool workflows integrating LangChain/LlamaIndex with Python, Vector Search Retrievers, and governed Unity Catalog SQL/Python Functions.",
      "tokens": [
        {
          "fragment": "Application Development",
          "label": "Agent Tool Calling, LangChain / LlamaIndex & Unity Catalog Functions",
          "explanation": "Register deterministic enterprise tools (`lookup_order`, `calc_discount`) as Unity Catalog Functions (`catalog.schema.func`) so agents execute governed lookups securely.",
          "examTrap": "Embedding raw hardcoded DB admin connection strings inside local Python tool wrappers instead of governed UC Functions."
        }
      ],
      "relatedDomain": "Application Development"
    },
    {
      "id": "db-genai-rule-5",
      "title": "MLflow Models from Code & Tracing Complex RAG Chains",
      "category": "Architecture Rule",
      "codeSnippet": "Databricks recommends logging LangChain/Agent code using MLflow \"Models from Code\" (`python_model` script file) paired with MLflow Tracing (`mlflow.langchain.autolog()`) for step-by-step span inspection.",
      "tokens": [
        {
          "fragment": "Application Development",
          "label": "MLflow Models from Code & Tracing Complex RAG Chains",
          "explanation": "Models from Code stores raw `.py` chain definitions + `pip_requirements` rather than fragile `cloudpickle` binary closures that fail across Python/library upgrades.",
          "examTrap": "Pickling live authenticated SDK/VectorSearchClient instances directly inside `cloudpickle` models."
        }
      ],
      "relatedDomain": "Application Development"
    }
  ],
  "interviewScenarios": [
    {
      "id": "db-genai-sc-1",
      "question": "An engineering team must build a policy assistant grounded in 2,000 legal PDFs updated weekly while minimizing compute spend. What should they design first?",
      "contextTags": [
        "DB-GENAI",
        "Design Applications"
      ],
      "keySignals": [
        "Use Prompt Engineering + RAG (Vector Search + external/internal k",
        "Separate static system formatting instructions from dynamic retri"
      ],
      "detailedAnswer": "A RAG pipeline pairing Delta Lake chunk tables + Mosaic AI Vector Search with an instruction-tuned LLM endpoint. Designing Databricks GenAI systems translates business constraints into clean multi-stage architectures deciding between prompt engineering, Mosaic AI Vector Search RAG, Function Calling tools, and fine-tuning.",
      "commonMistake": "Proposing expensive continuous GPU pre-training to inject weekly updated product catalog prices into an LLM."
    },
    {
      "id": "db-genai-sc-2",
      "question": "Which Delta Lake table property MUST be enabled before creating a Managed or Self-Managed Delta Sync Vector Search Index?",
      "contextTags": [
        "DB-GENAI",
        "Data Preparation"
      ],
      "keySignals": [
        "Balance chunk size and overlap: overly large chunks dilute embedd",
        "Set `TBLPROPERTIES (delta"
      ],
      "detailedAnswer": "`delta.enableChangeDataFeed = true`. Preparing unstructured PDFs/HTML for GenAI retrieval cleans extracted text, splits semantically with controlled overlap, and writes chunks into a Delta table with Change Data Feed enabled.",
      "commonMistake": "Creating massive un-chunked 8,000-token rows or omitting Change Data Feed on Delta tables feeding Vector Search."
    },
    {
      "id": "db-genai-sc-3",
      "question": "An assistant embeds user queries with `text-embedding-3` against an index built using `databricks-bge-large-en` and returns garbage docs. Why?",
      "contextTags": [
        "DB-GENAI",
        "Data Preparation"
      ],
      "keySignals": [
        "Delta Sync Index (Managed Embeddings): automatically computes emb",
        "Delta Sync Index (Self-Managed Embeddings): computes embeddings u"
      ],
      "detailedAnswer": "Vector embeddings live in model-specific semantic spaces; queries MUST use the exact same embedding model that indexed the documents. Mosaic AI Vector Search manages low-latency HNSW similarity retrieval via either auto-synced Delta Sync Indexes or API-pushed Direct Vector Access Indexes.",
      "commonMistake": "Trying to query a `bge-large-en` Vector Search Index using query vectors produced by a different embedding model (vector spaces don’t match!)."
    },
    {
      "id": "db-genai-sc-4",
      "question": "How should an LLM agent execute governed, reusable SQL calculations on enterprise tables with Unity Catalog RBAC & lineage?",
      "contextTags": [
        "DB-GENAI",
        "Application Development"
      ],
      "keySignals": [
        "Register deterministic enterprise tools (`lookup_order`, `calc_di",
        "Specify crisp JSON docstrings, parameter types, and descriptions "
      ],
      "detailedAnswer": "Register the logic as a Unity Catalog Function and bind it as a tool in the agent chain. Databricks GenAI applications build modular RAG and agentic tool workflows integrating LangChain/LlamaIndex with Python, Vector Search Retrievers, and governed Unity Catalog SQL/Python Functions.",
      "commonMistake": "Embedding raw hardcoded DB admin connection strings inside local Python tool wrappers instead of governed UC Functions."
    },
    {
      "id": "db-genai-sc-5",
      "question": "Why does Databricks prefer MLflow \"Models from Code\" (`mlflow.pyfunc.log_model` with script path) over default serialization for RAG agents?",
      "contextTags": [
        "DB-GENAI",
        "Application Development"
      ],
      "keySignals": [
        "Models from Code stores raw `",
        "Enable `mlflow"
      ],
      "detailedAnswer": "It avoids `cloudpickle` serialization failures with live network clients/closures and produces clean, reproducible container builds. Databricks recommends logging LangChain/Agent code using MLflow \"Models from Code\" (`python_model` script file) paired with MLflow Tracing (`mlflow.langchain.autolog()`) for step-by-step span inspection.",
      "commonMistake": "Pickling live authenticated SDK/VectorSearchClient instances directly inside `cloudpickle` models."
    },
    {
      "id": "db-genai-sc-6",
      "question": "A team fine-tuned Llama 3 on proprietary code and needs dedicated GPU capacity with guaranteed tokens-per-second latency. Which Model Serving mode fits?",
      "contextTags": [
        "DB-GENAI",
        "Assembling and Deploying Applications"
      ],
      "keySignals": [
        "Register ALL production GenAI chains inside Unity Catalog (NOT le",
        "Model Serving offers Pay-per-Token (burst/low-to-medium volume Fo"
      ],
      "detailedAnswer": "Databricks Model Serving with Provisioned Throughput. Production deployment registers versioned GenAI agents into Unity Catalog (`catalog.schema.model`) and serves them via Databricks Model Serving (Pay-per-token vs. Provisioned Throughput vs. External Models).",
      "commonMistake": "Publishing production models to the deprecated Workspace Model Registry instead of three-level Unity Catalog (`catalog.schema.model`)."
    }
  ]
};
export default track;

export const track = {
  "id": "dp-900",
  "slug": "dp-900",
  "code": "DP-900",
  "title": "Microsoft Certified: Azure Data Fundamentals",
  "provider": "Microsoft Azure",
  "interactiveItems": [
    {
      "id": "dp-900-cli-1",
      "title": "Transactional vs. Analytical",
      "category": "Architecture Rule",
      "codeSnippet": "OLTP (Normalized, High-Concurrency Writes) vs. OLAP (Star Schema, Analytical Reads)",
      "tokens": [
        {
          "fragment": "OLAP",
          "label": "Transactional vs. Analytical",
          "explanation": "OLAP workloads aggregate historical data in data warehouses like Synapse or Fabric.",
          "examTrap": "Running heavy analytical aggregations directly on OLTP tables degrades app latency."
        }
      ],
      "relatedDomain": "Describe core data concepts"
    },
    {
      "id": "dp-900-cli-2",
      "title": "Multi-Model NoSQL",
      "category": "CLI",
      "codeSnippet": "az cosmosdb create -n prod-cosmos -g DataRG --locations regionName=eastus",
      "tokens": [
        {
          "fragment": "cosmosdb",
          "label": "Multi-Model NoSQL",
          "explanation": "Provides globally distributed, low-latency non-relational storage.",
          "examTrap": "Choose partition keys with high cardinality to avoid hot partitions."
        }
      ],
      "relatedDomain": "Identify considerations for relational data on Azure"
    },
    {
      "id": "dp-900-cli-3",
      "title": "Modern Lakehouse Pattern",
      "category": "Prompt / Config",
      "codeSnippet": "ELT: Extract -> Load to Data Lake -> Transform in Synapse/Spark",
      "tokens": [
        {
          "fragment": "ELT",
          "label": "Modern Lakehouse Pattern",
          "explanation": "Loads raw data into ADLS Gen2 first, then transforms at scale.",
          "examTrap": "ETL transforms before loading; ELT loads raw data first."
        }
      ],
      "relatedDomain": "Describe considerations for working with non-relational data on Azure"
    }
  ],
  "interviewScenarios": [
    {
      "id": "dp-900-sc-1",
      "question": "How should DP-900 workloads authenticate to Azure services in Describe core data concepts?",
      "contextTags": [
        "DP-900",
        "Describe core data concepts"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Describe core data concepts.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Describe core data concepts accounts for 25% of the DP-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "dp-900-sc-2",
      "question": "How should DP-900 workloads authenticate to Azure services in Identify considerations for relational data on Azure?",
      "contextTags": [
        "DP-900",
        "Identify considerations for relational data on Azure"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Identify considerations for relational data on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Identify considerations for relational data on Azure accounts for 20% of the DP-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "dp-900-sc-3",
      "question": "How should DP-900 workloads authenticate to Azure services in Describe considerations for working with non-relational data on Azure?",
      "contextTags": [
        "DP-900",
        "Describe considerations for working with non-relational data on Azure"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Describe considerations for working with non-relational data on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Describe considerations for working with non-relational data on Azure accounts for 15% of the DP-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    },
    {
      "id": "dp-900-sc-4",
      "question": "How should DP-900 workloads authenticate to Azure services in Describe an analytics workload on Azure?",
      "contextTags": [
        "DP-900",
        "Describe an analytics workload on Azure"
      ],
      "keySignals": [
        "Prioritize Managed Identity and Azure RBAC for Describe an analytics workload on Azure.",
        "Use Azure Monitor and Application Insights for end-to-end observability."
      ],
      "detailedAnswer": "Use Microsoft Entra Managed Identity instead of static keys or connection strings. Describe an analytics workload on Azure accounts for 40% of the DP-900 exam and focuses on production-grade Azure implementation.",
      "commonMistake": "Hardcoding secrets or over-provisioning permissions at the subscription level."
    }
  ]
};
export default track;

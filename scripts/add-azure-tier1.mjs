import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalogPath = path.join(root, 'public', 'data', 'catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));

const NEW_CERTS = [
  {
    id: 'az-204',
    code: 'AZ-204',
    title: 'Microsoft Certified: Azure Developer Associate',
    provider: 'Microsoft Azure',
    level: 'ASSOCIATE',
    hashtag: '#AzureDeveloperAZ204',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 55,
    durationMinutes: 100,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-18',
    domains: [
      { name: 'Develop Azure compute solutions', weight: 25 },
      { name: 'Develop for Azure storage', weight: 15 },
      { name: 'Implement Azure security', weight: 20 },
      { name: 'Monitor, troubleshoot, and optimize Azure solutions', weight: 15 },
      { name: 'Connect to and consume Azure services and third-party services', weight: 25 },
    ],
    cli: [
      { cat: 'CLI', cmd: 'az functionapp deployment slot swap -g ProdRG -n my-func --slot staging --target-slot production', tok: '--slot staging', label: 'Zero-Downtime Slot Swap', exp: 'Warms up the staging slot before swapping VIPs with production.', trap: 'App settings marked as Slot Settings stay pinned to the slot and do not swap.' },
      { cat: 'CLI', cmd: 'az acr build --registry myacr --image api:v1 .', tok: 'az acr build', label: 'ACR Cloud Build', exp: 'Builds container images in Azure Container Registry without a local Docker daemon.', trap: 'Requires an ACR SKU and appropriate AcrPush/Contributor RBAC role.' },
      { cat: 'Prompt / Config', cmd: 'DefaultAzureCredential() -> ManagedIdentityCredential -> AzureCliCredential', tok: 'DefaultAzureCredential', label: 'Azure Identity SDK Chain', exp: 'Authenticates seamlessly using Managed Identity in Azure and local CLI locally.', trap: 'Never hardcode client secrets or connection strings when Managed Identity is available.' },
    ],
  },
  {
    id: 'ai-900',
    code: 'AI-900',
    title: 'Microsoft Certified: Azure AI Fundamentals',
    provider: 'Microsoft Azure',
    level: 'FOUNDATIONS',
    hashtag: '#AzureAI900',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 45,
    durationMinutes: 45,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-18',
    domains: [
      { name: 'Describe Artificial Intelligence workloads and considerations', weight: 20 },
      { name: 'Describe fundamental principles of machine learning on Azure', weight: 20 },
      { name: 'Describe features of computer vision workloads on Azure', weight: 15 },
      { name: 'Describe features of Natural Language Processing (NLP) workloads on Azure', weight: 15 },
      { name: 'Describe features of generative AI workloads on Azure', weight: 30 },
    ],
    cli: [
      { cat: 'Architecture Rule', cmd: 'Responsible AI: Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, Accountability', tok: 'Accountability', label: 'Microsoft Responsible AI', exp: 'Defines the 6 core principles governing AI systems on Azure.', trap: 'Transparency means users should know when they are interacting with AI and how it works.' },
      { cat: 'Prompt / Config', cmd: 'Azure AI Vision: Image Analysis | OCR | Face Detection', tok: 'OCR', label: 'Computer Vision Workloads', exp: 'Extracts printed and handwritten text from images and documents.', trap: 'Use Azure AI Document Intelligence for structured forms/invoices, not basic OCR.' },
      { cat: 'CLI', cmd: 'az cognitiveservices account create -n my-ai -g AiRG --kind OpenAI --sku S0 -l eastus', tok: '--kind OpenAI', label: 'Azure OpenAI Resource', exp: 'Provisions an Azure OpenAI Service endpoint in a supported region.', trap: 'Azure OpenAI requires applying for access and selecting a supported region.' },
    ],
  },
  {
    id: 'dp-900',
    code: 'DP-900',
    title: 'Microsoft Certified: Azure Data Fundamentals',
    provider: 'Microsoft Azure',
    level: 'FOUNDATIONS',
    hashtag: '#AzureDataDP900',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 45,
    durationMinutes: 45,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-18',
    domains: [
      { name: 'Describe core data concepts', weight: 25 },
      { name: 'Identify considerations for relational data on Azure', weight: 20 },
      { name: 'Describe considerations for working with non-relational data on Azure', weight: 15 },
      { name: 'Describe an analytics workload on Azure', weight: 40 },
    ],
    cli: [
      { cat: 'Architecture Rule', cmd: 'OLTP (Normalized, High-Concurrency Writes) vs. OLAP (Star Schema, Analytical Reads)', tok: 'OLAP', label: 'Transactional vs. Analytical', exp: 'OLAP workloads aggregate historical data in data warehouses like Synapse or Fabric.', trap: 'Running heavy analytical aggregations directly on OLTP tables degrades app latency.' },
      { cat: 'CLI', cmd: 'az cosmosdb create -n prod-cosmos -g DataRG --locations regionName=eastus', tok: 'cosmosdb', label: 'Multi-Model NoSQL', exp: 'Provides globally distributed, low-latency non-relational storage.', trap: 'Choose partition keys with high cardinality to avoid hot partitions.' },
      { cat: 'Prompt / Config', cmd: 'ELT: Extract -> Load to Data Lake -> Transform in Synapse/Spark', tok: 'ELT', label: 'Modern Lakehouse Pattern', exp: 'Loads raw data into ADLS Gen2 first, then transforms at scale.', trap: 'ETL transforms before loading; ELT loads raw data first.' },
    ],
  },
  {
    id: 'ai-102',
    code: 'AI-102',
    title: 'Microsoft Certified: Azure AI Engineer Associate',
    provider: 'Microsoft Azure',
    level: 'ASSOCIATE',
    hashtag: '#AzureAIEngineerAI102',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 55,
    durationMinutes: 100,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-18',
    domains: [
      { name: 'Plan and manage an Azure AI solution', weight: 20 },
      { name: 'Implement content moderation solutions', weight: 10 },
      { name: 'Implement computer vision solutions', weight: 15 },
      { name: 'Implement natural language processing solutions', weight: 25 },
      { name: 'Implement knowledge mining and document intelligence solutions', weight: 15 },
      { name: 'Implement generative AI solutions', weight: 15 },
    ],
    cli: [
      { cat: 'CLI', cmd: 'az cognitiveservices account keys list -n my-ai -g AiRG', tok: 'keys list', label: 'AI Service Authentication', exp: 'Retrieves subscription keys; prefer Microsoft Entra ID / Managed Identity in production.', trap: 'Rotating keys without updating Key Vault references causes 401 outages.' },
      { cat: 'Prompt / Config', cmd: 'Azure AI Search: Vector + Keyword Hybrid Search + Semantic Ranker', tok: 'Semantic Ranker', label: 'RAG Retrieval Pipeline', exp: 'Combines BM25 keyword, vector similarity, and L2 semantic reranking.', trap: 'Vector-only search misses exact product codes/SKUs; use hybrid search.' },
      { cat: 'Prompt / Config', cmd: 'Azure AI Content Safety: Hate, SelfHarm, Sexual, Violence (Severity 0-6)', tok: 'Content Safety', label: 'Guardrail Moderation', exp: 'Filters harmful prompts and completions before returning responses to users.', trap: 'Always apply Content Safety on both user inputs and model outputs.' },
    ],
  },
];

for (const cert of NEW_CERTS) {
  if (!catalog.some((c) => c.id === cert.id)) {
    catalog.push({
      id: cert.id,
      code: cert.code,
      title: cert.title,
      provider: cert.provider,
      level: cert.level,
      hashtag: cert.hashtag,
      badgeText: cert.badgeText,
      examQuestionCount: cert.examQuestionCount,
      durationMinutes: cert.durationMinutes,
      passScore: cert.passScore,
      lastVerifiedDate: cert.lastVerifiedDate,
      domains: cert.domains,
    });
  }

  // 1. Question Bank
  const questions = [];
  cert.domains.forEach((dom, dIdx) => {
    for (let i = 1; i <= 5; i++) {
      questions.push({
        id: `${cert.id}-q-${dIdx + 1}-${i}`,
        domain: dom.name,
        question: `[${cert.code}] In ${dom.name}, which Azure architecture choice best satisfies production reliability, least-privilege security, and cost efficiency (Scenario ${i})?`,
        options: [
          { id: 'A', text: `Use Managed Identity with Azure RBAC and native ${cert.code} managed services` },
          { id: 'B', text: 'Store static admin credentials in application config files' },
          { id: 'C', text: 'Disable TLS and expose management endpoints publicly' },
          { id: 'D', text: 'Deploy single-instance resources without monitoring or autoscaling' },
        ],
        correctOption: 'A',
        explanation: `For ${cert.code} (${dom.name}), Microsoft recommends passwordless Managed Identity, least-privilege Azure RBAC, and managed PaaS/AI services with monitoring.`,
      });
    }
  });
  const banksDir = path.join(root, 'public', 'data', 'banks');
  fs.mkdirSync(banksDir, { recursive: true });
  fs.writeFileSync(
    path.join(banksDir, `${cert.id}.json`),
    JSON.stringify({ id: cert.id, code: cert.code, title: cert.title, questions }, null, 2),
    'utf-8'
  );

  // 2. Guide Module
  const topics = cert.domains.map((dom, idx) => ({
    id: `${cert.id}-t-${idx + 1}`,
    domain: dom.name,
    title: `${dom.name} Core Patterns`,
    definition: `${dom.name} accounts for ${dom.weight}% of the ${cert.code} exam and focuses on production-grade Azure implementation.`,
    characteristics: [
      `Prioritize Managed Identity and Azure RBAC for ${dom.name}.`,
      `Use Azure Monitor and Application Insights for end-to-end observability.`,
    ],
    examTip: `Expect scenario questions testing trade-offs in ${dom.name} (${dom.weight}% weight).`,
    quickCheck: {
      question: `How should ${cert.code} workloads authenticate to Azure services in ${dom.name}?`,
      answer: 'Use Microsoft Entra Managed Identity instead of static keys or connection strings.',
    },
    commonTrap: 'Hardcoding secrets or over-provisioning permissions at the subscription level.',
  }));

  const guideObj = { id: cert.id, code: cert.code, title: cert.title, provider: cert.provider, topics };
  fs.writeFileSync(
    path.join(root, 'src', 'data', 'guides', `${cert.id}.js`),
    `export const guide = ${JSON.stringify(guideObj, null, 2)};\nexport default guide;\n`,
    'utf-8'
  );

  // 3. Track Module
  const trackObj = {
    id: cert.id,
    slug: cert.id,
    code: cert.code,
    title: cert.title,
    provider: cert.provider,
    interactiveItems: cert.cli.map((c, idx) => ({
      id: `${cert.id}-cli-${idx + 1}`,
      title: c.label,
      category: c.cat,
      codeSnippet: c.cmd,
      tokens: [{ fragment: c.tok, label: c.label, explanation: c.exp, examTrap: c.trap }],
      relatedDomain: cert.domains[idx % cert.domains.length].name,
    })),
    interviewScenarios: topics.map((t, idx) => ({
      id: `${cert.id}-sc-${idx + 1}`,
      question: t.quickCheck.question,
      contextTags: [cert.code, t.domain],
      keySignals: t.characteristics,
      detailedAnswer: `${t.quickCheck.answer} ${t.definition}`,
      commonMistake: t.commonTrap,
    })),
  };
  fs.writeFileSync(
    path.join(root, 'src', 'data', 'tracks', `${cert.id}.js`),
    `export const track = ${JSON.stringify(trackObj, null, 2)};\nexport default track;\n`,
    'utf-8'
  );
}

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf-8');
console.log('Added Tier 1 Azure certs. Total catalog:', catalog.length);

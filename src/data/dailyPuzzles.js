// Deterministic UTC daily seed engine & curated daily puzzles for AI Mock Certs

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getUtcDateString(date = new Date()) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailyPuzzleNumber(date = new Date()) {
  const epoch = Date.UTC(2026, 11, 10); // 2026-12-10 => #1
  const todayUtc = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const diffDays = Math.floor((todayUtc - epoch) / 86400000);
  return Math.max(1, diffDays + 1);
}

export function shuffleWithSeed(arr, seed) {
  const copy = [...arr];
  const rand = mulberry32(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const ARCH_MATCH_PUZZLES = [
  {
    id: 'arch-1',
    relatedExamSlug: 'saa-c03',
    relatedExamTitle: 'AWS Certified Solutions Architect – Associate (SAA-C03)',
    examTakeaway: 'Group AWS services by their exact architectural layer: compute, storage, networking, and security.',
    groups: [
      { title: 'AWS Serverless Compute', color: 'emerald', items: ['Lambda', 'Fargate', 'Step Functions', 'App Runner'], takeaway: 'AWS managed serverless execution with zero EC2 patching.' },
      { title: 'AWS Object & File Storage', color: 'amber', items: ['S3', 'EFS', 'FSx', 'Glacier'], takeaway: 'Choose S3 for objects, EFS for Linux NFS, FSx for Windows/Lustre.' },
      { title: 'AWS Perimeter Security', color: 'sky', items: ['WAF', 'Shield', 'Network Firewall', 'Security Group'], takeaway: 'WAF = L7 HTTP, Shield = DDoS, Security Group = stateful instance firewall.' },
      { title: 'AWS Messaging & Streaming', color: 'rose', items: ['SQS', 'SNS', 'EventBridge', 'Kinesis'], takeaway: 'SQS = pull queue, SNS = pub/sub fan-out, Kinesis = real-time streams.' },
    ],
  },
  {
    id: 'arch-2',
    relatedExamSlug: 'cca-f',
    relatedExamTitle: 'Claude Certified Architect – Foundations (CCAR-F)',
    examTakeaway: 'Separate Claude agentic patterns, MCP primitives, and prompt reliability controls.',
    groups: [
      { title: 'MCP Server Primitives', color: 'emerald', items: ['Tools', 'Resources', 'Prompts', 'Sampling'], takeaway: 'MCP exposes Tools (actions), Resources (read-only context), and Prompts.' },
      { title: 'Prompt Reliability Controls', color: 'amber', items: ['XML Tags', 'Few-Shot', 'Prefill', 'JSON Schema'], takeaway: 'Structured outputs + XML tags prevent parsing drift in production.' },
      { title: 'Claude Code Workflows', color: 'sky', items: ['CLAUDE.md', 'Hooks', 'Slash Commands', 'Subagents'], takeaway: 'CLAUDE.md persists repo conventions; Hooks enforce deterministic checks.' },
      { title: 'Context & Cost Optimization', color: 'rose', items: ['Prompt Caching', 'Batch API', 'Compaction', 'Haiku Routing'], takeaway: 'Prompt Caching cuts repeated prefix cost by up to 90%.' },
    ],
  },
  {
    id: 'arch-3',
    relatedExamSlug: 'az-104',
    relatedExamTitle: 'Microsoft Certified: Azure Administrator Associate (AZ-104)',
    examTakeaway: 'Distinguish Azure identity, networking, storage, and governance primitives.',
    groups: [
      { title: 'Azure Identity & Access', color: 'emerald', items: ['Entra ID', 'RBAC', 'PIM', 'Managed Identity'], takeaway: 'Managed Identities eliminate hardcoded credentials in Azure workloads.' },
      { title: 'Azure Virtual Networking', color: 'amber', items: ['VNet Peering', 'NSG', 'Azure Bastion', 'Private Endpoint'], takeaway: 'Private Endpoints keep PaaS traffic on the Microsoft backbone.' },
      { title: 'Azure Storage Redundancy', color: 'sky', items: ['LRS', 'ZRS', 'GRS', 'GZRS'], takeaway: 'ZRS = 3 availability zones; GRS = cross-region async replication.' },
      { title: 'Azure Governance', color: 'rose', items: ['Azure Policy', 'Resource Lock', 'Management Group', 'Tagging'], takeaway: 'Locks prevent accidental deletion; Policies enforce compliance.' },
    ],
  },
  {
    id: 'arch-4',
    relatedExamSlug: 'sf-admin',
    relatedExamTitle: 'Salesforce Certified Platform Administrator (SF-ADMIN)',
    examTakeaway: 'Know which Salesforce security layer controls record visibility vs. object/field access.',
    groups: [
      { title: 'Record-Level Visibility', color: 'emerald', items: ['OWD', 'Role Hierarchy', 'Sharing Rules', 'Manual Sharing'], takeaway: 'OWD sets the baseline; Sharing Rules & Role Hierarchy only open access up.' },
      { title: 'Object & Field Access', color: 'amber', items: ['Profile', 'Permission Set', 'FLS', 'Muted Perm Set'], takeaway: 'Use Permission Set Groups for modular, role-based access.' },
      { title: 'Declarative Automation', color: 'sky', items: ['Before-Save Flow', 'After-Save Flow', 'Approval Process', 'Validation Rule'], takeaway: 'Before-Save Flows are 10x faster for same-record field updates.' },
      { title: 'Data Modeling', color: 'rose', items: ['Master-Detail', 'Lookup', 'Junction Object', 'Roll-Up Summary'], takeaway: 'Roll-Up Summaries require a Master-Detail relationship.' },
    ],
  },
  {
    id: 'arch-5',
    relatedExamSlug: 'sy0-701',
    relatedExamTitle: 'CompTIA Security+ (SY0-701)',
    examTakeaway: 'Match cryptographic algorithms, auth protocols, and threat categories.',
    groups: [
      { title: 'Symmetric Encryption', color: 'emerald', items: ['AES-256', 'ChaCha20', '3DES', 'Blowfish'], takeaway: 'AES-256 is the modern symmetric standard for data at rest.' },
      { title: 'Identity & Federation', color: 'amber', items: ['SAML 2.0', 'OAuth 2.0', 'OIDC', 'Kerberos'], takeaway: 'OAuth 2.0 = authorization; OIDC/SAML = authentication.' },
      { title: 'Social Engineering', color: 'sky', items: ['Phishing', 'Vishing', 'Smishing', 'Pretexting'], takeaway: 'Vishing = voice; Smishing = SMS; Pretexting = fabricated scenario.' },
      { title: 'Security Operations', color: 'rose', items: ['SIEM', 'SOAR', 'EDR', 'DLP'], takeaway: 'SIEM aggregates logs; SOAR automates incident response playbooks.' },
    ],
  },
];

export const TECH_WEND_WORDS = [
  { word: 'OAUTH', hint: 'Open standard for token-based API authorization', relatedExamSlug: 'sy0-701', relatedExamTitle: 'CompTIA Security+ (SY0-701)', examTakeaway: 'OAuth 2.0 handles delegated authorization; pair with OIDC for authentication.' },
  { word: 'KAFKA', hint: 'Distributed event streaming platform', relatedExamSlug: 'dop-c02', relatedExamTitle: 'AWS Certified DevOps Engineer – Professional (DOP-C02)', examTakeaway: 'Event streaming decouples producers and consumers with durable partitioned logs.' },
  { word: 'REDIS', hint: 'In-memory key-value cache & data store', relatedExamSlug: 'saa-c03', relatedExamTitle: 'AWS Certified Solutions Architect – Associate (SAA-C03)', examTakeaway: 'ElastiCache for Redis supports sub-millisecond reads, sorted sets, and Multi-AZ.' },
  { word: 'PROXY', hint: 'Intermediary server for DB connections or traffic', relatedExamSlug: 'saa-c03', relatedExamTitle: 'AWS Certified Solutions Architect – Associate (SAA-C03)', examTakeaway: 'RDS Proxy pools Lambda database connections to prevent connection exhaustion.' },
  { word: 'STACK', hint: 'Collection of IaC resources managed as one unit', relatedExamSlug: 'dop-c02', relatedExamTitle: 'AWS Certified DevOps Engineer – Professional (DOP-C02)', examTakeaway: 'CloudFormation Stacks provision and roll back AWS resources atomically.' },
  { word: 'TOKEN', hint: 'Unit of text processed by an LLM or auth credential', relatedExamSlug: 'ccdv-f', relatedExamTitle: 'Claude Certified Developer – Foundations (CCDV-F)', examTakeaway: 'Monitor input/output token budgets and use Prompt Caching to cut latency.' },
  { word: 'CLOUD', hint: 'On-demand delivery of IT resources over the internet', relatedExamSlug: 'clf-c02', relatedExamTitle: 'AWS Certified Cloud Practitioner (CLF-C02)', examTakeaway: 'Cloud elasticity lets you pay only for what you consume.' },
  { word: 'VAULT', hint: 'Managed service for secrets, keys, and certificates', relatedExamSlug: 'az-500', relatedExamTitle: 'Microsoft Certified: Azure Security Engineer Associate (AZ-500)', examTakeaway: 'Enable Soft Delete and Purge Protection on Azure Key Vault.' },
  { word: 'AZURE', hint: 'Microsoft cloud computing platform', relatedExamSlug: 'az-900', relatedExamTitle: 'Microsoft Certified: Azure Fundamentals (AZ-900)', examTakeaway: 'Azure organizes resources into Management Groups, Subscriptions, and Resource Groups.' },
  { word: 'AGENT', hint: 'Autonomous AI system that plans and calls tools', relatedExamSlug: 'sf-agentforce', relatedExamTitle: 'Salesforce Certified Agentforce Specialist (SF-AGENT)', examTakeaway: 'Agents combine reasoning loops, Topics, Actions, and Trust Layer guardrails.' },
  { word: 'GRAPH', hint: 'DAG-based workflow or data structure', relatedExamSlug: 'ccar-p', relatedExamTitle: 'Claude Certified Architect – Professional (CCAR-P)', examTakeaway: 'Multi-agent orchestration graphs isolate state and enforce deterministic transitions.' },
  { word: 'CACHE', hint: 'High-speed layer storing frequently accessed data', relatedExamSlug: 'ccdv-p', relatedExamTitle: 'Claude Certified Developer – Professional (CCDV-P)', examTakeaway: 'Prompt Caching and Redis semantic caching dramatically reduce P95 latency.' },
  { word: 'SHARD', hint: 'Horizontal partition of a database or stream', relatedExamSlug: 'dva-c03', relatedExamTitle: 'AWS Certified Developer – Associate (DVA-C03)', examTakeaway: 'Kinesis Data Streams scale throughput by adding shards (1 MB/s in, 2 MB/s out).' },
  { word: 'INDEX', hint: 'Data structure enabling fast vector or DB lookup', relatedExamSlug: 'db-genai', relatedExamTitle: 'Databricks Certified Generative AI Engineer Associate (DB-GENAI)', examTakeaway: 'Vector Search indexes power low-latency RAG retrieval.' },
  { word: 'AUDIT', hint: 'Systematic inspection of logs, permissions, or compliance', relatedExamSlug: 'scs-c02', relatedExamTitle: 'AWS Certified Security – Specialty (SCS-C02)', examTakeaway: 'CloudTrail and Setup Audit Trail provide immutable who-did-what-when logs.' },
  { word: 'PATCH', hint: 'Applying security updates to OS or runtime', relatedExamSlug: 'az-104', relatedExamTitle: 'Microsoft Certified: Azure Administrator Associate (AZ-104)', examTakeaway: 'Azure Update Manager automates OS patching across VMs and Arc servers.' },
  { word: 'QUEUE', hint: 'FIFO or standard buffer decoupling async services', relatedExamSlug: 'saa-c03', relatedExamTitle: 'AWS Certified Solutions Architect – Associate (SAA-C03)', examTakeaway: 'Use SQS FIFO queues when strict ordering and exactly-once processing are required.' },
  { word: 'STAGE', hint: 'Pipeline phase or Snowflake/Data Cloud landing area', relatedExamSlug: 'az-400', relatedExamTitle: 'Microsoft Certified: DevOps Engineer Expert (AZ-400)', examTakeaway: 'Multi-stage YAML pipelines separate Build, Test, and Production approval gates.' },
];

export const FLOW_ZIP_PUZZLES = [
  {
    id: 'flow-1',
    title: 'OAuth 2.0 Authorization Code Flow',
    relatedExamSlug: 'sy0-701',
    relatedExamTitle: 'CompTIA Security+ (SY0-701)',
    examTakeaway: 'Authorization Code Flow never exposes access tokens to the browser URL.',
    steps: [
      'User clicks Login and is redirected to Authorization Server',
      'User authenticates and grants consent',
      'Authorization Server returns short-lived Authorization Code',
      'Backend exchanges Code + Client Secret for Access Token',
      'Backend calls Resource Server API with Bearer Token',
    ],
  },
  {
    id: 'flow-2',
    title: 'Production RAG Query Pipeline',
    relatedExamSlug: 'aip-c01',
    relatedExamTitle: 'AWS Certified Generative AI Developer – Professional (AIP-C01)',
    examTakeaway: 'Always embed the query, retrieve top-K chunks, rerank, then ground the LLM prompt.',
    steps: [
      'User submits natural-language question',
      'Embedding model converts question into dense vector',
      'Vector DB performs similarity search + metadata filtering',
      'Reranker scores top-K retrieved chunks by relevance',
      'LLM generates grounded answer with inline citations',
    ],
  },
  {
    id: 'flow-3',
    title: 'Salesforce Record-Save Order of Execution',
    relatedExamSlug: 'sf-pd1',
    relatedExamTitle: 'Salesforce Certified Platform Developer I (SF-PD1)',
    examTakeaway: 'Before-Save Flows & Before Triggers run before System Validation and After Triggers.',
    steps: [
      'Load original record and apply new field values',
      'Execute Before-Save Record-Triggered Flows',
      'Execute Before Apex Triggers',
      'Run System & Custom Validation Rules',
      'Save record to database and execute After Triggers',
    ],
  },
  {
    id: 'flow-4',
    title: 'Zero-Downtime Blue/Green Deployment',
    relatedExamSlug: 'dop-c02',
    relatedExamTitle: 'AWS Certified DevOps Engineer – Professional (DOP-C02)',
    examTakeaway: 'Validate the Green environment on a test listener before shifting production traffic.',
    steps: [
      'Provision Green environment alongside active Blue',
      'Deploy new application version to Green',
      'Run smoke tests against Green test listener',
      'Shift ALB/Route 53 production traffic from Blue to Green',
      'Monitor metrics and keep Blue warm for instant rollback',
    ],
  },
  {
    id: 'flow-5',
    title: 'Data Cloud Identity Resolution Lifecycle',
    relatedExamSlug: 'sf-data-cloud',
    relatedExamTitle: 'Salesforce Certified Data Cloud Consultant (SF-DATA)',
    examTakeaway: 'Ingest to DLO → Map to standard DMOs → Match Rules → Reconciliation Rules → Unified Profile.',
    steps: [
      'Ingest raw customer data via Data Stream into DLO',
      'Map DLO fields to standard Customer 360 DMOs',
      'Run Match Rules to link records across sources',
      'Apply Reconciliation Rules to pick winning field values',
      'Publish Unified Individual profile for Segmentation',
    ],
  },
];

export function getTodaysPuzzles(date = new Date()) {
  const num = getDailyPuzzleNumber(date);
  const dateStr = getUtcDateString(date);
  const arch = ARCH_MATCH_PUZZLES[(num - 1) % ARCH_MATCH_PUZZLES.length];
  const wend = TECH_WEND_WORDS[(num - 1) % TECH_WEND_WORDS.length];
  const flow = FLOW_ZIP_PUZZLES[(num - 1) % FLOW_ZIP_PUZZLES.length];
  return { puzzleNumber: num, dateStr, arch, wend, flow };
}

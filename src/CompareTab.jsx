import { useState } from 'react';
import {
  Scale, Compass, ArrowRight, CheckCircle2, Sparkles
} from 'lucide-react';
import ExamRoiCalculator from './components/ExamRoiCalculator.jsx';

const CAREER_PATHS = [
  {
    id: 'genai-agentic',
    title: 'GenAI & Agentic Systems Engineer',
    subtitle: 'Build production LLM applications, prompt caching pipelines, and multi-agent MCP workflows.',
    steps: [
      { code: 'GCP-GAL', certId: 'gcp-gal', label: '1. Strategy: Gemini Offerings, Grounding & SAIF' },
      { code: 'AIF-C01', certId: 'aif-c01', label: '2. Foundation: GenAI & RAG Concepts' },
      { code: 'CCAO-F', certId: 'ccao-f', label: '3. Operations: Claude Prompting & Governance' },
      { code: 'CCDV-F', certId: 'ccdv-f', label: '4. Core API: Tool Use, Batches & Caching' },
      { code: 'AI-103', certId: 'ai-103', label: '5. Azure AI: Microsoft Foundry, Agents & RAG' },
      { code: 'AIP-C01', certId: 'aip-c01', label: '6. AWS GenAI Pro: Bedrock Agents, MCP & Guardrails' },
      { code: 'CCDV-P', certId: 'ccdv-p', label: '7. Production: Agent Fleet, Eval & Guardrails' },
      { code: 'CCAR-F', certId: 'cca-f', label: '8. Architecture: Subagents, Hooks & MCP' },
      { code: 'CCAR-P', certId: 'ccar-p', label: '9. Enterprise: Multi-Region & Lifecycle' },
      { code: 'DB-GENAI', certId: 'db-genai', label: '10. Data Lakehouse: Vector Search, MLflow & Unity Catalog' },
      { code: 'SF-AGENT', certId: 'sf-agentforce', label: '11. CRM Agents: Salesforce Agentforce & Data 360' },
      { code: 'GH-300', certId: 'gh-300', label: '12. Velocity: AI-Assisted IDE Engineering' },
    ],
  },
  {
    id: 'salesforce-trailblazer',
    title: 'Salesforce AI & Platform Specialist',
    subtitle: 'Master core Salesforce org administration, Flow automation, Data 360, and Agentforce autonomous AI.',
    steps: [
      { code: 'SF-ADMIN', certId: 'sf-admin', label: '1. Core Org: Security, Objects, Reports & Flows' },
      { code: 'SF-APP', certId: 'sf-app-builder', label: '2. Declarative Apps: Data Model, UI & Logic' },
      { code: 'SF-PD1', certId: 'sf-pd1', label: '3. Programmatic: Apex, LWC, SOQL & Testing' },
      { code: 'SF-SALES', certId: 'sf-sales-cloud', label: '4. Sales Cloud: Lead-to-Cash & Forecasting' },
      { code: 'SF-SERVICE', certId: 'sf-service-cloud', label: '5. Service Cloud: Cases, Omni-Channel & Knowledge' },
      { code: 'SF-DATA', certId: 'sf-data-cloud', label: '6. Data Cloud: Ingestion, Identity & Segmentation' },
      { code: 'SF-AGENT', certId: 'sf-agentforce', label: '7. AI Agents: Agent Builder, Prompt Builder & Trust Layer' },
    ],
  },
  {
    id: 'cloud-architect',
    title: 'Multi-Cloud Solutions & DevOps Architect',
    subtitle: 'Design resilient, cost-optimized cloud infrastructure and automated CI/CD pipelines.',
    steps: [
      { code: 'AZ-900', certId: 'az-900', label: '1. Core Azure: Governance & SLA Fundamentals' },
      { code: 'CLF-C02', certId: 'clf-c02', label: '2. Core AWS: Cloud Concepts, Security & Billing' },
      { code: 'OCI-FOUND', certId: 'oci-foundations', label: '3. Core OCI: Compute, Storage, VCN & IAM' },
      { code: 'AZ-104', certId: 'az-104', label: '4. Azure Ops: Entra RBAC, VNets, Storage & Compute' },
      { code: 'SAA-C03', certId: 'saa-c03', label: '5. AWS Architecture: Multi-AZ, VPC & Storage' },
      { code: 'DOP-C02', certId: 'dop-c02', label: '6. AWS DevOps: SDLC Automation, IaC & SRE' },
      { code: 'AZ-400', certId: 'az-400', label: '7. Azure DevOps: Pipelines, Git & Instrumentation' },
      { code: 'GCP-DEVOPS', certId: 'gcp-devops', label: '8. GCP DevOps: SRE, Cloud Build & Monitoring' },
      { code: 'DVA-C03', certId: 'dva-c03', label: '4. Serverless: DynamoDB, Lambda & Canary CI/CD' },
      { code: 'GCP-ACE', certId: 'gcp-ace', label: '5. Multi-Cloud: Global VPC, GKE & Cloud Run' },
    ],
  },
  {
    id: 'cloud-security',
    title: 'Cloud & Enterprise Security Specialist',
    subtitle: 'Implement Zero Trust architecture, IAM least privilege, encryption, and incident response.',
    steps: [
      { code: 'SY0-701', certId: 'sy0-701', label: '1. Security Core: Zero Trust, Crypto & NIST IR' },
      { code: 'SAA-C03', certId: 'saa-c03', label: '2. AWS Security: PrivateLink, KMS & IAM' },
      { code: 'GCP-ACE', certId: 'gcp-ace', label: '3. GCP Governance: Audit Logs & Service Accounts' },
    ],
  },
];

const COMPARISON_DATA = [
  {
    id: 'ccao-f',
    code: 'CCAO-F',
    provider: 'Anthropic',
    group: 'claude',
    level: 'Foundations / Associate',
    focus: 'Output evaluation, workflow integration, responsible use, prompting & context selection',
    format: '70 Qs • 120 mins',
    passMark: '720 / 1000',
    estFee: '$99',
    bestFor: 'AI practitioners, analysts & product builders deploying Claude workflows',
  },
  {
    id: 'ccdv-f',
    code: 'CCDV-F',
    provider: 'Anthropic',
    group: 'claude',
    level: 'Foundations / Developer',
    focus: 'Messages API, prompt caching, tool_choice, Message Batches, MCP & Claude Code',
    format: '70 Qs • 120 mins',
    passMark: '720 / 1000',
    estFee: '$99',
    bestFor: 'Backend & AI engineers building production Claude API apps',
  },
  {
    id: 'ccdv-p',
    code: 'CCDV-P',
    provider: 'Anthropic',
    group: 'claude',
    level: 'Professional / Developer',
    focus: 'Production reliability, agent orchestration, observability, eval engineering & guardrails',
    format: '70 Qs • 120 mins',
    passMark: '720 / 1000',
    estFee: '$199',
    bestFor: 'Senior AI engineers operating high-throughput Claude agent systems',
  },
  {
    id: 'cca-f',
    code: 'CCAR-F',
    provider: 'Anthropic',
    group: 'claude',
    level: 'Foundations / Architect',
    focus: 'Multi-agent orchestration, subagents, CLAUDE.md, deterministic hooks, MCP servers',
    format: '60 Qs • 120 mins',
    passMark: '720 / 1000',
    estFee: '$99',
    bestFor: 'Tech leads & architects designing autonomous agentic workflows',
  },
  {
    id: 'ccar-p',
    code: 'CCAR-P',
    provider: 'Anthropic',
    group: 'claude',
    level: 'Professional / Architect',
    focus: 'Enterprise integration, solution architecture, risk governance & operational enablement',
    format: '70 Qs • 120 mins',
    passMark: '720 / 1000',
    estFee: '$199',
    bestFor: 'Principal & enterprise architects governing org-wide Claude platforms',
  },
  {
    id: 'aif-c01',
    code: 'AIF-C01',
    provider: 'AWS',
    group: 'claude',
    level: 'Foundational',
    focus: 'RAG vs. fine-tuning, Amazon Bedrock Guardrails, responsible AI, evaluation metrics',
    format: '65 Qs • 90 mins',
    passMark: '700 / 1000',
    estFee: '$100',
    bestFor: 'Engineers & product leads adopting managed GenAI on AWS',
  },
  {
    id: 'gh-300',
    code: 'GH-300',
    provider: 'GitHub',
    group: 'claude',
    level: 'Associate / Developer',
    focus: 'Copilot IDE prompting, custom repo instructions, content exclusions, IP governance',
    format: '50 Qs • 100 mins',
    passMark: '700 / 1000',
    estFee: '$99',
    bestFor: 'Software developers & engineering managers standardizing Copilot',
  },
  {
    id: 'saa-c03',
    code: 'SAA-C03',
    provider: 'AWS',
    group: 'aws',
    level: 'Associate',
    focus: 'VPC endpoints, RDS Multi-AZ, SQS/EventBridge decoupling, S3 lifecycle cost optimization',
    format: '65 Qs • 130 mins',
    passMark: '720 / 1000',
    estFee: '$150',
    bestFor: 'Solutions architects designing fault-tolerant AWS workloads',
  },
  {
    id: 'dva-c03',
    code: 'DVA-C03',
    provider: 'AWS',
    group: 'aws',
    level: 'Associate',
    focus: 'DynamoDB partition/GSI modeling, Secrets Manager rotation, CodeDeploy canary rollouts',
    format: '65 Qs • 130 mins',
    passMark: '720 / 1000',
    estFee: '$150',
    bestFor: 'Application developers building serverless & event-driven AWS apps',
  },
  {
    id: 'az-900',
    code: 'AZ-900',
    provider: 'Microsoft Azure',
    group: 'multicloud',
    level: 'Fundamentals',
    focus: 'Cloud models, Azure governance hierarchy, Availability Zones, Entra ID, CapEx/OpEx',
    format: '40 Qs • 45 mins',
    passMark: '700 / 1000',
    estFee: '$99',
    bestFor: 'First-time cloud learners & professionals validating Azure basics',
  },
  {
    id: 'gcp-ace',
    code: 'GCP-ACE',
    provider: 'Google Cloud',
    group: 'multicloud',
    level: 'Associate',
    focus: 'gcloud CLI, IAM resource hierarchy, global VPCs, Cloud Run & GKE Autopilot operations',
    format: '50 Qs • 120 mins',
    passMark: '~70% (Pass/Fail)',
    estFee: '$125',
    bestFor: 'Cloud engineers deploying & monitoring workloads on Google Cloud',
  },
  {
    id: 'sy0-701',
    code: 'SY0-701',
    provider: 'CompTIA',
    group: 'security',
    level: 'Intermediate',
    focus: 'Zero Trust architecture, symmetric/asymmetric crypto, PAM, NIST incident response',
    format: '90 Qs • 90 mins',
    passMark: '750 / 900',
    estFee: '$404',
    bestFor: 'Security analysts, network admins & cloud engineers',
  },
  {
    id: 'sf-agentforce',
    code: 'SF-AGENT',
    provider: 'Salesforce',
    group: 'salesforce',
    level: 'Specialist / AI',
    focus: 'Agent Builder, Prompt Builder, Data 360 retrieval, Einstein Trust Layer & deployment',
    format: '60 Qs • 105 mins',
    passMark: '72%',
    estFee: '$200',
    bestFor: 'Salesforce admins, developers & architects deploying Agentforce',
  },
  {
    id: 'sf-admin',
    code: 'SF-ADMIN',
    provider: 'Salesforce',
    group: 'salesforce',
    level: 'Associate / Admin',
    focus: 'Org security, Object Manager, Flows automation, reports/dashboards & Agentforce basics',
    format: '60 Qs • 105 mins',
    passMark: '68%',
    estFee: '$200',
    bestFor: 'Salesforce administrators configuring Sales/Service Cloud & automation',
  },
  {
    id: 'sf-app-builder',
    code: 'SF-APP',
    provider: 'Salesforce',
    group: 'salesforce',
    level: 'Associate / Builder',
    focus: 'Custom objects, formula/rollup fields, Flow automation, Lightning Pages & change sets',
    format: '60 Qs • 105 mins',
    passMark: '63%',
    estFee: '$200',
    bestFor: 'Admins & declarative builders designing custom Lightning applications',
  },
  {
    id: 'sf-pd1',
    code: 'SF-PD1',
    provider: 'Salesforce',
    group: 'salesforce',
    level: 'Developer',
    focus: 'Apex triggers, bulkification, SOQL/SOSL, Lightning Web Components & unit testing',
    format: '60 Qs • 105 mins',
    passMark: '68%',
    estFee: '$200',
    bestFor: 'Salesforce developers building custom code, integrations & LWC UIs',
  },
  {
    id: 'sf-sales-cloud',
    code: 'SF-SALES',
    provider: 'Salesforce',
    group: 'salesforce',
    level: 'Consultant',
    focus: 'Lead-to-cash, territory management, forecasting, products/quotes & sales analytics',
    format: '60 Qs • 105 mins',
    passMark: '68%',
    estFee: '$200',
    bestFor: 'Functional consultants implementing enterprise Sales Cloud solutions',
  },
  {
    id: 'sf-service-cloud',
    code: 'SF-SERVICE',
    provider: 'Salesforce',
    group: 'salesforce',
    level: 'Consultant',
    focus: 'Case management, Omni-Channel routing, Knowledge, SLAs/entitlements & Service Console',
    format: '60 Qs • 105 mins',
    passMark: '67%',
    estFee: '$200',
    bestFor: 'Consultants designing contact centers and customer support workflows',
  },
  {
    id: 'sf-data-cloud',
    code: 'SF-DATA',
    provider: 'Salesforce',
    group: 'salesforce',
    level: 'Consultant',
    focus: 'Data streams, DLO/DMO mapping, identity resolution, calculated insights & activations',
    format: '60 Qs • 105 mins',
    passMark: '62%',
    estFee: '$200',
    bestFor: 'Architects & consultants unifying customer data in Salesforce Data Cloud',
  },
  {
    id: 'clf-c02',
    code: 'CLF-C02',
    provider: 'AWS',
    group: 'multicloud',
    level: 'Foundational',
    focus: 'AWS Cloud value proposition, Shared Responsibility Model, core services & billing',
    format: '65 Qs • 90 mins',
    passMark: '700 / 1000',
    estFee: '$100',
    bestFor: 'Cloud newcomers, PMs, sales & engineers starting on AWS',
  },
  {
    id: 'dop-c02',
    code: 'DOP-C02',
    provider: 'AWS',
    group: 'multicloud',
    level: 'Professional',
    focus: 'CodePipeline/CodeBuild CI/CD, CloudFormation/CDK IaC, auto-scaling & incident response',
    format: '75 Qs • 180 mins',
    passMark: '750 / 1000',
    estFee: '$300',
    bestFor: 'Senior DevOps & SRE engineers automating AWS at scale',
  },
  {
    id: 'az-400',
    code: 'AZ-400',
    provider: 'Microsoft Azure',
    group: 'multicloud',
    level: 'Expert',
    focus: 'Azure Pipelines, GitHub Actions, Git branching, IaC & Application Insights',
    format: '60 Qs • 120 mins',
    passMark: '700 / 1000',
    estFee: '$165',
    bestFor: 'Azure admins & developers designing enterprise CI/CD pipelines',
  },
  {
    id: 'gcp-devops',
    code: 'GCP-DEVOPS',
    provider: 'Google Cloud',
    group: 'multicloud',
    level: 'Professional',
    focus: 'SLIs/SLOs/Error Budgets, Cloud Build, GKE deployments & Cloud Monitoring',
    format: '50 Qs • 120 mins',
    passMark: '~70%',
    estFee: '$200',
    bestFor: 'SREs & DevOps engineers running production workloads on GCP',
  },
  {
    id: 'oci-foundations',
    code: 'OCI-FOUND',
    provider: 'Oracle',
    group: 'multicloud',
    level: 'Foundational',
    focus: 'OCI Regions/ADs, VCN networking, Compute/Storage, IAM & cost management',
    format: '55 Qs • 90 mins',
    passMark: '65%',
    estFee: 'Free / $245',
    bestFor: 'Cloud engineers & DBAs getting started with Oracle Cloud Infrastructure',
  },
  {
    id: 'pmi-cpmai',
    code: 'PMI-CPMAI',
    provider: 'PMI',
    group: 'ai',
    level: 'Professional',
    focus: 'CPMAI 6-phase methodology, data prep, model ops, trustworthy AI & governance',
    format: '120 Qs • 150 mins',
    passMark: '70%',
    estFee: '$450–$600',
    bestFor: 'AI project managers, product leads & delivery directors managing AI initiatives',
  },
  {
    id: 'az-305',
    code: 'AZ-305',
    provider: 'Microsoft Azure',
    group: 'multicloud',
    level: 'Expert',
    focus: 'Azure landing zones, Entra ID governance, storage/DBs, BCDR & compute architecture',
    format: '60 Qs • 120 mins',
    passMark: '700 / 1000',
    estFee: '$165',
    bestFor: 'AZ-104 graduates & senior cloud architects designing enterprise Azure',
  },
  {
    id: 'sap-c02',
    code: 'SAP-C02',
    provider: 'AWS',
    group: 'multicloud',
    level: 'Professional',
    focus: 'Multi-account AWS Organizations, hybrid networking, migration & cost optimization',
    format: '75 Qs • 180 mins',
    passMark: '750 / 1000',
    estFee: '$300',
    bestFor: 'SAA-C03 graduates & principal architects designing complex AWS workloads',
  },
  {
    id: 'gcp-pca',
    code: 'GCP-PCA',
    provider: 'Google Cloud',
    group: 'multicloud',
    level: 'Professional',
    focus: 'GKE/Cloud Run, VPC Service Controls, Cloud Spanner/BigQuery & SRE reliability',
    format: '50 Qs • 120 mins',
    passMark: '~70%',
    estFee: '$200',
    bestFor: 'GCP-ACE graduates & cloud architects designing scalable GCP systems',
  },
  {
    id: 'oci-genai',
    code: 'OCI-GENAI',
    provider: 'Oracle',
    group: 'ai',
    level: 'Professional',
    focus: 'OCI Generative AI Service, Cohere/Llama fine-tuning, RAG, LangChain & vector DB',
    format: '50 Qs • 90 mins',
    passMark: '68%',
    estFee: '$245',
    bestFor: 'AI engineers building enterprise RAG & LLM apps on Oracle Cloud',
  },
  {
    id: 'pmp',
    code: 'PMP',
    provider: 'PMI',
    group: 'ai',
    level: 'Professional',
    focus: 'People leadership, Agile/Hybrid/Predictive process & business environment',
    format: '180 Qs • 230 mins',
    passMark: 'Above Target',
    estFee: '$405–$555',
    bestFor: 'Project managers leading cross-functional enterprise & tech deliveries',
  },
  {
    id: 'az-500',
    code: 'AZ-500',
    provider: 'Microsoft Azure',
    group: 'multicloud',
    level: 'Associate',
    focus: 'Entra ID PIM, NSGs/Azure Firewall, Key Vault, Defender for Cloud & Sentinel',
    format: '60 Qs • 120 mins',
    passMark: '700 / 1000',
    estFee: '$165',
    bestFor: 'Cloud security engineers hardening Azure identity, network & data',
  },
  {
    id: 'scs-c02',
    code: 'SCS-C02',
    provider: 'AWS',
    group: 'multicloud',
    level: 'Specialty',
    focus: 'GuardDuty, Security Hub, KMS/CloudHSM, SCPs, WAF & incident response',
    format: '65 Qs • 170 mins',
    passMark: '750 / 1000',
    estFee: '$300',
    bestFor: 'Cloud security specialists securing enterprise AWS environments',
  },
  {
    id: 'az-104',
    code: 'AZ-104',
    provider: 'Microsoft Azure',
    group: 'multicloud',
    level: 'Associate',
    focus: 'Entra ID RBAC, Storage Private Endpoints, VMSS/AKS compute, VNet peering & Monitor',
    format: '55 Qs • 100 mins',
    passMark: '700 / 1000',
    estFee: '$165',
    bestFor: 'Cloud infrastructure engineers & Azure administrators',
  },
  {
    id: 'db-genai',
    code: 'DB-GENAI',
    provider: 'Databricks',
    group: 'claude',
    level: 'Associate / AI',
    focus: 'Vector Search RAG, LLM agent chains, MLflow evaluation, Model Serving & Unity Catalog',
    format: '45 Qs • 90 mins',
    passMark: '~70% (Pass/Fail)',
    estFee: '$200',
    bestFor: 'Data & ML engineers building production GenAI pipelines on Databricks',
  },
  {
    id: 'ai-103',
    code: 'AI-103',
    provider: 'Microsoft Azure',
    group: 'multicloud',
    level: 'Associate / AI',
    focus: 'Microsoft Foundry Agents, Azure AI Search Hybrid RAG, Content Safety & Document Extraction',
    format: '55 Qs • 100 mins',
    passMark: '700 / 1000',
    estFee: '$165',
    bestFor: 'Developers building agentic AI apps on Azure (successor to retired AI-102)',
  },
  {
    id: 'aip-c01',
    code: 'AIP-C01',
    provider: 'AWS',
    group: 'aws',
    level: 'Professional / GenAI',
    focus: 'Bedrock Converse API, Knowledge Bases RAG, Agents/MCP, Guardrails & Prompt Caching',
    format: '75 Qs • 180 mins',
    passMark: '750 / 1000',
    estFee: '$300',
    bestFor: 'Senior AWS developers architecting production Bedrock generative AI platforms',
  },
  {
    id: 'gcp-gal',
    code: 'GCP-GAL',
    provider: 'Google Cloud',
    group: 'claude',
    level: 'Foundational / Leader',
    focus: 'Gemini Enterprise, Vertex AI Agent Builder, Model Garden, Grounding/RAG & SAIF ROI',
    format: '55 Qs • 90 mins',
    passMark: '~70% (Pass/Fail)',
    estFee: '$99',
    bestFor: 'Tech leaders, PMs & architects evaluating Google Cloud generative AI adoption',
  },
];

const PRESET_FILTERS = [
  { id: 'all', label: 'All 19 Certifications' },
  { id: 'claude', label: 'Claude & GenAI (9 Tracks)' },
  { id: 'salesforce', label: 'Salesforce (2 Tracks)' },
  { id: 'aws', label: 'AWS (SAA, DVA, AIP-C01)' },
  { id: 'multicloud', label: 'Azure & GCP (AZ-900, AZ-104, AI-103, GCP-ACE)' },
  { id: 'security', label: 'Security (SY0-701)' },
];

export default function CompareTab({ catalog, onSelectCert }) {
  const [preset, setPreset] = useState('all');

  const rows =
    preset === 'all'
      ? COMPARISON_DATA
      : COMPARISON_DATA.filter((item) => item.group === preset);

  const openExamById = (certId) => {
    const match = catalog.find((c) => c.id === certId);
    if (match && onSelectCert) {
      onSelectCert(match);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white dark:bg-[#0B1F17] border border-stone-200 dark:border-emerald-800 rounded-2xl p-5 sm:p-6 shadow-xs">
        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-1.5">
          <Compass className="w-4 h-4" />
          <span>Certification Roadmaps & Side-by-Side Matrix</span>
        </div>
        <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white">
          Compare Certifications & Plan Your Learning Path
        </h2>
        <p className="text-xs text-stone-600 dark:text-emerald-100/80 mt-1 leading-relaxed">
          Not sure whether to take <strong>CCDV-F or CCAR-F</strong>, or <strong>SAA-C03 vs. DVA-C03</strong>? Compare exam scope, difficulty, and recommended career sequences below.
        </p>
      </div>

      {/* Section 1: Role-Based Career Roadmaps */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-emerald-300/80 px-1">
          Recommended Role Roadmaps
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {CAREER_PATHS.map((path) => (
            <div
              key={path.id}
              className="bg-white dark:bg-[#0B1F17] border border-stone-200 dark:border-emerald-800 rounded-2xl p-4 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200/80 px-2 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3 text-amber-600" /> Career Track
                </span>
                <h4 className="font-bold text-sm text-stone-900 dark:text-white">{path.title}</h4>
                <p className="text-xs text-stone-500 dark:text-emerald-200/75 leading-relaxed">{path.subtitle}</p>
              </div>

              <div className="space-y-2">
                {path.steps.map((step) => (
                  <button
                    key={step.code}
                    onClick={() => openExamById(step.certId)}
                    className="w-full text-left p-2.5 rounded-xl bg-stone-50 dark:bg-[#081711] hover:bg-emerald-50/80 dark:hover:bg-emerald-900/50 border border-stone-200/80 dark:border-emerald-900 hover:border-emerald-300 transition flex items-center justify-between gap-2 text-xs group"
                  >
                    <span className="font-medium text-stone-800 dark:text-emerald-100 group-hover:text-emerald-900 dark:group-hover:text-white">
                      {step.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Side-by-Side Comparison Matrix */}
      <section className="bg-white dark:bg-[#0B1F17] border border-stone-200 dark:border-emerald-800 rounded-2xl p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            <h3 className="font-bold text-sm text-stone-900 dark:text-white">
              Head-to-Head Exam Comparison Matrix
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PRESET_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setPreset(f.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                  preset === f.id
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-stone-50 dark:bg-[#081711] text-stone-600 dark:text-emerald-200 border-stone-200 dark:border-emerald-800 hover:border-emerald-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-full overflow-x-auto -mx-1 px-1 overscroll-x-contain">
          <table className="min-w-[560px] w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-stone-200 dark:border-emerald-800 bg-stone-50 dark:bg-[#081711] text-[11px] uppercase tracking-wider text-stone-500 dark:text-emerald-300">
                <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">Exam</th>
                <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">Level</th>
                <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">Core Technical Focus</th>
                <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">Format & Pass</th>
                <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">Est. Fee</th>
                <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">Best For</th>
                <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-emerald-900">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-stone-50/70 dark:hover:bg-emerald-950/50 transition align-top">
                  <td className="break-words whitespace-normal px-3 py-2.5 align-top">
                    <span className="font-mono font-bold text-emerald-800 dark:text-emerald-300 block">
                      {row.code}
                    </span>
                    <span className="text-[11px] text-stone-500 dark:text-emerald-200/70">{row.provider}</span>
                  </td>
                  <td className="break-words whitespace-normal px-3 py-2.5 align-top text-stone-700 dark:text-emerald-100 font-medium">
                    {row.level}
                  </td>
                  <td className="break-words whitespace-normal px-3 py-2.5 align-top text-stone-700 dark:text-emerald-100/90 leading-relaxed min-w-[200px]">
                    {row.focus}
                  </td>
                  <td className="break-words whitespace-normal px-3 py-2.5 align-top text-stone-700 dark:text-emerald-100">
                    <span className="block font-medium">{row.format}</span>
                    <span className="text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                      <CheckCircle2 className="w-3 h-3 shrink-0" /> {row.passMark}
                    </span>
                  </td>
                  <td className="break-words whitespace-normal px-3 py-2.5 align-top font-semibold text-stone-800 dark:text-amber-300">
                    {row.estFee}
                  </td>
                  <td className="break-words whitespace-normal px-3 py-2.5 align-top text-stone-600 dark:text-emerald-200/80 leading-relaxed min-w-[180px]">
                    {row.bestFor}
                  </td>
                  <td className="break-words whitespace-normal px-3 py-2.5 align-top text-right">
                    <button
                      onClick={() => openExamById(row.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-700 text-emerald-800 dark:text-emerald-200 hover:text-white border border-emerald-200 dark:border-emerald-800 font-semibold transition"
                    >
                      Blueprint
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: Interactive Exam Cost, Retake Policy & ROI Calculator */}
      <ExamRoiCalculator catalog={catalog} onSelectCert={onSelectCert} />
    </div>
  );
}
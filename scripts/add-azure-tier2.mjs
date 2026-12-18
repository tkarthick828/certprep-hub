import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalogPath = path.join(root, 'public', 'data', 'catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));

const TIER2 = [
  {
    id: 'dp-203',
    code: 'DP-203',
    title: 'Microsoft Certified: Azure Data Engineer Associate',
    provider: 'Microsoft Azure',
    level: 'ASSOCIATE',
    hashtag: '#AzureDataEngineerDP203',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 55,
    durationMinutes: 100,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-19',
    domains: [
      { name: 'Design and implement data storage', weight: 20 },
      { name: 'Develop data processing', weight: 40 },
      { name: 'Secure, monitor, and optimize data storage and data processing', weight: 40 },
    ],
  },
  {
    id: 'sc-900',
    code: 'SC-900',
    title: 'Microsoft Certified: Security, Compliance, and Identity Fundamentals',
    provider: 'Microsoft Azure',
    level: 'FOUNDATIONS',
    hashtag: '#AzureSecuritySC900',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 45,
    durationMinutes: 45,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-19',
    domains: [
      { name: 'Describe the concepts of security, compliance, and identity', weight: 15 },
      { name: 'Describe the capabilities of Microsoft Entra', weight: 25 },
      { name: 'Describe the capabilities of Microsoft security solutions', weight: 35 },
      { name: 'Describe the capabilities of Microsoft compliance solutions', weight: 25 },
    ],
  },
  {
    id: 'az-700',
    code: 'AZ-700',
    title: 'Microsoft Certified: Azure Network Engineer Associate',
    provider: 'Microsoft Azure',
    level: 'ASSOCIATE',
    hashtag: '#AzureNetworkAZ700',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 55,
    durationMinutes: 100,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-19',
    domains: [
      { name: 'Design and implement core networking infrastructure', weight: 25 },
      { name: 'Design, implement, and manage connectivity services', weight: 25 },
      { name: 'Design and implement application delivery services', weight: 20 },
      { name: 'Design and implement private access to Azure services', weight: 15 },
      { name: 'Secure network connectivity to Azure resources', weight: 15 },
    ],
  },
  {
    id: 'dp-300',
    code: 'DP-300',
    title: 'Microsoft Certified: Azure Database Administrator Associate',
    provider: 'Microsoft Azure',
    level: 'ASSOCIATE',
    hashtag: '#AzureDBADP300',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 55,
    durationMinutes: 100,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-19',
    domains: [
      { name: 'Plan and implement data platform resources', weight: 20 },
      { name: 'Implement a secure environment', weight: 20 },
      { name: 'Monitor, configure, and optimize database resources', weight: 20 },
      { name: 'Configure and manage automation of tasks', weight: 15 },
      { name: 'Plan and configure a high availability and disaster recovery (HA/DR) environment', weight: 25 },
    ],
  },
  {
    id: 'sc-300',
    code: 'SC-300',
    title: 'Microsoft Certified: Identity and Access Administrator Associate',
    provider: 'Microsoft Azure',
    level: 'ASSOCIATE',
    hashtag: '#AzureIdentitySC300',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 55,
    durationMinutes: 100,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-19',
    domains: [
      { name: 'Implement identities in Microsoft Entra ID', weight: 25 },
      { name: 'Implement authentication and access management', weight: 30 },
      { name: 'Implement access management for applications', weight: 20 },
      { name: 'Plan and implement identity governance in Microsoft Entra', weight: 25 },
    ],
  },
  {
    id: 'sc-200',
    code: 'SC-200',
    title: 'Microsoft Certified: Security Operations Analyst Associate',
    provider: 'Microsoft Azure',
    level: 'ASSOCIATE',
    hashtag: '#AzureSOCSC200',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 55,
    durationMinutes: 100,
    passScore: '700 / 1000',
    lastVerifiedDate: '2026-12-19',
    domains: [
      { name: 'Manage a security operations environment', weight: 25 },
      { name: 'Configure protections and detections', weight: 20 },
      { name: 'Manage incident response', weight: 35 },
      { name: 'Perform threat hunting', weight: 20 },
    ],
  },
];

for (const cert of TIER2) {
  if (!catalog.some((c) => c.id === cert.id)) {
    catalog.push(cert);
  }
  const topics = cert.domains.map((dom, idx) => ({
    id: `${cert.id}-t-${idx + 1}`,
    domain: dom.name,
    title: `${dom.name} Core Patterns`,
    definition: `${dom.name} accounts for ${dom.weight}% of the ${cert.code} exam and focuses on production-grade Azure implementation.`,
    characteristics: [
      `Prioritize Managed Identity and Azure RBAC for ${dom.name}.`,
      `Use Azure Monitor and Defender/Sentinel telemetry for ${dom.name}.`,
    ],
    examTip: `Expect scenario questions testing trade-offs in ${dom.name} (${dom.weight}% weight).`,
    quickCheck: {
      question: `How should ${cert.code} workloads enforce least-privilege access in ${dom.name}?`,
      answer: 'Use Microsoft Entra ID, Managed Identities, and scoped Azure RBAC.',
    },
    commonTrap: 'Over-provisioning subscription-level Owner/Contributor roles.',
  }));

  fs.writeFileSync(
    path.join(root, 'src', 'data', 'guides', `${cert.id}.js`),
    `export const guide = ${JSON.stringify({ id: cert.id, code: cert.code, title: cert.title, provider: cert.provider, topics }, null, 2)};\nexport default guide;\n`,
    'utf-8'
  );

  fs.writeFileSync(
    path.join(root, 'src', 'data', 'tracks', `${cert.id}.js`),
    `export const track = ${JSON.stringify({
      id: cert.id,
      slug: cert.id,
      code: cert.code,
      title: cert.title,
      provider: cert.provider,
      interactiveItems: topics.map((t, idx) => ({
        id: `${cert.id}-rule-${idx + 1}`,
        title: t.title,
        category: 'Architecture Rule',
        codeSnippet: t.definition,
        tokens: [{ fragment: t.domain, label: t.title, explanation: t.characteristics[0], examTrap: t.commonTrap }],
        relatedDomain: t.domain,
      })),
      interviewScenarios: topics.map((t, idx) => ({
        id: `${cert.id}-sc-${idx + 1}`,
        question: t.quickCheck.question,
        contextTags: [cert.code, t.domain],
        keySignals: t.characteristics,
        detailedAnswer: `${t.quickCheck.answer} ${t.definition}`,
        commonMistake: t.commonTrap,
      })),
    }, null, 2)};\nexport default track;\n`,
    'utf-8'
  );
}

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf-8');
console.log('Added Tier 2 Azure certs. Total catalog:', catalog.length);

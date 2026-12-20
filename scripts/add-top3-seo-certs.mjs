import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalogPath = path.join(root, 'public', 'data', 'catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));

const TOP3 = [
  {
    id: 'cka',
    code: 'CKA',
    title: 'Certified Kubernetes Administrator (CKA)',
    provider: 'CNCF',
    level: 'ASSOCIATE',
    hashtag: '#KubernetesCKA',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 20,
    durationMinutes: 120,
    passScore: '66%',
    passMarkDisplay: '66%',
    lastVerifiedDate: '2026-12-20',
    domains: [
      { name: 'Troubleshooting', weight: 30 },
      { name: 'Cluster Architecture, Installation & Configuration', weight: 25 },
      { name: 'Services & Networking', weight: 20 },
      { name: 'Workloads & Scheduling', weight: 15 },
      { name: 'Storage', weight: 10 },
    ],
    cli: [
      {
        cat: 'CLI',
        cmd: 'ETCDCTL_API=3 etcdctl snapshot save /opt/backup.db --endpoints=https://127.0.0.1:2379 --cacert=/etc/kubernetes/pki/etcd/ca.crt --cert=/etc/kubernetes/pki/etcd/server.crt --key=/etc/kubernetes/pki/etcd/server.key',
        tok: 'ETCDCTL_API=3',
        label: 'etcd Snapshot Backup',
        exp: 'Backs up the entire Kubernetes cluster state stored in etcd using mutual TLS certificates.',
        trap: 'Always restore to a new --data-dir and update the etcd static pod manifest hostPath volume.',
      },
      {
        cat: 'CLI',
        cmd: 'kubectl drain node01 --ignore-daemonsets --delete-emptydir-data',
        tok: '--ignore-daemonsets',
        label: 'Safe Node Drain',
        exp: 'Cordons the node and evicts pods safely before kubeadm upgrade or OS maintenance.',
        trap: 'Omitting --ignore-daemonsets causes drain to fail when DaemonSet pods are present.',
      },
      {
        cat: 'Prompt / Config',
        cmd: 'apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nspec:\n  podSelector:\n    matchLabels: { app: api }\n  policyTypes: ["Ingress", "Egress"]',
        tok: 'policyTypes',
        label: 'NetworkPolicy Isolation',
        exp: 'Once selected by a NetworkPolicy, pods deny all non-explicitly allowed traffic in the listed policyTypes.',
        trap: 'Listing Ingress without an ingress rule blocks ALL inbound traffic to matched pods.',
      },
    ],
  },
  {
    id: 'cissp',
    code: 'CISSP',
    title: 'Certified Information Systems Security Professional (CISSP)',
    provider: 'ISC2',
    level: 'PROFESSIONAL',
    hashtag: '#ISC2CISSP',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 125,
    durationMinutes: 180,
    passScore: '700 / 1000',
    passMarkDisplay: '700 / 1000',
    lastVerifiedDate: '2026-12-20',
    domains: [
      { name: 'Security and Risk Management', weight: 16 },
      { name: 'Security Operations', weight: 13 },
      { name: 'Communication and Network Security', weight: 13 },
      { name: 'Identity and Access Management (IAM)', weight: 13 },
      { name: 'Security Architecture and Engineering', weight: 13 },
      { name: 'Security Assessment and Testing', weight: 12 },
      { name: 'Software Development Security', weight: 10 },
      { name: 'Asset Security', weight: 10 },
    ],
    cli: [
      {
        cat: 'Architecture Rule',
        cmd: 'SLE = AV × EF  |  ALE = SLE × ARO',
        tok: 'ALE',
        label: 'Quantitative Risk Formula',
        exp: 'Annualized Loss Expectancy equals Single Loss Expectancy multiplied by Annualized Rate of Occurrence.',
        trap: 'A safeguard is only cost-effective if Annual Cost < (ALE_before − ALE_after).',
      },
      {
        cat: 'Architecture Rule',
        cmd: 'Biba (No Read Down / No Write Up) -> Integrity | Bell-LaPadula (No Read Up / No Write Down) -> Confidentiality',
        tok: 'Bell-LaPadula',
        label: 'Security Models Comparison',
        exp: 'Bell-LaPadula enforces confidentiality (*-property prevents writing down); Biba enforces data integrity.',
        trap: 'Never mix up Simple Security Property (read) with *-Property (write) on CISSP.',
      },
      {
        cat: 'Architecture Rule',
        cmd: 'RTO (Max Acceptable Downtime) | RPO (Max Acceptable Data Loss) | MTD (Maximum Tolerable Downtime)',
        tok: 'RPO',
        label: 'Business Continuity Metrics',
        exp: 'RPO determines backup/replication frequency; RTO determines failover speed; MTD must exceed RTO + WRT.',
        trap: 'RTO focuses on system restoration time, not data loss age.',
      },
    ],
  },
  {
    id: 'mls-c01',
    code: 'MLS-C01',
    title: 'AWS Certified Machine Learning – Specialty',
    provider: 'AWS',
    level: 'PROFESSIONAL',
    hashtag: '#AWSMLSpecialty',
    badgeText: 'v1.0 • 2026 Exam Guide',
    examQuestionCount: 65,
    durationMinutes: 180,
    passScore: '750 / 1000',
    passMarkDisplay: '750 / 1000',
    lastVerifiedDate: '2026-12-20',
    domains: [
      { name: 'Modeling', weight: 36 },
      { name: 'Exploratory Data Analysis', weight: 24 },
      { name: 'Data Engineering', weight: 20 },
      { name: 'Machine Learning Implementation and Operations', weight: 20 },
    ],
    cli: [
      {
        cat: 'CLI',
        cmd: 'aws sagemaker create-training-job --training-job-name prod-xgb --input-mode Pipe --enable-managed-spot-training',
        tok: '--input-mode Pipe',
        label: 'SageMaker Pipe Mode & Spot Training',
        exp: 'Streams training data directly from S3 into the container without downloading the entire dataset to EBS.',
        trap: 'Use Managed Spot Training with checkpointing to save up to 70–90% on long training runs.',
      },
      {
        cat: 'Architecture Rule',
        cmd: 'Imbalanced Classes -> Use Precision-Recall AUC / F1 Score (NOT Accuracy)',
        tok: 'F1 Score',
        label: 'Evaluation Metrics Selection',
        exp: 'Accuracy is misleading on skewed datasets (e.g., 99% non-fraud); prioritize Recall for fraud/cancer detection.',
        trap: 'High training accuracy + low validation accuracy = Overfitting (apply L1/L2 regularization or dropout).',
      },
      {
        cat: 'CLI',
        cmd: 'aws sagemaker create-monitoring-schedule --monitoring-schedule-name drift-check --endpoint-name prod-ep',
        tok: 'create-monitoring-schedule',
        label: 'SageMaker Model Monitor',
        exp: 'Continuously detects data quality drift, concept drift, and feature attribution bias on live endpoints.',
        trap: 'Enable DataCaptureConfig on the EndpointConfig before creating a monitoring schedule.',
      },
    ],
  },
];

for (const cert of TOP3) {
  if (!catalog.some((c) => c.id === cert.id)) {
    const { cli, ...catalogEntry } = cert;
    catalog.push(catalogEntry);
  }
  const topics = cert.domains.map((dom, idx) => ({
    id: `${cert.id}-t-${idx + 1}`,
    domain: dom.name,
    title: `${dom.name} Core Patterns`,
    definition: `${dom.name} accounts for ${dom.weight}% of the ${cert.code} exam and focuses on real-world production engineering and risk decisions.`,
    characteristics: [
      `Master the core operational trade-offs and security controls in ${dom.name}.`,
      `Expect multi-step scenario questions testing ${dom.name} under constraints.`,
    ],
    examTip: `Allocate study time proportionally: ${dom.name} represents ${dom.weight}% of ${cert.code}.`,
    quickCheck: {
      question: `What is the primary exam focus of '${dom.name}' (${dom.weight}%) on ${cert.code}?`,
      answer: `Applying best-practice architecture, security, and operational troubleshooting in ${dom.name}.`,
    },
    commonTrap: `Choosing a quick manual workaround instead of the resilient, least-privilege ${cert.provider} standard.`,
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
    }, null, 2)};\nexport default track;\n`,
    'utf-8'
  );
}

fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), 'utf-8');
console.log('Added top 3 SEO certs (CKA, CISSP, MLS-C01). Total catalog:', catalog.length);

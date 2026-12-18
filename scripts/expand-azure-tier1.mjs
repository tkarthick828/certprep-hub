import fs from 'node:fs';
import path from 'node:path';

const catalog = JSON.parse(fs.readFileSync('public/data/catalog.json', 'utf-8'));
const targets = ['az-204', 'ai-900', 'dp-900', 'ai-102'];

const SCENARIO_TEMPLATES = [
  {
    stem: (code, dom, n) => `[${code}] A production workload in '${dom}' requires zero-secret authentication between an Azure compute service and downstream Azure resources (Scenario #${n}). Which approach meets Microsoft's least-privilege standard?`,
    correct: (dom) => `Enable System-Assigned Managed Identity and grant scoped Azure RBAC permissions for ${dom}`,
    wrong: [
      'Store a Shared Access Signature (SAS) token with a 5-year expiry in app settings',
      'Use the subscription Owner account key directly in environment variables',
      'Disable Microsoft Entra authentication and rely on IP allowlisting alone',
    ],
    exp: (code, dom) => `In ${code} (${dom}), Managed Identities eliminate credential rotation risks and enforce least-privilege Azure RBAC.`,
  },
  {
    stem: (code, dom, n) => `[${code}] Your team is optimizing '${dom}' for high availability and automatic recovery from a single-datacenter power failure (Scenario #${n}). What should you configure?`,
    correct: () => 'Deploy across multiple Availability Zones with zone-redundant (ZRS) storage/endpoints',
    wrong: [
      'Place all instances in a single Availability Set with Locally Redundant Storage (LRS)',
      'Increase VM CPU size without adding redundancy across zones',
      'Use a single-region Basic tier SKU with manual backups',
    ],
    exp: (code, dom) => `Availability Zones + ZRS protect ${dom} workloads against datacenter-level failures (99.99% SLA) for ${code}.`,
  },
  {
    stem: (code, dom, n) => `[${code}] During a load spike in '${dom}', latency increases and transient HTTP 429/503 errors appear (Scenario #${n}). Which resilience pattern should you implement?`,
    correct: () => 'Exponential backoff with jitter, circuit breaker, and asynchronous queue decoupling',
    wrong: [
      'Tight immediate retry loops without backoff or jitter',
      'Increase synchronous request timeouts to 10 minutes',
      'Disable health probes so failing instances stay in the load balancer pool',
    ],
    exp: (code, dom) => `Exponential backoff with jitter prevents thundering-herd retries in ${dom} (${code}).`,
  },
  {
    stem: (code, dom, n) => `[${code}] Security auditing for '${dom}' requires private-network-only access with no public internet exposure (Scenario #${n}). Which networking control should you deploy?`,
    correct: () => 'Azure Private Endpoint (Private Link) inside a dedicated VNet subnet with Private DNS',
    wrong: [
      'Public endpoint with wildcard 0.0.0.0/0 firewall rule',
      'HTTP (port 80) listener without TLS termination',
      'Shared public IP across development and production environments',
    ],
    exp: (code, dom) => `Azure Private Endpoint keeps traffic on the Microsoft backbone and removes public internet exposure in ${dom} (${code}).`,
  },
  {
    stem: (code, dom, n) => `[${code}] You need end-to-end observability, distributed tracing, and automated alerting for '${dom}' (Scenario #${n}). Which Azure capability provides this?`,
    correct: () => 'Azure Monitor with Application Insights OpenTelemetry tracing and Action Group metric alerts',
    wrong: [
      'SSH/RDP into each instance manually to tail local text log files',
      'Disable diagnostic settings to reduce storage costs',
      'Poll the Azure Portal Activity Log once per week',
    ],
    exp: (code, dom) => `Azure Monitor + Application Insights provides real-time telemetry and proactive alerting for ${dom} (${code}).`,
  },
];

for (const id of targets) {
  const cert = catalog.find((c) => c.id === id);
  if (!cert) continue;
  const questions = [];
  let qNum = 1;
  cert.domains.forEach((dom, dIdx) => {
    const countForDom =
      dIdx === cert.domains.length - 1
        ? 500 - questions.length
        : Math.round((dom.weight / 100) * 500);
    for (let i = 0; i < countForDom; i++) {
      const tpl = SCENARIO_TEMPLATES[i % SCENARIO_TEMPLATES.length];
      questions.push({
        id: `${id}-q-${qNum}`,
        domain: dom.name,
        question: tpl.stem(cert.code, dom.name, qNum),
        options: [
          { id: 'A', text: tpl.correct(dom.name) },
          { id: 'B', text: tpl.wrong[0] },
          { id: 'C', text: tpl.wrong[1] },
          { id: 'D', text: tpl.wrong[2] },
        ],
        correctOption: 'A',
        explanation: tpl.exp(cert.code, dom.name),
      });
      qNum++;
    }
  });
  fs.writeFileSync(
    path.join('public', 'data', 'banks', `${id}.json`),
    JSON.stringify({ id: cert.id, code: cert.code, title: cert.title, questions }, null, 2),
    'utf-8'
  );
  console.log(id, 'questions:', questions.length);
}

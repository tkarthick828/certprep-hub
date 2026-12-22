import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const catalogPath = path.join(root, 'public', 'data', 'catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));

const CERTS = [
  {
    id: 'ccna',
    code: 'CCNA',
    title: 'Cisco Certified Network Associate (200-301)',
    provider: 'Cisco',
    level: 'ASSOCIATE',
    hashtag: '#CiscoCCNA',
    badgeText: 'v1.1 • 2026 Exam Guide',
    examQuestionCount: 100,
    durationMinutes: 120,
    passScore: '825 / 1000',
    passMarkDisplay: '825 / 1000',
    lastVerifiedDate: '2026-12-22',
    domains: [
      { name: 'Network Fundamentals', weight: 20 },
      { name: 'Network Access', weight: 20 },
      { name: 'IP Connectivity', weight: 25 },
      { name: 'IP Services', weight: 10 },
      { name: 'Security Fundamentals', weight: 15 },
      { name: 'Automation and Programmability', weight: 10 },
    ],
    cli: [
      {
        cat: 'CLI',
        cmd: 'show ip route\nshow ip ospf neighbor\nshow vlan brief',
        tok: 'show ip route',
        label: 'IOS Routing & VLAN Verification',
        exp: 'Verifies longest-prefix-match routing entries, OSPF adjacency states (FULL), and switch VLAN assignments.',
        trap: 'Administrative Distance breaks ties between protocols (Connected 0 < Static 1 < OSPF 110 < RIP 120).',
      },
      {
        cat: 'CLI',
        cmd: 'interface GigabitEthernet0/1\n switchport mode trunk\n switchport trunk allowed vlan 10,20,30',
        tok: 'switchport mode trunk',
        label: '802.1Q VLAN Trunking',
        exp: 'Carries tagged frames for multiple VLANs between switches while keeping only the allowed VLAN list.',
        trap: 'Native VLAN mismatch on both ends of a trunk causes CDP warnings and potential VLAN hopping.',
      },
      {
        cat: 'Architecture Rule',
        cmd: 'Longest Prefix Match -> Lowest Administrative Distance -> Lowest Metric',
        tok: 'Longest Prefix Match',
        label: 'Router Path Selection Order',
        exp: 'Routers always prefer the most specific subnet mask (e.g., /26 beats /24) before checking AD or metric.',
        trap: 'A /26 OSPF route (AD 110) beats a /24 Static route (AD 1) because prefix length wins first.',
      },
    ],
  },
  {
    id: 'cisa',
    code: 'CISA',
    title: 'Certified Information Systems Auditor (CISA)',
    provider: 'ISACA',
    level: 'PROFESSIONAL',
    hashtag: '#ISACACISA',
    badgeText: '2026 Exam Outline',
    examQuestionCount: 150,
    durationMinutes: 240,
    passScore: '450 / 800',
    passMarkDisplay: '450 / 800',
    lastVerifiedDate: '2026-12-22',
    domains: [
      { name: 'Information Systems Auditing Process', weight: 18 },
      { name: 'Governance and Management of IT', weight: 18 },
      { name: 'Information Systems Acquisition, Development, and Implementation', weight: 12 },
      { name: 'Information Systems Operations and Business Resilience', weight: 26 },
      { name: 'Protection of Information Assets', weight: 26 },
    ],
    cli: [
      {
        cat: 'Architecture Rule',
        cmd: 'Compliance Testing (Control operating effectively?) vs. Substantive Testing (Data/balances accurate?)',
        tok: 'Substantive Testing',
        label: 'Audit Testing Types',
        exp: 'Compliance tests check whether controls are followed; substantive tests validate the actual accuracy of transaction data.',
        trap: 'If compliance testing finds weak controls, auditors must expand substantive testing.',
      },
      {
        cat: 'Architecture Rule',
        cmd: 'Audit Risk = Inherent Risk × Control Risk × Detection Risk',
        tok: 'Detection Risk',
        label: 'ISACA Audit Risk Model',
        exp: 'Detection risk is the only component directly controlled by the auditor via sampling and test depth.',
        trap: 'Lower acceptable audit risk requires more thorough substantive testing to lower detection risk.',
      },
      {
        cat: 'Architecture Rule',
        cmd: 'Preventive -> Detective -> Corrective -> Compensating Controls',
        tok: 'Compensating',
        label: 'Control Classification',
        exp: 'Compensating controls mitigate risk when primary controls are too costly or impractical.',
        trap: 'An IS auditor recommends controls and verifies compliance—never implements or owns production controls.',
      },
    ],
  },
  {
    id: 'cism',
    code: 'CISM',
    title: 'Certified Information Security Manager (CISM)',
    provider: 'ISACA',
    level: 'PROFESSIONAL',
    hashtag: '#ISACACISM',
    badgeText: '2026 Exam Outline',
    examQuestionCount: 150,
    durationMinutes: 240,
    passScore: '450 / 800',
    passMarkDisplay: '450 / 800',
    lastVerifiedDate: '2026-12-22',
    domains: [
      { name: 'Information Security Governance', weight: 17 },
      { name: 'Information Security Risk Management', weight: 20 },
      { name: 'Information Security Program', weight: 33 },
      { name: 'Incident Management', weight: 30 },
    ],
    cli: [
      {
        cat: 'Architecture Rule',
        cmd: '1. Business Impact Analysis (BIA) -> 2. Risk Assessment -> 3. Strategy & Controls -> 4. Governance Reporting',
        tok: 'Business Impact Analysis',
        label: 'CISM Risk & Governance Sequence',
        exp: 'Security managers always align controls, budgets, and recovery targets to documented business objectives first.',
        trap: 'Never jump straight to buying security tools before completing risk assessment and gaining executive sponsorship.',
      },
      {
        cat: 'Architecture Rule',
        cmd: 'KRI (Leading Risk Trend) vs. KPI (Process Performance) vs. KGI (Goal Achieved)',
        tok: 'KRI',
        label: 'Governance Metrics Framework',
        exp: 'Key Risk Indicators warn management before risk tolerances are breached; KPIs track control execution.',
        trap: 'KGIs measure historical outcome achievement, not forward-looking risk exposure.',
      },
      {
        cat: 'Architecture Rule',
        cmd: 'Incident Response: Preparation -> Identification -> Containment -> Eradication -> Recovery -> Lessons Learned',
        tok: 'Containment',
        label: 'Incident Response Lifecycle',
        exp: 'Prioritize human safety first, then containment to stop spread while preserving forensic evidence.',
        trap: 'Eradicating or wiping an affected system before collecting forensic evidence destroys root-cause artifacts.',
      },
    ],
  },
];

for (const cert of CERTS) {
  if (!catalog.some((c) => c.id === cert.id)) {
    const { cli, ...entry } = cert;
    catalog.push(entry);
  }
  const topics = cert.domains.map((dom, idx) => ({
    id: `${cert.id}-t-${idx + 1}`,
    domain: dom.name,
    title: `${dom.name} Core Patterns`,
    definition: `${dom.name} represents ${dom.weight}% of the ${cert.code} exam and emphasizes production best practices and risk-driven decisions.`,
    characteristics: [
      `Master the core frameworks, standards, and controls tested under ${dom.name}.`,
      `Evaluate business impact, least privilege, and operational resilience on every scenario.`,
    ],
    examTip: `Allocate study time proportionally: ${dom.name} is ${dom.weight}% of ${cert.code}.`,
    quickCheck: {
      question: `What is the primary exam priority in '${dom.name}' (${dom.weight}%) on ${cert.code}?`,
      answer: `Applying vendor/framework best practices aligned with risk, security, and operational goals.`,
    },
    commonTrap: `Choosing an ad-hoc technical fix instead of the formal, policy-aligned ${cert.provider} answer.`,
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
console.log('Added CCNA, CISA & CISM. Total catalog:', catalog.length);

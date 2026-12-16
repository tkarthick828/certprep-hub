import fs from 'node:fs';
import path from 'node:path';
import { STUDY_DECKS } from '../src/studyDecksData.js';

const outDir = path.join(process.cwd(), 'src', 'data', 'tracks');
fs.mkdirSync(outDir, { recursive: true });

function getEcosystemSnippets(deck) {
  const p = (deck.provider || '').toLowerCase();
  const id = deck.id.toLowerCase();
  if (p.includes('anthropic') || id.startsWith('cc')) {
    return [
      { cat: 'Prompt / Config', cmd: 'claude --model claude-sonnet-4-20250514 -p "Analyze src/" --allowedTools "Read,Grep"', tok: '--allowedTools', label: 'Tool Allowlist Flag', exp: 'Restricts Claude Code to read-only tools in headless CI/CD runs.', trap: 'Omitting --allowedTools in CI causes interactive permission prompts to hang.' },
      { cat: 'Prompt / Config', cmd: '{"type": "ephemeral", "ttl": "5m"}', tok: 'ephemeral', label: 'Prompt Cache Breakpoint', exp: 'Caches static system prompt and tool definitions for 90% input token savings.', trap: 'Placing dynamic timestamps before the cache_control breakpoint busts the cache.' },
      { cat: 'CLI', cmd: 'curl https://api.anthropic.com/v1/messages/batches -H "x-api-key: $ANTHROPIC_API_KEY"', tok: '/v1/messages/batches', label: 'Message Batches Endpoint', exp: 'Processes asynchronous bulk workloads at 50% cost with separate rate limits.', trap: 'Using synchronous /v1/messages for overnight batch jobs hits ITPM 429 limits.' }
    ];
  }
  if (p.includes('aws') || id.startsWith('saa') || id.startsWith('dva') || id.startsWith('soa') || id.startsWith('sap') || id.startsWith('scs') || id.startsWith('aif') || id.startsWith('mla') || id.startsWith('clf')) {
    return [
      { cat: 'CLI', cmd: 'aws sts assume-role --role-arn arn:aws:iam::123456789012:role/AppRole --role-session-name prod-session', tok: 'assume-role', label: 'STS Temporary Credentials', exp: 'Issues short-lived credentials instead of long-term IAM access keys.', trap: 'SCPs set maximum permissions; they never grant permissions on their own.' },
      { cat: 'Prompt / Config', cmd: '{"Effect": "Deny", "Action": "s3:*", "Condition": {"Bool": {"aws:SecureTransport": "false"}}}', tok: 'aws:SecureTransport', label: 'TLS Enforcement Condition', exp: 'Denies any S3 API request not using HTTPS/TLS.', trap: 'Explicit Deny always overrides any Allow in IAM or S3 bucket policies.' },
      { cat: 'CLI', cmd: 'aws cloudwatch put-metric-alarm --alarm-name High5XX --evaluation-periods 2 --threshold 5', tok: '--evaluation-periods', label: 'Alarm Evaluation Window', exp: 'Requires 2 consecutive breaching periods before triggering ALARM state.', trap: 'Setting evaluation-periods to 1 causes noisy false-positive pages on transient spikes.' }
    ];
  }
  if (p.includes('azure') || id.startsWith('az-') || id === 'ai-103') {
    return [
      { cat: 'CLI', cmd: 'az role assignment create --assignee <principal-id> --role "Reader" --scope /subscriptions/<sub-id>', tok: '--scope', label: 'RBAC Assignment Scope', exp: 'Applies least-privilege RBAC at subscription, resource group, or resource level.', trap: 'Azure RBAC controls WHO can act; Azure Policy controls WHAT configurations are allowed.' },
      { cat: 'CLI', cmd: 'az network nsg rule create -g ProdRG --nsg-name WebNSG -n AllowHTTPS --priority 100 --access Allow', tok: '--priority', label: 'NSG Rule Priority', exp: 'Lower priority numbers (100-4096) are evaluated first.', trap: 'NSGs are stateful (return traffic is auto-allowed), unlike stateless AWS NACLs.' },
      { cat: 'Prompt / Config', cmd: 'az keyvault secret set --vault-name prod-kv --name db-conn --value "@Microsoft.KeyVault(...)"', tok: 'keyvault', label: 'Managed Identity Secret Access', exp: 'Apps authenticate to Key Vault using Managed Identity without storing credentials.', trap: 'Never store Key Vault secrets in app settings as plain text.' }
    ];
  }
  if (p.includes('google') || id.startsWith('gcp-')) {
    return [
      { cat: 'CLI', cmd: 'gcloud projects add-iam-policy-binding my-proj --member="serviceAccount:app@my-proj.iam.gserviceaccount.com" --role="roles/storage.objectViewer"', tok: 'roles/storage.objectViewer', label: 'Predefined IAM Role', exp: 'Grants read-only access to GCS objects following least privilege.', trap: 'Never assign basic roles (roles/owner, roles/editor) in production.' },
      { cat: 'CLI', cmd: 'gcloud run deploy api-svc --image gcr.io/my-proj/api:v1 --region us-central1 --no-allow-unauthenticated', tok: '--no-allow-unauthenticated', label: 'Private Cloud Run Ingress', exp: 'Requires valid IAM OIDC/JWT token for every invocation.', trap: 'Using --allow-unauthenticated exposes internal microservices to the public internet.' },
      { cat: 'Prompt / Config', cmd: 'gcloud compute networks subnets create app-sub --network=shared-vpc --region=us-central1 --range=10.10.0.0/20', tok: 'shared-vpc', label: 'Shared VPC Host/Service Model', exp: 'Centralizes network administration in a Host Project across Service Projects.', trap: 'VPC Peering is non-transitive; Shared VPC is preferred for centralized enterprise governance.' }
    ];
  }
  if (p.includes('salesforce') || id.startsWith('sf-')) {
    return [
      { cat: 'CLI', cmd: 'sf project deploy start --source-dir force-app --test-level RunLocalTests --target-org prod', tok: '--test-level RunLocalTests', label: 'Production Test Enforcement', exp: 'Runs all local Apex tests (excluding managed packages) required for production deploy.', trap: 'NoTestRun is invalid for production org deployments.' },
      { cat: 'CLI', cmd: 'sf data query --query "SELECT Id, Name FROM Account WHERE CreatedDate = TODAY" --target-org prod', tok: 'SOQL', label: 'Selective SOQL Query', exp: 'Queries a single object and related records using indexed fields.', trap: 'Running SOQL or DML inside a for-loop hits Salesforce governor limits (100 SOQL / 150 DML).' },
      { cat: 'Prompt / Config', cmd: 'public with sharing class AccountService { /* respects org-wide defaults & sharing rules */ }', tok: 'with sharing', label: 'Sharing Enforcement Keyword', exp: 'Enforces the running user\'s record-level sharing permissions.', trap: 'Omitting with sharing defaults to system context, risking unauthorized data exposure.' }
    ];
  }
  if (p.includes('oracle') || id.startsWith('oci-')) {
    return [
      { cat: 'CLI', cmd: 'oci network vcn create --compartment-id ocid1.compartment... --cidr-block 10.0.0.0/16 --display-name prod-vcn', tok: '--cidr-block', label: 'VCN CIDR Allocation', exp: 'Defines the private IPv4 address space for the Virtual Cloud Network.', trap: 'Use Service Gateway for private OCI Object Storage access, not NAT Gateway.' },
      { cat: 'CLI', cmd: 'oci iam policy create --compartment-id <tenancy-ocid> --statements \'["Allow group NetAdmins to manage virtual-network-family in compartment Prod"]\'', tok: 'virtual-network-family', label: 'OCI IAM Aggregate Resource-Type', exp: 'Grants permissions across VCNs, subnets, route tables, and security lists.', trap: 'OCI IAM denies by default; explicit Allow statements are required.' },
      { cat: 'Prompt / Config', cmd: 'oci generative-ai-inference chat-result --compartment-id <ocid> --serving-mode ON_DEMAND', tok: 'ON_DEMAND', label: 'OCI GenAI Serving Mode', exp: 'Pay-per-token shared inference for standard foundation models.', trap: 'T-Few fine-tuning and guaranteed SLA throughput require DEDICATED AI clusters.' }
    ];
  }
  if (p.includes('databricks')) {
    return [
      { cat: 'CLI', cmd: 'databricks unity-catalog catalogs create --name prod_analytics --storage-root s3://lakehouse-prod/', tok: 'unity-catalog', label: 'Unified Governance Layer', exp: 'Provides centralized RBAC, lineage, and audit logging across workspaces.', trap: 'Legacy Hive Metastore lacks cross-workspace fine-grained column/row masking.' },
      { cat: 'Prompt / Config', cmd: 'OPTIMIZE prod_analytics.sales.orders ZORDER BY (customer_id, order_date);', tok: 'ZORDER BY', label: 'Data Skipping Co-location', exp: 'Co-locates related values in the same Parquet files to speed up selective queries.', trap: 'Running ZORDER on high-cardinality columns with too many partitions degrades write performance.' },
      { cat: 'CLI', cmd: 'databricks jobs run-now --job-id 482910', tok: '--job-id', label: 'Automated Job Cluster Execution', exp: 'Runs production pipelines on ephemeral Job Compute (cheaper than All-Purpose Compute).', trap: 'Running scheduled ETL on All-Purpose clusters wastes ~2x DBU cost.' }
    ];
  }
  if (p.includes('github')) {
    return [
      { cat: 'Prompt / Config', cmd: 'permissions:\n  contents: read\n  id-token: write', tok: 'id-token: write', label: 'OIDC Federated Auth', exp: 'Requests a short-lived OIDC JWT to authenticate to AWS/Azure/GCP without static secrets.', trap: 'Never store long-lived cloud IAM keys in GitHub Actions Secrets when OIDC is available.' },
      { cat: 'CLI', cmd: 'gh workflow run deploy.yml --ref main -f environment=production', tok: '--ref main', label: 'Protected Branch Dispatch', exp: 'Triggers workflow_dispatch on a protected branch with environment approval gates.', trap: 'Using pull_request_target with untrusted fork code can leak repository secrets.' },
      { cat: 'Prompt / Config', cmd: 'uses: actions/checkout@v4\nwith:\n  persist-credentials: false', tok: 'persist-credentials: false', label: 'Token Hygiene', exp: 'Prevents the GITHUB_TOKEN from remaining in .git/config after checkout.', trap: 'Defaulting to write-all GITHUB_TOKEN violates least privilege.' }
    ];
  }
  if (p.includes('comptia')) {
    return [
      { cat: 'CLI', cmd: 'nmap -sS -p 22,80,443 --open 10.10.0.0/24', tok: '-sS', label: 'TCP SYN Stealth Scan', exp: 'Sends SYN packets and resets before completing the 3-way handshake.', trap: 'UDP scans (-sU) are much slower because there is no handshake ACK.' },
      { cat: 'CLI', cmd: 'openssl x509 -in server.crt -text -noout', tok: 'x509', label: 'Certificate Inspection', exp: 'Verifies SANs, issuer chain, and expiration dates on TLS certificates.', trap: 'Self-signed certs fail chain-of-trust validation in browsers unless explicitly trusted.' },
      { cat: 'Prompt / Config', cmd: 'SIEM: Correlate logs -> SOAR: Execute automated containment playbook', tok: 'SOAR', label: 'Automated Incident Response', exp: 'SOAR automates repetitive containment steps (e.g., isolating an infected host).', trap: 'SIEM aggregates and alerts; it does not execute automated remediation without SOAR.' }
    ];
  }
  return [
    { cat: 'Architecture Rule', cmd: 'Risk = Uncertain Future Event | Issue = Occurred Event', tok: 'Risk', label: 'Proactive Risk Management', exp: 'Risks are logged in the Risk Register with probability/impact and mitigation plans.', trap: 'Treating an active Issue as a Risk delays immediate workaround execution.' },
    { cat: 'Prompt / Config', cmd: 'CPI = EV / AC  |  SPI = EV / PV', tok: 'CPI', label: 'Cost Performance Index', exp: 'CPI < 1.0 indicates over budget; SPI < 1.0 indicates behind schedule.', trap: 'Confusing CV (EV - AC) with SV (EV - PV) on earned value questions.' },
    { cat: 'Architecture Rule', cmd: 'Data Drift (Input Distribution) vs. Concept Drift (Target Relationship)', tok: 'Concept Drift', label: 'Model Degradation Signal', exp: 'Concept drift occurs when the statistical relationship between features and labels shifts.', trap: 'Retraining on stale labels without updating ground truth does not fix concept drift.' }
  ];
}

const index = [];
for (const deck of STUDY_DECKS) {
  const slug = deck.id;
  const topics = Array.isArray(deck.topics) ? deck.topics : [];
  const snippets = getEcosystemSnippets(deck);

  const interactiveItems = [];
  snippets.forEach((s, i) => {
    interactiveItems.push({
      id: `${slug}-cli-${i + 1}`,
      title: s.label,
      category: s.cat,
      codeSnippet: s.cmd,
      tokens: [{ fragment: s.tok, label: s.label, explanation: s.exp, examTrap: s.trap }],
      relatedDomain: topics[i]?.domain || deck.title
    });
  });

  for (let i = 0; i < Math.min(5, topics.length); i++) {
    const t = topics[i];
    interactiveItems.push({
      id: `${slug}-rule-${i + 1}`,
      title: t.title,
      category: 'Architecture Rule',
      codeSnippet: t.definition,
      tokens: [{
        fragment: t.domain || 'Exam Rule',
        label: t.title,
        explanation: (t.characteristics && t.characteristics[0]) || t.definition,
        examTrap: t.commonTrap || t.examTip
      }],
      relatedDomain: t.domain
    });
  }

  const interviewScenarios = topics.slice(0, 6).map((t, idx) => ({
    id: `${slug}-sc-${idx + 1}`,
    question: t.quickCheck?.question || `In production, how do you apply ${t.title}?`,
    contextTags: [deck.code, t.domain || 'Architecture'],
    keySignals: (t.characteristics || []).slice(0, 2).map((c) => c.split('.')[0].slice(0, 65)),
    detailedAnswer: (t.quickCheck?.answer ? `${t.quickCheck.answer} ` : '') + t.definition,
    commonMistake: t.commonTrap || t.examTip || 'Overlooking least-privilege and operational guardrails.'
  }));

  const trackData = {
    id: slug,
    slug,
    code: deck.code,
    title: deck.title,
    provider: deck.provider,
    interactiveItems,
    interviewScenarios
  };

  fs.writeFileSync(
    path.join(outDir, `${slug}.js`),
    `export const track = ${JSON.stringify(trackData, null, 2)};\nexport default track;\n`,
    'utf-8'
  );

  index.push({
    id: slug,
    slug,
    code: deck.code,
    title: deck.title,
    provider: deck.provider,
    cheatSheetCount: interactiveItems.length,
    scenarioCount: interviewScenarios.length
  });
}

const indexContent = `export const TRACKS_INDEX = ${JSON.stringify(index, null, 2)};

export const trackLoaders = import.meta.glob('./*.js');

export async function loadTrackBySlug(slug) {
  const key = \`./\${slug}.js\`;
  const loader = trackLoaders[key];
  if (!loader) return null;
  const mod = await loader();
  return mod.track || mod.default || null;
}
`;
fs.writeFileSync(path.join(outDir, 'index.js'), indexContent, 'utf-8');
console.log('Generated', index.length, 'track modules. Index size:', Buffer.byteLength(indexContent), 'bytes');

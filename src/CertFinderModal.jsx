import { useState } from 'react';
import { X, Compass, ArrowRight } from 'lucide-react';

function recommendCerts({ role, vendor, level, goal }) {
  if (vendor === 'Anthropic') {
    return level === 'Beginner'
      ? { primary: 'ccao-f', next: 'ccdv-f', reason: 'Start with Claude Certified Associate, then level up to Developer Foundations.' }
      : role === 'Architect'
      ? { primary: 'cca-f', next: 'ccar-p', reason: 'Claude Certified Architect covers agentic orchestration, MCP, and production guardrails.' }
      : { primary: 'ccdv-f', next: 'ccdv-p', reason: 'Claude Certified Developer focuses on tool use, Claude Code, and evals.' };
  }
  if (vendor === 'Salesforce') {
    return role === 'Developer'
      ? { primary: 'sf-pd1', next: 'sf-agentforce', reason: 'Platform Developer I builds your Apex/LWC core before Agentforce AI.' }
      : goal === 'AI & Agents'
      ? { primary: 'sf-agentforce', next: 'sf-data-cloud', reason: 'Agentforce Specialist + Data Cloud is Salesforce’s flagship AI stack.' }
      : { primary: 'sf-admin', next: 'sf-app-builder', reason: 'Platform Administrator + App Builder is the proven Salesforce foundation.' };
  }
  if (vendor === 'Microsoft Azure') {
    return level === 'Beginner'
      ? { primary: 'az-900', next: 'az-104', reason: 'AZ-900 builds core Azure fluency before AZ-104 Administrator.' }
      : role === 'Security'
      ? { primary: 'az-500', next: 'az-305', reason: 'AZ-500 focuses on Entra ID, Key Vault, Defender, and Sentinel.' }
      : role === 'Architect'
      ? { primary: 'az-305', next: 'az-400', reason: 'AZ-305 is the premier Azure Solutions Architect Expert credential.' }
      : { primary: 'az-104', next: 'az-305', reason: 'AZ-104 is the highest-demand Azure operations certification.' };
  }
  if (vendor === 'Google Cloud') {
    return goal === 'AI & Agents'
      ? { primary: 'gcp-gal', next: 'gcp-ace', reason: 'Generative AI Leader covers Vertex AI & enterprise GenAI strategy.' }
      : role === 'Architect'
      ? { primary: 'gcp-pca', next: 'gcp-devops', reason: 'Professional Cloud Architect is GCP’s flagship architecture credential.' }
      : { primary: 'gcp-ace', next: 'gcp-pca', reason: 'Associate Cloud Engineer is the fastest hands-on GCP entry point.' };
  }
  if (vendor === 'Oracle') {
    return goal === 'AI & Agents'
      ? { primary: 'oci-genai', next: 'oci-foundations', reason: 'OCI Generative AI Professional covers RAG, LangChain, and Dedicated AI Clusters.' }
      : { primary: 'oci-foundations', next: 'oci-genai', reason: 'OCI Foundations Associate covers core OCI compute, VCN, and IAM.' };
  }
  if (vendor === 'PMI') {
    return goal === 'AI & Agents'
      ? { primary: 'pmi-cpmai', next: 'pmp', reason: 'PMI-CPMAI specializes in leading iterative AI/ML projects.' }
      : { primary: 'pmp', next: 'pmi-cpmai', reason: 'PMP is the global gold standard for project management.' };
  }
  // Default AWS
  if (level === 'Beginner') return { primary: 'clf-c02', next: 'saa-c03', reason: 'CLF-C02 builds AWS fluency before Solutions Architect Associate.' };
  if (role === 'Security') return { primary: 'scs-c02', next: 'sy0-701', reason: 'AWS Security – Specialty validates deep KMS, IAM, and GuardDuty mastery.' };
  if (role === 'DevOps') return { primary: 'dop-c02', next: 'sap-c02', reason: 'AWS DevOps Engineer Pro covers CI/CD, IaC, and SRE automation.' };
  if (goal === 'AI & Agents') return { primary: 'aif-c01', next: 'aip-c01', reason: 'Start with AI Practitioner, then advance to GenAI Developer Pro.' };
  return { primary: 'saa-c03', next: 'sap-c02', reason: 'SAA-C03 is the #1 most requested cloud architecture certification.' };
}

export default function CertFinderModal({ isOpen, onClose, catalog = [], onSelectCert }) {
  const [role, setRole] = useState('Architect');
  const [vendor, setVendor] = useState('AWS');
  const [level, setLevel] = useState('Intermediate');
  const [goal, setGoal] = useState('Cloud Architecture');

  if (!isOpen) return null;

  const rec = recommendCerts({ role, vendor, level, goal });
  const primaryCert = catalog.find((c) => c.id === rec.primary);
  const nextCert = catalog.find((c) => c.id === rec.next);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-emerald-950 border border-stone-200 dark:border-emerald-800 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
        <div className="bg-emerald-950 text-white px-5 py-4 flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-300" />
            <h3 className="font-bold text-sm sm:text-base">Which Cert Should I Take? (20s Finder)</h3>
          </div>
          <button type="button" onClick={onClose} className="text-emerald-200 hover:text-white p-1 cursor-pointer" aria-label="Close">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">1. Target Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs">
                {['Architect', 'Developer', 'DevOps', 'Security', 'Admin / PM'].map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">2. Preferred Ecosystem</label>
              <select value={vendor} onChange={(e) => setVendor(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs">
                {['AWS', 'Microsoft Azure', 'Google Cloud', 'Anthropic', 'Salesforce', 'Oracle', 'PMI'].map((v) => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">3. Experience Level</label>
              <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs">
                {['Beginner', 'Intermediate', 'Senior / Expert'].map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-stone-700 dark:text-emerald-200 mb-1">4. Primary Goal</label>
              <select value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-emerald-800 bg-white dark:bg-emerald-900/50 text-xs">
                {['Cloud Architecture', 'AI & Agents', 'Security & Governance', 'DevOps & Automation'].map((g) => <option key={g}>{g}</option>)}
              </select>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-950 text-white p-4 space-y-2 border border-emerald-800">
            <div className="text-[11px] font-mono uppercase text-amber-300 font-bold">Recommended Path</div>
            <p className="text-xs text-emerald-100">{rec.reason}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {primaryCert && (
                <button
                  type="button"
                  onClick={() => { onSelectCert?.(primaryCert); onClose(); }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold cursor-pointer"
                >
                  <span>Start {primaryCert.code}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              {nextCert && (
                <button
                  type="button"
                  onClick={() => { onSelectCert?.(nextCert); onClose(); }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-700 text-emerald-100 hover:bg-emerald-900 text-xs font-semibold cursor-pointer"
                >
                  <span>Next: {nextCert.code}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

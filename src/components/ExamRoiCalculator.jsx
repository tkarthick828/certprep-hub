import { useState, useMemo } from 'react';
import { Calculator, ArrowRight } from 'lucide-react';

const COST_META = {
  aws: { fee: 150, proFee: 300, retake: '14 days wait; 50% voucher after passing any AWS exam', credits: '$300 Free Tier + AWS Skill Builder promos', hours: '45–70h' },
  azure: { fee: 165, fundFee: 99, retake: '24h (1st), 14 days (2nd–4th); Microsoft Virtual Training Days 50% off', credits: '$200 Free Credit + MS Learn Sandbox', hours: '40–65h' },
  gcp: { fee: 125, proFee: 200, retake: '14 days (1st), 60 days (2nd), 1 year (3rd)', credits: '$300 Free Trial + Cloud Skills Boost', hours: '40–60h' },
  anthropic: { fee: 175, retake: 'Partner/program retake window varies', credits: 'Free Console tier / partner credits', hours: '25–45h' },
  salesforce: { fee: 200, retake: '50% retake fee ($100) after 1st miss', credits: 'Free Trailhead Developer Org', hours: '40–70h' },
  oracle: { fee: 245, fundFee: 0, retake: 'Free Foundations; 14 days for paid exams', credits: 'Always Free OCI Tier + $300 Trial', hours: '20–50h' },
  pmi: { fee: 405, retake: '$275 member retake (3 attempts / 12 months)', credits: 'Included PMI member templates & discounts', hours: '60–100h' },
  comptia: { fee: 404, retake: 'No wait (1st), 14 days (2nd+); Bundle voucher available', credits: 'Academic/student discounts available', hours: '50–80h' },
  databricks: { fee: 200, retake: '14 days wait; occasional event vouchers', credits: 'Free Databricks Community Edition', hours: '35–55h' },
  github: { fee: 99, retake: '24h (1st), 14 days (2nd+)', credits: 'Free GitHub Copilot Free Tier', hours: '15–30h' },
  cncf: { fee: 395, retake: '1 free retake included within 12 months', credits: 'Includes killer.sh 2× simulator sessions', hours: '60–100h' },
  isc2: { fee: 749, retake: '30 days (1st), 60 days (2nd), 90 days (3rd)', credits: 'Peace of Mind Protection add-on', hours: '100–150h' },
};

function getMeta(cert) {
  const p = (cert.provider || '').toLowerCase();
  if (p.includes('aws')) return { ...COST_META.aws, fee: cert.level === 'PROFESSIONAL' ? COST_META.aws.proFee : COST_META.aws.fee };
  if (p.includes('azure') || p.includes('microsoft')) return { ...COST_META.azure, fee: cert.level === 'FOUNDATIONS' ? COST_META.azure.fundFee : COST_META.azure.fee };
  if (p.includes('google')) return { ...COST_META.gcp, fee: cert.level === 'PROFESSIONAL' ? COST_META.gcp.proFee : COST_META.gcp.fee };
  if (p.includes('anthropic')) return COST_META.anthropic;
  if (p.includes('salesforce')) return COST_META.salesforce;
  if (p.includes('oracle')) return { ...COST_META.oracle, fee: cert.id.includes('foundations') ? 0 : COST_META.oracle.fee };
  if (p.includes('pmi')) return COST_META.pmi;
  if (p.includes('comptia')) return COST_META.comptia;
  if (p.includes('databricks')) return COST_META.databricks;
  if (p.includes('github')) return COST_META.github;
  if (p.includes('cncf')) return COST_META.cncf;
  if (p.includes('isc2')) return COST_META.isc2;
  return { fee: 200, retake: 'Check vendor policy', credits: 'Vendor free tier', hours: '40–60h' };
}

export default function ExamRoiCalculator({ catalog = [], onSelectCert }) {
  const defaultIds = useMemo(() => {
    const wanted = ['az-104', 'saa-c03', 'ccdv-f'];
    return wanted.filter((id) => catalog.some((c) => c.id === id));
  }, [catalog]);
  const [selectedIds, setSelectedIds] = useState(() => (defaultIds.length ? defaultIds : catalog.slice(0, 3).map((c) => c.id)));

  const updateSlot = (idx, nextId) => {
    setSelectedIds((prev) => prev.map((v, i) => (i === idx ? nextId : v)));
  };

  const selected = selectedIds.map((id) => catalog.find((c) => c.id === id)).filter(Boolean);

  if (!catalog.length) return null;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-col gap-1">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
          <Calculator className="h-5 w-5 text-emerald-700" />
          Exam Cost, Retake Policy &amp; ROI Calculator
        </h2>
        <p className="text-xs text-slate-600">
          Compare fees, retake rules, free credits, and typical prep hours across any 3 certifications.
        </p>
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((idx) => (
          <select
            key={idx}
            value={selectedIds[idx] || ''}
            onChange={(e) => updateSlot(idx, e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none"
          >
            {catalog.map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} — {c.provider}
              </option>
            ))}
          </select>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-2 pr-3 font-bold">Metric</th>
              {selected.map((c) => (
                <th key={c.id} className="px-3 py-2 font-bold text-slate-900">
                  {c.code}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="py-2.5 pr-3 font-semibold text-slate-700">Exam Fee (USD)</td>
              {selected.map((c) => (
                <td key={c.id} className="px-3 py-2.5 font-bold text-emerald-800">
                  ${getMeta(c).fee}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2.5 pr-3 font-semibold text-slate-700">Retake Policy</td>
              {selected.map((c) => (
                <td key={c.id} className="px-3 py-2.5 text-slate-700">
                  {getMeta(c).retake}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2.5 pr-3 font-semibold text-slate-700">Free Vendor Credits</td>
              {selected.map((c) => (
                <td key={c.id} className="px-3 py-2.5 text-slate-700">
                  {getMeta(c).credits}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2.5 pr-3 font-semibold text-slate-700">Typical Prep Hours</td>
              {selected.map((c) => (
                <td key={c.id} className="px-3 py-2.5 text-slate-700">
                  {getMeta(c).hours}
                </td>
              ))}
            </tr>
            <tr>
              <td className="py-2.5 pr-3 font-semibold text-slate-700">Free Mock Exam</td>
              {selected.map((c) => (
                <td key={c.id} className="px-3 py-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectCert?.(c)}
                    className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-900"
                  >
                    Launch {c.code} <ArrowRight className="h-3 w-3" />
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

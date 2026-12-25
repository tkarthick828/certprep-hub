import VisitorCounter from './VisitorCounter';
import { useState, useEffect } from 'react';
import { Shield, FileText, Info, Mail, X, ExternalLink } from 'lucide-react';

const POLICY_CONTENT = {
  about: {
    title: 'About AI Mock Certs',
    path: '/about/',
    icon: Info,
    body: [
      'AI Mock Certs (aimockcerts.com) is an independent certification preparation platform built for cloud engineers, AI developers, solution architects, and security practitioners.',
      'Our question banks, blueprint weightages, and interactive study postcards cover 53 tracks across 14 ecosystems (Anthropic Claude, AWS, Azure, Google Cloud, Salesforce, Oracle OCI, PMI, CompTIA, Databricks, GitHub, CNCF, ISC2, Cisco, and ISACA)—regularly synced against official exam guides.',
      'Disclaimer: AI Mock Certs is an independent study resource and is not affiliated with, endorsed by, or sponsored by Anthropic, Amazon Web Services, Google, Microsoft, GitHub, or CompTIA. All certification names and trademarks belong to their respective owners.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy/',
    icon: Shield,
    body: [
      'Effective Date: December 2026 • Domain: https://aimockcerts.com',
      '1. Information We Collect: You can browse exam blueprints, take 10-question pre-mock tests, and review study guides without creating an account. If you choose to sign in via Google OAuth or email authentication (powered by Supabase), we store your basic profile identifier, practice accuracy history, bookmarked questions, and optional study goals to sync your progress across devices.',
      '2. Analytics, Cookies & Google AdSense: We use browser localStorage for theme and session preferences, and display or may display Google AdSense advertisements to keep core practice banks free. Third-party vendors, including Google, use cookies to serve ads based on prior visits to this or other websites. You may opt out of personalized advertising via Google My Ad Center (myadcenter.google.com) or aboutads.info.',
      '3. Optional Study Update Emails & Unsubscribe: Only learners who explicitly opt in during registration or in Profile settings receive occasional emails about new study cards, 1-minute cheat sheets, or updated exam Q&As. Unsubscribe anytime via Profile settings or admin@aimockcerts.com.',
      '4. Data Retention, GDPR/CCPA & Deletion: We do not sell your personal information. You can reset your exam progress anytime inside the app or request complete account deletion by contacting admin@aimockcerts.com.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    path: '/terms/',
    icon: FileText,
    body: [
      '1. Educational Purpose: All practice scenarios, timed simulations, scaled score estimates, and study postcards on AI Mock Certs (aimockcerts.com) are original educational materials created to help candidates master official exam objectives.',
      '2. No Live Exam Dumps: AI Mock Certs strictly prohibits proprietary or NDA-protected live exam questions. Passing scores on our mock exams are benchmark estimates and do not guarantee passing results on official vendor exams.',
      '3. Acceptable Use: Automated scraping, bulk redistribution of question banks, or abusive posts in the community forum/testimonials sections are prohibited.',
    ],
  },
  contact: {
    title: 'Contact & Blueprint Corrections',
    path: '/contact/',
    icon: Mail,
    body: [
      'Have a question about an exam blueprint update, a scenario explanation, or your account on AI Mock Certs?',
      'Email: admin@aimockcerts.com',
      'Website: https://aimockcerts.com',
      'If an official vendor updates exam domain weightages or objectives, include the exam code (e.g., CCDV-F, CCAR-F, SAA-C03) in your message so our automated pipeline and review team can verify it promptly.',
    ],
  },
};

const POLICY_LINKS = [
  { key: 'about', label: 'About', href: '/about/' },
  { key: 'labs', label: 'CLI Labs', href: '/labs/', external: true },
  { key: 'faq', label: 'FAQ', href: '/faq/', external: true },
  { key: 'methodology', label: 'Methodology', href: '/methodology/', external: true },
  { key: 'changelog', label: 'Changelog', href: '/changelog/', external: true },
  { key: 'privacy', label: 'Privacy Policy', href: '/privacy/' },
  { key: 'terms', label: 'Terms of Use', href: '/terms/' },
  { key: 'contact', label: 'Contact', href: '/contact/' },
];

export default function FooterPolicies({ totalLive = 0 }) {
  const [activePolicy, setActivePolicy] = useState(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!activePolicy) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActivePolicy(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePolicy]);

  return (
    <>
      <footer className="bg-[#05120D] text-emerald-100/80 border-t border-emerald-900/80 px-4 sm:px-6 sm:pr-32 py-6 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <span className="font-extrabold text-white tracking-tight">AI Mock Certs</span>
            <VisitorCounter totalLive={totalLive} />
            <span className="hidden sm:inline text-emerald-700">•</span>
            <span className="text-emerald-200/70">
              © {currentYear} aimockcerts.com — Independent Cloud, AI &amp; Security Exam Prep
            </span>
          </div>

          <nav aria-label="Legal and site policies" className="flex flex-wrap items-center justify-center gap-4 font-medium">
            {POLICY_LINKS.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => {
                  if (!item.external && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    setActivePolicy(item.key);
                  }
                }}
                className="hover:text-amber-300 transition cursor-pointer"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      {activePolicy && POLICY_CONTENT[activePolicy] && (() => {
        const policy = POLICY_CONTENT[activePolicy];
        const Icon = policy.icon;
        return (
          <div
            onClick={() => setActivePolicy(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs overflow-y-auto flex items-start sm:items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto my-auto p-5 sm:p-6 shadow-2xl space-y-4 text-slate-800 dark:text-emerald-50"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-emerald-900 pb-3">
                <div className="flex items-center gap-2 font-extrabold text-sm text-emerald-950 dark:text-white">
                  <Icon className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span>{policy.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-emerald-900 transition cursor-pointer"
                  aria-label="Close policy dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5 text-xs text-slate-600 dark:text-emerald-100/85 leading-relaxed">
                {policy.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <a
                  href={policy.path}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-amber-300 hover:underline"
                >
                  <span>Open Full Page</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setActivePolicy(null)}
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
}

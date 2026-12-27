import { useState, useEffect } from 'react';
import {
  BookOpenCheck, ChevronLeft, ChevronRight, ArrowRight,
  Check, RotateCcw, Layers, Sparkles, FlipHorizontal,
  LayoutGrid, Presentation, Lightbulb, HelpCircle, CheckCircle2,
  Zap, Clock, Shuffle, AlertTriangle, Hash, ListChecks
} from 'lucide-react';
import { GUIDES_INDEX, loadGuideBySlug } from './data/guides/index.js';
import { fetchLiveManifest } from './dataClient';

function downloadStudyPlanIcs(deck, schedule) {
  const pad = (n) => String(n).padStart(2, '0');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AI Mock Certs//Study Plan//EN',
  ];
  const base = new Date();
  schedule.forEach((s, idx) => {
    const d = new Date(base.getTime() + idx * 86400000);
    const ymd = `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${deck.id}-day-${s.dayNum}@aimockcerts.com`,
      `DTSTART;VALUE=DATE:${ymd}`,
      `SUMMARY:${deck.code} Day ${s.dayNum}: ${s.title}`,
      `DESCRIPTION:${s.task} (https://aimockcerts.com/exams/${deck.id}/)`,
      'END:VEVENT'
    );
  });
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${deck.code}-${schedule.length}day-study-plan.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

function getTermComparisons(certId = '', provider = '') {
  const id = certId.toLowerCase();
  const prov = provider.toLowerCase();
  if (prov.includes('anthropic') || id.startsWith('cc')) {
    return [
      { pair: 'Context Management vs. Prompt Caching', left: 'Controls what stays in the active window (compaction, summaries)', right: 'Caches static system/doc prefixes for up to 90% cost & latency reduction' },
      { pair: 'MCP Tools vs. MCP Resources', left: 'Model-invoked actions/functions with side effects', right: 'Read-only, URI-addressed context data exposed to the model' },
      { pair: 'System Prompt vs. Few-Shot', left: 'Sets global role, rules, and output schema', right: 'Shows concrete input/output examples to lock formatting' },
    ];
  }
  if (prov.includes('salesforce') || id.startsWith('sf-')) {
    return [
      { pair: 'Before-Save vs. After-Save Flow', left: 'Fast same-record field updates before DB commit (0 extra DML)', right: 'Cross-object updates, emails, and async callouts after commit' },
      { pair: 'Master-Detail vs. Lookup', left: 'Cascade delete, inherited sharing, Roll-Up Summary support', right: 'Independent ownership/sharing, optional parent' },
      { pair: 'SOQL vs. SOSL', left: 'Structured query on a single object + related parents/children', right: 'Full-text search across multiple objects at once' },
    ];
  }
  if (prov.includes('cncf') || id === 'cka') {
    return [
      { pair: 'Deployment vs. StatefulSet vs. DaemonSet', left: 'Deployment = stateless replicas; StatefulSet = stable DNS/PVCs', right: 'DaemonSet = runs one pod copy on every (or matching) node' },
      { pair: 'Liveness vs. Readiness Probe', left: 'Liveness restarts unhealthy containers automatically', right: 'Readiness removes unready pods from Service endpoints' },
      { pair: 'ClusterIP vs. NodePort vs. LoadBalancer', left: 'ClusterIP = internal-only VIP; NodePort = static port on nodes', right: 'LoadBalancer = provisions external cloud LB targeting NodePorts' },
    ];
  }
  if (prov.includes('cisco') || id === 'ccna') {
    return [
      { pair: 'Longest Prefix Match vs. AD vs. Metric', left: '/26 always beats /24 regardless of routing protocol AD', right: 'AD breaks ties only when prefix lengths match (Static 1 < OSPF 110)' },
      { pair: 'Access Port vs. Trunk Port', left: 'Access carries 1 untagged VLAN for endpoints', right: 'Trunk carries multiple 802.1Q tagged VLANs between switches' },
      { pair: 'TCP vs. UDP', left: 'Connection-oriented, 3-way handshake, reliable retransmission', right: 'Connectionless, low overhead (DNS, DHCP, voice/video)' },
    ];
  }
  if (prov.includes('isaca') || id === 'cisa' || id === 'cism') {
    return [
      { pair: 'Compliance vs. Substantive Testing', left: 'Checks whether controls operate consistently as designed', right: 'Tests actual transaction data & balances for accuracy' },
      { pair: 'KRI vs. KPI vs. KGI', left: 'KRI = leading risk trend; KPI = process execution metric', right: 'KGI = lagging indicator confirming goal achievement' },
      { pair: 'Preventive vs. Detective vs. Corrective', left: 'Preventive blocks; Detective identifies after/during event', right: 'Corrective restores systems & prevents recurrence' },
    ];
  }
  if (prov.includes('isc2') || id === 'cissp') {
    return [
      { pair: 'Bell-LaPadula vs. Biba', left: 'Confidentiality: No Read Up, No Write Down', right: 'Integrity: No Read Down, No Write Up' },
      { pair: 'RTO vs. RPO vs. MTD', left: 'RTO = max downtime; RPO = max acceptable data loss age', right: 'MTD = max tolerable downtime (must exceed RTO + WRT)' },
      { pair: 'Qualitative vs. Quantitative Risk', left: 'Scenario scoring (High/Medium/Low) based on expert judgment', right: 'Monetary formulas: SLE = AV × EF, ALE = SLE × ARO' },
    ];
  }
  if (prov.includes('databricks') || id === 'db-genai') {
    return [
      { pair: 'Unity Catalog vs. Hive Metastore', left: 'Centralized RBAC, lineage & masking across workspaces', right: 'Legacy workspace-scoped metadata lacking unified governance' },
      { pair: 'Job Compute vs. All-Purpose Compute', left: 'Ephemeral automated ETL compute (~50% lower DBU cost)', right: 'Interactive notebooks & ad-hoc exploration (higher DBU cost)' },
      { pair: 'RAG vs. Fine-Tuning', left: 'Grounds answers in fresh, auditable external documents', right: 'Teaches style, format, or domain behavior into model weights' },
    ];
  }
  if (prov.includes('github') || id === 'gh-300') {
    return [
      { pair: 'OIDC Auth vs. Static Cloud Secrets', left: 'Short-lived federated JWT via id-token: write', right: 'Long-lived keys stored in repo secrets (rotation risk)' },
      { pair: 'pull_request vs. pull_request_target', left: 'Runs untrusted fork code safely without repo secrets', right: 'Runs in base repo context with secret access (high risk)' },
      { pair: 'Custom Instructions vs. Prompt Files', left: 'Repo-wide coding conventions applied automatically', right: 'Reusable task-specific prompt templates invoked on demand' },
    ];
  }
  if (id === 'mls-c01') {
    return [
      { pair: 'Overfitting vs. Underfitting', left: 'High train / low val accuracy → add regularization or dropout', right: 'Low train & val accuracy → add features or model complexity' },
      { pair: 'F1 / PR-AUC vs. Accuracy', left: 'Reliable on imbalanced datasets (fraud, rare defects)', right: 'Misleading when 95%+ of rows belong to one majority class' },
      { pair: 'Pipe Mode vs. File Mode', left: 'Streams S3 data directly (faster start, less EBS)', right: 'Downloads entire training dataset to EBS before training' },
    ];
  }
  if (id.startsWith('dp-') || id === 'ai-900' || id === 'ai-102') {
    return [
      { pair: 'OLTP vs. OLAP', left: 'Normalized transactional writes with low-latency queries', right: 'Star-schema historical aggregations in Synapse / Fabric' },
      { pair: 'ETL vs. ELT', left: 'Transforms data on staging servers before loading', right: 'Loads raw data to ADLS Gen2 first, transforms at scale' },
      { pair: 'Hybrid Search vs. Vector-Only Search', left: 'BM25 keyword + vector similarity + Semantic Ranker', right: 'Misses exact SKUs, product codes, and rare identifiers' },
    ];
  }
  if (prov.includes('azure') || id.startsWith('az-') || id === 'ai-103' || id.startsWith('sc-')) {
    return [
      { pair: 'Azure RBAC vs. Azure Policy', left: 'Controls WHO can perform actions on resources', right: 'Controls WHAT configurations/SKUs/regions are allowed' },
      { pair: 'NSG vs. Azure Firewall', left: 'L3/L4 stateful packet filtering on subnets/NICs', right: 'Managed L3–L7 threat-intel firewall with FQDN filtering' },
      { pair: 'Defender for Cloud vs. Sentinel', left: 'CSPM (Secure Score) & workload protection', right: 'Cloud-native SIEM/SOAR for log correlation & playbooks' },
    ];
  }
  if (prov.includes('google') || id.startsWith('gcp-')) {
    return [
      { pair: 'Shared VPC vs. VPC Peering', left: 'Centralized Host Project networking across Service Projects', right: 'Decentralized private IP connectivity between separate VPCs' },
      { pair: 'SLI vs. SLO vs. Error Budget', left: 'SLI = measured metric; SLO = reliability target %', right: 'Error Budget = 100% − SLO (allowed unreliability)' },
      { pair: 'Cloud Run vs. GKE', left: 'Serverless stateless containers with scale-to-zero', right: 'Full Kubernetes orchestration & custom node pools' },
    ];
  }
  if (prov.includes('oracle') || id.startsWith('oci-')) {
    return [
      { pair: 'NAT Gateway vs. Service Gateway', left: 'Outbound-only internet access for private subnets', right: 'Private OCI backbone access to Object Storage/services' },
      { pair: 'Availability Domain vs. Fault Domain', left: 'Isolated data center within an OCI Region', right: 'Anti-affinity hardware group (3 FDs per AD)' },
      { pair: 'On-Demand vs. Dedicated AI Cluster', left: 'Pay-per-token shared inference endpoints', right: 'Isolated GPUs required for T-Few fine-tuning & SLA throughput' },
    ];
  }
  if (prov.includes('pmi') || id === 'pmp' || id === 'pmi-cpmai') {
    return [
      { pair: 'Data Drift vs. Concept Drift', left: 'Input feature distribution shifts over time', right: 'Relationship between inputs and target outcome changes' },
      { pair: 'Risk vs. Issue', left: 'Uncertain future event (manage proactively)', right: 'Event that has already occurred (execute workaround/fix)' },
      { pair: 'Predictive vs. Agile', left: 'Fixed scope, upfront plan, phase-gate delivery', right: 'Iterative value delivery, adaptive backlog, frequent feedback' },
    ];
  }
  if (id === 'sy0-701' || id === 'scs-c02') {
    return [
      { pair: 'OAuth 2.0 vs. OIDC vs. SAML', left: 'OAuth 2.0 = delegated API authorization', right: 'OIDC / SAML = user authentication & SSO identity' },
      { pair: 'SIEM vs. SOAR', left: 'Aggregates & correlates security logs/alerts', right: 'Automates incident response playbooks & containment' },
      { pair: 'Symmetric (AES) vs. Asymmetric (RSA)', left: 'Fast bulk data encryption with a single shared key', right: 'Key exchange & digital signatures with public/private pairs' },
    ];
  }
  return [
    { pair: 'SQS vs. SNS vs. EventBridge', left: 'SQS = pull queue; SNS = pub/sub fan-out', right: 'EventBridge = content-based event routing & SaaS rules' },
    { pair: 'Security Group vs. NACL', left: 'Stateful instance-level firewall (Allow rules only)', right: 'Stateless subnet-level firewall (Allow + explicit Deny)' },
    { pair: 'SCP vs. IAM Policy', left: 'Organization guardrail (sets max permissions, never grants)', right: 'Grants actual permissions to principals inside an account' },
  ];
}

function renderBoldText(text) {
  if (typeof text !== 'string') return text;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={idx} className="font-semibold text-stone-950 dark:text-white">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

export default function StudyGuidesTab({
  catalog,
  onSelectCert,
  initialDeckId = null,
  initialViewMode = 'deck',
  initialNonce = 0,
}) {
  const [studyDecks] = useState(GUIDES_INDEX);
  const [selectedId, setSelectedId] = useState(
    initialDeckId && GUIDES_INDEX.some((d) => d.id === initialDeckId) ? initialDeckId : GUIDES_INDEX[0].id
  );
  const [loadedDecks, setLoadedDecks] = useState({});
  const [isLoadingDeck, setIsLoadingDeck] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [viewMode, setViewMode] = useState(initialViewMode || 'deck');
  const [revealedTrapIds, setRevealedTrapIds] = useState(() => new Set());
  const [planDays, setPlanDays] = useState(7);
  const [copiedBadge, setCopiedBadge] = useState(false);
  const [completedPlanSteps, setCompletedPlanSteps] = useState(() => {
    try {
      const saved = localStorage.getItem('certprep_study_plan_steps');
      return new Set(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set();
    }
  });
  const [domainFilter, setDomainFilter] = useState('All');
  const [shuffledIds, setShuffledIds] = useState(null);
  const [recapsMap, setRecapsMap] = useState({});

  useEffect(() => {
    let cancelled = false;
    fetchLiveManifest('data/recaps.json', (fresh) => {
      if (!cancelled && fresh && typeof fresh === 'object') setRecapsMap(fresh);
    }).then((initial) => {
      if (!cancelled && initial && typeof initial === 'object') setRecapsMap(initial);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    if (loadedDecks[selectedId]) {
      setIsLoadingDeck(false);
      return;
    }
    let cancelled = false;
    setIsLoadingDeck(true);
    loadGuideBySlug(selectedId).then((deck) => {
      if (!cancelled && deck) {
        setLoadedDecks((prev) => ({ ...prev, [selectedId]: deck }));
        setIsLoadingDeck(false);
      } else if (!cancelled) {
        setIsLoadingDeck(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [selectedId, loadedDecks]);

  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'unreviewed'
  const [reviewedIds, setReviewedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('certprep_reviewed_topics');
      return new Set(saved ? JSON.parse(saved) : []);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    if (!initialNonce) return;
    if (initialDeckId && studyDecks.some((d) => d.id === initialDeckId)) {
      setSelectedId(initialDeckId);
      setDomainFilter('All');
      setShuffledIds(null);
      setSlideIndex(0);
      setIsFlipped(false);
    }
    if (initialViewMode) {
      setViewMode(initialViewMode);
    }
  }, [initialNonce, initialDeckId, initialViewMode, studyDecks]);

  useEffect(() => {
    try {
      localStorage.setItem('certprep_reviewed_topics', JSON.stringify(Array.from(reviewedIds)));
    } catch {
      // Ignore storage errors
    }
  }, [reviewedIds]);

  const activeDeckMeta = studyDecks.find((d) => d.id === selectedId) || studyDecks[0];
  const activeDeck = loadedDecks[selectedId] || { ...activeDeckMeta, topics: [] };
  const deckDomains = Array.from(new Set(activeDeck.topics.map((t) => t.domain)));

  const baseTopics = shuffledIds
    ? shuffledIds.map((id) => activeDeck.topics.find((t) => t.id === id)).filter(Boolean)
    : activeDeck.topics;

  const visibleTopics = baseTopics.filter((t) => {
    if (domainFilter !== 'All' && t.domain !== domainFilter) return false;
    if (filterMode === 'unreviewed' && reviewedIds.has(t.id)) return false;
    return true;
  });

  const safeIndex =
    visibleTopics.length > 0 ? Math.min(slideIndex, visibleTopics.length - 1) : 0;
  const currentTopic = visibleTopics[safeIndex] || null;

  const handleSelectDeck = (deckId) => {
    setSelectedId(deckId);
    setDomainFilter('All');
    setShuffledIds(null);
    setSlideIndex(0);
    setIsFlipped(false);
  };

  const handleShuffleDeck = () => {
    const ids = activeDeck.topics.map((t) => t.id);
    for (let i = ids.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledIds(ids);
    setSlideIndex(0);
    setIsFlipped(false);
  };

  const toggleReviewed = (topicId) => {
    setReviewedIds((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  };

  // Keyboard shortcuts for Slide Deck mode (Left/Right arrows, Space to flip, M to master)
  useEffect(() => {
    if (viewMode !== 'deck' || !currentTopic) return;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.metaKey || e.ctrlKey) {
        return;
      }
      if (e.key === 'ArrowRight') {
        if (safeIndex < visibleTopics.length - 1) {
          e.preventDefault();
          setSlideIndex((i) => i + 1);
          setIsFlipped(false);
        }
      } else if (e.key === 'ArrowLeft') {
        if (safeIndex > 0) {
          e.preventDefault();
          setSlideIndex((i) => i - 1);
          setIsFlipped(false);
        }
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleReviewed(currentTopic.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, currentTopic, safeIndex, visibleTopics.length]);

  if (!activeDeck || !Array.isArray(activeDeck.topics) || activeDeck.topics.length === 0) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-slate-500">
        Loading {activeDeckMeta?.code || ''} study guide...
      </div>
    );
  }

  const reviewedCount = activeDeck.topics.filter((t) => reviewedIds.has(t.id)).length;
  const deckPct = Math.round((reviewedCount / activeDeck.topics.length) * 100);

  const handleOpenCert = (certId) => {
    const match = catalog.find((c) => c.id === certId);
    if (match && onSelectCert) {
      onSelectCert(match);
    }
  };

  return (
    <div className="space-y-5 w-full max-w-full min-w-0">
      {/* Top Studio Header Bar */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-2xl p-5 sm:p-6 shadow-sm border border-emerald-800 flex flex-wrap items-center justify-between gap-4 w-full max-w-full min-w-0">
        <div className="space-y-1 min-w-0 max-w-full">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <BookOpenCheck className="w-4 h-4 shrink-0" />
            <span>Interactive Study Postcards & Slide Decks</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white break-words whitespace-normal">
            {activeDeck.title} ({activeDeck.code})
          </h2>
          <p className="text-xs text-emerald-100/90">
            Master {activeDeck.topics.length} domain-mapped concepts—flip any postcard to test yourself with an exam quick-check or scan the 1-Min Cheat Sheet before your exam.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* View Mode Switcher: Slide Deck vs. Postcard Grid vs. 1-Min Cheat Sheet */}
          <div className="flex flex-wrap gap-1 w-full sm:w-auto bg-emerald-950/70 border border-emerald-700 p-1 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('deck')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'deck'
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Slide Deck</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-emerald-950 shadow-xs'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Postcards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('recap')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'recap'
                  ? 'bg-amber-300 text-emerald-950 font-bold shadow-xs'
                  : 'text-amber-200 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>1-Min Cheat Sheet</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('traps')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'traps'
                  ? 'bg-rose-400 text-emerald-950 font-bold shadow-xs'
                  : 'text-rose-200 hover:text-white'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Traps &amp; Tricks</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('plan')}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'plan'
                  ? 'bg-sky-300 text-emerald-950 font-bold shadow-xs'
                  : 'text-sky-200 hover:text-white'
              }`}
            >
              <ListChecks className="w-3.5 h-3.5" />
              <span>Study Plan</span>
            </button>
          </div>
          <span className="hidden xl:inline-flex items-center gap-1 text-[11px] font-mono bg-emerald-950/60 text-emerald-200 border border-emerald-700/80 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            Blueprint Verified 2026
          </span>

          <button
            onClick={() => handleOpenCert(activeDeck.id)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-300 hover:bg-amber-200 text-emerald-950 text-xs font-extrabold transition shadow-xs cursor-pointer"
          >
            Practice {activeDeck.code} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Certification Deck Selector Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {studyDecks.map((deck) => {
          const deckTopics = deck.topics || loadedDecks[deck.id]?.topics || [];
          const doneCount = deckTopics.filter((t) => reviewedIds.has(t.id)).length;
          const isSelected = deck.id === activeDeck.id;
          return (
            <button
              key={deck.id}
              onClick={() => handleSelectDeck(deck.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono border whitespace-nowrap transition flex items-center gap-2 cursor-pointer ${
                isSelected
                  ? 'bg-emerald-900 text-white border-emerald-900 dark:bg-emerald-500 dark:text-emerald-950 dark:border-emerald-400 font-bold shadow-xs'
                  : 'bg-white dark:bg-[#0B1F17] text-emerald-950 dark:text-emerald-100 border-stone-300/80 dark:border-emerald-800 hover:border-emerald-500'
              }`}
            >
              <span>{deck.code}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isSelected
                    ? 'bg-emerald-700 text-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-950'
                    : 'bg-stone-100 dark:bg-emerald-950 text-stone-600 dark:text-emerald-300'
                }`}
              >
                {doneCount}/{deck.topicCount || deckTopics.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Full-Width 12-Column Interactive Studio */}
      <div className="grid lg:grid-cols-12 gap-6 items-start w-full max-w-full min-w-0">
        {/* Left Sidebar: Slide Navigator & Progress (3 cols) */}
        <aside className="lg:col-span-3 min-w-0 w-full max-w-full bg-white dark:bg-[#0B1F17] border border-stone-300/80 dark:border-emerald-800/80 rounded-2xl shadow-xs">
          <div className="bg-emerald-900 text-white px-4 py-3 flex items-center justify-between rounded-t-2xl">
            <span className="text-xs font-bold uppercase tracking-wider">
              Deck Topics ({activeDeck.topics.length})
            </span>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleShuffleDeck}
                title="Shuffle deck order"
                className="text-[11px] text-emerald-200 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" /> Shuffle
              </button>
              {reviewedCount > 0 && (
                <button
                  onClick={() => {
                    setReviewedIds((prev) => {
                      const next = new Set(prev);
                      activeDeck.topics.forEach((t) => next.delete(t.id));
                      return next;
                    });
                  }}
                  className="text-[11px] text-amber-300 hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              )}
            </div>
          </div>

          <div className="p-3.5 border-b border-stone-200/80 dark:border-emerald-900 bg-stone-50 dark:bg-[#081711] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-700 dark:text-emerald-100">Mastered</span>
              <span className="font-bold text-emerald-800 dark:text-emerald-300">
                {reviewedCount} / {activeDeck.topics.length} ({deckPct}%)
              </span>
            </div>
            <div className="w-full bg-stone-200 dark:bg-emerald-950 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-600 dark:bg-emerald-400 h-full rounded-full transition-all"
                style={{ width: `${deckPct}%` }}
              />
            </div>

            {deckDomains.length > 1 && (
              <select
                value={domainFilter}
                onChange={(e) => {
                  setDomainFilter(e.target.value);
                  setSlideIndex(0);
                  setIsFlipped(false);
                }}
                aria-label="Filter postcards by domain"
                className="w-full bg-white dark:bg-[#0B1F17] border border-stone-200 dark:border-emerald-800 rounded-lg px-2 py-1.5 text-[11px] font-medium text-stone-700 dark:text-emerald-100"
              >
                <option value="All">All Domains ({activeDeck.topics.length})</option>
                {deckDomains.map((dom) => (
                  <option key={dom} value={dom}>
                    {dom}
                  </option>
                ))}
              </select>
            )}

            <div className="grid grid-cols-2 gap-1 pt-0.5">
              <button
                onClick={() => {
                  setFilterMode('all');
                  setSlideIndex(0);
                  setIsFlipped(false);
                }}
                className={`py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  filterMode === 'all'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white dark:bg-[#0B1F17] border border-stone-200 dark:border-emerald-800 text-stone-600 dark:text-emerald-200'
                }`}
              >
                All ({activeDeck.topics.length})
              </button>
              <button
                onClick={() => {
                  setFilterMode('unreviewed');
                  setSlideIndex(0);
                  setIsFlipped(false);
                }}
                className={`py-1 rounded-lg text-[11px] font-semibold transition cursor-pointer ${
                  filterMode === 'unreviewed'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white dark:bg-[#0B1F17] border border-stone-200 dark:border-emerald-800 text-stone-600 dark:text-emerald-200'
                }`}
              >
                To Review ({activeDeck.topics.length - reviewedCount})
              </button>
            </div>
          </div>

          {/* Clickable Slide Index List */}
          <div className="p-2.5 max-h-[460px] overflow-y-auto space-y-1">
            {visibleTopics.length === 0 ? (
              <p className="text-xs text-stone-500 dark:text-emerald-200/70 text-center py-6">
                No matching cards. Switch to &quot;All&quot; or clear domain filter.
              </p>
            ) : (
              visibleTopics.map((topic, idx) => {
                const isActive = viewMode === 'deck' && idx === safeIndex;
                const isDone = reviewedIds.has(topic.id);
                return (
                  <button
                    key={topic.id}
                    onClick={() => {
                      setViewMode('deck');
                      setSlideIndex(idx);
                      setIsFlipped(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center gap-2.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-50 dark:bg-emerald-900/60 border border-emerald-400 dark:border-emerald-500 text-emerald-950 dark:text-white font-bold'
                        : 'hover:bg-stone-100 dark:hover:bg-emerald-950/60 text-stone-700 dark:text-emerald-100/80'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md text-[10px] font-bold flex items-center justify-center shrink-0 ${
                        isDone
                          ? 'bg-emerald-700 text-white'
                          : isActive
                          ? 'bg-emerald-900 text-white'
                          : 'bg-stone-200 dark:bg-emerald-950 text-stone-700 dark:text-emerald-300'
                      }`}
                    >
                      {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                    </span>
                    <span className="truncate">{topic.title}</span>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {/* Right Main Stage: Interactive Postcard / Slide Stage or Full Grid or 1-Min Cheat Sheet (9 cols) */}
        <div className="lg:col-span-9 min-w-0 w-full max-w-full">
          {viewMode === 'recap' ? (
            (() => {
              const recap = recapsMap[activeDeck.id];
              if (!recap) {
                return (
                  <div className="bg-white dark:bg-[#0B1F17] border border-stone-300/80 dark:border-emerald-800 rounded-2xl p-8 text-center text-xs text-stone-600 dark:text-emerald-200">
                    1-Minute Cheat Sheet for {activeDeck.code} is loading...
                  </div>
                );
              }
              return (
                <div className="bg-white dark:bg-[#0B1F17] border-2 border-stone-300/90 dark:border-emerald-800 rounded-2xl shadow-md w-full max-w-full min-w-0">
                  <div className="bg-emerald-950 text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 rounded-t-2xl">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-300 shrink-0" />
                      <h3 className="text-sm sm:text-base font-extrabold">
                        60-Second Exam-Day Cheat Sheet — {recap.code}
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="no-print ml-3 px-2.5 py-1 rounded-lg border border-emerald-700 text-[11px] font-bold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-900 cursor-pointer"
                        >
                          Print / Save as PDF
                        </button>
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono bg-emerald-900 text-amber-300 border border-emerald-700 px-2.5 py-0.5 rounded-full">
                        Rapid Pre-Exam Scan
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6 space-y-6 w-full max-w-full min-w-0">
                    {/* Exam Snapshot & Pacing Strip */}
                    {recap.examSnapshot && (
                      <div className="grid sm:grid-cols-4 gap-3 bg-stone-50 dark:bg-[#081711] border border-stone-200/90 dark:border-emerald-800/80 rounded-xl p-3.5 text-xs min-w-0 w-full max-w-full break-words whitespace-normal">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-emerald-300/75 block">
                            Format
                          </span>
                          <strong className="text-stone-900 dark:text-white">
                            {recap.examSnapshot.questions} Qs • {recap.examSnapshot.durationMinutes} mins
                          </strong>
                        </div>
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-emerald-300/75 block">
                            Pass Mark
                          </span>
                          <strong className="text-emerald-800 dark:text-emerald-300">
                            {recap.examSnapshot.passMark}
                          </strong>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-emerald-300/75 block">
                            Exam Pacing Rule
                          </span>
                          <span className="font-medium text-stone-800 dark:text-emerald-100">
                            {recap.examSnapshot.pacingTip}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* 3-Column 60-Second Sprint */}
                    <div className="grid md:grid-cols-3 gap-4 min-w-0 w-full max-w-full">
                      <div className="bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4 space-y-2.5 min-w-0 w-full max-w-full break-words whitespace-normal">
                        <span className="inline-block text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-emerald-800 text-white">
                          0–20 Sec • Core Mechanics
                        </span>
                        <ul className="space-y-2 text-xs text-stone-800 dark:text-emerald-100 leading-relaxed">
                          {(recap.seconds0to20 || []).map((item, i) => (
                            <li key={i} className="flex items-start gap-2 min-w-0">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 dark:bg-emerald-400 shrink-0 mt-1.5" />
                              <span className="min-w-0 break-words whitespace-normal">{renderBoldText(item)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/70 rounded-xl p-4 space-y-2.5 min-w-0 w-full max-w-full break-words whitespace-normal">
                        <span className="inline-block text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-rose-700 text-white">
                          20–40 Sec • Exam Traps
                        </span>
                        <ul className="space-y-2 text-xs text-stone-800 dark:text-rose-100 leading-relaxed">
                          {(recap.seconds20to40 || []).map((item, i) => (
                            <li key={i} className="flex items-start gap-2 min-w-0">
                              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 dark:bg-rose-400 shrink-0 mt-1.5" />
                              <span className="min-w-0 break-words whitespace-normal">{renderBoldText(item)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 rounded-xl p-4 space-y-2.5 min-w-0 w-full max-w-full break-words whitespace-normal">
                        <span className="inline-block text-[11px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-amber-600 text-white">
                          40–60 Sec • Rapid Rules
                        </span>
                        <ul className="space-y-2 text-xs text-stone-800 dark:text-amber-100 leading-relaxed">
                          {(recap.seconds40to60 || []).map((item, i) => (
                            <li key={i} className="flex items-start gap-2 min-w-0">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 dark:bg-amber-400 shrink-0 mt-1.5" />
                              <span className="min-w-0 break-words whitespace-normal">{renderBoldText(item)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Key Numbers & Thresholds to Memorize */}
                    {Array.isArray(recap.numbersToMemorize) && recap.numbersToMemorize.length > 0 && (
                      <div className="space-y-2.5">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-stone-700 dark:text-emerald-200 flex items-center gap-1.5">
                          <Hash className="w-3.5 h-3.5 text-emerald-700 dark:text-amber-300" />
                          <span>Numbers, Limits &amp; Rules to Memorize Before Exam Start</span>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                          {recap.numbersToMemorize.map((item, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-stone-50 dark:bg-[#081711] border border-stone-200/90 dark:border-emerald-800/80 space-y-1"
                            >
                              <div className="text-sm font-mono font-extrabold text-emerald-800 dark:text-amber-300">
                                {item.value}
                              </div>
                              <p className="text-[11px] text-stone-600 dark:text-emerald-100/80 leading-snug">
                                {item.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Exam Decision Matrix */}
                    {Array.isArray(recap.decisionMatrix) && recap.decisionMatrix.length > 0 && (
                      <div className="border border-stone-200 dark:border-emerald-800 rounded-xl min-w-0 w-full max-w-full">
                        <div className="bg-stone-100 dark:bg-emerald-950 px-4 py-2.5 border-b border-stone-200 dark:border-emerald-800 text-xs font-extrabold uppercase tracking-wider text-stone-700 dark:text-emerald-200 rounded-t-xl break-words whitespace-normal">
                          Exam Decision Matrix (If You See X → Pick Y)
                        </div>
                        <div className="divide-y divide-stone-200 dark:divide-emerald-900">
                          {recap.decisionMatrix.map((row, idx) => (
                            <div key={idx} className="grid sm:grid-cols-12 gap-2 px-4 py-3 text-xs min-w-0">
                              <div className="sm:col-span-6 font-medium text-stone-700 dark:text-emerald-100/90 min-w-0 break-words whitespace-normal">
                                {row.scenario}
                              </div>
                              <div className="sm:col-span-6 font-bold text-emerald-900 dark:text-emerald-300 flex items-start gap-1.5 min-w-0 break-words whitespace-normal">
                                <span className="text-emerald-600 dark:text-emerald-400 shrink-0">→</span>
                                <span className="min-w-0 break-words whitespace-normal">{row.choice}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Final Pre-Exam Checklist + CTAs */}
                    {/* X vs Y Quick Term Comparisons */}
                    {(() => {
                      const pairs = getTermComparisons(activeDeck.id, activeDeck.provider);
                      return (
                        <div className="rounded-xl border border-stone-200 dark:border-emerald-800 min-w-0 w-full max-w-full">
                          <div className="bg-emerald-950 text-amber-300 px-4 py-2 text-[11px] font-mono font-bold uppercase tracking-wider rounded-t-xl break-words whitespace-normal">
                            X vs Y • Quick Term Comparisons
                          </div>
                          <div className="w-full max-w-full overflow-x-auto -mx-1 px-1 overscroll-x-contain">
                            <table className="min-w-[560px] w-full text-left text-xs">
                              <thead className="bg-stone-50 dark:bg-emerald-900/50 text-stone-700 dark:text-emerald-200 border-b border-stone-200 dark:border-emerald-800">
                                <tr>
                                  <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">Comparison</th>
                                  <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">First Term</th>
                                  <th className="break-words whitespace-normal px-3 py-2.5 align-top font-bold">Second Term</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-stone-200 dark:divide-emerald-800/60">
                                {pairs.map((row, idx) => (
                                  <tr key={idx} className="bg-white dark:bg-[#0B1F17]">
                                    <td className="break-words whitespace-normal px-3 py-2.5 align-top font-bold text-emerald-900 dark:text-amber-300">{row.pair}</td>
                                    <td className="break-words whitespace-normal px-3 py-2.5 align-top text-stone-700 dark:text-emerald-100">{row.left}</td>
                                    <td className="break-words whitespace-normal px-3 py-2.5 align-top text-stone-700 dark:text-emerald-100">{row.right}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    })()}

                    {Array.isArray(recap.preExamChecklist) && recap.preExamChecklist.length > 0 && (
                      <div className="rounded-xl bg-emerald-50/75 dark:bg-emerald-950/60 border border-emerald-200/90 dark:border-emerald-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-2">
                          <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 dark:text-amber-300 flex items-center gap-1.5">
                            <ListChecks className="w-4 h-4" />
                            <span>Final 30-Second Pre-Exam Sanity Check</span>
                          </div>
                          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-stone-800 dark:text-emerald-100/90">
                            {recap.preExamChecklist.map((chk, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                                <span>{chk}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setViewMode('deck')}
                            className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#0B1F17] border border-emerald-300 dark:border-emerald-700 text-xs font-bold text-emerald-900 dark:text-emerald-100 hover:bg-emerald-50 transition cursor-pointer"
                          >
                            Drill {activeDeck.topics.length} Slides
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenCert(activeDeck.id)}
                            className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer"
                          >
                            Start {activeDeck.code} Exam <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()
          ) : visibleTopics.length === 0 ? (
            <div className="bg-white dark:bg-[#0B1F17] border border-stone-300/80 dark:border-emerald-800/80 rounded-2xl p-10 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
              <h3 className="font-bold text-base text-stone-900 dark:text-white">
                All {activeDeck.code} Concept Postcards Mastered!
              </h3>
              <p className="text-xs text-stone-600 dark:text-emerald-100/80 max-w-md mx-auto">
                You have marked every topic in this deck as mastered. Jump into the 1-Min Cheat Sheet or take a timed practice drill.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                <button
                  onClick={() => {
                    setFilterMode('all');
                    setDomainFilter('All');
                  }}
                  className="px-4 py-2 rounded-xl border border-stone-300 dark:border-emerald-700 text-xs font-semibold text-stone-700 dark:text-emerald-100 hover:bg-stone-50 dark:hover:bg-emerald-900/50 cursor-pointer"
                >
                  Show All Cards
                </button>
                <button
                  onClick={() => setViewMode('recap')}
                  className="px-4 py-2 rounded-xl bg-amber-300 text-emerald-950 text-xs font-bold hover:bg-amber-200 cursor-pointer"
                >
                  Open 1-Min Cheat Sheet
                </button>
                <button
                  onClick={() => handleOpenCert(activeDeck.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 cursor-pointer"
                >
                  Start {activeDeck.code} Practice
                </button>
              </div>
            </div>
          ) : viewMode === 'traps' ? (
            <div className="bg-white dark:bg-[#0B1F17] border-2 border-stone-300/90 dark:border-emerald-800 rounded-2xl shadow-md min-w-0 w-full max-w-full">
              <div className="bg-emerald-950 text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 rounded-t-2xl">
                <div className="flex items-center gap-2 min-w-0">
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  <h3 className="text-sm sm:text-base font-extrabold break-words whitespace-normal">
                    Exam Traps &amp; Decision Tricks — {activeDeck.code}
                  </h3>
                </div>
                <span className="text-[11px] font-mono bg-emerald-900 text-rose-200 border border-emerald-700 px-2.5 py-0.5 rounded-full">
                  {visibleTopics.length} High-Yield Traps
                </span>
              </div>

              <div className="p-4 sm:p-6 space-y-4 min-w-0 w-full max-w-full">
                {visibleTopics.map((topic) => {
                  const isRevealed = revealedTrapIds.has(topic.id);
                  return (
                    <div
                      key={topic.id}
                      className="rounded-xl border border-stone-200 dark:border-emerald-800/80 bg-stone-50/70 dark:bg-[#081711] p-4 space-y-3 min-w-0 w-full max-w-full break-words whitespace-normal"
                    >
                      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/70 text-emerald-900 dark:text-emerald-200 break-words whitespace-normal max-w-full">
                          {topic.domain}
                        </span>
                        <h4 className="text-sm font-bold text-stone-900 dark:text-white w-full sm:w-auto sm:flex-1 min-w-0 break-words whitespace-normal">
                          {topic.title}
                        </h4>
                      </div>

                      <div className="grid md:grid-cols-2 gap-3 text-xs">
                        {topic.commonTrap && (
                          <div className="rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 p-3 text-rose-950 dark:text-rose-100">
                            <span className="font-bold block mb-1 text-rose-700 dark:text-rose-300">
                              Common Exam Trap
                            </span>
                            {topic.commonTrap}
                          </div>
                        )}
                        {topic.examTip && (
                          <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 p-3 text-amber-950 dark:text-amber-100">
                            <span className="font-bold block mb-1 text-amber-800 dark:text-amber-300">
                              Decision Rule / Trick
                            </span>
                            {topic.examTip}
                          </div>
                        )}
                      </div>

                      {topic.commonTrap && topic.examTip && (
                        <div className="rounded-lg bg-white dark:bg-[#0B1F17] border border-stone-200 dark:border-emerald-800/70 p-3">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 dark:text-emerald-300/75 block mb-2">
                            Visual Decision Flow
                          </span>
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 text-[11px]">
                            <div className="flex-1 rounded-md bg-stone-100 dark:bg-emerald-950/70 border border-stone-200 dark:border-emerald-800 px-2.5 py-1.5 text-stone-800 dark:text-emerald-100">
                              <strong className="block text-[10px] text-stone-500 dark:text-emerald-300">1. Spot Trigger</strong>
                              {topic.title}
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 self-center rotate-90 sm:rotate-0" />
                            <div className="flex-1 rounded-md bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 px-2.5 py-1.5 text-amber-950 dark:text-amber-100">
                              <strong className="block text-[10px] text-amber-700 dark:text-amber-300">2. Apply Rule</strong>
                              {topic.examTip}
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-rose-500 shrink-0 self-center rotate-90 sm:rotate-0" />
                            <div className="flex-1 rounded-md bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 px-2.5 py-1.5 text-rose-950 dark:text-rose-100">
                              <strong className="block text-[10px] text-rose-700 dark:text-rose-300">3. Reject Trap</strong>
                              {topic.commonTrap}
                            </div>
                          </div>
                        </div>
                      )}

                      {topic.quickCheck && (
                        <div className="pt-1">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-700 dark:text-emerald-100">
                            <span>
                              <strong className="text-emerald-800 dark:text-emerald-300">Quick Check:</strong>{' '}
                              {topic.quickCheck.question}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setRevealedTrapIds((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(topic.id)) next.delete(topic.id);
                                  else next.add(topic.id);
                                  return next;
                                });
                              }}
                              className="px-2.5 py-1 rounded-lg border border-emerald-700/60 text-[11px] font-semibold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/50 cursor-pointer shrink-0"
                            >
                              {isRevealed ? 'Hide Answer' : 'Reveal Answer'}
                            </button>
                          </div>
                          {isRevealed && (
                            <div className="mt-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-2 text-xs font-medium text-emerald-900 dark:text-emerald-100">
                              {topic.quickCheck.answer}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : viewMode === 'plan' ? (
            (() => {
              const domains = deckDomains.length > 0 ? deckDomains : ['Core Concepts'];
              const schedule = Array.from({ length: planDays }, (_, idx) => {
                const dayNum = idx + 1;
                const isLastDay = dayNum === planDays;
                const isMockDay = !isLastDay && (dayNum % (planDays === 7 ? 3 : planDays === 14 ? 4 : 5) === 0);
                const domain = domains[idx % domains.length];
                const stepKey = `${activeDeck.id}-${planDays}-day-${dayNum}`;

                let title = `Master ${domain}`;
                let task = 'Review Slide Deck + complete Traps & Tricks quick-checks for this domain.';
                let actionLabel = 'Open Traps';
                let actionMode = 'traps';

                if (isLastDay) {
                  title = 'Final 24-Hour Cram & Full Timed Mock';
                  task = 'Scan the 1-Min Cheat Sheet, then complete a full timed simulation without notes.';
                  actionLabel = '1-Min Cheat Sheet';
                  actionMode = 'recap';
                } else if (isMockDay) {
                  title = `Checkpoint Mock & Mistake Recap`;
                  task = `Take a 30-question timed drill on ${activeDeck.code} and review every wrong-option rationale.`;
                  actionLabel = `Practice ${activeDeck.code}`;
                  actionMode = 'practice';
                }

                return { dayNum, title, task, domain, stepKey, actionLabel, actionMode };
              });

              const doneCount = schedule.filter((s) => completedPlanSteps.has(s.stepKey)).length;
              const pct = Math.round((doneCount / schedule.length) * 100);
              const deckTopicCount = activeDeck.topics.length || 1;
              const deckMasteredCount = activeDeck.topics.filter((t) => reviewedIds.has(t.id)).length;
              const masteryPct = Math.round((deckMasteredCount / deckTopicCount) * 100);
              const readinessPct = Math.round(masteryPct * 0.5 + pct * 0.5);
              const readinessLabel =
                readinessPct >= 80
                  ? 'Exam Ready'
                  : readinessPct >= 50
                  ? 'Almost Ready'
                  : 'Building Foundation';

              return (
                <div className="bg-white dark:bg-[#0B1F17] border-2 border-stone-300/90 dark:border-emerald-800 rounded-2xl shadow-md min-w-0 w-full max-w-full">
                  <div className="bg-emerald-950 text-white px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 rounded-t-2xl">
                    <div className="flex items-center gap-2 min-w-0">
                      <ListChecks className="w-4 h-4 text-sky-300 shrink-0" />
                      <h3 className="text-sm sm:text-base font-extrabold break-words whitespace-normal">
                        {planDays}-Day Study Plan — {activeDeck.code}
                      </h3>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => downloadStudyPlanIcs(activeDeck, schedule)}
                        className="px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 text-[11px] font-bold cursor-pointer"
                      >
                        Add to Calendar (.ics)
                      </button>
                      {[7, 14, 30].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setPlanDays(d)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                            planDays === d
                              ? 'bg-sky-300 text-emerald-950'
                              : 'bg-emerald-900 text-emerald-100 hover:bg-emerald-800'
                          }`}
                        >
                          {d} Days
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-3 bg-stone-50 dark:bg-[#081711] border border-stone-200 dark:border-emerald-800/80 rounded-xl p-3.5 text-xs">
                      <div className="space-y-1.5">
                        <span className="text-stone-500 dark:text-emerald-300/75 block text-[10px] font-mono uppercase">
                          Exam Readiness Estimator
                        </span>
                        <div className="flex items-center gap-2">
                          <strong className="text-stone-900 dark:text-white text-base">
                            {readinessPct}%
                          </strong>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              readinessPct >= 80
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
                                : readinessPct >= 50
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/70 dark:text-amber-200'
                                : 'bg-stone-200 text-stone-700 dark:bg-emerald-950 dark:text-emerald-300'
                            }`}
                          >
                            {readinessLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-stone-600 dark:text-emerald-200/80">
                          {deckMasteredCount}/{deckTopicCount} topics mastered • {doneCount}/{schedule.length} plan days done
                        </p>
                      </div>
                      <div className="flex flex-col justify-between gap-2">
                        <div className="w-full h-2 rounded-full bg-stone-200 dark:bg-emerald-950 overflow-hidden mt-1">
                          <div
                            className="h-full bg-emerald-600 dark:bg-sky-400 transition-all"
                            style={{ width: `${readinessPct}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const text = `I'm ${readinessPct}% ready for ${activeDeck.code} (${activeDeck.title}) on AI Mock Certs (aimockcerts.com) — 100% free practice, traps & cheat sheets!`;
                              if (navigator.clipboard?.writeText) {
                                navigator.clipboard.writeText(text).catch(() => {});
                              }
                              setCopiedBadge(true);
                              setTimeout(() => setCopiedBadge(false), 2500);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-white text-[11px] font-semibold cursor-pointer transition"
                          >
                            {copiedBadge ? 'Copied Shareable Badge!' : 'Copy Shareable Readiness Badge'}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {schedule.map((item) => {
                        const isDone = completedPlanSteps.has(item.stepKey);
                        return (
                          <div
                            key={item.stepKey}
                            className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-xl border p-3.5 transition ${
                              isDone
                                ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700'
                                : 'bg-white dark:bg-[#081711] border-stone-200 dark:border-emerald-800/80'
                            }`}
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setCompletedPlanSteps((prev) => {
                                    const next = new Set(prev);
                                    if (next.has(item.stepKey)) next.delete(item.stepKey);
                                    else next.add(item.stepKey);
                                    try {
                                      localStorage.setItem(
                                        'certprep_study_plan_steps',
                                        JSON.stringify(Array.from(next))
                                      );
                                    } catch {
                                      // Ignore storage errors
                                    }
                                    return next;
                                  });
                                }}
                                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition ${
                                  isDone
                                    ? 'bg-emerald-600 border-emerald-600 text-white'
                                    : 'border-stone-300 dark:border-emerald-700 hover:border-emerald-500'
                                }`}
                                aria-label={`Mark Day ${item.dayNum} complete`}
                              >
                                {isDone && <Check className="w-3.5 h-3.5" />}
                              </button>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-stone-100 dark:bg-emerald-900 text-stone-700 dark:text-emerald-200">
                                    Day {item.dayNum}
                                  </span>
                                  <h4
                                    className={`text-xs sm:text-sm font-bold ${
                                      isDone
                                        ? 'line-through text-stone-500 dark:text-emerald-400/70'
                                        : 'text-stone-900 dark:text-white'
                                    }`}
                                  >
                                    {item.title}
                                  </h4>
                                </div>
                                <p className="text-xs text-stone-600 dark:text-emerald-200/80 mt-1">
                                  {item.task}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                if (item.actionMode === 'practice') {
                                  handleOpenCert(activeDeck.id);
                                } else {
                                  setDomainFilter(item.domain);
                                  setViewMode(item.actionMode);
                                }
                              }}
                              className="px-3 py-1.5 rounded-lg border border-emerald-700/50 text-[11px] font-semibold text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/50 cursor-pointer shrink-0"
                            >
                              {item.actionLabel}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()
          ) : viewMode === 'deck' && currentTopic ? (
            <div className="space-y-4">
              {/* Interactive Postcard / Slide Canvas */}
              <article className="bg-white dark:bg-[#0B1F17] border-2 border-stone-300/90 dark:border-emerald-800 rounded-2xl shadow-md min-w-0 w-full max-w-full">
                {/* Postcard Top Header Band */}
                <div className="bg-emerald-950 text-white px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-2 rounded-t-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-emerald-800 text-amber-300 border border-emerald-700 shrink-0">
                      SLIDE {String(safeIndex + 1).padStart(2, '0')} /{' '}
                      {String(visibleTopics.length).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-semibold text-emerald-200 min-w-0 break-words whitespace-normal">
                      {currentTopic.domain}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleReviewed(currentTopic.id)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                        reviewedIds.has(currentTopic.id)
                          ? 'bg-emerald-500 text-emerald-950'
                          : 'bg-emerald-900 text-emerald-100 border border-emerald-700 hover:bg-emerald-800'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>
                        {reviewedIds.has(currentTopic.id) ? 'Mastered' : 'Mark Mastered (M)'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsFlipped((f) => !f)}
                      className="px-3 py-1 rounded-lg bg-amber-300 hover:bg-amber-200 text-emerald-950 text-xs font-extrabold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <FlipHorizontal className="w-3.5 h-3.5" />
                      <span>{isFlipped ? 'Front: Concept' : 'Flip: Quick Check'}</span>
                    </button>
                  </div>
                </div>

                {/* Postcard Body: Front (Concept Slide) vs. Back (Active Recall Check) */}
                {!isFlipped ? (
                  <div className="p-6 sm:p-8 space-y-5 min-h-[340px] flex flex-col justify-between">
                    <div className="space-y-5">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-white tracking-tight">
                        {currentTopic.title}
                      </h3>

                      {/* Definition Callout */}
                      <div className="bg-emerald-50/80 dark:bg-emerald-950/70 border-l-4 border-emerald-700 dark:border-emerald-400 rounded-r-xl p-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300 block mb-1">
                          Core Definition
                        </span>
                        <p className="text-sm text-stone-900 dark:text-emerald-50 leading-relaxed font-medium">
                          {currentTopic.definition}
                        </p>
                      </div>

                      {/* Key Characteristics */}
                      <div className="space-y-2.5">
                        <span className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-emerald-300/80 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" /> Key Exam Characteristics
                        </span>
                        <ul className="grid sm:grid-cols-1 gap-2.5">
                          {currentTopic.characteristics.map((point, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 bg-stone-50 dark:bg-[#081711] border border-stone-200/90 dark:border-emerald-900 rounded-xl p-3 text-xs sm:text-sm text-stone-800 dark:text-emerald-100 leading-relaxed"
                            >
                              <span className="w-5 h-5 rounded-full bg-emerald-800 text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Exam Decision Rule + Common Distractor Trap */}
                    <div className="space-y-2.5 pt-1">
                      <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/60 rounded-xl p-3.5 flex items-start gap-2.5 text-xs">
                        <Lightbulb className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
                        <div className="text-amber-950 dark:text-amber-100 leading-relaxed">
                          <strong>Exam Decision Rule:</strong> {currentTopic.examTip}
                        </div>
                      </div>

                      {currentTopic.commonTrap && (
                        <div className="bg-rose-50/80 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800/70 rounded-xl p-3.5 flex items-start gap-2.5 text-xs">
                          <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                          <div className="text-rose-950 dark:text-rose-100 leading-relaxed">
                            <strong>Watch Out (Common Trap):</strong> {currentTopic.commonTrap}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="p-6 sm:p-8 min-h-[340px] bg-stone-50 dark:bg-[#081711] flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-200/80 text-amber-950">
                        <HelpCircle className="w-3.5 h-3.5" /> Postcard Back • Active Recall Check
                      </span>

                      <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white leading-snug">
                        {currentTopic.quickCheck.question}
                      </h3>

                      <div className="bg-white dark:bg-[#0B1F17] border-2 border-emerald-600 dark:border-emerald-500 rounded-2xl p-5 shadow-xs space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" /> Verified Exam Answer
                        </span>
                        <p className="text-sm sm:text-base font-semibold text-stone-900 dark:text-emerald-50 leading-relaxed">
                          {currentTopic.quickCheck.answer}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-stone-200 dark:border-emerald-900 text-xs text-stone-500 dark:text-emerald-200/70">
                      <span>Press Spacebar anytime to flip between concept and answer</span>
                      <button
                        type="button"
                        onClick={() => setIsFlipped(false)}
                        className="font-bold text-emerald-800 dark:text-emerald-300 hover:underline cursor-pointer"
                      >
                        ← Back to Concept Front
                      </button>
                    </div>
                  </div>
                )}

                {/* Slide Navigation Footer */}
                <div className="bg-stone-100 dark:bg-[#071510] border-t border-stone-200 dark:border-emerald-900 px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    disabled={safeIndex === 0}
                    onClick={() => {
                      setSlideIndex((i) => i - 1);
                      setIsFlipped(false);
                    }}
                    className="px-4 py-2 rounded-xl bg-white dark:bg-[#0B1F17] border border-stone-300 dark:border-emerald-800 text-xs font-bold text-stone-800 dark:text-emerald-100 hover:bg-stone-50 dark:hover:bg-emerald-950 disabled:opacity-40 flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous Slide
                  </button>

                  {/* Visual Slide Dots */}
                  <div className="flex items-center gap-1.5 flex-wrap justify-center">
                    {visibleTopics.map((t, idx) => (
                      <button
                        key={t.id}
                        onClick={() => {
                          setSlideIndex(idx);
                          setIsFlipped(false);
                        }}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === safeIndex
                            ? 'w-7 bg-emerald-800 dark:bg-emerald-400'
                            : reviewedIds.has(t.id)
                            ? 'w-2.5 bg-emerald-500'
                            : 'w-2.5 bg-stone-300 dark:bg-emerald-900 hover:bg-stone-400'
                        }`}
                      />
                    ))}
                  </div>

                  {safeIndex < visibleTopics.length - 1 ? (
                    <button
                      onClick={() => {
                        setSlideIndex((i) => i + 1);
                        setIsFlipped(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      Next Slide <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setViewMode('recap')}
                        className="px-3.5 py-2 rounded-xl bg-amber-300 hover:bg-amber-200 text-emerald-950 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5" /> 1-Min Cheat Sheet
                      </button>
                      <button
                        onClick={() => handleOpenCert(activeDeck.id)}
                        className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                      >
                        Take {activeDeck.code} Quiz <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            </div>
          ) : (
            /* All Postcards 2-Column Grid View */
            <div className="grid md:grid-cols-2 gap-4">
              {visibleTopics.map((topic, idx) => {
                const isDone = reviewedIds.has(topic.id);
                return (
                  <div
                    key={topic.id}
                    className="bg-white dark:bg-[#0B1F17] border border-stone-300/80 dark:border-emerald-800/80 rounded-2xl shadow-xs flex flex-col justify-between min-w-0 w-full max-w-full"
                  >
                    <div className="min-w-0 w-full max-w-full">
                      <div className="bg-emerald-900 text-white px-4 py-2.5 flex items-start justify-between gap-2 rounded-t-2xl min-w-0">
                        <span className="text-[11px] font-mono font-bold text-amber-300 min-w-0 break-words whitespace-normal">
                          #{idx + 1} • {topic.domain}
                        </span>
                        <button
                          onClick={() => toggleReviewed(topic.id)}
                          className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer shrink-0 ${
                            isDone
                              ? 'bg-emerald-500 text-emerald-950'
                              : 'bg-emerald-800 text-emerald-100 hover:bg-emerald-700'
                          }`}
                        >
                          {isDone ? 'Mastered' : 'Mark Mastered'}
                        </button>
                      </div>

                      <div className="p-4 space-y-3 min-w-0 w-full max-w-full break-words whitespace-normal">
                        <h3 className="font-bold text-sm text-stone-900 dark:text-white break-words whitespace-normal">{topic.title}</h3>
                        <p className="text-xs text-stone-700 dark:text-emerald-100 bg-emerald-50/70 dark:bg-emerald-950/60 border-l-2 border-emerald-700 dark:border-emerald-400 pl-3 py-1.5 rounded-r leading-relaxed break-words whitespace-normal">
                          {topic.definition}
                        </p>
                        <ul className="space-y-1.5 text-xs text-stone-700 dark:text-emerald-100/90">
                          {topic.characteristics.map((pt, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-700 dark:bg-emerald-400 shrink-0 mt-1.5" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="bg-amber-50/80 dark:bg-amber-950/35 border-t border-amber-200/80 dark:border-amber-800/50 px-4 py-2.5 space-y-1.5 text-[11px]">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-amber-950 dark:text-amber-100 leading-relaxed">
                          <strong>Rule:</strong> {topic.examTip}
                        </span>
                        <button
                          onClick={() => {
                            setViewMode('deck');
                            setSlideIndex(idx);
                            setIsFlipped(true);
                          }}
                          className="shrink-0 font-bold text-emerald-800 dark:text-emerald-300 hover:underline pt-0.5 cursor-pointer"
                        >
                          Quick Check →
                        </button>
                      </div>
                      {topic.commonTrap && (
                        <div className="text-rose-800 dark:text-rose-200 leading-relaxed pt-1 border-t border-amber-200/60 dark:border-amber-800/40">
                          <strong>Trap:</strong> {topic.commonTrap}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

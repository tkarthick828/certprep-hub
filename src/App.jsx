import QuizErrorBoundary from './QuizErrorBoundary';
import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  BookOpen, Clock, Award, CheckCircle2, XCircle,
  ChevronRight, ChevronLeft, ChevronDown, Flag, Hash, Layers,
  ArrowLeft, RotateCcw, AlertCircle, Grid,
  Bookmark, Target, Sparkles, LogIn, LogOut,
  BookOpenCheck, CheckSquare, User, Search,
  ShieldCheck, ExternalLink, Flame, Calendar,
  Share2, Check, Keyboard, Scale, PlayCircle,
  Compass, Sun, Moon, Globe2, MessageSquareQuote, FilePlus2, Menu, X, Terminal
} from 'lucide-react';
import { supabase } from './supabaseClient';
import { useLivePresence } from './useLivePresence';
import CreatorSubmitModal from './CreatorSubmitModal';
const PuzzlesHub = lazy(() => import('./PuzzlesHub'));
import CertFinderModal from './CertFinderModal';
import ReadinessCardActions from './ReadinessCardCanvas';
import BookmarkPrompt from './BookmarkPrompt';
import ExamNotesBox from './ExamNotesBox';
import { recordMistake, recordVaultCorrect } from './utils/mistakeVault.js';
import { getOfficialDocLink } from './utils/vendorDocs.js';
import { getDailyPuzzleNumber } from './data/dailyPuzzles';
import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { fetchLiveManifest, fetchLiveQuestionBank } from './dataClient';
import FeedbackWidget from './FeedbackWidget';
import AuthGate from './AuthGate';
const ForumTab = lazy(() => import('./ForumTab'));
const StudyGuidesTab = lazy(() => import('./StudyGuidesTab'));
const CheatSheetsHub = lazy(() => import('./components/CheatSheetsHub'));
const LabsHub = lazy(() => import('./components/LabsHub'));
const EcosystemHome = lazy(() => import('./components/EcosystemHome'));
const CompareTab = lazy(() => import('./CompareTab'));
import ProfileTab from './ProfileTab';
const TestimonialsTab = lazy(() => import('./TestimonialsTab'));
import AddTestimonialBox from './AddTestimonialBox';
import PreMockModal from './PreMockModal';
import RequestCertModal from './RequestCertModal';
import FooterPolicies from './FooterPolicies';
import HomeFaqStrip from './components/HomeFaqStrip';
import ReadmeBadgeWidget from './components/ReadmeBadgeWidget';
import CalibrationPulse from './components/CalibrationPulse';
import GlobalLearnersGlobe from './GlobalLearnersGlobe';
import { useStudyProgress, getQuestionKey } from './useStudyProgress';

const VENDOR_MENUS = [
  {
    key: 'All',
    label: 'All Certs',
    shortDesc: 'Full 19-exam Cloud, AI, Salesforce, Databricks & Security catalog',
    activePill: 'bg-emerald-800 text-white border-emerald-700 shadow-xs',
    dotColor: 'bg-emerald-500',
  },
  {
    key: 'Anthropic',
    label: 'Claude Certs',
    shortDesc: 'All 5 Claude Certified Associate (CCAO-F), Developer (CCDV-F/P) & Architect (CCAR-F/P) tracks',
    activePill: 'bg-orange-600 text-white border-orange-600 shadow-xs',
    dotColor: 'bg-orange-500',
  },
  {
    key: 'Salesforce',
    label: 'Salesforce Certs',
    shortDesc: 'Admin (SF-ADMIN), App Builder (SF-APP), PD1 (SF-PD1), Sales/Service/Data Cloud & Agentforce (SF-AGENT)',
    activePill: 'bg-cyan-600 text-white border-cyan-600 shadow-xs',
    dotColor: 'bg-cyan-500',
  },
  {
    key: 'AWS',
    label: 'AWS Certs',
    shortDesc: 'Cloud Practitioner (CLF-C02), GenAI Dev Pro (AIP-C01), SAP-C02, DOP-C02, SCS-C02, SAA-C03, DVA-C03 & AIF-C01',
    activePill: 'bg-amber-600 text-white border-amber-600 shadow-xs',
    dotColor: 'bg-amber-500',
  },
  {
    key: 'Microsoft Azure',
    label: 'Azure Certs',
    shortDesc: 'Azure Solutions Architect (AZ-305), Security (AZ-500), AI-103, DevOps (AZ-400), AZ-104 & AZ-900',
    activePill: 'bg-indigo-600 text-white border-indigo-600 shadow-xs',
    dotColor: 'bg-indigo-500',
  },
  {
    key: 'Databricks',
    label: 'Databricks Certs',
    shortDesc: 'Databricks Generative AI Engineer Associate (DB-GENAI) RAG, MLflow & Unity Catalog',
    activePill: 'bg-red-600 text-white border-red-600 shadow-xs',
    dotColor: 'bg-red-500',
  },
  {
    key: 'Google Cloud',
    label: 'Google Certs',
    shortDesc: 'Professional Cloud Architect (GCP-PCA), Generative AI Leader (GCP-GAL), DevOps (GCP-DEVOPS) & ACE',
    activePill: 'bg-sky-600 text-white border-sky-600 shadow-xs',
    dotColor: 'bg-sky-500',
  },
  {
    key: 'GitHub',
    label: 'GitHub Certs',
    shortDesc: 'GitHub Copilot (GH-300) prompt engineering, custom instructions & governance',
    activePill: 'bg-slate-800 text-white border-slate-700 shadow-xs',
  },
  {
    key: 'Oracle',
    label: 'Oracle Certs',
    shortDesc: 'OCI Generative AI Professional (OCI-GENAI) & OCI Foundations Associate (OCI-FOUND)',
    activePill: 'bg-rose-600 text-white border-rose-600 shadow-xs',
    dotColor: 'bg-rose-500',
  },
  {
    key: 'PMI',
    label: 'PMI Certs',
    shortDesc: 'Project Management Professional (PMP) & Managing AI (PMI-CPMAI) project leadership & governance',
    activePill: 'bg-purple-600 text-white border-purple-600 shadow-xs',
    dotColor: 'bg-purple-500',
    dotColor: 'bg-slate-600',
  },
  {
    key: 'CompTIA',
    label: 'Security Certs',
    shortDesc: 'CompTIA Security+ (SY0-701) Zero Trust, incident response & cryptography',
    activePill: 'bg-rose-600 text-white border-rose-600 shadow-xs',
    dotColor: 'bg-rose-500',
  },
];

function getVendorCardTheme(provider) {
  switch (provider) {
    case 'Anthropic':
      return {
        topBar: 'from-orange-600 via-amber-500 to-orange-600',
        headerBg: 'bg-orange-50/80 border-orange-100',
        badge: 'bg-orange-600 text-white',
        hashtag: 'text-orange-900/80',
        hoverBorder: 'hover:border-orange-500',
      };
    case 'Salesforce':
      return {
        topBar: 'from-cyan-500 via-sky-500 to-cyan-600',
        headerBg: 'bg-cyan-50/80 border-cyan-100',
        badge: 'bg-cyan-600 text-white',
        hashtag: 'text-cyan-950/75',
        hoverBorder: 'hover:border-cyan-500',
      };
    case 'Databricks':
      return {
        topBar: 'from-red-600 via-orange-600 to-red-600',
        headerBg: 'bg-red-50/80 border-red-100',
        badge: 'bg-red-600 text-white',
        hashtag: 'text-red-950/75',
        hoverBorder: 'hover:border-red-500',
      };
    case 'AWS':
    case 'Amazon Web Services':
      return {
        topBar: 'from-slate-800 via-amber-500 to-slate-900',
        headerBg: 'bg-amber-50/70 border-amber-200/80',
        badge: 'bg-slate-900 text-amber-300',
        hashtag: 'text-slate-700',
        hoverBorder: 'hover:border-amber-500',
      };
    case 'Google Cloud':
      return {
        topBar: 'from-sky-500 via-blue-600 to-sky-600',
        headerBg: 'bg-sky-50/80 border-sky-100',
        badge: 'bg-sky-600 text-white',
        hashtag: 'text-sky-950/75',
        hoverBorder: 'hover:border-sky-500',
      };
    case 'Microsoft Azure':
      return {
        topBar: 'from-indigo-500 via-blue-600 to-indigo-600',
        headerBg: 'bg-indigo-50/80 border-indigo-100',
        badge: 'bg-indigo-600 text-white',
        hashtag: 'text-indigo-950/75',
        hoverBorder: 'hover:border-indigo-500',
      };
    case 'GitHub':
      return {
        topBar: 'from-slate-700 via-slate-800 to-slate-900',
        headerBg: 'bg-slate-100/80 border-slate-200',
        badge: 'bg-slate-800 text-white',
        hashtag: 'text-slate-700',
        hoverBorder: 'hover:border-slate-500',
      };
    case 'CompTIA':
      return {
        topBar: 'from-rose-500 via-red-600 to-rose-600',
        headerBg: 'bg-rose-50/80 border-rose-100',
        badge: 'bg-rose-600 text-white',
        hashtag: 'text-rose-950/75',
        hoverBorder: 'hover:border-rose-500',
      };
    default:
      return {
        topBar: 'from-emerald-700 via-emerald-600 to-teal-600',
        headerBg: 'bg-emerald-50/75 border-emerald-100/90',
        badge: 'bg-emerald-800 text-white',
        hashtag: 'text-emerald-900/70',
        hoverBorder: 'hover:border-emerald-600',
      };
  }
}

function CertPrepWorkspace({ user, requireAuth, signOut }) {
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname;
      if (p.startsWith('/guides')) return 'guides';
      if (p.startsWith('/cheatsheets')) return 'cheatsheets';
      if (p.startsWith('/labs')) return 'labs';
      if (p.startsWith('/compare')) return 'compare';
    }
    return 'certs';
  }); // 'certs' | 'guides' | 'compare' | 'testimonials' | 'forum' | 'profile' | 'cheatsheets' | 'labs'
  const [catalog, setCatalog] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCert, setSelectedCert] = useState(null);
  const [creatorModalOpen, setCreatorModalOpen] = useState(false);
  const [certFinderOpen, setCertFinderOpen] = useState(false);
  const [showPuzzlesPage, setShowPuzzlesPage] = useState(() =>
    typeof window !== 'undefined' && window.location.pathname.startsWith('/puzzles')
  );

  useEffect(() => {
    if (showPuzzlesPage && (activeTab !== 'certs' || selectedCert)) {
      setShowPuzzlesPage(false);
      if (typeof window !== 'undefined' && window.location.pathname.startsWith('/puzzles')) {
        window.history.replaceState({}, '', activeTab === 'certs' ? '/' : `/${activeTab}`);
      }
    }
  }, [activeTab, selectedCert, showPuzzlesPage]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
      const cleanPath = window.location.hash.slice(1);
      window.history.replaceState({}, '', cleanPath);
      if (cleanPath.startsWith('/guides')) setActiveTab('guides');
      else if (cleanPath.startsWith('/cheatsheets')) setActiveTab('cheatsheets');
      else if (cleanPath.startsWith('/labs')) setActiveTab('labs');
      else if (cleanPath.startsWith('/compare')) setActiveTab('compare');
      else if (cleanPath.startsWith('/puzzles')) setShowPuzzlesPage(true);
    }
  }, []);

  useEffect(() => {
    const onHashOrPop = () => {
      if (window.location.hash && window.location.pathname.startsWith('/puzzles')) {
        window.history.replaceState({}, '', '/' + window.location.hash);
        setShowPuzzlesPage(false);
      } else if (!window.location.pathname.startsWith('/puzzles')) {
        setShowPuzzlesPage(false);
      }
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);
  const puzzleNumber = getDailyPuzzleNumber();
  const { totalLive, certLiveCounts } = useLivePresence(selectedCert?.id);
  const [allQuestions, setAllQuestions] = useState([]);
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [practiceFilter, setPracticeFilter] = useState('All'); // 'All' | 'WEAK' | 'MISSED' | 'BOOKMARKED' | domainName
  const [practiceCount, setPracticeCount] = useState('10'); // '10' | '20' | '30' | '50' | 'ALL'
  const [loadingQs, setLoadingQs] = useState(false);

  // Header "Pick Cert" Dropdown, Mobile Menu, Study Guide Deep-Link, Modals & Theme State
  const [pickCertOpen, setPickCertOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const [preMockOpen, setPreMockOpen] = useState(false);
  const [requestCertOpen, setRequestCertOpen] = useState(false);
  const [requestCertSeed, setRequestCertSeed] = useState('');
  const [studyGuideTarget, setStudyGuideTarget] = useState({ deckId: null, viewMode: 'deck', nonce: 0 });
  const [selectedEcosystem, setSelectedEcosystem] = useState(() => {
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/ecosystems/')) {
      return window.location.pathname.replace(/^\/ecosystems\//, '').replace(/\/$/, '') || null;
    }
    return null;
  });

  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname;
      if (p.startsWith('/exams/')) {
        const slug = p.replace(/^\/exams\//, '').replace(/\/$/, '');
        const found = catalog.find((c) => c.id === slug);
        if (found) setSelectedCert(found);
        setSelectedEcosystem(null);
        setActiveTab('certs');
      } else {
        setSelectedCert(null);
        setMode(null);
        if (p.startsWith('/ecosystems/')) {
          setSelectedEcosystem(p.replace(/^\/ecosystems\//, '').replace(/\/$/, '') || null);
          setActiveTab('certs');
        } else {
          setSelectedEcosystem(null);
          if (p.startsWith('/cheatsheets')) setActiveTab('cheatsheets');
          else if (p.startsWith('/labs')) setActiveTab('labs');
          else if (p.startsWith('/guides')) setActiveTab('guides');
          else if (p.startsWith('/compare')) setActiveTab('compare');
          else setActiveTab('certs');
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [catalog]);
  const [darkSurface, setDarkSurface] = useState(() => {
    try {
      return localStorage.getItem('certprep_surface_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const pickCertRef = useRef(null);
  const searchBoxRef = useRef(null);
  const catalogSectionRef = useRef(null);

  const scrollToCatalog = () => {
    setTimeout(() => {
      const el = catalogSectionRef.current || document.getElementById('catalog-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkSurface);
    try {
      localStorage.setItem('certprep_surface_theme', darkSurface ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkSurface]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (pickCertRef.current && !pickCertRef.current.contains(e.target)) {
        setPickCertOpen(false);
      }
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchDropdownOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setPickCertOpen(false);
        setSearchDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Goal Editor State (Logged-in readiness radar)
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalCertId, setGoalCertId] = useState('ccdv-f');
  const [goalDate, setGoalDate] = useState('');
  const [goalDaily, setGoalDaily] = useState('15');

  // Quiz Session State
  const [mode, setMode] = useState(null); // null | 'practice' | 'exam' | 'report'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});
  const [flagged, setFlagged] = useState({});
  const [eliminatedOpts, setEliminatedOpts] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [confirmFinish, setConfirmFinish] = useState(false);
  const [copiedScore, setCopiedScore] = useState(false);
  const [isReviewingReport, setIsReviewingReport] = useState(false);
  const [reviewBaseQuestions, setReviewBaseQuestions] = useState(null);
  const [quizFontSize, setQuizFontSize] = useState(() => {
    try {
      const saved = localStorage.getItem('certprep_quiz_font_size');
      return saved === 'sm' || saved === 'lg' ? saved : 'md';
    } catch {
      return 'md';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('certprep_quiz_font_size', quizFontSize);
    } catch {}
  }, [quizFontSize]);

  const latestAnswersRef = useRef({});
  latestAnswersRef.current = answers;

  const {
    recordAnswer,
    toggleBookmark,
    getExamStats,
    getDailyMetrics,
    setStudyGoal,
    resetExamProgress,
  } = useStudyProgress(user, supabase);

  const dailyMetrics = user ? getDailyMetrics() : null;

  useEffect(() => {
    if (dailyMetrics?.goal) {
      setGoalCertId(dailyMetrics.goal.certId || 'ccdv-f');
      setGoalDate(dailyMetrics.goal.examDate || '');
      setGoalDaily(String(dailyMetrics.goal.dailyTarget || 15));
    }
  }, [dailyMetrics?.goal?.certId, dailyMetrics?.goal?.examDate, dailyMetrics?.goal?.dailyTarget]);

  // Clear active user-scoped quiz/goal state and leave My Profile on sign-out
  useEffect(() => {
    if (!user) {
      setEditingGoal(false);
      setAnswers({});
      setRevealed({});
      setFlagged({});
      setSessionQuestions([]);
      if (activeTab === 'profile') {
        setActiveTab('certs');
      }
    }
  }, [user, activeTab]);

  useEffect(() => {
    let cancelled = false;
    fetchLiveManifest('data/catalog.json', (fresh) => {
      if (!cancelled && Array.isArray(fresh) && fresh.length > 0) {
        setCatalog(fresh);
      }
    })
      .then((initial) => {
        if (!cancelled && Array.isArray(initial) && initial.length > 0) {
          setCatalog(initial);
        }
      })
      .catch((err) => console.error('Failed to load catalog:', err));
    return () => {
      cancelled = true;
    };
  }, []);

  // Deep-link support for /?cert=<id> and /?premock=1 from SEO landing pages
  useEffect(() => {
    if (catalog.length === 0) return;
    const params = new URLSearchParams(window.location.search);
    const certParam = params.get('cert');
    if (certParam) {
      const matched = catalog.find((c) => c.id === certParam);
      if (matched) openBlueprint(matched);
    } else if (params.get('premock') === '1') {
      setPreMockOpen(true);
    }
  }, [catalog]);

  // Browser Back/Forward History API sync (#/certs/<id>/<mode> & #/<tab>)
  const isPopStateRef = useRef(false);

  useEffect(() => {
    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      return;
    }
    if (showPuzzlesPage) return;
    if (activeTab === 'labs' && window.location.pathname.startsWith('/labs/')) return;
    let nextPath = '/';
    if (activeTab === 'certs' && selectedCert) {
      nextPath = mode ? `/certs/${selectedCert.id}/${mode}` : `/certs/${selectedCert.id}`;
    } else if (activeTab && activeTab !== 'certs') {
      nextPath = `/${activeTab}`;
    }
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(
        { activeTab, certId: selectedCert?.id || null, mode: mode || null },
        '',
        nextPath
      );
    }
  }, [activeTab, selectedCert, mode]);

  const [certAttempts, setCertAttempts] = useState({});
  useEffect(() => {
    if (!supabase) return;
    supabase.from('cert_stats').select('cert_id, attempts').then(({ data }) => {
      if (Array.isArray(data)) {
        const m = {};
        data.forEach((r) => { m[r.cert_id] = Number(r.attempts) || 0; });
        setCertAttempts(m);
      }
    }).catch(() => {});
  }, []);
  const bumpCertAttempt = async (id) => {
    if (!id) return;
    setCertAttempts((p) => ({ ...p, [id]: (p[id] || 0) + 1 }));
    if (!supabase) return;
    try { await supabase.rpc('increment_cert_attempts', { p_cert_id: id }); } catch {}
  };
  const isQuizActive = mode === 'practice' || mode === 'exam';

  const confirmLeaveActiveQuiz = () => {
    if (!isQuizActive) return true;
    return window.confirm(
      'You have an active quiz in progress. Leave now and discard your current session?'
    );
  };

  const androidBackHandlerRef = useRef(null);
  androidBackHandlerRef.current = () => {
    if (requestCertOpen) {
      setRequestCertOpen(false);
      return;
    }
    if (preMockOpen) {
      setPreMockOpen(false);
      return;
    }
    if (pickCertOpen) {
      setPickCertOpen(false);
      return;
    }
    if (confirmFinish) {
      setConfirmFinish(false);
      return;
    }
    if (showGrid) {
      setShowGrid(false);
      return;
    }
    if (selectedCert && mode) {
      if (confirmLeaveActiveQuiz()) {
        setMode(null);
      }
      return;
    }
    if (selectedCert) {
      setSelectedCert(null);
      return;
    }
    if (activeTab !== 'certs') {
      setActiveTab('certs');
      return;
    }
    CapApp.exitApp();
  };

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;
    let cancelled = false;
    let handle = null;

    CapApp.addListener('backButton', () => {
      androidBackHandlerRef.current?.();
    }).then((listener) => {
      if (cancelled) {
        listener.remove();
      } else {
        handle = listener;
      }
    });

    return () => {
      cancelled = true;
      handle?.remove();
    };
  }, []);

  useEffect(() => {
    if (!isQuizActive) return undefined;
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isQuizActive]);

  useEffect(() => {
    const handlePopState = () => {
      if ((mode === 'practice' || mode === 'exam') && !window.confirm('You have an active quiz in progress. Leave now and discard your current session?')) {
        window.history.pushState(null, '', window.location.href);
        return;
      }
      isPopStateRef.current = true;
      const rawHash = (window.location.hash || '#/').replace(/^#\/?/, '');
      const parts = rawHash.split('/').filter(Boolean);

      if (parts.length === 0) {
        setActiveTab('certs');
        setSelectedCert(null);
        setMode(null);
        setConfirmFinish(false);
        return;
      }

      if (parts[0] === 'certs') {
        const certId = parts[1];
        const nextMode = parts[2] || null;
        if (!certId) {
          setActiveTab('certs');
          setSelectedCert(null);
          setMode(null);
          return;
        }
        const matched = catalog.find((c) => c.id === certId);
        if (matched && selectedCert?.id !== matched.id) {
          openBlueprint(matched);
        } else {
          setActiveTab('certs');
          setMode(nextMode);
          setConfirmFinish(false);
        }
        return;
      }

      const validTabs = ['guides', 'compare', 'testimonials', 'forum', 'profile'];
      if (validTabs.includes(parts[0])) {
        setActiveTab(parts[0]);
        setSelectedCert(null);
        setMode(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [catalog, selectedCert]);

  const completeSessionAndSave = (qs, ansMap, cert) => {
    if (!cert) return;
    qs.forEach((q, idx) => {
      if (ansMap[q.id] !== undefined) {
        const isRight = (q?.correctAnswers || []).includes(ansMap[q.id]);
        recordAnswer(cert.id, q, isRight, idx);
      }
    });
    setConfirmFinish(false);
    setCopiedScore(false);
    setIsReviewingReport(false);
    setReviewBaseQuestions(null);
    setMode('report');
  };

  useEffect(() => {
    if (mode !== 'exam' || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          completeSessionAndSave(sessionQuestions, latestAnswersRef.current, selectedCert);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, sessionQuestions, selectedCert]);

  const handleSelectOption = (q, optId) => {
    if (mode === 'practice' && revealed[q.id]) return;
    setAnswers((prev) => ({ ...prev, [q.id]: optId }));
    if (mode === 'practice') {
      setRevealed((prev) => ({ ...prev, [q.id]: true }));
      const isRight = (q?.correctAnswers || []).includes(optId);
      recordAnswer(selectedCert.id, q, isRight, currentIndex);
      if (isRight) recordVaultCorrect(selectedCert.id, q.id);
      else recordMistake(selectedCert.id, q);
    }
  };

  // Desktop Keyboard Shortcuts during active Practice / Timed Exam
  useEffect(() => {
    if ((mode !== 'practice' && mode !== 'exam') || confirmFinish) return;
    const activeQ = sessionQuestions[currentIndex];
    if (!activeQ || !selectedCert) return;

    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      const optionMap = { a: 0, '1': 0, b: 1, '2': 1, c: 2, '3': 2, d: 3, '4': 3 };

      if (key in optionMap) {
        const optIdx = optionMap[key];
        const opt = activeQ.options?.[optIdx];
        if (opt) {
          e.preventDefault();
          const optId = opt && typeof opt === 'object' && opt.id ? String(opt.id) : String.fromCharCode(65 + optIdx);
          handleSelectOption(activeQ, optId);
        }
      } else if (e.key === 'ArrowRight') {
        if (currentIndex < sessionQuestions.length - 1) {
          e.preventDefault();
          setCurrentIndex((i) => i + 1);
        }
      } else if (e.key === 'Enter' && mode === 'practice' && revealed[activeQ.id]) {
        e.preventDefault();
        if (currentIndex < sessionQuestions.length - 1) {
          setCurrentIndex((i) => i + 1);
        } else if (!isReviewingReport) {
          completeSessionAndSave(sessionQuestions, answers, selectedCert);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentIndex > 0) {
          e.preventDefault();
          setCurrentIndex((i) => i - 1);
        }
      } else if (key === 's') {
        e.preventDefault();
        toggleBookmark(selectedCert.id, activeQ, currentIndex);
      } else if (key === 'f') {
        e.preventDefault();
        setFlagged((p) => ({ ...p, [activeQ.id]: !p[activeQ.id] }));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, confirmFinish, sessionQuestions, currentIndex, selectedCert, revealed]);

  const openBlueprint = async (cert) => {
    setPickCertOpen(false);
    setActiveTab('certs');
    setSelectedCert(cert);
    if (typeof window !== 'undefined' && window.location.pathname !== `/exams/${cert.id}/`) {
      window.history.pushState({}, '', `/exams/${cert.id}/`);
    }
    setMode(null);
    setPracticeFilter('All');
    setConfirmFinish(false);
    setLoadingQs(true);
    try {
      const data = await fetchLiveQuestionBank(cert.id);
      setAllQuestions(data.questions || []);
    } catch {
      setAllQuestions([]);
    } finally {
      setLoadingQs(false);
    }
  };

  // Unbiased Fisher-Yates shuffle
  const shuffleArray = (items) => {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  // Stratified domain sampling so Timed Exam matches exact official examQuestionCount
  const buildExamSet = (bank, cert) => {
    if (bank.length <= cert.examQuestionCount) {
      return shuffleArray(bank);
    }

    const picked = [];
    const usedIds = new Set();

    cert.domains.forEach((dom) => {
      const targetForDomain = Math.round((dom.weight / 100) * cert.examQuestionCount);
      const pool = shuffleArray(bank.filter((q) => q.domain === dom.name));

      for (const q of pool.slice(0, targetForDomain)) {
        picked.push(q);
        usedIds.add(q.id);
      }
    });

    if (picked.length < cert.examQuestionCount) {
      const remaining = shuffleArray(bank.filter((q) => !usedIds.has(q.id)));
      picked.push(...remaining.slice(0, cert.examQuestionCount - picked.length));
    }

    return shuffleArray(picked.slice(0, cert.examQuestionCount));
  };

  const getFilteredPool = (filterKey, stats) => {
    if (filterKey === 'All') return allQuestions;
    if (filterKey === 'WEAK') {
      const weakSet = new Set(stats.weakDomains);
      return allQuestions.filter((q) => weakSet.has(q.domain));
    }
    if (filterKey === 'MISSED') {
      const missedSet = new Set(stats.missedIds);
      return allQuestions.filter((q, idx) => missedSet.has(getQuestionKey(q, idx)));
    }
    if (filterKey === 'BOOKMARKED') {
      const bookmarkedSet = new Set(stats.bookmarkedIds);
      return allQuestions.filter((q, idx) => bookmarkedSet.has(getQuestionKey(q, idx)));
    }
    return allQuestions.filter((q) => q.domain === filterKey);
  };

  const launchSession = (chosenMode, overrideFilter = null) => {
    const isObjFilter = overrideFilter && typeof overrideFilter === 'object';
    const activeFilter = isObjFilter ? overrideFilter.domain : (overrideFilter ?? practiceFilter);
    if (overrideFilter && !isObjFilter) setPracticeFilter(overrideFilter);

    setAnswers({});
    setRevealed({});
    setFlagged({});
    setEliminatedOpts({});
    setCurrentIndex(0);
    setShowGrid(false);
    setConfirmFinish(false);
    setCopiedScore(false);
    setIsReviewingReport(false);
    setReviewBaseQuestions(null);

    if (chosenMode === 'exam') {
      const examSet = buildExamSet(allQuestions, selectedCert);
      setSessionQuestions(examSet);
      const ratio = examSet.length / selectedCert.examQuestionCount;
      const calcSeconds = Math.max(300, Math.round(selectedCert.durationMinutes * 60 * ratio));
      setSecondsLeft(calcSeconds);
    } else {
      const stats = getExamStats(selectedCert.id, allQuestions);
      const filtered = shuffleArray(getFilteredPool(activeFilter, stats));
      const limit = isObjFilter
        ? overrideFilter.limit || 15
        : practiceCount === 'ALL'
          ? filtered.length
          : Math.min(Number(practiceCount), filtered.length);
      setSessionQuestions(filtered.slice(0, limit));
    }

    if (selectedCert?.id) bumpCertAttempt(selectedCert.id);
    setMode(chosenMode);
  };

  const openStudyGuideForCert = (certId, viewMode = 'deck') => {
    if (!confirmLeaveActiveQuiz()) return;
    setStudyGuideTarget({ deckId: certId || null, viewMode, nonce: Date.now() });
    setSelectedCert(null);
    setMode(null);
    setActiveTab('guides');
  };

  const startSession = (chosenMode, overrideFilter = null) => {
    requireAuth(() => launchSession(chosenMode, overrideFilter));
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSaveGoal = (e) => {
    e.preventDefault();
    setStudyGoal({
      certId: goalCertId,
      examDate: goalDate,
      dailyTarget: Math.max(5, Math.min(100, Number(goalDaily) || 15)),
    });
    setEditingGoal(false);
  };

  const filteredCatalog = catalog.filter((c) => {
    const matchesVendor = selectedVendor === 'All' || c.provider === selectedVendor;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.title.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.provider.toLowerCase().includes(q) ||
      c.hashtag.toLowerCase().includes(q);
    return matchesVendor && matchesSearch;
  });

  const vendorMenus = [
    ...VENDOR_MENUS,
    ...Array.from(new Set(catalog.map((c) => c.provider).filter(Boolean)))
      .filter((p) => !VENDOR_MENUS.some((v) => v.key === p))
      .map((p) => ({
        key: p,
        label: `${p} Certs`,
        shortDesc: `${p} certification preparation tracks and domain scenarios`,
        activePill: 'bg-teal-700 text-white border-teal-700 shadow-xs',
        dotColor: 'bg-teal-500',
      })),
  ];

  const activeVendorMeta =
    vendorMenus.find((v) => v.key === selectedVendor) || vendorMenus[0];

  const TRACK_RADAR_VENDORS = [
    { provider: 'Anthropic', label: 'Claude AI', colorClass: 'text-orange-300', hoverClass: 'hover:border-orange-400' },
    { provider: 'AWS', label: 'AWS Cloud', colorClass: 'text-amber-300', hoverClass: 'hover:border-amber-400' },
    { provider: 'Salesforce', label: 'Salesforce', colorClass: 'text-cyan-300', hoverClass: 'hover:border-cyan-400' },
    { provider: 'Microsoft Azure', label: 'Microsoft Azure', colorClass: 'text-indigo-300', hoverClass: 'hover:border-indigo-400' },
    { provider: 'Databricks', label: 'Databricks', colorClass: 'text-red-300', hoverClass: 'hover:border-red-400' },
    { provider: 'Google Cloud', label: 'Google GCP', colorClass: 'text-sky-300', hoverClass: 'hover:border-sky-400' },
    { provider: 'GitHub', label: 'GitHub Copilot', colorClass: 'text-slate-200', hoverClass: 'hover:border-slate-400' },
    { provider: 'CompTIA', label: 'Security+', colorClass: 'text-rose-300', hoverClass: 'hover:border-rose-400' },
  ];

  const globalVendorStats = (() => {
    const counts = {};
    catalog.forEach((c) => {
      if (c?.provider) counts[c.provider] = (counts[c.provider] || 0) + 1;
    });
    const rows = TRACK_RADAR_VENDORS
      .filter((v) => (counts[v.provider] || 0) > 0)
      .map((v) => ({ ...v, count: counts[v.provider] }));
    Object.keys(counts).forEach((p) => {
      if (!TRACK_RADAR_VENDORS.some((v) => v.provider === p)) {
        rows.push({
          provider: p,
          label: p,
          count: counts[p],
          colorClass: 'text-emerald-300',
          hoverClass: 'hover:border-emerald-400',
        });
      }
    });
    return rows;
  })();

  const searchMatches = searchQuery.trim()
    ? catalog.filter((c) => {
        const q = searchQuery.trim().toLowerCase();
        return (
          c.title.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.provider.toLowerCase().includes(q) ||
          (c.hashtag || '').toLowerCase().includes(q)
        );
      })
    : [];

  // Aggregate Readiness Across All Catalog Exams (used only when logged in)
  const aggregateStats = user
    ? catalog.reduce(
        (acc, cert) => {
          const st = getExamStats(cert.id);
          acc.attempted += st.totalAttempted;
          acc.correct += st.totalCorrect;
          acc.missed += st.missedIds.length;
          acc.bookmarked += st.bookmarkedIds.length;
          return acc;
        },
        { attempted: 0, correct: 0, missed: 0, bookmarked: 0 }
      )
    : { attempted: 0, correct: 0, missed: 0, bookmarked: 0 };

  const overallAccuracy =
    aggregateStats.attempted > 0
      ? Math.round((aggregateStats.correct / aggregateStats.attempted) * 100)
      : 0;

  const computeReport = () => {
    let correct = 0;
    let attempted = 0;
    const domainStats = {};
    selectedCert.domains.forEach((d) => {
      domainStats[d.name] = { total: 0, attempted: 0, correct: 0, weight: d.weight };
    });

    sessionQuestions.forEach((q) => {
      const userChoice = answers[q.id];
      const wasAnswered = userChoice !== undefined;
      const isRight = wasAnswered && (q?.correctAnswers || []).includes(userChoice);
      if (wasAnswered) attempted += 1;
      if (isRight) correct += 1;

      if (!domainStats[q.domain]) {
        domainStats[q.domain] = { total: 0, attempted: 0, correct: 0, weight: 0 };
      }
      domainStats[q.domain].total += 1;
      if (wasAnswered) domainStats[q.domain].attempted += 1;
      if (isRight) domainStats[q.domain].correct += 1;
    });

    const total = sessionQuestions.length;
    const scoreBase = mode === 'practice' && attempted > 0 ? attempted : total;
    const pct = scoreBase ? Math.round((correct / scoreBase) * 100) : 0;

    let scaledEstimate = null;
    let passed = pct >= 70;
    if ((selectedCert?.scoringType || []).includes('100–1000')) {
      scaledEstimate = 100 + Math.round((pct / 100) * 900);
      const passThreshold = (selectedCert?.passMarkDisplay || []).includes('720') ? 720 : 700;
      passed = scaledEstimate >= passThreshold;
    } else if ((selectedCert?.scoringType || []).includes('100–900')) {
      scaledEstimate = 100 + Math.round((pct / 100) * 800);
      passed = scaledEstimate >= 750;
    }

    return { correct, attempted, total, pct, scaledEstimate, passed, domainStats };
  };

  const handleCopyScorecard = async (report) => {
    const denom = report.attempted > 0 ? report.attempted : report.total;
    const summary = [
      `AI Mock Certs — ${selectedCert.title} (${selectedCert.code})`,
      `Status: ${report.passed ? 'BENCHMARK PASSED' : 'PRACTICE IN PROGRESS'}`,
      `Score: ${report.pct}% (${report.correct}/${denom})${
        report.scaledEstimate ? ` • Est. Scaled Score: ${report.scaledEstimate}` : ''
      }`,
      `Practice free at: ${window.location.origin}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedScore(true);
      setTimeout(() => setCopiedScore(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const currentStats = selectedCert
    ? getExamStats(selectedCert.id, allQuestions)
    : null;
  const practicePool =
    selectedCert && currentStats ? getFilteredPool(practiceFilter, currentStats) : [];
  const effectivePracticeCount =
    practiceCount === 'ALL'
      ? practicePool.length
      : Math.min(Number(practiceCount), practicePool.length);

  const displayName =
    user?.user_metadata?.full_name || user?.email?.split('@')[0] || '';
  const completedCerts =
    user && Array.isArray(user.user_metadata?.completed_certs)
      ? user.user_metadata.completed_certs
      : [];
  const targetCertObj = dailyMetrics?.goal?.certId
    ? catalog.find((c) => c.id === dailyMetrics.goal.certId)
    : null;

  // Unified styling for all top navigation menu tabs
  const navTabClass = (tabKey) =>
    `px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer focus:outline-none ${
      activeTab === tabKey
        ? 'bg-emerald-400 text-emerald-950 font-extrabold shadow-xs'
        : 'text-emerald-100/90 hover:bg-emerald-900/90 hover:text-white'
    }`;

  return (
    <div
      className={`min-h-screen font-sans flex flex-col overflow-x-hidden transition-colors duration-200 ${
        darkSurface ? 'bg-[#071510] text-slate-900' : 'bg-[#F4F7F5] text-slate-900'
      }`}
    >
      {/* Architectural Deep Forest Navigation Bar (AMC Monogram + Pick Cert Dropdown + Compact Mobile Drawer) */}
      <header className="sticky top-0 z-30 bg-[#05120D]/95 backdrop-blur-md text-white border-b border-emerald-900/80 px-4 sm:px-6 py-2.5 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          {/* Left: AMC Monogram + Brand + Quick Pick Cert Dropdown (Desktop) */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              onClick={() => {
                if (!confirmLeaveActiveQuiz()) return;
                setSelectedCert(null);
                setMode(null);
                setSelectedVendor('All');
                setActiveTab('certs');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 cursor-pointer shrink-0"
            >
              <div className="bg-emerald-400 text-emerald-950 px-2 py-1 rounded-lg font-mono font-black text-xs tracking-tighter shadow-xs">
                AMC
              </div>
              <span className="font-extrabold text-sm sm:text-base text-white tracking-tight whitespace-nowrap">
                AI Mock Certs
              </span>
            </div>

            {/* Pick Cert Quick-Jump Dropdown (Desktop >= md) */}
            <div ref={pickCertRef} className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setPickCertOpen((o) => !o)}
                className="px-2.5 py-1.5 rounded-lg bg-emerald-950 border border-emerald-800/90 hover:border-emerald-500 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-200 hover:text-white inline-flex items-center gap-1 transition cursor-pointer"
              >
                <span>Pick Cert</span>
                <ChevronDown className="w-3.5 h-3.5 text-emerald-400" />
              </button>

              {pickCertOpen && (
                <div className="absolute left-0 mt-2 w-72 sm:w-80 bg-[#071912] border border-emerald-800 rounded-2xl shadow-2xl p-2 z-50 text-xs">
                  <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-400 border-b border-emerald-900/80 mb-1">
                    Jump Directly to Exam Blueprint
                  </div>
                  <div className="max-h-72 overflow-y-auto space-y-0.5">
                    {catalog.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => openBlueprint(c)}
                        className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-emerald-900/80 flex items-center justify-between gap-2 transition cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-white truncate">{c.title}</p>
                          <p className="text-[10px] text-emerald-300/80">{c.provider}</p>
                        </div>
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-amber-300 border border-emerald-800 shrink-0">
                          {c.code}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Center & Right Navigation */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <nav className="hidden md:flex items-center gap-0.5 bg-emerald-950/90 border border-emerald-900 p-1 rounded-xl text-[11px] xl:text-xs font-medium">
              <button
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('certs');
                  setSelectedCert(null);
                  setMode(null);
                }}
                className={navTabClass('certs')}
              >
                <Award className="w-3.5 h-3.5" />
                <span>Certifications</span>
              </button>

              <button
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('guides');
                  setSelectedCert(null);
                  setMode(null);
                }}
                className={navTabClass('guides')}
              >
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span>Study Guides</span>
              </button>

              <button
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('compare');
                  setSelectedCert(null);
                  setMode(null);
                }}
                className={navTabClass('compare')}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Compare</span>
              </button>

              <button
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('labs');
                  setSelectedCert(null);
                  setMode(null);
                  window.history.pushState({}, '', '/labs/');
                }}
                className={navTabClass('labs')}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>CLI Labs</span>
              </button>

              <button
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('testimonials');
                  setSelectedCert(null);
                  setMode(null);
                }}
                className={navTabClass('testimonials')}
              >
                <MessageSquareQuote className="w-3.5 h-3.5" />
                <span>Testimonials</span>
              </button>

              <button
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('forum');
                  setSelectedCert(null);
                  setMode(null);
                }}
                className={navTabClass('forum')}
              >
                <Hash className="w-3.5 h-3.5" />
                <span>Guidance Forum</span>
              </button>

              {user && (
                <button
                  onClick={() => {
                    if (!confirmLeaveActiveQuiz()) return;
                    setActiveTab('profile');
                    setSelectedCert(null);
                    setMode(null);
                  }}
                  className={navTabClass('profile')}
                >
                  <User className="w-3.5 h-3.5" />
                  <span>My Profile</span>
                  {completedCerts.length > 0 && (
                    <span
                      className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                        activeTab === 'profile'
                          ? 'bg-emerald-950 text-emerald-300'
                          : 'bg-emerald-800 text-emerald-100'
                      }`}
                    >
                      {completedCerts.length}
                    </span>
                  )}
                </button>
              )}
            </nav>

            {/* Dark / Light Forest Canvas Switcher */}
            <button
              type="button"
              onClick={() => setDarkSurface((d) => !d)}
              aria-label="Toggle dark or light canvas"
              title={darkSurface ? 'Switch to Crisp Daylight Canvas' : 'Switch to Midnight Forest Canvas'}
              className="p-1.5 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-200 hover:text-amber-300 hover:border-emerald-600 transition shrink-0 cursor-pointer"
            >
              {darkSurface ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>

            {user ? (
              <div className="flex items-center gap-1.5 sm:gap-2 pl-1.5 sm:pl-2 border-l border-emerald-800 text-xs shrink-0">
                <button
                  onClick={() => {
                    if (!confirmLeaveActiveQuiz()) return;
                    setActiveTab('profile');
                    setSelectedCert(null);
                    setMode(null);
                    setMobileMenuOpen(false);
                  }}
                  className="hidden 2xl:inline font-medium text-emerald-100 hover:text-white max-w-[100px] truncate focus:outline-none"
                  title={displayName}
                >
                  {displayName}
                </button>
                <button
                  onClick={signOut}
                  className="px-2 sm:px-2.5 py-1.5 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-100 hover:bg-emerald-900 hover:text-white flex items-center gap-1 font-medium whitespace-nowrap transition focus:outline-none cursor-pointer"
                  title="Sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => requireAuth()}
                className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition shrink-0 focus:outline-none cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Hamburger Menu Button (< md) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-1.5 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-100 hover:text-white hover:border-emerald-600 transition shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Clean Collapsible Mobile Navigation Drawer (< md) */}
        {mobileMenuOpen && (
          <div
            data-testid="mobile-nav-drawer"
            className="md:hidden max-w-7xl mx-auto mt-2.5 pt-2.5 border-t border-emerald-900/90 space-y-2.5 text-xs"
          >
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('certs');
                  setSelectedCert(null);
                  setMode(null);
                  setMobileMenuOpen(false);
                }}
                className={navTabClass('certs')}
              >
                <Award className="w-3.5 h-3.5 shrink-0" />
                <span>Tracks</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('guides');
                  setSelectedCert(null);
                  setMode(null);
                  setMobileMenuOpen(false);
                }}
                className={navTabClass('guides')}
              >
                <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
                <span>Study Guides</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('compare');
                  setSelectedCert(null);
                  setMode(null);
                  setMobileMenuOpen(false);
                }}
                className={navTabClass('compare')}
              >
                <Scale className="w-3.5 h-3.5 shrink-0" />
                <span>Compare</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('labs');
                  setSelectedCert(null);
                  setMode(null);
                  setMobileMenuOpen(false);
                  window.history.pushState({}, '', '/labs/');
                }}
                className={navTabClass('labs')}
              >
                <Terminal className="w-3.5 h-3.5 shrink-0" />
                <span>CLI Labs</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('testimonials');
                  setSelectedCert(null);
                  setMode(null);
                  setMobileMenuOpen(false);
                }}
                className={navTabClass('testimonials')}
              >
                <MessageSquareQuote className="w-3.5 h-3.5 shrink-0" />
                <span>Testimonials</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!confirmLeaveActiveQuiz()) return;
                  setActiveTab('forum');
                  setSelectedCert(null);
                  setMode(null);
                  setMobileMenuOpen(false);
                }}
                className={navTabClass('forum')}
              >
                <Hash className="w-3.5 h-3.5 shrink-0" />
                <span>Guidance Forum</span>
              </button>
              {user && (
                <button
                  type="button"
                  onClick={() => {
                    if (!confirmLeaveActiveQuiz()) return;
                    setActiveTab('profile');
                    setSelectedCert(null);
                    setMode(null);
                    setMobileMenuOpen(false);
                  }}
                  className={navTabClass('profile')}
                >
                  <User className="w-3.5 h-3.5 shrink-0" />
                  <span>My Profile</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <select
                aria-label="Jump directly to exam blueprint"
                value=""
                onChange={(e) => {
                  const chosen = catalog.find((c) => c.id === e.target.value);
                  if (chosen) {
                    openBlueprint(chosen);
                    setMobileMenuOpen(false);
                  }
                }}
                className="flex-1 min-w-[150px] bg-emerald-950 border border-emerald-800 rounded-lg px-2.5 py-1.5 text-emerald-100 text-xs font-medium"
              >
                <option value="" disabled>
                  Pick Cert Blueprint...
                </option>
                {catalog.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} · {c.title}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  setRequestCertSeed(searchQuery.trim());
                  setRequestCertOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-50 font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FilePlus2 className="w-3.5 h-3.5 text-amber-300" />
                <span>Request Cert</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main
        className={`max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 flex-1 min-w-0 ${
          isQuizActive ? 'pb-24 sm:pb-14' : 'pb-14'
        }`}
      >
        <Suspense fallback={<div className="py-12 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300">Loading...</div>}>
        {showPuzzlesPage && (
          <PuzzlesHub
            onBackHome={() => {
              window.history.pushState({}, '', '/');
              setShowPuzzlesPage(false);
            }}
          />
        )}

        {/* FULL-WIDTH WEBSITE CATALOG PORTAL */}
        {!showPuzzlesPage && activeTab === 'certs' && !selectedCert && (
          <div className="space-y-6">
            {/* Editorial Midnight-Forest Hero Banner with Angled Study Deck Backdrop & Global Radar */}
            <section className="relative bg-gradient-to-br from-[#05140E] via-[#09241A] to-[#061B15] text-white rounded-3xl p-6 sm:p-9 shadow-xl border border-emerald-800/80">
              {/* Isolated Overflow-Hidden Backdrop Layer (so floating search dropdown is never clipped) */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl overflow-hidden" aria-hidden="true">
                <div className="hidden lg:grid grid-cols-3 gap-4 absolute inset-0 px-12 py-6 opacity-[0.07] -rotate-3 scale-105 select-none">
                  <div className="border border-emerald-300 rounded-2xl p-4 space-y-2 bg-emerald-950">
                    <div className="text-[10px] font-mono text-amber-300">CCDV-F • PROMPT CACHING</div>
                    <div className="text-xs font-bold">Static Tools → System → Documents → History</div>
                    <div className="text-[11px]">Minimum 1,024 tokens for Sonnet/Opus cache breakpoints.</div>
                  </div>
                  <div className="border border-emerald-300 rounded-2xl p-4 space-y-2 bg-emerald-950 translate-y-6">
                    <div className="text-[10px] font-mono text-amber-300">SAA-C03 • VPC ENDPOINTS</div>
                    <div className="text-xs font-bold">Gateway Endpoint for S3 & DynamoDB</div>
                    <div className="text-[11px]">Eliminates NAT Gateway per-GB charges for private subnets.</div>
                  </div>
                  <div className="border border-emerald-300 rounded-2xl p-4 space-y-2 bg-emerald-950">
                    <div className="text-[10px] font-mono text-amber-300">SY0-701 • ZERO TRUST</div>
                    <div className="text-xs font-bold">Control Plane (PE/PA) vs Data Plane (PEP)</div>
                    <div className="text-[11px]">Verify identity, device posture, and least privilege per session.</div>
                  </div>
                </div>
                <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-emerald-400/15 blur-3xl" />
                <div className="absolute -bottom-28 right-1/4 w-80 h-80 rounded-full bg-amber-400/10 blur-3xl" />
              </div>

              <div className="relative z-10 grid lg:grid-cols-12 gap-7 items-center">
                {/* Left Editorial Typography & Actions (7 cols) */}
                <div className="lg:col-span-7 min-w-0 space-y-4">
                  <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-md bg-emerald-950/90 text-emerald-300 border border-emerald-800">
                    <span>SCENARIO EXAM SIMULATOR • STUDY POSTCARDS • {catalog.length || 16} TRACKS</span>
                  </div>

                  <div className="space-y-1.5">
                    <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.05]">
                      Practice until{' '}
                      <span className="text-emerald-400">you pass.</span>
                    </h1>
                    <p className="text-sm sm:text-base font-bold text-emerald-100/95">
                      Master Cloud, AI, Salesforce & Security Certifications with Scenario Practice
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-emerald-200/80 leading-relaxed max-w-xl">
                    Sit blueprint-weighted timed exams, flip 530+ interactive concept postcards, and benchmark your baseline in 10 questions before booking your exam.
                  </p>

                  {/* Search + 10-Question Pre-Mock + Request Certificate CTA Row */}
                  <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                    <form
                      ref={searchBoxRef}
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSearchDropdownOpen(false);
                        scrollToCatalog();
                      }}
                      className="relative flex-1 min-w-[230px] max-w-md z-30"
                    >
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        value={searchQuery}
                        onFocus={() => {
                          if (searchQuery.trim().length > 0) setSearchDropdownOpen(true);
                        }}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSearchQuery(val);
                          setSearchDropdownOpen(val.trim().length > 0);
                        }}
                        placeholder="Search exam code or title (e.g., CCDV-F, SF-AGENT, AZ-104)..."
                        className="w-full pl-10 pr-8 py-2.5 text-xs sm:text-sm bg-white text-slate-900 placeholder-slate-400 border border-emerald-700 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-300"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setSearchDropdownOpen(false);
                          }}
                          aria-label="Clear search query"
                          className="absolute right-2.5 top-2.5 p-0.5 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}

                      {searchQuery.trim().length > 0 && searchDropdownOpen && (
                        <div
                          data-testid="hero-search-results"
                          className="mt-1.5 lg:absolute lg:left-0 lg:right-0 lg:top-full bg-white dark:bg-[#071912] border border-emerald-200 dark:border-emerald-700 rounded-xl shadow-2xl overflow-hidden text-slate-900 dark:text-white z-40"
                        >
                          {searchMatches.length === 0 ? (
                            <div className="p-3.5 text-xs space-y-2">
                              <p className="text-slate-600 dark:text-emerald-200/80">
                                No matching certification for &ldquo;{searchQuery.trim()}&rdquo;.
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  setRequestCertSeed(searchQuery.trim());
                                  setRequestCertOpen(true);
                                  setSearchDropdownOpen(false);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs cursor-pointer"
                              >
                                <FilePlus2 className="w-3.5 h-3.5 text-amber-300" />
                                <span>Request Certificate</span>
                              </button>
                            </div>
                          ) : (
                            <div>
                              <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-emerald-900/70">
                                {searchMatches.slice(0, 6).map((cert) => (
                                  <button
                                    key={cert.id}
                                    type="button"
                                    onClick={() => {
                                      setSearchDropdownOpen(false);
                                      openBlueprint(cert);
                                    }}
                                    className="w-full text-left px-3 py-2.5 hover:bg-emerald-50 dark:hover:bg-emerald-900/60 flex items-center justify-between gap-2.5 transition cursor-pointer"
                                  >
                                    <div className="min-w-0">
                                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                        {cert.title}
                                      </p>
                                      <p className="text-[10px] text-slate-500 dark:text-emerald-300/80 truncate">
                                        {cert.provider} • {cert.examQuestionCount} Qs • {cert.durationMinutes}m
                                      </p>
                                    </div>
                                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-900 text-amber-300 shrink-0">
                                      {cert.code}
                                    </span>
                                  </button>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  setSearchDropdownOpen(false);
                                  scrollToCatalog();
                                }}
                                className="w-full px-3 py-2 bg-emerald-50 dark:bg-emerald-950/90 border-t border-emerald-100 dark:border-emerald-800 text-[11px] font-bold text-emerald-800 dark:text-amber-300 hover:underline text-center cursor-pointer"
                              >
                                View {searchMatches.length} {searchMatches.length === 1 ? 'match' : 'matches'} in catalog ↓
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </form>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreMockOpen(true)}
                        className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-sm transition shrink-0 cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4 text-emerald-950" />
                        <span>Pre-Mock Test (10 Qs)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setRequestCertSeed(searchQuery.trim());
                          setRequestCertOpen(true);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-emerald-900/90 hover:bg-emerald-800 text-emerald-100 border border-emerald-600/80 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition shrink-0 cursor-pointer"
                      >
                        <FilePlus2 className="w-4 h-4 text-emerald-300" />
                        <span>Request Certificate</span>
                      </button>
                    </div>
                  </div>

                  {/* Monospace Exam Code Pill Bar */}
                  <div className="pt-1 inline-flex flex-wrap items-center gap-3 bg-emerald-950/90 border border-emerald-800/90 rounded-2xl px-4 py-2.5 text-xs">
                    <div className="pr-3 border-r border-emerald-800">
                      <span className="font-extrabold text-sm text-white block leading-none">
                        {catalog.length || 19} Tracks
                      </span>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-emerald-400">
                        2026 Blueprints
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-emerald-200/90 tracking-wide">
                      {catalog.length > 0
                        ? catalog.map((c) => c.code).join(' • ')
                        : 'CCAO-F • CCDV-F • CCDV-P • CCAR-F • CCAR-P • SF-AGENT • SF-ADMIN • SF-APP • SF-PD1 • SF-SALES • SF-SERVICE • SF-DATA • CLF-C02 • SAP-C02 • DOP-C02 • SCS-C02 • AZ-305 • AZ-500 • AZ-400 • GCP-PCA • GCP-DEVOPS • OCI-FOUND • OCI-GENAI • PMP • PMI-CPMAI • AZ-104 • AI-103 • DB-GENAI • AIP-C01 • SAA-C03 • DVA-C03 • AZ-900 • GCP-ACE • GCP-GAL • AIF-C01 • GH-300 • SY0-701'}
                    </div>
                  </div>
                </div>

                {/* Right 2026 Feature & Trust Bento Card (5 cols) */}
                <div className="lg:col-span-5 min-w-0 bg-emerald-950/75 backdrop-blur-md border border-emerald-800/90 rounded-2xl p-5 space-y-3.5 shadow-inner">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                      {user ? `${displayName}'s Readiness Radar` : '2026 Features & Trust'}
                    </span>
                    {user && dailyMetrics ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-950 bg-amber-300 px-2.5 py-0.5 rounded-full shrink-0">
                        <Flame className="w-3 h-3 text-amber-900 fill-amber-700" />
                        {dailyMetrics.streak}d Streak
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-900/90 border border-emerald-700 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                        Synced Dec 2026 • All {catalog.length || 53} Exams
                      </span>
                    )}
                  </div>

                  {/* 2x2 Feature & Trust Bento Grid */}
                  <div
                    data-testid="hero-feature-bento"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  >
                    <a
                      href="/labs/"
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          if (!confirmLeaveActiveQuiz()) return;
                          setActiveTab('labs');
                          setSelectedCert(null);
                          setMode(null);
                          window.history.pushState({}, '', '/labs/');
                        }
                      }}
                      className="group rounded-xl bg-[#040E0A] border border-emerald-800/90 hover:border-emerald-400 p-3 transition flex flex-col gap-1 min-w-0"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 group-hover:text-white">
                          <Terminal className="w-3.5 h-3.5 shrink-0" />
                          Interactive CLI Labs
                        </span>
                        <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-emerald-900 text-amber-300 shrink-0">
                          New
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-100/75 leading-snug">
                        Run <code className="font-mono text-emerald-300">kubectl</code>, <code className="font-mono text-emerald-300">aws</code> &amp; <code className="font-mono text-emerald-300">gcloud</code> in-browser.
                      </p>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        if (!confirmLeaveActiveQuiz()) return;
                        setActiveTab('certs');
                        setSelectedCert(null);
                        setMode(null);
                        scrollToCatalog();
                      }}
                      className="text-left group rounded-xl bg-[#040E0A] border border-emerald-800/90 hover:border-amber-400/70 p-3 transition flex flex-col gap-1 min-w-0 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-300 group-hover:text-white">
                        <Target className="w-3.5 h-3.5 shrink-0" />
                        Strike-Out &amp; Pacing
                      </span>
                      <p className="text-[11px] text-emerald-100/75 leading-snug">
                        Eliminate distractors (right-click / ×) with a live per-Q pace coach.
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (!confirmLeaveActiveQuiz()) return;
                        setActiveTab('guides');
                        setSelectedCert(null);
                        setMode(null);
                      }}
                      className="text-left group rounded-xl bg-[#040E0A] border border-emerald-800/90 hover:border-sky-400/70 p-3 transition flex flex-col gap-1 min-w-0 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-300 group-hover:text-white">
                        <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                        Mistake Vault &amp; Cards
                      </span>
                      <p className="text-[11px] text-emerald-100/75 leading-snug">
                        1d / 3d / 7d spaced repetition plus 530+ study flashcards.
                      </p>
                    </button>

                    <a
                      href="/methodology/"
                      className="group rounded-xl bg-[#040E0A] border border-emerald-800/90 hover:border-emerald-400 p-3 transition flex flex-col gap-1 min-w-0"
                    >
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-300 group-hover:text-white">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        Methodology &amp; Audit
                      </span>
                      <p className="text-[11px] text-emerald-100/75 leading-snug">
                        ~500 Qs/track, anti-guessing parity, synced with Dec 2026 blueprints.
                      </p>
                    </a>
                  </div>

                  {/* Subtle Sync Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-0.5">
                    <span className="text-emerald-200/80 font-medium">
                      Synced with Dec 2026 updates for all {catalog.length || 53} exams
                    </span>
                    <a
                      href="/changelog/"
                      className="text-amber-300 hover:text-amber-200 font-bold whitespace-nowrap"
                    >
                      View Changelog →
                    </a>
                  </div>

                  {user ? (
                    <div className="space-y-2.5">
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-emerald-900/50 border border-emerald-800 rounded-xl p-2.5 text-center">
                          <p className="text-base sm:text-lg font-extrabold text-emerald-300">
                            {aggregateStats.attempted > 0 ? `${overallAccuracy}%` : '—'}
                          </p>
                          <p className="text-[10px] text-emerald-100/80">Accuracy</p>
                        </div>
                        <div className="bg-emerald-900/50 border border-emerald-800 rounded-xl p-2.5 text-center">
                          <p className="text-base sm:text-lg font-extrabold text-white">
                            {dailyMetrics?.todayCount || 0}/{dailyMetrics?.dailyTarget || 15}
                          </p>
                          <p className="text-[10px] text-emerald-100/80">Practiced Today</p>
                        </div>
                        <div className="bg-emerald-900/50 border border-emerald-800 rounded-xl p-2.5 text-center">
                          <p className="text-base sm:text-lg font-extrabold text-amber-300">
                            {completedCerts.length}
                          </p>
                          <p className="text-[10px] text-emerald-100/80">Completed</p>
                        </div>
                      </div>

                      {editingGoal ? (
                        <form
                          onSubmit={handleSaveGoal}
                          className="bg-[#040E0A] border border-emerald-800 rounded-xl p-3 space-y-2 text-[11px]"
                        >
                          <div className="grid grid-cols-2 gap-2">
                            <select
                              value={goalCertId}
                              onChange={(e) => setGoalCertId(e.target.value)}
                              aria-label="Target certification"
                              className="bg-emerald-950 border border-emerald-800 rounded-lg px-2 py-1.5 text-white font-medium"
                            >
                              {catalog.map((c) => (
                                <option key={c.id} value={c.id}>
                                  {c.code}
                                </option>
                              ))}
                            </select>
                            <input
                              type="number"
                              min={5}
                              max={100}
                              value={goalDaily}
                              onChange={(e) => setGoalDaily(e.target.value)}
                              aria-label="Daily questions target"
                              placeholder="Daily Qs"
                              className="bg-emerald-950 border border-emerald-800 rounded-lg px-2 py-1.5 text-white"
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="date"
                              value={goalDate}
                              onChange={(e) => setGoalDate(e.target.value)}
                              aria-label="Target exam date"
                              className="flex-1 bg-emerald-950 border border-emerald-800 rounded-lg px-2 py-1.5 text-white"
                            />
                            <button
                              type="submit"
                              className="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold cursor-pointer"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingGoal(false)}
                              className="px-2 py-1.5 rounded-lg bg-emerald-900 text-emerald-200 hover:text-white cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="flex items-center justify-between gap-2 text-[11px] text-emerald-200/90 bg-emerald-950/70 border border-emerald-800/80 rounded-xl px-3 py-2">
                          <span className="flex items-center gap-1.5 truncate">
                            <Calendar className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                            {targetCertObj ? (
                              <span className="truncate">
                                Goal: <strong className="text-white">{targetCertObj.code}</strong>
                                {dailyMetrics?.daysLeft !== null &&
                                  (dailyMetrics.daysLeft > 0
                                    ? ` • ${dailyMetrics.daysLeft}d left`
                                    : ' • Date passed')}
                              </span>
                            ) : (
                              <span>Set exam date & daily goal</span>
                            )}
                          </span>
                          <button
                            type="button"
                            onClick={() => setEditingGoal(true)}
                            className="font-bold text-amber-300 hover:underline shrink-0 cursor-pointer"
                          >
                            {targetCertObj ? 'Edit' : 'Set Goal'}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between text-[11px] text-emerald-200/90 pt-0.5">
                      <span>Free scenario drills • No paywall</span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('testimonials')}
                        className="font-bold text-amber-300 hover:underline cursor-pointer"
                      >
                        View Testimonials →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Today's Puzzles & YouTube Creators Strip (below Hero Dashboard, above Choose Your Certification Track) */}
            <div className="space-y-3">
              <div className="rounded-2xl bg-white dark:bg-emerald-950/70 border border-stone-200 dark:border-emerald-800 px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-xs">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-950 text-amber-300 font-mono text-[11px] font-bold">
                    TODAY&apos;S PUZZLES #{puzzleNumber}
                  </span>
                  <span className="text-xs font-semibold text-stone-700 dark:text-emerald-100">
                    ArchMatch (4×4) • TechWend (5-Letter) • FlowZip (Order)
                  </span>
                  <span className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-900/60 px-2 py-0.5 rounded-full">
                    60s daily brain warm-up
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setCertFinderOpen(true)}
                    className="px-3.5 py-2 rounded-xl border border-emerald-700 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-50 dark:hover:bg-emerald-900 font-bold text-xs transition cursor-pointer"
                  >
                    Find Your Cert in 20s →
                  </button>
                  <a
                    href="/puzzles/"
                    onClick={(e) => {
                      e.preventDefault();
                      window.history.pushState({}, '', '/puzzles/');
                      setShowPuzzlesPage(true);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs transition cursor-pointer"
                  >
                    View All &amp; Streaks →
                  </a>
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-r from-[#05140E] via-[#0B291E] to-[#05140E] border border-amber-400/30 px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-rose-500/15 border border-rose-400/30 flex items-center justify-center shadow-inner">
                    <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
                      <path fill="#FF0000" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8z" />
                      <path fill="#FFFFFF" d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                    </svg>
                  </div>
                  <div className="space-y-0.5">
                    <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-rose-300">
                      <span>YouTube Creators</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 text-[10px]">
                        Free Learner Traffic
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-extrabold text-white">
                      Creating crash courses for AI, Cloud, Salesforce, or DevOps certifications?
                    </p>
                    <p className="text-xs text-emerald-200/90">
                      Embed your YouTube video or playlist alongside our free mock exams and get targeted views from active learners.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCreatorModalOpen(true)}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-xs shadow-sm transition cursor-pointer"
                >
                  Submit Your Course →
                </button>
              </div>
            </div>

            {/* Interactive Homepage Provider Menu Bar (Claude Certs, AWS Certs, Google Certs, etc.) */}
            <section className="bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-white">
                  <Compass className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span>Choose Your Certification Track</span>
                </div>
                <span className="text-[11px] text-slate-500 dark:text-emerald-200/75">
                  Click any provider menu to view its certifications
                </span>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
                {vendorMenus.map((vendor) => {
                  const count =
                    vendor.key === 'All'
                      ? catalog.length
                      : catalog.filter((c) => c.provider === vendor.key).length;
                  const isActive = selectedVendor === vendor.key;

                  return (
                    <button
                      key={vendor.key}
                      onClick={() => setSelectedVendor(vendor.key)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border whitespace-nowrap transition flex items-center gap-2 cursor-pointer ${
                        isActive
                          ? vendor.activePill
                          : 'bg-slate-50/90 dark:bg-[#081711] text-slate-700 dark:text-emerald-100 border-slate-200 dark:border-emerald-800 hover:bg-white dark:hover:bg-emerald-950 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? 'bg-white' : vendor.dotColor
                        }`}
                      />
                      <span>{vendor.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                          isActive
                            ? 'bg-black/20 text-white'
                            : 'bg-slate-200/80 dark:bg-emerald-950 text-slate-700 dark:text-emerald-300'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Two-Column Desktop Portal: Left Sidebar (3 cols) + Exam Grid (9 cols) */}
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Left Desktop Sidebar */}
              <aside className="lg:col-span-3 min-w-0 space-y-4">
                {/* Pre-Mock Baseline Diagnostic Card */}
                <div className="bg-gradient-to-br from-amber-50 via-orange-50/70 to-amber-100/60 dark:from-amber-950/60 dark:via-[#112419] dark:to-emerald-950/80 border border-amber-200/90 dark:border-amber-700/50 rounded-2xl p-4 shadow-xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 dark:text-amber-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" /> Knowledge Check
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-950">
                      10 Questions
                    </span>
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white leading-snug">
                    Certificate Pre-Mock Test
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-emerald-100/85 leading-relaxed">
                    Pick any certificate name and answer <strong>10 domain-weighted questions</strong> to gauge your current readiness.
                  </p>
                  <button
                    onClick={() => setPreMockOpen(true)}
                    className="w-full py-2 rounded-xl bg-emerald-900 hover:bg-emerald-950 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-amber-300" /> Choose Cert & Start
                  </button>
                </div>

                <GlobalLearnersGlobe />

                {/* Personal Widgets: Shown ONLY when logged in */}
                {user && dailyMetrics ? (
                  <>
                    {/* Your Study Queue */}
                    <div className="hidden lg:block bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl overflow-hidden shadow-xs">
                      <div className="bg-emerald-950 text-white px-4 py-2.5">
                        <h3 className="text-xs font-bold uppercase tracking-wider">
                          Your Study Queue
                        </h3>
                      </div>
                      <div className="p-4 space-y-2 text-xs">
                        <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-emerald-900">
                          <span className="text-slate-600 dark:text-emerald-200/80">Questions Practiced</span>
                          <span className="font-bold text-slate-900 dark:text-white">
                            {aggregateStats.attempted}
                          </span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-emerald-900">
                          <span className="text-slate-600 dark:text-emerald-200/80">Mistakes to Review</span>
                          <span className="font-bold text-rose-700 dark:text-rose-400">{aggregateStats.missed}</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="text-slate-600 dark:text-emerald-200/80">Bookmarked Scenarios</span>
                          <span className="font-bold text-amber-700 dark:text-amber-300">
                            {aggregateStats.bookmarked}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* My Credentials */}
                    <div className="hidden lg:block bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl overflow-hidden shadow-xs">
                      <div className="bg-emerald-950 text-white px-4 py-2.5 flex items-center justify-between">
                        <h3 className="text-xs font-bold uppercase tracking-wider">
                          My Credentials
                        </h3>
                        <button
                          onClick={() => setActiveTab('profile')}
                          className="text-[11px] font-semibold text-amber-300 hover:underline"
                        >
                          Manage
                        </button>
                      </div>

                      <div className="p-4">
                        {completedCerts.length > 0 ? (
                          <div className="space-y-2">
                            {completedCerts.slice(0, 3).map((c) => (
                              <div
                                key={c.id}
                                className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-xs space-y-1"
                              >
                                <div className="flex items-center gap-1.5 text-emerald-900 dark:text-emerald-100 font-semibold">
                                  <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                                  <span className="truncate">{c.name}</span>
                                </div>
                                {c.credlyUrl && (
                                  <a
                                    href={c.credlyUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-[11px] text-emerald-700 dark:text-emerald-300 hover:underline"
                                  >
                                    Verify Credly <ExternalLink className="w-3 h-3" />
                                  </a>
                                )}
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-xs text-slate-500 dark:text-emerald-200/75 space-y-2">
                            <p className="leading-relaxed">
                              Showcase your passed exams and Credly badge links on your profile.
                            </p>
                            <button
                              onClick={() => setActiveTab('profile')}
                              className="w-full py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-100 border border-emerald-200 dark:border-emerald-800 font-semibold transition"
                            >
                              + Add Completed Cert
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="hidden lg:block bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl overflow-hidden shadow-xs">
                    <div className="bg-emerald-950 text-white px-4 py-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider">
                        4-Step Study Path
                      </h3>
                    </div>
                    <div className="p-4 space-y-3">
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-emerald-100/80 leading-relaxed">
                        <li>
                          <strong className="text-slate-900 dark:text-white">1. 10-Q Pre-Mock:</strong> Pick your
                          certificate and test your baseline readiness.
                        </li>
                        <li>
                          <strong className="text-slate-900 dark:text-white">2. Study Postcards:</strong> Flip 180
                          concept slides with active-recall checks.
                        </li>
                        <li>
                          <strong className="text-slate-900 dark:text-white">3. Timed Simulation:</strong> Take
                          blueprint-weighted mock exams.
                        </li>
                        <li>
                          <strong className="text-slate-900 dark:text-white">4. Share & Verify:</strong> Add your
                          completed cert to the Testimonials wall.
                        </li>
                      </ul>
                      <button
                        onClick={() => requireAuth()}
                        className="w-full py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition cursor-pointer"
                      >
                        Sign In to Track Progress
                      </button>
                    </div>
                  </div>
                )}
              </aside>

              {/* Ecosystem-First Home & /ecosystems/:vendor Hub */}
              <div id="catalog-section" ref={catalogSectionRef} className="lg:col-span-9 min-w-0 space-y-3.5 scroll-mt-20">
                <Suspense fallback={null}>
                  <EcosystemHome
                    catalog={catalog}
                    selectedEcosystemSlug={selectedEcosystem}
                    onSelectEcosystem={(slug) => {
                      setSelectedEcosystem(slug);
                      window.history.pushState({}, '', slug ? `/ecosystems/${slug}/` : '/');
                    }}
                    onSelectCert={(cert) => openBlueprint(cert)}
                    onOpenCheatSheets={() => {
                      setActiveTab('cheatsheets');
                      window.history.pushState({}, '', '/cheatsheets/');
                    }}
                    onOpenGuides={() => {
                      setActiveTab('guides');
                      window.history.pushState({}, '', '/guides/');
                    }}
                  />
                </Suspense>
                {false && (
                <>
                {/* Active Vendor Track Banner when a specific provider menu is clicked */}
                {selectedVendor !== 'All' && (
                  <div className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className={`w-2.5 h-2.5 rounded-full ${activeVendorMeta.dotColor}`} />
                      <div>
                        <span className="font-extrabold text-slate-900 dark:text-white">
                          {activeVendorMeta.label}
                        </span>
                        <span className="text-slate-500 dark:text-emerald-200/80 ml-2">{activeVendorMeta.shortDesc}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedVendor('All')}
                      className="text-xs font-bold text-emerald-800 dark:text-amber-300 hover:underline shrink-0"
                    >
                      Show All {catalog.length} Certs
                    </button>
                  </div>
                )}

                <div
                  className={`flex items-center justify-between text-xs ${
                    darkSurface ? 'text-emerald-200/80' : 'text-slate-600'
                  }`}
                >
                  <span>
                    Showing{' '}
                    <strong className={darkSurface ? 'text-white' : 'text-slate-900'}>
                      {filteredCatalog.length}
                    </strong>{' '}
                    certification tracks
                  </span>
                  {(searchQuery || selectedVendor !== 'All') && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedVendor('All');
                      }}
                      className={`font-semibold hover:underline ${
                        darkSurface ? 'text-amber-300' : 'text-emerald-800'
                      }`}
                    >
                      Reset filters
                    </button>
                  )}
                </div>

                {filteredCatalog.length === 0 ? (
                  <div className="bg-white dark:bg-[#0B1F17] border border-slate-200 dark:border-emerald-800 rounded-2xl p-8 text-center space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 mx-auto flex items-center justify-center">
                      <FilePlus2 className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-slate-800 dark:text-white">
                        No certifications matched {searchQuery.trim() ? `"${searchQuery.trim()}"` : 'your current filter'}.
                      </p>
                      <p className="text-xs text-slate-500 dark:text-emerald-200/80">
                        Want us to build scenario practice questions and study postcards for this exam?
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setRequestCertSeed(searchQuery.trim());
                          setRequestCertOpen(true);
                        }}
                        className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
                      >
                        <FilePlus2 className="w-3.5 h-3.5" />
                        <span>
                          {searchQuery.trim()
                            ? `Request "${searchQuery.trim()}"`
                            : 'Request This Certificate'}
                        </span>
                      </button>
                      {(searchQuery || selectedVendor !== 'All') && (
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery('');
                            setSelectedVendor('All');
                          }}
                          className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-emerald-800 text-xs font-semibold text-slate-700 dark:text-emerald-200 hover:bg-slate-50 dark:hover:bg-emerald-950 transition cursor-pointer"
                        >
                          Reset Filters
                        </button>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredCatalog.map((cert) => {
                      const cardStats = user ? getExamStats(cert.id) : null;
                      const theme = getVendorCardTheme(cert.provider);

                      return (
                        <div
                          key={cert.id}
                          onClick={() => openBlueprint(cert)}
                          className={`bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl overflow-hidden ${theme.hoverBorder} hover:shadow-md transition cursor-pointer flex flex-col justify-between group`}
                        >
                          <div>
                            {/* Vendor-Colored Accent Top Bar */}
                            <div className={`h-1.5 bg-gradient-to-r ${theme.topBar}`} />

                            {/* Vendor-Tinted Card Header */}
                            <div
                              className={`${theme.headerBg} border-b dark:border-emerald-900/50 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2`}
                            >
                              <span
                                className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md whitespace-nowrap shrink-0 ${theme.badge}`}
                              >
                                {cert.provider} · {cert.code}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {certLiveCounts[cert.id] > 0 && (
                                  <span
                                    title={`${certLiveCounts[cert.id]} learner(s) viewing ${cert.code} right now`}
                                    className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    {certLiveCounts[cert.id]} live
                                  </span>
                                )}
                                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/80 border border-slate-200/80 whitespace-nowrap shrink-0 ${theme.hashtag}`}>
                                  {cert.title.includes('Professional')
                                    ? 'Professional'
                                    : cert.title.includes('Associate')
                                    ? 'Associate'
                                    : cert.title.includes('Foundations') || cert.title.includes('Fundamentals') || cert.title.includes('Practitioner')
                                    ? 'Foundations'
                                    : 'Core Track'}
                                </span>
                              </div>
                            </div>

                            <div className="p-4 pb-3">
                              <h2 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-emerald-900 dark:group-hover:text-emerald-300 transition leading-snug mb-1.5">
                                {cert.title}
                              </h2>
                              {cert.hashtag && (
                                <p className="text-[11px] font-mono text-slate-500 dark:text-emerald-200/70 mb-2.5">
                                  {cert.hashtag}
                                </p>
                              )}

                              {cert.blueprintVersion && (
                                <div className="mb-2.5">
                                  <span className="inline-block text-[10px] font-semibold text-emerald-700 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full">
                                    {cert.blueprintVersion}
                                  </span>
                                </div>
                              )}

                              {/* Domain Mastery Bar: Shown only when user is logged in */}
                              {user && cardStats && (
                                <div>
                                  <div className="flex items-center justify-between text-[11px] mb-1">
                                    <span className="text-slate-600 dark:text-emerald-200/80 font-medium">
                                      {cardStats.totalAttempted > 0
                                        ? `Mastery: ${cardStats.readiness}% (${cardStats.totalCorrect}/${cardStats.totalAttempted})`
                                        : 'Mastery: Not started'}
                                    </span>
                                    <div className="flex items-center gap-2">
                                      {cardStats.missedIds.length > 0 && (
                                        <span className="text-rose-700 dark:text-rose-400 font-semibold">
                                          {cardStats.missedIds.length} missed
                                        </span>
                                      )}
                                      {cardStats.bookmarkedIds.length > 0 && (
                                        <span className="text-amber-700 dark:text-amber-300 font-semibold">
                                          {cardStats.bookmarkedIds.length} saved
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <div className="w-full bg-slate-200/80 dark:bg-emerald-950 h-1.5 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full rounded-full transition-all ${
                                        cardStats.readiness >= 70 ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-amber-500'
                                      }`}
                                      style={{ width: `${cardStats.readiness}%` }}
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="bg-slate-50/90 dark:bg-[#081711] px-4 py-2.5 border-t border-slate-200/70 dark:border-emerald-900 flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-emerald-200/80">
                            <div className="flex items-center flex-wrap gap-1.5 min-w-0">
                              <span className="font-medium whitespace-nowrap">
                                {cert.examQuestionCount} Qs • {cert.durationMinutes}m
                              </span>
                              {Boolean(user) && (certAttempts[cert.id] || 0) > 0 && (
                                <span className="text-[10px] font-semibold text-emerald-800 dark:text-emerald-200 bg-emerald-100/90 dark:bg-emerald-950 border border-emerald-200/80 dark:border-emerald-800 px-2 py-0.5 rounded-full whitespace-nowrap">
                                  {certAttempts[cert.id].toLocaleString()} attempted
                                </span>
                              )}
                            </div>
                            <span className="text-emerald-800 dark:text-emerald-300 font-bold flex items-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                              Open Blueprint <ChevronRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Bottom Request Certificate & Community Wishlist Prompt */}
                <div className="bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
                  <div className="flex items-center gap-2.5 text-xs">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                      <FilePlus2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">
                        Don&apos;t see your target certification track?
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/75">
                        Request a new exam or upvote community requests (e.g., AWS-MLS, CKA, CISSP).
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRequestCertSeed(searchQuery.trim());
                      setRequestCertOpen(true);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-100 border border-emerald-200 dark:border-emerald-700 text-xs font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer shrink-0"
                  >
                    <FilePlus2 className="w-3.5 h-3.5" />
                    <span>Request Certificate &amp; Vote</span>
                  </button>
                </div>
                </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STUDY GUIDES POSTCARD STUDIO (Full max-w-7xl width) */}
        {activeTab === 'guides' && (
          <StudyGuidesTab
            catalog={catalog}
            onSelectCert={openBlueprint}
            initialDeckId={studyGuideTarget.deckId}
            initialViewMode={studyGuideTarget.viewMode}
            initialNonce={studyGuideTarget.nonce}
          />
        )}

        {/* CHEAT SHEETS & INTERVIEW PREP HUB */}
        {!showPuzzlesPage && activeTab === 'cheatsheets' && (
          <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Loading cheat sheets...</div>}>
            <CheatSheetsHub
              initialSlug={window.location.pathname.replace(/^\/cheatsheets\/?/, '').replace(/\/$/, '') || null}
              initialSection={window.location.hash === '#interview-scenarios' ? 'scenarios' : 'cheatsheet'}
              onSelectSlug={(slug) => {
                const next = slug ? `/cheatsheets/${slug}/` : '/cheatsheets/';
                window.history.pushState({}, '', next);
              }}
              onBackHome={() => {
                setActiveTab('exams');
                window.history.pushState({}, '', '/');
              }}
              onStartMock={(slug) => {
                const cert = catalog.find((c) => c.id === slug);
                if (cert) {
                  setActiveTab('exams');
                  openBlueprint(cert);
                }
              }}
            />
          </Suspense>
        )}

        {/* INTERACTIVE CLI SANDBOX LABS HUB */}
        {!showPuzzlesPage && activeTab === 'labs' && (
          <Suspense fallback={<div className="p-8 text-center text-sm text-slate-500">Loading CLI labs...</div>}>
            <LabsHub
              initialSlug={window.location.pathname.replace(/^\/labs\/?/, '').replace(/\/$/, '') || null}
              onSelectSlug={(slug) => {
                const next = slug ? `/labs/${slug}/` : '/labs/';
                window.history.pushState({}, '', next);
              }}
              onBackHome={() => {
                setActiveTab('certs');
                window.history.pushState({}, '', '/');
              }}
            />
          </Suspense>
        )}

        {/* COMPARE & ROADMAPS TAB (Full max-w-7xl width) */}
        {!showPuzzlesPage && activeTab === 'compare' && (
          <CompareTab catalog={catalog} onSelectCert={openBlueprint} />
        )}

        {/* DEDICATED TESTIMONIALS TAB (Full max-w-7xl width) */}
        {activeTab === 'testimonials' && (
          <TestimonialsTab
            catalog={catalog}
            certAttempts={certAttempts}
            currentUser={user}
            requireAuth={requireAuth}
            onStartPreMock={() => setPreMockOpen(true)}
            onOpenForum={() => setActiveTab('forum')}
            onSelectCert={openBlueprint}
            onOpenGuides={() => setActiveTab('guides')}
          />
        )}

        {/* GUIDANCE FORUM TAB + ADD TO TESTIMONIALS FOR CERTIFIED USERS */}
        {activeTab === 'forum' && (
          <div className="max-w-6xl mx-auto">
            <AddTestimonialBox
              catalog={catalog}
              currentUser={user}
              requireAuth={requireAuth}
              onNavigateTestimonials={() => setActiveTab('testimonials')}
            />
            <ForumTab catalog={catalog} currentUser={user} requireAuth={requireAuth} />
          </div>
        )}

        {/* PROFILE MANAGEMENT TAB (Wide max-w-6xl width, logged-in only) */}
        {user && activeTab === 'profile' && (
          <div className="max-w-6xl mx-auto">
            <ProfileTab user={user} catalog={catalog} onRequireAuth={requireAuth} />
          </div>
        )}

        {/* FOCUSED READER CONTAINER FOR EXAM BLUEPRINT, QUIZ & SCORE REPORT */}
        {activeTab === 'certs' && selectedCert && (
          <div className="max-w-4xl mx-auto">
            {!mode && currentStats && (
              <div className="bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl overflow-hidden shadow-sm">
                {/* Rich Emerald Blueprint Top Banner */}
                <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 text-white p-5">
                  <div className="flex items-center justify-between mb-3">
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="text-xs text-emerald-100 hover:text-white flex items-center gap-1 font-medium"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" /> Back to Certifications
                    </button>

                    {user && currentStats.totalAttempted > 0 && (
                      <button
                        onClick={() => {
                          if (
                            window.confirm(
                              `Reset mastery stats and missed queue for ${selectedCert.code}?`
                            )
                          ) {
                            resetExamProgress(selectedCert.id);
                          }
                        }}
                        className="text-[11px] text-emerald-200 hover:text-amber-300 transition"
                      >
                        Reset Progress
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-amber-300 border border-emerald-700 whitespace-nowrap shrink-0">
                        {selectedCert.provider} ({selectedCert.code})
                      </span>
                      {selectedCert.blueprintVersion && (
                        <span className="text-[11px] font-semibold text-emerald-100 bg-emerald-950/70 border border-emerald-700/80 px-2.5 py-0.5 rounded-full">
                          {selectedCert.blueprintVersion}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono text-emerald-100 bg-white/10 px-2 py-0.5 rounded">
                      {selectedCert.hashtag}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-extrabold text-white">
                    {selectedCert.title}
                  </h2>
                </div>

                <div className="p-5">
                  <div className="grid grid-cols-3 gap-2 bg-slate-100/80 dark:bg-[#081711] border border-slate-200 dark:border-emerald-800 rounded-xl p-3 mb-4 text-center">
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/75">Duration</p>
                      <p className="font-bold text-sm text-slate-900 dark:text-white">
                        {selectedCert.durationMinutes} Mins
                      </p>
                    </div>
                    <div className="border-x border-slate-200 dark:border-emerald-800">
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/75">Exam Sitting</p>
                      <p className="font-bold text-sm text-slate-900 dark:text-white">
                        {selectedCert.examQuestionCount} Qs
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-emerald-200/75">Pass Mark</p>
                      <p className="font-bold text-sm text-emerald-800 dark:text-emerald-300">
                        {selectedCert.passMarkDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-700/60 rounded-xl p-3 mb-5">
                    <p className="text-xs font-semibold text-amber-950 dark:text-amber-200 mb-0.5">
                      Scoring Method: {selectedCert.scoringType}
                    </p>
                    <p className="text-xs text-amber-900 dark:text-amber-100/90 leading-relaxed">
                      {selectedCert.scoringNote}
                    </p>
                  </div>

                  {/* Domain Weightage + Per-Domain Mastery Breakdown */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-emerald-100 mb-2.5">
                      <span className="flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                        {user
                          ? 'Syllabus Weightage & Your Mastery'
                          : 'Syllabus Weightage & Question Split'}
                      </span>
                      <span className="text-slate-400 dark:text-emerald-300/70">{user ? 'Weight • Accuracy' : 'Est. Qs'}</span>
                    </div>

                    <div className="rounded-2xl bg-emerald-950 text-white p-4 border border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
                          Exam-Day Readiness Predictor
                        </div>
                        <p className="text-xs text-emerald-100 mt-0.5">
                          Target <strong>{selectedCert.passMarkDisplay}</strong> • Priority domains to drill:{' '}
                          <span className="text-amber-300 font-semibold">
                            {[...selectedCert.domains].sort((a, b) => b.weight - a.weight).slice(0, 2).map((d) => `${d.name} (${d.weight}%)`).join(' & ')}
                          </span>
                        </p>
                      </div>
                      <span className="shrink-0 px-3 py-1 rounded-full bg-emerald-900 border border-emerald-700 text-[11px] font-mono font-bold text-emerald-200">
                        {selectedCert.examQuestionCount} Qs • {selectedCert.durationMinutes}m
                      </span>
                    </div>

                    <div className="mt-4 mb-4 flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4 text-xs font-semibold">
                      <button type="button" onClick={() => startSession('practice')} className="rounded-full bg-emerald-700 px-3 py-1.5 text-white hover:bg-emerald-800">Start Mock Exam</button>
                      <button type="button" onClick={() => { setActiveTab('cheatsheets'); window.history.pushState({}, '', `/cheatsheets/${selectedCert.id}/`); }} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50">Interactive Cheat Sheet</button>
                      <button type="button" onClick={() => { setActiveTab('cheatsheets'); window.history.pushState({}, '', `/cheatsheets/${selectedCert.id}/#interview-scenarios`); }} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50">Interview Scenarios</button>
                      <button type="button" onMouseEnter={() => import('./data/guides/index.js').then((m) => m.loadGuideBySlug(selectedCert.id))} onClick={() => openStudyGuideForCert(selectedCert.id)} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50">Study Guide</button>
                      <button type="button" onClick={() => openStudyGuideForCert(selectedCert.id, 'plan')} className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50">7-Day Plan (.ics)</button>
                      <button type="button" onClick={() => { setActiveTab('cheatsheets'); window.history.pushState({}, '', `/cheatsheets/${selectedCert.id}/`); }} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800 hover:bg-emerald-100">Printable Cram Sheet</button>
                    </div>

                    <ExamNotesBox certId={selectedCert.id} certCode={selectedCert.code} />

                    <div className="space-y-3">
                      {selectedCert.domains.map((dom) => {
                        const estQs = Math.round((dom.weight / 100) * selectedCert.examQuestionCount);
                        const domProgress = user
                          ? currentStats.domainBreakdown.find((d) => d.domain === dom.name)
                          : null;
                        const acc = domProgress?.accuracy;

                        return (
                          <div key={dom.name} className="text-xs">
                            <div className="flex justify-between items-center gap-2 mb-1">
                              <span className="text-slate-800 dark:text-emerald-50 font-medium">{dom.name}</span>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-slate-500 dark:text-emerald-200/80">
                                  {dom.weight}% (~{estQs} Qs)
                                </span>
                                <button
                                  type="button"
                                  onClick={() => startSession('practice', { domain: dom.name, limit: 15 })}
                                  className="px-2 py-0.5 rounded-md bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-900 dark:hover:bg-emerald-800 text-emerald-800 dark:text-emerald-200 font-bold text-[10px] cursor-pointer"
                                >
                                  Drill 15 Qs →
                                </button>
                                {user &&
                                  (acc !== null && acc !== undefined ? (
                                    <span
                                      className={`text-[11px] font-semibold px-1.5 py-0.5 rounded ${
                                        acc >= 70
                                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                                      }`}
                                    >
                                      {acc}%
                                    </span>
                                  ) : (
                                    <span className="text-[11px] text-slate-400">New</span>
                                  ))}
                              </div>
                            </div>
                            <div className="w-full bg-slate-200/70 dark:bg-emerald-950 h-1.5 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  user && acc !== null && acc !== undefined
                                    ? acc >= 70
                                      ? 'bg-emerald-600 dark:bg-emerald-400'
                                      : 'bg-amber-500'
                                    : 'bg-emerald-700 dark:bg-emerald-500'
                                }`}
                                style={{
                                  width: `${
                                    user && acc !== null && acc !== undefined ? acc : dom.weight
                                  }%`,
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <ReadmeBadgeWidget
                    examSlug={selectedCert.id}
                    certCode={selectedCert.code}
                  />

                  {loadingQs ? (
                    <p className="text-center text-xs text-slate-500 dark:text-emerald-200 py-3">Loading question bank...</p>
                  ) : allQuestions.length > 0 ? (
                    <div className="space-y-3">
                      {/* Smart-Drill Shortcut Pills (Logged-in users) */}
                      {user &&
                        (currentStats.weakDomains.length > 0 ||
                          currentStats.missedIds.length > 0 ||
                          currentStats.bookmarkedIds.length > 0) && (
                          <div className="flex flex-wrap gap-2">
                            {currentStats.weakDomains.length > 0 && (
                              <button
                                onClick={() => startSession('practice', 'WEAK')}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold transition"
                              >
                                <Target className="w-3.5 h-3.5 text-amber-700" />
                                Drill Weakest Domains ({getFilteredPool('WEAK', currentStats).length} Qs)
                              </button>
                            )}

                            {currentStats.missedIds.length > 0 && (
                              <button
                                onClick={() => startSession('practice', 'MISSED')}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 text-xs font-semibold transition"
                              >
                                <RotateCcw className="w-3.5 h-3.5 text-rose-700" />
                                Review Mistakes ({currentStats.missedIds.length} Qs)
                              </button>
                            )}

                            {currentStats.bookmarkedIds.length > 0 && (
                              <button
                                onClick={() => startSession('practice', 'BOOKMARKED')}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-semibold transition"
                              >
                                <Bookmark className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                                Bookmarked ({currentStats.bookmarkedIds.length} Qs)
                              </button>
                            )}
                          </div>
                        )}

                      {/* Practice Deck & Number of Questions Selectors */}
                      <div className="grid sm:grid-cols-2 gap-2.5 bg-emerald-50/60 dark:bg-[#081711] border border-emerald-200/80 dark:border-emerald-800 rounded-xl p-3 text-xs">
                        <div>
                          <label className="block text-[11px] font-semibold text-emerald-950 dark:text-emerald-200 mb-1">
                            Practice Topic / Deck
                          </label>
                          <select
                            value={practiceFilter}
                            onChange={(e) => setPracticeFilter(e.target.value)}
                            className="w-full bg-white dark:bg-[#0B1F17] border border-slate-300 dark:border-emerald-800 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-800 dark:text-emerald-50"
                          >
                            <option value="All">All Domains ({allQuestions.length} Qs)</option>
                            {user && (
                              <>
                                <option value="WEAK">
                                  Weakest Domains (&lt;70%) (
                                  {getFilteredPool('WEAK', currentStats).length} Qs)
                                </option>
                                <option value="MISSED">
                                  Missed Questions Queue ({currentStats.missedIds.length} Qs)
                                </option>
                                <option value="BOOKMARKED">
                                  Bookmarked Questions ({currentStats.bookmarkedIds.length} Qs)
                                </option>
                              </>
                            )}
                            {selectedCert.domains.map((d) => {
                              const count = allQuestions.filter((q) => q.domain === d.name).length;
                              return (
                                <option key={d.name} value={d.name}>
                                  {d.name} ({count} Qs)
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-emerald-950 dark:text-emerald-200 mb-1">
                            Number of Questions (Practice)
                          </label>
                          <select
                            value={practiceCount}
                            onChange={(e) => setPracticeCount(e.target.value)}
                            className="w-full bg-white dark:bg-[#0B1F17] border border-slate-300 dark:border-emerald-800 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-800 dark:text-emerald-50"
                          >
                            <option value="10">10 Questions (Quick Drill)</option>
                            <option value="20">20 Questions (Standard Set)</option>
                            <option value="30">30 Questions (Deep Practice)</option>
                            <option value="50">50 Questions (Extended)</option>
                            <option value="ALL">All Questions ({practicePool.length} Qs)</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3">
                        <button
                          disabled={effectivePracticeCount === 0}
                          onClick={() => startSession('practice')}
                          className="flex items-center justify-center gap-2 bg-white dark:bg-[#081711] border-2 border-emerald-700 dark:border-emerald-500 text-emerald-800 dark:text-emerald-200 font-bold text-sm py-3 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950 transition disabled:opacity-40"
                        >
                          <BookOpen className="w-4 h-4" /> Practice Mode ({effectivePracticeCount} Qs)
                        </button>
                        <button
                          onClick={() => startSession('exam')}
                          className="flex items-center justify-center gap-2 bg-emerald-700 text-white font-bold text-sm py-3 rounded-xl hover:bg-emerald-800 transition shadow-xs"
                        >
                          <Clock className="w-4 h-4" /> Timed Exam (
                          {Math.min(allQuestions.length, selectedCert.examQuestionCount)} Qs)
                        </button>
                      </div>

                      <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-emerald-900 text-xs">
                        <span className="text-slate-500 dark:text-emerald-200/75">
                          Need a quick refresher before drilling?
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openStudyGuideForCert(selectedCert.id, 'deck')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 font-semibold transition cursor-pointer"
                          >
                            <BookOpenCheck className="w-3.5 h-3.5" /> Study Postcards
                          </button>
                          <button
                            type="button"
                            onClick={() => openStudyGuideForCert(selectedCert.id, 'recap')}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/50 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-950 dark:text-amber-200 border border-amber-200 dark:border-amber-700/60 font-semibold transition cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300" /> 1-Min Cheat Sheet
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-100 text-slate-600 text-xs p-3.5 rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>
                        Run{' '}
                        <code className="bg-white px-1.5 py-0.5 rounded">
                          py pipeline/generate_bank.py --exam {selectedCert.id} --count 500
                        </code>{' '}
                        to populate this question bank.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <QuizErrorBoundary
              onSkipQuestion={() => {
                setCurrentIndex((prev) =>
                  sessionQuestions.length > 0 ? Math.min(prev + 1, sessionQuestions.length - 1) : 0
                );
              }}
              onExitQuiz={() => {
                setMode(null);
              }}
            >
            {/* ACTIVE PRACTICE OR TIMED EXAM SESSION */}
            {(mode === 'practice' || mode === 'exam') &&
              sessionQuestions[currentIndex] &&
              currentStats &&
              (() => {
                const q = sessionQuestions[currentIndex];
                const userAns = answers[q.id];
                const isRevealed = mode === 'practice' && revealed[q.id];
                const qKey = getQuestionKey(q, currentIndex);
                const isBookmarked = (currentStats?.bookmarkedIds || []).includes(qKey);
                const answeredCount = Object.keys(answers).length;
                const unansweredIndices = sessionQuestions
                  .map((item, i) => (answers[item.id] === undefined ? i : -1))
                  .filter((i) => i >= 0);
                const flaggedIndices = sessionQuestions
                  .map((item, i) => (flagged[item.id] ? i : -1))
                  .filter((i) => i >= 0);
                const nextUnansweredIdx =
                  unansweredIndices.find((i) => i > currentIndex) ?? unansweredIndices[0];
                const nextFlaggedIdx =
                  flaggedIndices.find((i) => i > currentIndex) ?? flaggedIndices[0];
                const progressPct = Math.round(
                  ((currentIndex + 1) / sessionQuestions.length) * 100
                );

                return (
                  <div className="bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl overflow-hidden shadow-sm">
                    {/* Top Progress Strip */}
                    <div className="w-full bg-slate-200 dark:bg-emerald-950 h-1.5">
                      <div
                        className="bg-emerald-600 dark:bg-emerald-400 h-full transition-all"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>

                    {/* Active Exam Title Header */}
                    {selectedCert && (
                      <div className="px-5 py-2.5 bg-slate-50 dark:bg-[#081711] border-b border-slate-200/80 dark:border-emerald-900 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-emerald-700 text-white text-[11px] font-bold tracking-wide shrink-0">
                            {selectedCert.code}
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {selectedCert.title}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-emerald-300 shrink-0">
                          {isReviewingReport
                            ? 'Score Review'
                            : mode === 'exam'
                            ? 'Timed Mock Exam'
                            : 'Practice Mode'}
                        </span>
                      </div>
                    )}

                    <div className="p-5 min-w-0">
                      {/* Top Session Bar with Midway Finish Test Button */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100 dark:border-emerald-900 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-white">
                            Q {currentIndex + 1} / {sessionQuestions.length}
                          </span>
                          <button
                            onClick={() => setShowGrid((g) => !g)}
                            className="px-2 py-1 rounded border border-slate-200 dark:border-emerald-800 text-slate-600 dark:text-emerald-200 hover:bg-slate-50 dark:hover:bg-emerald-950 flex items-center gap-1"
                          >
                            <Grid className="w-3.5 h-3.5" /> Map
                            {flaggedIndices.length > 0 && (
                              <span className="ml-0.5 px-1.5 rounded-full bg-amber-200 text-amber-950 text-[10px] font-bold">
                                {flaggedIndices.length}
                              </span>
                            )}
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          {mode === 'exam' && (
                            <>
                              <span
                                className={`font-mono font-bold px-2.5 py-1 rounded-md border flex items-center gap-1 ${
                                  secondsLeft <= 300
                                    ? 'bg-rose-600 text-white border-rose-700 animate-pulse'
                                    : 'text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800'
                                }`}
                              >
                                <Clock className="w-3.5 h-3.5" /> {formatTime(secondsLeft)}
                              </span>
                              {(() => {
                                const totalSecs = Math.max(60, (selectedCert?.durationMinutes || 120) * 60);
                                const targetPerQ = totalSecs / Math.max(1, sessionQuestions.length);
                                const idealLeft = Math.round(totalSecs - currentIndex * targetPerQ);
                                const delta = secondsLeft - idealLeft;
                                return (
                                  <span
                                    className={`hidden sm:inline-flex items-center px-2 py-1 rounded-md border text-[10px] font-mono font-semibold ${
                                      delta >= 0
                                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800'
                                        : 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800'
                                    }`}
                                    title={`Target pace: ${Math.round(targetPerQ)}s per question`}
                                  >
                                    {delta >= 0 ? `${delta}s ahead` : `${Math.abs(delta)}s behind`}
                                  </span>
                                );
                              })()}
                            </>
                          )}

                          {/* Quiz Font Size Toggle (A- / A / A+) */}
                          <div
                            className="inline-flex items-center rounded-md border border-slate-200 dark:border-emerald-800 bg-slate-50 dark:bg-[#081711] p-0.5 shrink-0"
                            role="group"
                            aria-label="Quiz text size"
                          >
                            {[
                              { id: 'sm', label: 'A-', title: 'Compact text' },
                              { id: 'md', label: 'A', title: 'Default text' },
                              { id: 'lg', label: 'A+', title: 'Large text' },
                            ].map((sz) => (
                              <button
                                key={sz.id}
                                type="button"
                                onClick={() => setQuizFontSize(sz.id)}
                                title={sz.title}
                                className={`px-1.5 py-0.5 rounded text-[11px] font-bold transition ${
                                  quizFontSize === sz.id
                                    ? 'bg-emerald-700 text-white'
                                    : 'text-slate-600 dark:text-emerald-200 hover:text-slate-900 dark:hover:text-white'
                                }`}
                              >
                                {sz.label}
                              </button>
                            ))}
                          </div>

                          <button onClick={() => toggleBookmark(selectedCert.id, q, currentIndex)}
                            className={`p-1.5 rounded-md border transition ${
                              isBookmarked
                                ? 'bg-amber-50 border-amber-300 text-amber-700'
                                : 'border-slate-200 dark:border-emerald-800 text-slate-400 hover:text-slate-700 dark:hover:text-white'
                            }`}
                            title={
                              isBookmarked
                                ? 'Remove bookmark (Shortcut: S)'
                                : 'Save question to Bookmarks (Shortcut: S)'
                            }
                          >
                            <Bookmark
                              className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500' : ''}`}
                            />
                          </button>

                          <button
                            onClick={() => setFlagged((p) => ({ ...p, [q.id]: !p[q.id] }))}
                            className={`p-1.5 rounded-md border transition ${
                              flagged[q.id]
                                ? 'bg-amber-50 border-amber-300 text-amber-700'
                                : 'border-slate-200 dark:border-emerald-800 text-slate-400 hover:text-slate-700 dark:hover:text-white'
                            }`}
                            title="Flag in current session (Shortcut: F)"
                          >
                            <Flag className="w-3.5 h-3.5" />
                          </button>

                          {/* Midway Finish Test or Return to Score Report Button */}
                          {isReviewingReport ? (
                            <button
                              onClick={() => {
                                if (reviewBaseQuestions) {
                                  setSessionQuestions(reviewBaseQuestions);
                                  setReviewBaseQuestions(null);
                                }
                                setIsReviewingReport(false);
                                setMode('report');
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1 transition"
                            >
                              <ArrowLeft className="w-3.5 h-3.5" />
                              <span>Back to Report</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                if (answeredCount === sessionQuestions.length && flaggedIndices.length === 0) {
                                  completeSessionAndSave(sessionQuestions, answers, selectedCert);
                                } else {
                                  setConfirmFinish(true);
                                }
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-white font-semibold flex items-center gap-1 transition"
                              title="End test now and view your score"
                            >
                              <CheckSquare className="w-3.5 h-3.5" />
                              <span>Finish Test</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Inline Confirmation Banner for Midway Finish / Flag Review */}
                      {confirmFinish && (
                        <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-700/60 rounded-xl p-3 mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-amber-950 dark:text-amber-100 font-medium">
                            {answeredCount < sessionQuestions.length
                              ? `Finish test early? You have answered ${answeredCount} of ${sessionQuestions.length} questions`
                              : `All ${sessionQuestions.length} questions answered`}
                            {flaggedIndices.length > 0 ? ` • ${flaggedIndices.length} flagged for review` : ''}.
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            {flaggedIndices.length > 0 && (
                              <button
                                onClick={() => {
                                  setCurrentIndex(flaggedIndices[0]);
                                  setConfirmFinish(false);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-amber-200 text-amber-950 font-semibold hover:bg-amber-300"
                              >
                                Review Flagged ({flaggedIndices.length})
                              </button>
                            )}
                            <button
                              onClick={() => setConfirmFinish(false)}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#081711] border border-slate-200 dark:border-emerald-800 text-slate-700 dark:text-emerald-100 font-medium hover:bg-slate-50"
                            >
                              Continue Test
                            </button>
                            <button
                              onClick={() =>
                                completeSessionAndSave(sessionQuestions, answers, selectedCert)
                              }
                              className="px-3 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold"
                            >
                              Yes, Score Now
                            </button>
                          </div>
                        </div>
                      )}

                      {showGrid && (
                        <div className="p-3 mb-4 bg-slate-50 dark:bg-[#081711] border border-slate-200 dark:border-emerald-800 rounded-xl space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="text-slate-600 dark:text-emerald-200/80 font-medium">
                              Answered {answeredCount}/{sessionQuestions.length}
                              {flaggedIndices.length > 0 ? ` • ${flaggedIndices.length} flagged` : ''}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {unansweredIndices.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCurrentIndex(nextUnansweredIdx);
                                    setShowGrid(false);
                                  }}
                                  className="px-2 py-1 rounded-md bg-white dark:bg-[#0B1F17] border border-slate-300 dark:border-emerald-800 text-slate-700 dark:text-emerald-100 font-semibold hover:border-emerald-500"
                                >
                                  Next Unanswered ({unansweredIndices.length})
                                </button>
                              )}
                              {flaggedIndices.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCurrentIndex(nextFlaggedIdx);
                                    setShowGrid(false);
                                  }}
                                  className="px-2 py-1 rounded-md bg-amber-100 border border-amber-300 text-amber-950 font-semibold hover:bg-amber-200"
                                >
                                  Next Flagged ({flaggedIndices.length})
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-10 gap-1.5">
                            {sessionQuestions.map((item, idx) => {
                              const isAnswered = Boolean(answers[item.id]);
                              const isFlag = Boolean(flagged[item.id]);
                              const isCurr = idx === currentIndex;
                              return (
                                <button
                                  key={item.id}
                                  onClick={() => {
                                    setCurrentIndex(idx);
                                    setShowGrid(false);
                                  }}
                                  className={`h-7 rounded text-[11px] font-semibold border transition ${
                                    isCurr
                                      ? 'ring-2 ring-emerald-700 dark:ring-emerald-400 border-emerald-700 bg-white dark:bg-[#0B1F17] dark:text-white'
                                      : isFlag
                                      ? 'bg-amber-100 border-amber-400 text-amber-900'
                                      : isAnswered
                                      ? 'bg-emerald-700 text-white border-emerald-700'
                                      : 'bg-white dark:bg-[#0B1F17] border-slate-200 dark:border-emerald-900 text-slate-600 dark:text-emerald-200'
                                  }`}
                                >
                                  {idx + 1}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <span className="inline-block text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950 text-emerald-900 dark:text-emerald-200 border border-emerald-200/80 dark:border-emerald-800 px-2.5 py-0.5 rounded mb-3">
                        {q.domain}
                      </span>

                      <p className={`${quizFontSize === 'lg' ? 'text-base sm:text-lg' : quizFontSize === 'sm' ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'} font-medium text-slate-900 dark:text-white leading-relaxed mb-5 min-w-0 break-words`}>
                        {q.question}
                      </p>

                      <p className="mb-2 text-[11px] text-slate-500 dark:text-emerald-200/70">
                        Tip: Right-click an option (or tap <span className="font-mono font-bold">×</span> on mobile) to cross it out.
                      </p>
                      <div className="space-y-2.5 mb-5">
                        {(Array.isArray(q.options) ? q.options : []).map((rawOpt, optIdx) => {
                          const isObj = rawOpt && typeof rawOpt === 'object';
                          const optId = isObj && rawOpt.id ? String(rawOpt.id) : String.fromCharCode(65 + optIdx);
                          const optText = isObj
                            ? String(rawOpt.text ?? rawOpt.label ?? rawOpt.value ?? '')
                            : String(rawOpt ?? '');
                          const correctList = Array.isArray(q.correctAnswers) ? q.correctAnswers : [];
                          const isSelected = userAns === optId;
                          const isCorrect = correctList.includes(optId);

                          let cardStyle =
                            'border-slate-200 dark:border-emerald-800 hover:border-emerald-500 hover:bg-emerald-50/30 dark:hover:bg-emerald-950 bg-white dark:bg-[#081711] dark:text-emerald-50';
                          if (isRevealed) {
                            if (isCorrect)
                              cardStyle = 'border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950 text-emerald-950 dark:text-emerald-100';
                            else if (isSelected)
                              cardStyle = 'border-rose-400 bg-rose-50/80 dark:bg-rose-950/50 text-rose-950 dark:text-rose-100';
                            else cardStyle = 'border-slate-200 dark:border-emerald-900 opacity-60 dark:bg-[#081711] dark:text-emerald-200';
                          } else if (isSelected) {
                            cardStyle = 'border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/80 dark:border-emerald-400 dark:text-white';
                          }

                          const elimKey = `${q.id}-${optId}`;
                          const isEliminated = Boolean(eliminatedOpts[elimKey]);
                          return (
                            <button
                              key={`${optId}-${optIdx}`}
                              onClick={() => handleSelectOption(q, optId)}
                              onContextMenu={(e) => {
                                e.preventDefault();
                                setEliminatedOpts((prev) => ({ ...prev, [elimKey]: !prev[elimKey] }));
                              }}
                              title="Click to select • Right-click to strike out distractor"
                              className={`w-full min-w-0 text-left p-3.5 rounded-xl border ${quizFontSize === 'lg' ? 'text-sm sm:text-base' : quizFontSize === 'sm' ? 'text-xs' : 'text-xs sm:text-sm'} leading-relaxed transition flex items-start gap-3 ${cardStyle} ${!isRevealed && isEliminated ? 'line-through opacity-50' : ''}`}
                            >
                              <span className="font-bold shrink-0 mt-0.5">{optId}.</span>
                              <span className="flex-1 min-w-0 break-words">{optText}</span>
                              {!isRevealed && (
                                <span
                                  role="button"
                                  tabIndex={0}
                                  aria-label={isEliminated ? `Restore option ${optId}` : `Cross out option ${optId}`}
                                  title={isEliminated ? 'Restore option' : 'Cross out option'}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setEliminatedOpts((prev) => ({ ...prev, [elimKey]: !prev[elimKey] }));
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      e.stopPropagation();
                                      setEliminatedOpts((prev) => ({ ...prev, [elimKey]: !prev[elimKey] }));
                                    }
                                  }}
                                  className="shrink-0 ml-1 inline-flex h-5 w-5 items-center justify-center rounded-md border border-slate-200 dark:border-emerald-800 text-[11px] font-bold text-slate-400 hover:text-rose-600 hover:border-rose-300 dark:hover:text-rose-300"
                                >
                                  ×
                                </span>
                              )}
                              {isRevealed && isCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                              )}
                              {isRevealed && isSelected && !isCorrect && (
                                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {isRevealed && (
                        <div className={`bg-slate-50 dark:bg-[#081711] border border-slate-200 dark:border-emerald-800 rounded-xl p-4 mb-5 ${quizFontSize === 'lg' ? 'text-sm' : 'text-xs'} space-y-2`}>
                          <p className="font-bold text-emerald-800 dark:text-emerald-300">
                            Why {(Array.isArray(q.correctAnswers) ? q.correctAnswers : []).join(', ')} is correct:
                          </p>
                          <p className="text-slate-700 dark:text-emerald-100/90 leading-relaxed break-words">{q.explanation || ''}</p>
                          {(() => {
                            const doc = getOfficialDocLink(selectedCert);
                            return (
                              <a
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 pt-1 text-[11px] font-semibold text-emerald-700 hover:text-emerald-900 dark:text-emerald-300 underline underline-offset-2"
                              >
                                {doc.label} Reference →
                              </a>
                            );
                          })()}
                          {q.wrongOptionNotes && (
                            <div className="pt-2 border-t border-slate-200/80 dark:border-emerald-900 space-y-1 text-slate-600 dark:text-emerald-200/80">
                              <p className="font-semibold text-slate-700 dark:text-emerald-100">Why other options fail:</p>
                              {Object.entries(q.wrongOptionNotes).map(([key, note]) => (
                                <p key={key}>
                                  <strong>{key}:</strong> {note}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-emerald-900">
                        <button
                          disabled={currentIndex === 0}
                          onClick={() => setCurrentIndex((i) => i - 1)}
                          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-emerald-800 text-xs font-medium dark:text-emerald-100 disabled:opacity-40 flex items-center gap-1 hover:bg-slate-50 dark:hover:bg-emerald-950"
                        >
                          <ChevronLeft className="w-4 h-4" /> Prev
                        </button>

                        <span className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-400 dark:text-emerald-300/70">
                          <Keyboard className="w-3.5 h-3.5" />
                          Keys:{' '}
                          <kbd className="px-1 py-0.2 bg-slate-100 dark:bg-emerald-950 rounded border border-slate-200 dark:border-emerald-800">
                            A–D
                          </kbd>{' '}
                          Answer •{' '}
                          <kbd className="px-1 py-0.2 bg-slate-100 dark:bg-emerald-950 rounded border border-slate-200 dark:border-emerald-800">
                            ←/→
                          </kbd>{' '}
                          Nav •{' '}
                          {mode === 'practice' && (
                            <>
                              <kbd className="px-1 py-0.2 bg-slate-100 dark:bg-emerald-950 rounded border border-slate-200 dark:border-emerald-800">
                                Enter
                              </kbd>{' '}
                              Next •{' '}
                            </>
                          )}
                          <kbd className="px-1 py-0.2 bg-slate-100 dark:bg-emerald-950 rounded border border-slate-200 dark:border-emerald-800">
                            S
                          </kbd>{' '}
                          Save
                        </span>

                        {currentIndex < sessionQuestions.length - 1 ? (
                          <button
                            onClick={() => setCurrentIndex((i) => i + 1)}
                            className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center gap-1"
                          >
                            Next <ChevronRight className="w-4 h-4" />
                          </button>
                        ) : isReviewingReport ? (
                          <button
                            onClick={() => {
                              if (reviewBaseQuestions) {
                                setSessionQuestions(reviewBaseQuestions);
                                setReviewBaseQuestions(null);
                              }
                              setIsReviewingReport(false);
                              setMode('report');
                            }}
                            className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                          >
                            Back to Report
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              completeSessionAndSave(sessionQuestions, answers, selectedCert)
                            }
                            className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold"
                          >
                            Finish & View Score
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

            </QuizErrorBoundary>

            {/* SCORE REPORT */}
            {mode === 'report' &&
              (() => {
                const report = computeReport();
                const wrongQuestions = sessionQuestions.filter(
                  (q) => !(Array.isArray(q?.correctAnswers) && q.correctAnswers.includes(answers[q.id]))
                );
                return (
                  <div className="bg-white dark:bg-[#0B1F17] border border-slate-200/90 dark:border-emerald-800/80 rounded-2xl p-5 shadow-sm">
                    <div className="text-center pb-5 mb-5 border-b border-slate-100 dark:border-emerald-900">
                      <span
                        className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-2 ${
                          report.passed
                            ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                            : 'bg-amber-100 text-amber-900 border border-amber-200'
                        }`}
                      >
                        {report.passed ? 'BENCHMARK PASSED' : 'NEEDS MORE PRACTICE'}
                      </span>
                      <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        {report.scaledEstimate ? `Est. ${report.scaledEstimate} ` : ''}(
                        {report.pct}% • {report.correct}/
                        {report.attempted > 0 ? report.attempted : report.total} answered)
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-emerald-200/80 mt-1">
                        Attempted {report.attempted} of {report.total} questions • Target Pass Mark:{' '}
                        {selectedCert.passMarkDisplay}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <ReadinessCardActions
                          certTitle={selectedCert.title}
                          certCode={selectedCert.code}
                          scorePct={report.pct}
                          passed={report.passed}
                          domainStats={report.domainStats}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const seed = Math.floor(100000 + Math.random() * 900000);
                            const duelUrl = `${window.location.origin}/exams/${selectedCert.id}/?duel=${seed}:${report.pct}`;
                            navigator.clipboard?.writeText(duelUrl);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 text-xs font-bold cursor-pointer"
                        >
                          Challenge a Colleague (10-Q Duel)
                        </button>
                        <button
                          onClick={() => handleCopyScorecard(report)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold transition"
                        >
                          {copiedScore ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                              <span>Copied Scorecard!</span>
                            </>
                          ) : (
                            <>
                              <Share2 className="w-3.5 h-3.5" />
                              <span>Copy / Share Scorecard</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <h3 className="text-xs font-bold text-slate-700 dark:text-emerald-100 mb-3">Domain-Wise Accuracy</h3>
                    <div className="space-y-3 mb-6">
                      {Object.entries(report.domainStats).map(([domName, st]) => {
                        const denom = st.attempted > 0 ? st.attempted : st.total;
                        const dPct = denom ? Math.round((st.correct / denom) * 100) : 0;
                        return (
                          <div key={domName} className="text-xs">
                            <div className="flex justify-between mb-1">
                              <span className="text-slate-700 dark:text-emerald-100 font-medium">{domName}</span>
                              <span className="font-semibold dark:text-white">
                                {st.correct}/{denom} ({dPct}%)
                              </span>
                            </div>
                            <div className="w-full bg-slate-200/70 dark:bg-emerald-950 h-2 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  dPct >= 70 ? 'bg-emerald-600 dark:bg-emerald-400' : 'bg-amber-500'
                                }`}
                                style={{ width: `${dPct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-col sm:flex-row flex-wrap gap-2.5">
                      <button
                        onClick={() => setMode(null)}
                        className="flex-1 py-2.5 px-3 rounded-xl border border-slate-300 dark:border-emerald-800 text-xs font-semibold text-slate-700 dark:text-emerald-100 hover:bg-slate-50 dark:hover:bg-emerald-950"
                      >
                        Back to Blueprint
                      </button>
                      {wrongQuestions.length > 0 && (
                        <button
                          onClick={() => {
                            const allRevealed = {};
                            wrongQuestions.forEach((q) => {
                              allRevealed[q.id] = true;
                            });
                            setReviewBaseQuestions(sessionQuestions);
                            setSessionQuestions(wrongQuestions);
                            setRevealed(allRevealed);
                            setCurrentIndex(0);
                            setIsReviewingReport(true);
                            setMode('practice');
                          }}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Review Wrong Only ({wrongQuestions.length})
                        </button>
                      )}
                      <button
                        onClick={() => {
                          const allRevealed = {};
                          sessionQuestions.forEach((q) => {
                            allRevealed[q.id] = true;
                          });
                          setRevealed(allRevealed);
                          setCurrentIndex(0);
                          setIsReviewingReport(true);
                          setMode('practice');
                        }}
                        className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Review Explanations
                      </button>
                      {currentStats?.missedIds.length > 0 && (
                        <button
                          onClick={() => startSession('practice', 'MISSED')}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold flex items-center justify-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-amber-700" /> Drill Mistakes (
                          {currentStats.missedIds.length})
                        </button>
                      )}
                    </div>

                    <div className="space-y-3 pt-2">
                      <ReadmeBadgeWidget
                        examSlug={selectedCert.id}
                        certCode={selectedCert.code}
                        scorePct={report.pct}
                        passed={report.passed}
                        defaultOpen
                      />
                      <CalibrationPulse
                        catalog={catalog}
                        defaultExamSlug={selectedCert.id}
                        defaultScorePct={report.pct}
                      />
                    </div>
                  </div>
                );
              })()}
          </div>
        )}
        </Suspense>
      </main>

      {/* Certificate-Specific 10-Question Pre-Mock Test Modal */}
      <PreMockModal
        isOpen={preMockOpen}
        onClose={() => setPreMockOpen(false)}
        catalog={catalog}
        onSelectCert={openBlueprint}
        onOpenGuides={(certId) => openStudyGuideForCert(certId, 'recap')}
      />

      {/* Community Certificate Request & Upvoting Modal */}
      <RequestCertModal
        isOpen={requestCertOpen}
        onClose={() => setRequestCertOpen(false)}
        initialQuery={requestCertSeed}
        catalog={catalog}
        user={user}
        pageContext={selectedCert ? selectedCert.id : activeTab}
        onSelectCert={openBlueprint}
      />

      <CreatorSubmitModal
        isOpen={creatorModalOpen}
        onClose={() => setCreatorModalOpen(false)}
        catalog={catalog}
      />

      <CertFinderModal
        isOpen={certFinderOpen}
        onClose={() => setCertFinderOpen(false)}
        catalog={catalog}
        onSelectCert={(cert) => {
          setSelectedCert(cert);
          setShowPuzzlesPage(false);
        }}
      />

      {!isQuizActive && <HomeFaqStrip />}
      <FooterPolicies totalLive={totalLive} />
      <BookmarkPrompt />
      <FeedbackWidget
        user={user}
        compact={isQuizActive}
        pageContext={
          selectedCert
            ? `${selectedCert.id}${mode ? `/${mode}` : ''}`
            : activeTab
        }
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthGate supabase={supabase}>
      {({ user, requireAuth, signOut }) => (
        <CertPrepWorkspace user={user} requireAuth={requireAuth} signOut={signOut} />
      )}
    </AuthGate>
  );
}
import { useEffect, useMemo, useState, useRef } from 'react';
import {
  ShieldCheck,
  Lock,
  QrCode,
  Unlock,
  CheckCircle2,
  AlertCircle,
  Download,
  Send,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  RotateCcw,
  MapPin,
  Trash2,
  BookOpen,
  Flame,
  Layers,
  Users,
  Volume2,
  Square,
  ExternalLink,
  GitBranch,
  Film,
  Zap,
  Play,
  List,
  Home,
  Compass,
  X,
} from 'lucide-react';
import {
  validateMmmaapPackage,
  createTelemetrySession,
  MMMAAP_PHASES,
} from './schema/mmmaapPackage.js';
import { encryptForRecipients } from './utils/crypto.js';
import { evaluateAccessGate, parseQrAccessFragment } from './utils/geoGate.js';
import {
  saveSealedPackage,
  loadSealedPackage,
  clearSealedPackage,
} from './utils/localVault.js';
import {
  createScaffoldState,
  getCurrentQuestion,
  answerScaffoldQuestion,
} from './utils/scaffoldTree.js';
import { t, DEFAULT_LOCALE } from './i18n/index.js';
import { GUELPH_FRANCHISE_DEMO } from './data/guelphFranchiseSample.js';
import { DEMO_REGISTRY, resolveFeaturedDemo } from './data/demoRegistry.js';
import { GUELPH_RADAR_TRAIL } from './data/guelphRadarTrail.js';
import BlindMapWidget from './components/BlindMapWidget.jsx';
import ScaffoldMiniMap from './components/ScaffoldMiniMap.jsx';
import FactLegendWidget from './components/FactLegendWidget.jsx';
import TimelineScrubberWidget from './components/TimelineScrubberWidget.jsx';
import GeoMapCanvasWidget from './components/GeoMapCanvasWidget.jsx';
import VideoConceptMapperWidget from './components/VideoConceptMapperWidget.jsx';
import MissionMapSheet from './components/MissionMapSheet.jsx';
import TransitionToast from './components/TransitionToast.jsx';
import PeerCollaborationWidget from './components/PeerCollaborationWidget.jsx';
import RecallToolsWidget from './components/RecallToolsWidget.jsx';
import RocketAnatomyWidget from './components/RocketAnatomyWidget.jsx';
import LaunchThrustSimWidget from './components/LaunchThrustSimWidget.jsx';
import MoonPhotoForensicsLab from './components/MoonPhotoForensicsLab.jsx';
import RubiksQuestWidget from './components/RubiksQuestWidget.jsx';
import RushHourStationSim from './components/RushHourStationSim.jsx';
import { TRANSITION_AUDIO } from './data/transitionAudio.js';
import crowdTutorLogo from './assets/brand/crowd_tutor_logo_simplified.png';
import invitationLeaf from './assets/brand/invitation_leaf_transparent.png';
import ExplorationRadarWidget from './components/ExplorationRadarWidget.jsx';
import QrScannerModal from './components/QrScannerModal.jsx';
import { buildHashUrl, resolveBackAction } from './utils/backNavigation.js';
import { buildProgressGraph, upgradeDifficulty } from './utils/progressGraph.js';
import { playSoundFx, isSfxMuted, setSfxMuted } from './utils/soundFx.js';

const MODE_ACCENTS = {
  meaningful: { bar: 'bg-amber-500', badge: 'bg-amber-50 text-amber-900 border-amber-200' },
  motivational: { bar: 'bg-rose-500', badge: 'bg-rose-50 text-rose-900 border-rose-200' },
  multisensory: { bar: 'bg-sky-500', badge: 'bg-sky-50 text-sky-900 border-sky-200' },
  active: { bar: 'bg-teal-600', badge: 'bg-teal-50 text-teal-900 border-teal-200' },
  applied: { bar: 'bg-violet-500', badge: 'bg-violet-50 text-violet-900 border-violet-200' },
  peer: { bar: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
};

const DIFF_BADGE = {
  easy: { glyph: '●', label: 'Easy', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  medium: { glyph: '◆', label: 'Medium', cls: 'bg-teal-50 text-teal-800 border-teal-200' },
  hard: { glyph: '★', label: 'Hard', cls: 'bg-amber-50 text-amber-900 border-amber-200' },
};

function makeRandomId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `sess-${Math.random().toString(36).slice(2, 10)}`;
}

function downloadJsonFile(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function requestGeolocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported in this browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => reject(new Error(err.message || 'Location permission denied.')),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

function EpistemicBadge({ tag, locale }) {
  if (!tag) return null;
  const styles = {
    confirmed: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    disputed: 'border-amber-200 bg-amber-50 text-amber-900',
    local_legend_unverified: 'border-purple-200 bg-purple-50 text-purple-900',
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${styles[tag] || styles.confirmed}`}>
      {t(`epistemic.${tag}`, locale)}
    </span>
  );
}

function sortPackageActivities(pkg) {
  if (!pkg || !Array.isArray(pkg.activities)) return pkg;
  const conceptOrder = new Map((pkg.concepts || []).map((c, idx) => [c.id, idx]));
  const phaseOrder = new Map(MMMAAP_PHASES.map((p, idx) => [p, idx]));
  const sortedActivities = [...pkg.activities]
    .map((a, origIdx) => ({ a, origIdx }))
    .sort((x, y) => {
      const cx = conceptOrder.has(x.a.conceptId) ? conceptOrder.get(x.a.conceptId) : 999;
      const cy = conceptOrder.has(y.a.conceptId) ? conceptOrder.get(y.a.conceptId) : 999;
      if (cx !== cy) return cx - cy;
      const px = phaseOrder.has(x.a.phase) ? phaseOrder.get(x.a.phase) : 999;
      const py = phaseOrder.has(y.a.phase) ? phaseOrder.get(y.a.phase) : 999;
      if (px !== py) return px - py;
      return x.origIdx - y.origIdx;
    })
    .map((item) => item.a);
  return { ...pkg, activities: sortedActivities };
}

function findRegisteredDemoByPackageId(packageId) {
  if (!packageId) return null;
  const hit = Object.values(DEMO_REGISTRY).find((d) => d.pkg?.packageId === packageId);
  return hit?.pkg || null;
}

export default function LiteApp() {
  const [view, setView] = useState(() => {
    try {
      const saved = JSON.parse(globalThis.sessionStorage?.getItem('ct_lite_resume_v1') || 'null');
      const matched = findRegisteredDemoByPackageId(saved?.packageId);
      if (matched && saved?.view && saved.view !== 'entry') {
        return saved.view;
      }
      return 'entry';
    } catch {
      return 'entry';
    }
  }); // 'entry' | 'gate' | 'hero' | 'trailer' | 'details' | 'runner' | 'complete'
  const [activePackage, setActivePackage] = useState(() => {
    try {
      const saved = JSON.parse(globalThis.sessionStorage?.getItem('ct_lite_resume_v1') || 'null');
      const matched = findRegisteredDemoByPackageId(saved?.packageId);
      return matched ? sortPackageActivities(matched) : null;
    } catch {
      return null;
    }
  });
  const [savedPackagePreview, setSavedPackagePreview] = useState(null);
  const [pendingGate, setPendingGate] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  // Runner state
  const [stepIndex, setStepIndex] = useState(() => {
    try {
      const saved = JSON.parse(globalThis.sessionStorage?.getItem('ct_lite_resume_v1') || 'null');
      return Number.isInteger(saved?.stepIndex) ? saved.stepIndex : 0;
    } catch {
      return 0;
    }
  });
  const [difficulty, setDifficulty] = useState(() => {
    try {
      const saved = JSON.parse(globalThis.sessionStorage?.getItem('ct_lite_resume_v1') || 'null');
      return saved?.difficulty || 'medium';
    } catch {
      return 'medium';
    }
  });
  const [bankItemIndex, setBankItemIndex] = useState(0);
  const [responses, setResponses] = useState(() => {
    try {
      const saved = JSON.parse(globalThis.sessionStorage?.getItem('ct_lite_resume_v1') || 'null');
      return saved?.responses && typeof saved.responses === 'object' ? saved.responses : {};
    } catch {
      return {};
    }
  });
  const [quizFeedback, setQuizFeedback] = useState({});
  const [activeState, setActiveState] = useState({});
  const [ladderState, setLadderState] = useState({});
  const [matchState, setMatchState] = useState({}); // { [actId]: { selectedCue, matched: { [cue]: true }, wrongFlash, streak } }
  const [scaffoldStates, setScaffoldStates] = useState({}); // { [actId]: scaffoldState }
  const [scaffoldMsg, setScaffoldMsg] = useState({});
  const [pendingScaffold, setPendingScaffold] = useState({}); // { [actId]: { pickedOptionId, result } }
  const [widgetStatus, setWidgetStatus] = useState({}); // { [actId]: boolean }
  const [completedDifficulties, setCompletedDifficulties] = useState({}); // { [actId]: 'easy' | 'medium' | 'hard' }
  const [masteredConceptIds, setMasteredConceptIds] = useState(() => {
    try {
      const raw = globalThis.localStorage?.getItem('ct_lite_mastered_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [prereqReturnConceptId, setPrereqReturnConceptId] = useState(null);
  const [jitSession, setJitSession] = useState(null); // { microId, returnStepIndex, returnTitle, microActs, microIdx, enterBridge, returnBridge }
  const [remedialSession, setRemedialSession] = useState(null); // { activityId, returnActivityId, returnStepIndex, returnTitle, misconceptionLabel }
  const [pendingRemedial, setPendingRemedial] = useState({}); // { [actId]: { targetId, misconceptionLabel } }
  const [sfxMutedState, setSfxMutedState] = useState(() => isSfxMuted());
  const [adaptiveToast, setAdaptiveToast] = useState(null); // { id, text, tone, eyebrow, exiting }
  const [pulsingDock, setPulsingDock] = useState(null); // 'concepts' | 'mode' | 'difficulty' | null
  const toastTimerRef = useRef(null);
  const toastClearRef = useRef(null);
  const lastPriorityToastAtRef = useRef(0);
  const showToast = ({ text, tone = 'info', eyebrow = null, priority = 'normal' }) => {
    if (!text) return;
    const now = Date.now();
    if (priority === 'low' && now - lastPriorityToastAtRef.current < 1200) {
      return;
    }
    if (priority === 'high') {
      lastPriorityToastAtRef.current = now;
    }
    const id = now + Math.random();
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (toastClearRef.current) clearTimeout(toastClearRef.current);
    setAdaptiveToast({ id, text, tone, eyebrow, exiting: false });
    toastTimerRef.current = setTimeout(() => {
      setPulsingDock(null);
      setAdaptiveToast((prev) => (prev && prev.id === id ? { ...prev, exiting: true } : prev));
      toastClearRef.current = setTimeout(() => {
        setAdaptiveToast((prev) => (prev && prev.id === id ? null : prev));
      }, 350);
    }, 3500);
  };
  const dismissToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    if (toastClearRef.current) clearTimeout(toastClearRef.current);
    setAdaptiveToast(null);
    setPulsingDock(null);
  };
  const prevPhaseRef = useRef(null);
  const pendingReturnBridgeAudioRef = useRef(null);
  const pendingDiffAudioRef = useRef(null);
  const [affectTip, setAffectTip] = useState('');
  const [gateWarning, setGateWarning] = useState('');
  const unlockAllMode = useMemo(() => {
    try {
      return new URLSearchParams(window.location.search).get('unlock') === 'all';
    } catch {
      return false;
    }
  }, []);
  const [correctStreak, setCorrectStreak] = useState(0);
  const [sessionId, setSessionId] = useState(() => makeRandomId());
  const [events, setEvents] = useState([]);
  const [mobileDrawer, setMobileDrawer] = useState(null); // null | 'left' | 'right' | 'concepts' | 'mode' | 'difficulty' | 'emotions'
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [showQrScanner, setShowQrScanner] = useState(false);
  const swipeStartRef = useRef(null);
  const isPopNavRef = useRef(false);
  const hasInitHistoryRef = useRef(false);
  const navStateRef = useRef({ view, stepIndex, mobileDrawer, hasTrailer: false });
  navStateRef.current = {
    view,
    stepIndex,
    mobileDrawer,
    hasTrailer: Boolean(activePackage?.overviewTrailer),
  };

  // Sync in-app view/step with browser hash history so edge-swipe Back stays inside LiteApp
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onPopState = (e) => {
      const cur = navStateRef.current;
      const action = resolveBackAction({
        view: cur.view,
        stepIndex: cur.stepIndex,
        mobileDrawer: cur.mobileDrawer,
        hasTrailer: cur.hasTrailer,
        poppedState: e.state,
      });

      if (action.type === 'close_drawer') {
        setMobileDrawer(null);
        window.history.pushState(
          { ctView: cur.view, ctStep: cur.stepIndex },
          '',
          buildHashUrl(cur.view, cur.stepIndex)
        );
        return;
      }

      if (action.type === 'navigate') {
        isPopNavRef.current = true;
        stopSpeech();
        setView(action.view);
        setStepIndex(action.stepIndex);
        if (!e.state || typeof e.state.ctView !== 'string') {
          window.history.pushState(
            { ctView: action.view, ctStep: action.stepIndex },
            '',
            buildHashUrl(action.view, action.stepIndex)
          );
        }
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isPopNavRef.current) {
      isPopNavRef.current = false;
      return;
    }
    const nextState = { ctView: view, ctStep: stepIndex };
    const nextUrl = buildHashUrl(view, stepIndex);
    if (!hasInitHistoryRef.current) {
      hasInitHistoryRef.current = true;
      // Use replaceState on mount (never an unactivated pushState that Chrome skips!)
      window.history.replaceState(nextState, '', nextUrl);
      return;
    }
    const cur = window.history.state;
    if (cur?.ctView === view && cur?.ctStep === stepIndex && window.location.hash === nextUrl) return;
    window.history.pushState(nextState, '', nextUrl);
  }, [view, stepIndex]);

  // Close mobile drawers cleanly on Escape or leaving runner view
  useEffect(() => {
    if (view !== 'runner') {
      setMobileDrawer(null);
      return undefined;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileDrawer(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view]);

  // Persist current tab position & answers in sessionStorage (tab-local only, zero cookies/server)
  useEffect(() => {
    if (!activePackage || view === 'entry' || view === 'gate') return;
    try {
      globalThis.sessionStorage?.setItem(
        'ct_lite_resume_v1',
        JSON.stringify({
          packageId: activePackage.packageId,
          view,
          stepIndex,
          difficulty,
          responses,
        })
      );
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
  }, [activePackage, view, stepIndex, difficulty, responses]);

  // Export & TTS state
  const [exportStatus, setExportStatus] = useState('');
  const [encryptedEnvelope, setEncryptedEnvelope] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingTarget, setSpeakingTarget] = useState(null); // 'cold_open' | 'question' | 'trailer' | null
  const [autoRead, setAutoRead] = useState(false);
  const [sleepResume, setSleepResume] = useState(null); // { kind: 'mp3' | 'tts', text?: string, time?: number }
  const [ageGatePackage, setAgeGatePackage] = useState(null);
  const fileInputRef = useRef(null);
  const audioRef = useRef(null);
  const trailerAudioObjRef = useRef(null);
  const questionAudioRef = useRef(null);
  const lastSpokenRef = useRef('');
  const wasHiddenWithAudioRef = useRef(false);

  // Remember playback position when mobile screen sleeps so learner can resume
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const onVis = () => {
      if (document.visibilityState === 'hidden') {
        const mp3 = audioRef.current;
        if (mp3 && !mp3.paused && !mp3.ended) {
          wasHiddenWithAudioRef.current = true;
          setSleepResume({ kind: 'mp3', time: mp3.currentTime || 0 });
        } else if (typeof window !== 'undefined' && window.speechSynthesis?.speaking && lastSpokenRef.current) {
          wasHiddenWithAudioRef.current = true;
          setSleepResume({ kind: 'tts', text: lastSpokenRef.current });
        }
      } else if (document.visibilityState === 'visible' && wasHiddenWithAudioRef.current) {
        wasHiddenWithAudioRef.current = false;
        const mp3 = audioRef.current;
        if (mp3 && mp3.paused && !mp3.ended && mp3.currentTime > 0) {
          setSleepResume({ kind: 'mp3', time: mp3.currentTime });
        }
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const [localeOverride, setLocaleOverride] = useState(null);
  const locale = localeOverride || activePackage?.locale || DEFAULT_LOCALE;

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (trailerAudioObjRef.current) {
      trailerAudioObjRef.current.pause();
      trailerAudioObjRef.current.currentTime = 0;
      trailerAudioObjRef.current = null;
    }
    if (questionAudioRef.current) {
      questionAudioRef.current.pause();
      questionAudioRef.current.currentTime = 0;
      questionAudioRef.current = null;
    }
    setIsSpeaking(false);
    setSpeakingTarget(null);
  };

  // Start trailer audio SYNCHRONOUSLY inside the user's tap gesture so iOS/Chrome never block autoplay
  const startMissionFromHero = () => {
    stopSpeech();
    setAutoRead(true);
    setStepIndex(0);
    const tr = activePackage?.overviewTrailer;
    if (tr) {
      setView('trailer');
      if (tr.audioUrl) {
        const audio = new Audio(tr.audioUrl);
        trailerAudioObjRef.current = audio;
        audio.onplay = () => {
          setIsSpeaking(true);
          setSpeakingTarget('trailer');
        };
        audio.onended = () => {
          setIsSpeaking(false);
          setSpeakingTarget(null);
          trailerAudioObjRef.current = null;
        };
        audio.onerror = () => {
          setIsSpeaking(false);
          setSpeakingTarget(null);
          trailerAudioObjRef.current = null;
        };
        audio.play().catch(() => {
          setIsSpeaking(false);
          setSpeakingTarget(null);
        });
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const script = [tr.headline, tr.hookQuestion, ...(tr.teaserBeats || []), tr.cliffhanger]
          .filter(Boolean)
          .join('. ');
        const u = new SpeechSynthesisUtterance(script);
        u.rate = 0.98;
        u.onend = () => {
          setIsSpeaking(false);
          setSpeakingTarget(null);
        };
        u.onerror = () => {
          setIsSpeaking(false);
          setSpeakingTarget(null);
        };
        setIsSpeaking(true);
        setSpeakingTarget('trailer');
        window.speechSynthesis.speak(u);
      }
    } else {
      setView('runner');
    }
  };

  useEffect(() => {
    stopSpeech();
    return () => stopSpeech();
  }, [stepIndex, view]);

  const recordEvent = (type, detail = {}) => {
    setEvents((prev) => [...prev, { type, timestamp: new Date().toISOString(), ...detail }]);
  };

  const [remoteDemo, setRemoteDemo] = useState(null);
  const [ltiLaunchId] = useState(() => {
    if (typeof window === 'undefined') return '';
    const m = String(window.location.hash || '').match(/lti=([a-z0-9-]+)/i);
    return m ? m[1] : '';
  });
  const [ltiStatus, setLtiStatus] = useState('');
  const featuredDemo = useMemo(() => {
    if (remoteDemo) return remoteDemo;
    return typeof window !== 'undefined'
      ? resolveFeaturedDemo(window.location.search, window.location.hash, window.location.pathname)
      : resolveFeaturedDemo('', '');
  }, [remoteDemo]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const params = new URLSearchParams(window.location.search || '');
    const querySlug = (params.get('demo') || '').trim().toLowerCase();
    const hashMatch = String(window.location.hash || '').match(/^#\/demo\/([a-z0-9_-]+)/i);
    const slug = querySlug || (hashMatch ? hashMatch[1].toLowerCase() : '');
    if (!slug || slug === 'wyndham' || slug === 'dbt') return undefined;

    let active = true;
    const apiBase =
      import.meta.env.VITE_EDSTUDIO_API_BASE || 'https://edstudio.crowdtutor.org/api/edstudio';
    fetch(`${apiBase}/demos/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.pkg) return;
        setRemoteDemo({
          slug: data.slug,
          badge: `Partner Demo · ${data.slug}`,
          description:
            data.description ||
            data.pkg.overviewTrailer?.hookQuestion ||
            'Interactive zero-login adaptive learning demo.',
          ctaLabel: `Play ${data.title || data.slug}`,
          pkg: data.pkg,
        });
      })
      .catch(() => {
        // Fall back to default demo
      });
    return () => {
      active = false;
    };
  }, []);

  const launchFeaturedDemo = async (targetPkg = featuredDemo.pkg) => {
    setStatusMessage('Checking for latest featured demo updates...');
    try {
      const apiBase =
        import.meta.env.VITE_EDSTUDIO_API_BASE || 'https://edstudio.crowdtutor.org/api/edstudio';
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 2500);
      const res = await fetch(
        `${apiBase}/packages/${encodeURIComponent(targetPkg.packageId)}/latest`,
        { signal: controller.signal }
      );
      clearTimeout(timer);
      if (res.ok) {
        const remotePkg = await res.json();
        if (
          remotePkg?.packageId === targetPkg.packageId &&
          Array.isArray(remotePkg.activities) &&
          remotePkg.activities.length > 0
        ) {
          setStatusMessage('');
          await launchPackage(remotePkg);
          return;
        }
      }
    } catch {
      // Offline or no admin override published yet — fall back silently to bundled demo
    }
    setStatusMessage('');
    await launchPackage(targetPkg);
  };

  const launchPackage = async (pkg, { persist = true, ageConfirmed = false } = {}) => {
    const check = validateMmmaapPackage(pkg);
    if (!check.valid) {
      setErrorMessage(`Invalid lesson package: ${check.errors[0]}`);
      return;
    }
    const rating = String(pkg.contentRating || 'G').toUpperCase();
    if (!ageConfirmed && rating !== 'G') {
      setAgeGatePackage({ pkg, persist, rating });
      return;
    }
    setAgeGatePackage(null);
    setErrorMessage('');
    setActivePackage(sortPackageActivities(pkg));
    setStepIndex(0);
    setDifficulty('medium');
    setResponses({});
    setQuizFeedback({});
    setActiveState({});
    setLadderState({});
    setMatchState({});
    setScaffoldStates({});
    setScaffoldMsg({});
    setAffectTip('');
    setEncryptedEnvelope(null);
    setExportStatus('');
    setSessionId(makeRandomId());
    setEvents([{ type: 'session_started', timestamp: new Date().toISOString(), packageId: pkg.packageId }]);
    setView('hero');

    if (persist) {
      try {
        await saveSealedPackage(pkg);
        setSavedPackagePreview({ packageId: pkg.packageId, title: pkg.title });
      } catch {
        // Non-fatal in private browsing without IndexedDB
      }
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const stored = await loadSealedPackage();
        if (mounted && stored) {
          setSavedPackagePreview({ packageId: stored.packageId, title: stored.title });
        }
      } catch {
        // empty or unavailable
      }
      if (typeof window !== 'undefined') {
        const searchParams = new URLSearchParams(window.location.search || '');
        const trailQuery = (searchParams.get('trail') || '').trim().toLowerCase();
        const trailHashMatch = String(window.location.hash || '').match(/trail=([a-z0-9_-]+)/i);
        if (trailQuery || trailHashMatch) {
          setView('radar');
          return;
        }
      }
      if (window.location.hash && window.location.hash.includes('pkg=')) {
        const parsed = parseQrAccessFragment(window.location.hash);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        if (!mounted || !parsed.packageUrl) return;
        if (parsed.expiresAt || parsed.geoLock) {
          const init = evaluateAccessGate({ expiresAt: parsed.expiresAt, geoLock: parsed.geoLock });
          if (!init.allowed) {
            setPendingGate(parsed);
            setView('gate');
            return;
          }
        }
        await fetchAndLaunchPackage(parsed.packageUrl);
      }
    })();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-play trailer MP3 if landing directly on the trailer view (e.g., after refresh)
  useEffect(() => {
    if (view !== 'trailer') return;
    const url = activePackage?.overviewTrailer?.audioUrl;
    if (!url || trailerAudioObjRef.current) return;
    const audio = new Audio(url);
    trailerAudioObjRef.current = audio;
    audio.onplay = () => {
      setIsSpeaking(true);
      setSpeakingTarget('trailer');
    };
    audio.onended = () => {
      setIsSpeaking(false);
      setSpeakingTarget(null);
      trailerAudioObjRef.current = null;
    };
    audio.onerror = () => {
      setIsSpeaking(false);
      setSpeakingTarget(null);
      trailerAudioObjRef.current = null;
    };
    audio.play().catch(() => {
      // Browser blocked unmuted autoplay without a tap — Play Narration button remains available
      setIsSpeaking(false);
      setSpeakingTarget(null);
      trailerAudioObjRef.current = null;
    });
  }, [view, activePackage?.overviewTrailer?.audioUrl]);

  const fetchAndLaunchPackage = async (packageUrl) => {
    setIsBusy(true);
    setErrorMessage('');
    setStatusMessage('Downloading lesson package...');
    try {
      const res = await fetch(packageUrl, { credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!res.ok) throw new Error(`Could not fetch lesson (${res.status}).`);
      const pkg = await res.json();
      const assetsBaseUrl = pkg.assetsBaseUrl || `${packageUrl.replace(/\/$/, '')}/assets`;
      setStatusMessage('');
      await launchPackage({ ...pkg, assetsBaseUrl });
    } catch (err) {
      setStatusMessage('');
      setErrorMessage(err.message || 'Failed to load lesson package.');
      setView('entry');
    } finally {
      setIsBusy(false);
    }
  };

  const handleVerifyGate = async () => {
    if (!pendingGate) return;
    setIsBusy(true);
    setErrorMessage('');
    try {
      let userCoords = null;
      if (pendingGate.geoLock) userCoords = await requestGeolocation();
      const result = evaluateAccessGate(
        { expiresAt: pendingGate.expiresAt, geoLock: pendingGate.geoLock },
        { userCoords }
      );
      if (!result.allowed) {
        const reasonMap = {
          expired: 'This classroom QR code has expired. Please ask your instructor for a fresh code.',
          outside_radius: `You appear to be ~${Math.round(result.distanceMeters || 0)}m away (limit: ${pendingGate.geoLock?.radiusMeters}m).`,
          location_required: 'Location access is required to verify classroom proximity.',
        };
        setErrorMessage(reasonMap[result.reason] || 'Access check failed.');
        return;
      }
      await fetchAndLaunchPackage(pendingGate.packageUrl);
    } catch (err) {
      setErrorMessage(err.message || 'Could not verify location.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMessage('');
    try {
      await launchPackage(JSON.parse(await file.text()));
    } catch {
      setErrorMessage('Could not parse file. Please upload a valid MMMAAP lesson JSON.');
    } finally {
      e.target.value = '';
    }
  };

  const handleResumeSaved = async () => {
    try {
      const stored = await loadSealedPackage();
      if (!stored) {
        setSavedPackagePreview(null);
        return;
      }
      await launchPackage(stored, { persist: false });
    } catch {
      setErrorMessage('Could not decrypt saved lesson on this device.');
    }
  };

  const handleClearSaved = async () => {
    await clearSealedPackage().catch(() => {});
    setSavedPackagePreview(null);
  };

  const baseActivity = remedialSession
    ? (activePackage?.remedialActivities || []).find((a) => a.id === remedialSession.activityId) ||
      (activePackage?.activities || []).find((a) => a.id === remedialSession.activityId) ||
      null
    : jitSession
      ? jitSession.microActs[jitSession.microIdx] || null
      : activePackage?.activities?.[stepIndex] || null;
  // Support both single-object AND multi-item array `byDifficulty` banks (Issue #16)
  const rawDifficultySlot = baseActivity?.byDifficulty?.[difficulty];
  const difficultyBank = Array.isArray(rawDifficultySlot) ? rawDifficultySlot : null;
  const activeBankItem = difficultyBank
    ? difficultyBank[Math.min(bankItemIndex, difficultyBank.length - 1)]
    : null;
  const currentActivity = baseActivity
    ? activeBankItem
      ? { ...baseActivity, ...activeBankItem, id: activeBankItem.id || `${baseActivity.id}-${difficulty}-${bankItemIndex}` }
      : rawDifficultySlot && typeof rawDifficultySlot === 'object'
      ? { ...baseActivity, ...rawDifficultySlot }
      : baseActivity
    : null;

  useEffect(() => {
    setBankItemIndex(0);
  }, [stepIndex, difficulty]);

  // Just-in-Time (JIT) micro-concept trigger: pause at the core question that needs
  // an unmastered micro-concept, run its short dossier detour, then return smoothly.
  useEffect(() => {
    if (view !== 'runner' || remedialSession || jitSession || !activePackage) return;
    const stepAct = activePackage.activities?.[stepIndex];
    const jitIds = Array.isArray(stepAct?.jitMicroIds) ? stepAct.jitMicroIds : [];
    if (!jitIds.length) return;
    const nextMicroId = jitIds.find((mid) => !masteredConceptIds.includes(mid));
    if (!nextMicroId) return;
    const microConcept = (activePackage.concepts || []).find((c) => c.id === nextMicroId);
    const microActs = Array.isArray(microConcept?.activities) && microConcept.activities.length > 0
      ? microConcept.activities
      : (activePackage.activities || []).filter((a) => a.conceptId === nextMicroId);
    if (!microActs.length) return;
    const enterBridge =
      stepAct.jitEnterBridges?.[nextMicroId] ||
      microConcept?.enterBridge ||
      `Quick context pause before we continue — meet ${microConcept?.title || nextMicroId}.`;
    const returnBridge =
      stepAct.jitReturnBridges?.[nextMicroId] ||
      microConcept?.returnBridge ||
      `Context unlocked! Back to ${stepAct.title || 'the story'}.`;
    setJitSession({
      microId: nextMicroId,
      microTitle: microConcept?.title || nextMicroId,
      returnStepIndex: stepIndex,
      returnTitle: stepAct.title || 'the story',
      microActs,
      microIdx: 0,
      enterBridge,
      returnBridge,
    });
    triggerAdaptiveShift({ text: enterBridge, tone: 'info', cue: 'unlock' });
    recordEvent('jit_micro_started', { microId: nextMicroId, coreActivityId: stepAct.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, stepIndex, activePackage, remedialSession, jitSession, masteredConceptIds]);

  // Auto-Read: automatically play studio MP3 (or fallback browser TTS) on each step when enabled
  useEffect(() => {
    if (view !== 'runner' || !autoRead || !currentActivity) return;
    const playMainStepAudio = () => {
      if (currentActivity.audioUrl) {
        const el = audioRef.current;
        if (el) {
          el.currentTime = 0;
          el.play()?.catch?.(() => {
            // Browser may require user gesture before unmuted autoplay
          });
        }
        return;
      }
      if (currentActivity.questionAudioUrl) {
        speakQuestionAndOptions(currentActivity);
        return;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const text = buildNarrationText(currentActivity);
        if (!text) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.rate = 0.98;
        u.onend = () => setIsSpeaking(false);
        u.onerror = () => setIsSpeaking(false);
        setIsSpeaking(true);
        window.speechSynthesis.speak(u);
      }
    };

    const conceptObj = (activePackage?.concepts || []).find((c) => c.id === currentActivity.conceptId);
    const firstIdx = (activePackage?.activities || []).findIndex(
      (a) => a.conceptId === currentActivity.conceptId && !a.isCatchupIntro
    );
    const isJitEntry = Boolean(jitSession && jitSession.microIdx === 0 && !remedialSession);
    const isNewCoreConcept =
      !jitSession &&
      !remedialSession &&
      !currentActivity.isCatchupIntro &&
      firstIdx === stepIndex;
    const prevPhase = prevPhaseRef.current;
    const phaseChanged = Boolean(prevPhase && currentActivity.phase && prevPhase !== currentActivity.phase);
    prevPhaseRef.current = currentActivity.phase || null;

    // Single priority-ordered transition cue (at most ONE plays, zero overlap):
    // 1. JIT enter bridge -> 2. JIT return bridge -> 3. Core concept intro -> 4. Mode change
    let transitionUrl = null;
    let transitionTarget = 'transition';
    if (isJitEntry && TRANSITION_AUDIO.jitEnter?.[jitSession.microId]) {
      transitionUrl = TRANSITION_AUDIO.jitEnter[jitSession.microId];
      transitionTarget = 'concept_intro';
    } else if (!jitSession && !remedialSession && pendingReturnBridgeAudioRef.current) {
      transitionUrl = pendingReturnBridgeAudioRef.current;
      pendingReturnBridgeAudioRef.current = null;
      transitionTarget = 'concept_intro';
    } else if (isNewCoreConcept && conceptObj?.introAudioUrl) {
      transitionUrl = conceptObj.introAudioUrl;
      transitionTarget = 'concept_intro';
      showToast({
        text: conceptObj.title || 'New Core Concept',
        tone: 'concept',
        eyebrow: 'New Chapter',
        priority: 'low',
      });
    } else if (phaseChanged && !currentActivity.isMonologue && TRANSITION_AUDIO.mode?.[currentActivity.phase]) {
      transitionUrl = TRANSITION_AUDIO.mode[currentActivity.phase];
      transitionTarget = 'mode_transition';
      const modeLabel = t(`modes.${currentActivity.phase}.label`, locale);
      showToast({
        text: modeLabel && modeLabel !== `modes.${currentActivity.phase}.label` ? modeLabel : currentActivity.phase,
        tone: 'mode',
        eyebrow: 'Mode Switch',
        priority: 'low',
      });
    }

    if (transitionUrl && typeof Audio !== 'undefined') {
      let cancelled = false;
      const introAudio = new Audio(transitionUrl);
      questionAudioRef.current = introAudio;
      setIsSpeaking(true);
      setSpeakingTarget(transitionTarget);
      const finishIntro = () => {
        if (questionAudioRef.current === introAudio) questionAudioRef.current = null;
        if (cancelled) return;
        setIsSpeaking(false);
        setSpeakingTarget(null);
        playMainStepAudio();
      };
      introAudio.onended = finishIntro;
      introAudio.onerror = finishIntro;
      introAudio.play()?.catch?.(finishIntro);
      return () => {
        cancelled = true;
        try {
          introAudio.pause();
        } catch {
          // ignore pause errors
        }
        if (questionAudioRef.current === introAudio) questionAudioRef.current = null;
      };
    }

    playMainStepAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex, view, autoRead, currentActivity?.id]);
  const totalSteps = activePackage?.activities?.length || 0;
  const progressPct = totalSteps > 0 ? Math.round(((stepIndex + 1) / totalSteps) * 100) : 0;

  const currentEpisode =
    activePackage?.episodes?.find((ep) => ep.id === currentActivity?.conceptId) || null;
  const currentConcept =
    activePackage?.concepts?.find((c) => c.id === currentActivity?.conceptId) || null;

  const foundationCatchup = useMemo(() => {
    const concepts = activePackage?.concepts || [];
    if (!currentActivity || !concepts.length) return null;
    const isIntro = Boolean(currentActivity.isCatchupIntro);
    const isMicro = currentConcept?.nodeKind === 'micro';
    if (!isIntro && !isMicro) return null;
    const coreConcept = currentActivity.targetConceptId
      ? concepts.find((c) => c.id === currentActivity.targetConceptId)
      : concepts.find(
          (c) =>
            c.nodeKind !== 'micro' &&
            Array.isArray(c.prerequisites) &&
            c.prerequisites.includes(currentConcept?.id)
        );
    const prereqIds = Array.isArray(coreConcept?.prerequisites) ? coreConcept.prerequisites : [];
    const microIds = prereqIds.filter(
      (pid) => concepts.find((c) => c.id === pid)?.nodeKind === 'micro'
    );
    if (!microIds.length) return null;
    const idx = isIntro ? -1 : microIds.indexOf(currentConcept.id);
    return {
      isIntro,
      index: idx,
      completed: isIntro ? 0 : idx + 1,
      total: microIds.length,
      coreTitle: coreConcept?.title || 'Core Concept',
    };
  }, [activePackage?.concepts, currentActivity, currentConcept]);

  const nextActivity = activePackage?.activities?.[stepIndex + 1] || null;
  const isEndOfEpisode =
    Boolean(currentEpisode) && (!nextActivity || nextActivity.conceptId !== currentEpisode.id);

  const handleAnswerChange = (id, val) => setResponses((prev) => ({ ...prev, [id]: val }));

  const jumpToConcept = (conceptId) => {
    const concepts = activePackage?.concepts || [];
    const target = concepts.find((c) => c.id === conceptId);
    const prereqs = Array.isArray(target?.prerequisites) ? target.prerequisites : [];
    const unmet = prereqs.find((pid) => {
      const exists = concepts.some((c) => c.id === pid);
      return exists && !masteredConceptIds.includes(pid);
    });

    if (unmet && unmet !== conceptId) {
      const unmetObj = concepts.find((c) => c.id === unmet);
      const unmetIdx = activePackage?.activities?.findIndex((a) => a.conceptId === unmet);
      if (unmetIdx >= 0) {
        setPrereqReturnConceptId(conceptId);
        setStepIndex(unmetIdx);
        triggerAdaptiveShift({
          text: `Quick prerequisite first: ${unmetObj?.title || unmet} — then we'll jump right back!`,
          tone: 'info',
          cue: 'unlock',
          targetDock: 'map',
        });
        recordEvent('prereq_redirect', { targetConceptId: conceptId, prereqId: unmet });
        return;
      }
    }

    const idx = activePackage?.activities?.findIndex((a) => a.conceptId === conceptId);
    if (idx >= 0) {
      setStepIndex(idx);
      setAffectTip('');
      recordEvent('concept_jumped', { conceptId });
    }
  };

  const jumpToPhase = (phase) => {
    const sameConceptIdx = activePackage?.activities?.findIndex(
      (a) => a.conceptId === currentActivity?.conceptId && a.phase === phase
    );
    const anyIdx = activePackage?.activities?.findIndex((a) => a.phase === phase);
    const target = sameConceptIdx >= 0 ? sameConceptIdx : anyIdx;
    if (target >= 0) {
      setStepIndex(target);
      recordEvent('phase_jumped', { phase });
    }
  };

  const jumpToActivityById = (activityId) => {
    const idx = activePackage?.activities?.findIndex((a) => a.id === activityId);
    if (idx >= 0) {
      setStepIndex(idx);
      setAffectTip('');
      recordEvent('activity_jumped', { activityId });
    }
  };

  // Zero-backend deterministic affective switching (no live API key needed!)
  const handleAffectiveFeedback = (emotion) => {
    recordEvent('affective_checkin', { emotion, activityId: currentActivity?.id, difficulty });
    if (emotion === 'confused') {
      setDifficulty('easy');
      jumpToPhase('meaningful');
      setAffectTip('Switched to Easy + Meaningful Roots to anchor the story before drilling.');
    } else if (emotion === 'stuck') {
      setDifficulty('easy');
      jumpToPhase('applied');
      setAffectTip('Switched to Easy scaffolding — miss a step to drop down a guided sub-question.');
    } else if (emotion === 'bored') {
      setDifficulty('hard');
      jumpToPhase('active');
      setAffectTip('Cranked up to Hard + Rapid Recall to get you back in flow!');
    } else {
      setAffectTip('Great momentum — keep riding the story!');
    }
  };

  const buildNarrationText = (activity) => {
    if (!activity) return '';
    const parts = [];
    if (activity.title) parts.push(activity.title);
    // Always read visible scene narration / cold open when no studio MP3 plays it
    if (activity.narrationText && !activity.audioUrl) {
      parts.push(activity.narrationText);
    }
    const activePrompt = activity.type === 'scaffold_tree'
      ? (activity.rootQuestion?.prompt || activity.prompt)
      : activity.prompt;
    if (activePrompt) parts.push(activePrompt);
    if (activity.etymology) parts.push(activity.etymology);
    if (activity.sentence) parts.push(activity.sentence);
    if (activity.discoveryLineage) parts.push(`History: ${activity.discoveryLineage}`);
    if (activity.analogicalBridge) parts.push(`Analogy: ${activity.analogicalBridge}`);
    if (Array.isArray(activity.callouts)) parts.push(...activity.callouts);

    const opts = activity.type === 'scaffold_tree'
      ? (activity.rootQuestion?.options || [])
      : (activity.options || []);
    if (opts.length > 0) {
      parts.push('Choose one of the following options.');
      opts.forEach((opt, idx) => {
        const letter = String(opt.id || String.fromCharCode(65 + idx)).toUpperCase();
        parts.push(`Option ${letter}: ${opt.label}`);
      });
    } else if (activity.type === 'rapid_match') {
      parts.push('Match each item on the left with its best partner on the right.');
    } else if (activity.type === 'fact_legend') {
      parts.push('For each statement, classify it as verified fact, disputed, or unverified legend.');
      (activity.items || []).forEach((it, idx) => parts.push(`Statement ${idx + 1}: ${it.claim}`));
    } else if (activity.type === 'timeline_scrubber') {
      parts.push('Scrub through the timeline milestones to find the target event.');
    } else if (activity.type === 'map_label') {
      parts.push('Select the matching pin on the map.');
    } else if (activity.type === 'geo_map') {
      parts.push('Explore the aerial map tour steps, inspect landmarks, or trace a route.');
    } else if (activity.type === 'peer_commons') {
      parts.push('Short written response. Draft your explanation for a classmate.');
    }
    return parts.filter(Boolean).join('. ');
  };

  const speakPlainText = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;
    stopSpeech();
    lastSpokenRef.current = String(text);
    setSleepResume(null);
    const u = new SpeechSynthesisUtterance(String(text));
    u.rate = 0.98;
    u.onend = () => {
      setIsSpeaking(false);
      setSpeakingTarget(null);
    };
    u.onerror = () => {
      setIsSpeaking(false);
      setSpeakingTarget(null);
    };
    setIsSpeaking(true);
    setSpeakingTarget('question');
    window.speechSynthesis.speak(u);
  };

  const speakQuestionAndOptions = (activity) => {
    stopSpeech();
    const studioUrl = activity?.questionAudioUrl || activity?.audioUrl;
    if (studioUrl && typeof Audio !== 'undefined') {
      try {
        const audio = new Audio(studioUrl);
        questionAudioRef.current = audio;
        setIsSpeaking(true);
        setSpeakingTarget('question');
        audio.onended = () => {
          setIsSpeaking(false);
          setSpeakingTarget(null);
          questionAudioRef.current = null;
        };
        audio.onerror = () => {
          setIsSpeaking(false);
          setSpeakingTarget(null);
          questionAudioRef.current = null;
        };
        audio.play()?.catch?.(() => {
          setIsSpeaking(false);
          setSpeakingTarget(null);
          questionAudioRef.current = null;
        });
        return;
      } catch {
        // Fall back to browser SpeechSynthesis only if studio MP3 fails to construct
      }
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const text = buildNarrationText(activity);
    if (!text) return;
    lastSpokenRef.current = text;
    setSleepResume(null);
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 0.98;
    u.onend = () => {
      setIsSpeaking(false);
      setSpeakingTarget(null);
    };
    u.onerror = () => {
      setIsSpeaking(false);
      setSpeakingTarget(null);
    };
    setIsSpeaking(true);
    setSpeakingTarget('question');
    window.speechSynthesis.speak(u);
  };

  const handleToggleSpeech = (activity) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking && speakingTarget === 'question') {
      stopSpeech();
      return;
    }
    speakQuestionAndOptions(activity);
  };

  const isActivitySatisfied = (act) => {
    if (!act) return false;
    if (unlockAllMode) return true;
    // Check base activity AND any nested `byDifficulty` bank items (whose runtime IDs differ from `act.id`!)
    if (act.byDifficulty && typeof act.byDifficulty === 'object') {
      const bankItems = ['easy', 'medium', 'hard'].flatMap((d) => {
        const slot = act.byDifficulty[d];
        return Array.isArray(slot) ? slot : (slot && typeof slot === 'object' ? [slot] : []);
      });
      if (
        bankItems.some((item) => {
          const itemId = item?.id;
          if (!itemId) return false;
          if (scaffoldStates[itemId]?.mastered || scaffoldStates[itemId]?.completed) return true;
          if (responses[itemId] && (!item.correctOptionId || responses[itemId] === item.correctOptionId)) {
            return true;
          }
          return false;
        })
      ) {
        return true;
      }
    }
    if (act.type === 'info' || act.type === 'map_label') {
      return true;
    }
    if (act.type === 'video_concept_map') {
      const hasDyads = Array.isArray(act.dyads) && act.dyads.length > 0;
      return hasDyads ? Boolean(widgetStatus[act.id]) : true;
    }
    if (act.type === 'geo_map') {
      return act.targetPinId ? Boolean(widgetStatus[act.id]) : true;
    }
    if (act.type === 'quiz') {
      return Boolean(act.correctOptionId && responses[act.id] === act.correctOptionId);
    }
    if (act.type === 'choice' || act.type === 'story_cloze' || act.type === 'micro_sprint') {
      if (scaffoldStates[act.id]?.mastered || scaffoldStates[act.id]?.completed) return true;
      if (!responses[act.id]) return false;
      if (act.correctOptionId) return responses[act.id] === act.correctOptionId;
      return true;
    }
    if (act.type === 'scaffold_tree') {
      return Boolean(scaffoldStates[act.id]?.mastered || scaffoldStates[act.id]?.completed);
    }
    if (act.type === 'rapid_match') {
      const pairs = Array.isArray(act.pairs) ? act.pairs : [];
      if (pairs.length === 0) return true;
      const matched = matchState[act.id]?.matched || {};
      return pairs.every((p) => Boolean(matched[p.id] || matched[p.left] || matched[p.cue]));
    }
    if (act.type === 'peer_commons') {
      return String(responses[act.id] || '').trim().length >= 5;
    }
    if (act.type === 'fact_legend' || act.type === 'timeline_scrubber' || act.type === 'rocket_anatomy' || act.type === 'thrust_sim' || act.type === 'moon_forensics' || act.type === 'rush_sim' || act.type === 'rubiks_quest') {
      return Boolean(widgetStatus[act.id]);
    }
    return true;
  };

  const triggerAdaptiveShift = ({ text, tone = 'info', eyebrow = null, cue = 'unlock', targetDock = null, audioUrl = null, deferAudio = false }) => {
    const resolvedEyebrow =
      eyebrow ||
      (cue === 'remedial'
        ? 'Quick Refresher'
        : tone === 'up'
          ? 'Level Up'
          : tone === 'down'
            ? 'Warm-Up Shift'
            : null);
    const resolvedTone = cue === 'remedial' ? 'remedial' : tone;
    showToast({ text, tone: resolvedTone, eyebrow: resolvedEyebrow, priority: 'high' });
    if (targetDock) setPulsingDock(targetDock);
    playSoundFx(cue);
    if (autoRead && audioUrl && !deferAudio && typeof Audio !== 'undefined') {
      try {
        const a = new Audio(audioUrl);
        a.play()?.catch?.(() => {});
      } catch {
        // ignore audio errors
      }
    } else if (autoRead && !deferAudio && !audioUrl && text && !jitSession && !currentActivity?.audioUrl && !currentActivity?.questionAudioUrl) {
      speakPlainText(text);
    }
  };

  const recordAdaptiveOutcome = (isCorrect, activity) => {
    if (isCorrect) {
      playSoundFx('correct');
      const nextStreak = correctStreak + 1;
      const promoteAt =
        difficulty === 'easy'
          ? activity?.transitionRules?.promoteFromEasyToMedium || 2
          : activity?.transitionRules?.promoteFromMediumToHard || 2;
      if (difficulty !== 'hard' && nextStreak >= promoteAt) {
        const nextDiff = difficulty === 'easy' ? 'medium' : 'hard';
        const shape = nextDiff === 'hard' ? '★' : '◆';
        setDifficulty(nextDiff);
        setCorrectStreak(0);
        const msg = `${shape} Moved up to ${nextDiff} ${nextDiff === 'hard' ? 'capstone' : 'core challenge'}!`;
        setAffectTip(msg);
        pendingDiffAudioRef.current = TRANSITION_AUDIO.difficulty?.[nextDiff] || null;
        triggerAdaptiveShift({ text: msg, tone: 'up', cue: 'shift_up', targetDock: 'difficulty', deferAudio: true });
        recordEvent('difficulty_auto_promoted', { from: difficulty, to: nextDiff, activityId: activity?.id });
      } else {
        setCorrectStreak(nextStreak);
      }
    } else {
      playSoundFx('retry');
      setCorrectStreak(0);
      if (difficulty !== 'easy') {
        const nextDiff = difficulty === 'hard' ? 'medium' : 'easy';
        const shape = nextDiff === 'easy' ? '●' : '◆';
        setDifficulty(nextDiff);
        const msg = `${shape} Shifted to ${nextDiff} warm-up — building solid footing first.`;
        setAffectTip(msg);
        pendingDiffAudioRef.current = TRANSITION_AUDIO.difficulty?.[nextDiff] || null;
        triggerAdaptiveShift({ text: msg, tone: 'down', cue: 'shift_down', targetDock: 'difficulty', deferAudio: true });
        recordEvent('difficulty_auto_demoted', { from: difficulty, to: nextDiff, activityId: activity?.id });
      }
    }
  };

  const canAdvance = isActivitySatisfied(currentActivity);

  const handleNext = () => {
    if (!currentActivity) return;
    if (!isActivitySatisfied(currentActivity)) {
      setGateWarning(
        currentActivity.type === 'peer_commons'
          ? 'Enter a brief response (at least 5 characters) before continuing.'
          : 'Complete this activity with the correct answer before continuing.'
      );
      return;
    }
    setGateWarning('');
    if (remedialSession) {
      const { returnStepIndex, returnTitle } = remedialSession;
      recordEvent('remedial_completed', {
        activityId: currentActivity.id,
        returnActivityId: remedialSession.returnActivityId,
      });
      setRemedialSession(null);
      setStepIndex(returnStepIndex);
      triggerAdaptiveShift({
        text: `Refresher complete! Returning you to ${returnTitle}.`,
        tone: 'up',
        cue: 'unlock',
      });
      return;
    }
    if (jitSession) {
      if (jitSession.microIdx + 1 < jitSession.microActs.length) {
        setJitSession((prev) => (prev ? { ...prev, microIdx: prev.microIdx + 1 } : null));
        setAffectTip('');
        return;
      }
      const { microId, returnBridge } = jitSession;
      if (!masteredConceptIds.includes(microId)) {
        const nextMastered = [...masteredConceptIds, microId];
        setMasteredConceptIds(nextMastered);
        try {
          globalThis.localStorage?.setItem('ct_lite_mastered_v1', JSON.stringify(nextMastered));
        } catch {
          // ignore storage errors
        }
      }
      recordEvent('jit_micro_completed', { microId, returnStepIndex: jitSession.returnStepIndex });
      pendingReturnBridgeAudioRef.current = TRANSITION_AUDIO.jitReturn?.[microId] || null;
      setJitSession(null);
      setAffectTip('');
      triggerAdaptiveShift({
        text: returnBridge,
        tone: 'up',
        cue: 'unlock',
        deferAudio: true,
      });
      return;
    }
    recordEvent('step_completed', {
      activityId: currentActivity.id,
      conceptId: currentActivity.conceptId,
      phase: currentActivity.phase,
    });

    // Persist mastered concept IDs locally so prerequisite `micro` nodes carry across missions
    const curConceptActs = (activePackage?.activities || []).filter((a) => a.conceptId === currentActivity.conceptId);
    const curConceptDone = curConceptActs.length > 0 && curConceptActs.every((a) => a.id === currentActivity.id || isActivitySatisfied(a));
    if (curConceptDone && currentActivity.conceptId && !masteredConceptIds.includes(currentActivity.conceptId)) {
      const nextMastered = [...masteredConceptIds, currentActivity.conceptId];
      setMasteredConceptIds(nextMastered);
      try {
        globalThis.localStorage?.setItem('ct_lite_mastered_v1', JSON.stringify(nextMastered));
      } catch {
        // ignore storage errors
      }
      if (prereqReturnConceptId) {
        const retIdx = (activePackage?.activities || []).findIndex((a) => a.conceptId === prereqReturnConceptId);
        const retTitle = (activePackage?.concepts || []).find((c) => c.id === prereqReturnConceptId)?.title || 'your lesson';
        setPrereqReturnConceptId(null);
        if (retIdx >= 0) {
          setStepIndex(retIdx);
          triggerAdaptiveShift({
            text: `Prerequisite complete! Returning you to ${retTitle}.`,
            tone: 'up',
            cue: 'unlock',
            targetDock: 'map',
          });
          return;
        }
      }
    }

    if (stepIndex + 1 < totalSteps) {
      setStepIndex((i) => i + 1);
      setAffectTip('');
    } else {
      const allActs = activePackage?.activities || [];
      const firstIncompleteIdx = allActs.findIndex((a) => !isActivitySatisfied(a));
      if (firstIncompleteIdx !== -1) {
        setStepIndex(firstIncompleteIdx);
        setGateWarning('Finish the remaining required question(s) before completing the mission.');
        return;
      }
      const conceptIds = new Set((activePackage?.concepts || []).map((c) => c.id));
      const completedConceptIds = new Set(allActs.filter((a) => isActivitySatisfied(a)).map((a) => a.conceptId));
      const missingConcept = [...conceptIds].find(
        (cid) => allActs.some((a) => a.conceptId === cid) && !completedConceptIds.has(cid)
      );
      if (missingConcept) {
        const idx = allActs.findIndex((a) => a.conceptId === missingConcept && !isActivitySatisfied(a));
        if (idx !== -1) setStepIndex(idx);
        setGateWarning('Complete all concepts before finishing the mission.');
        return;
      }
      const criteria = activePackage?.successCriteria;
      if (criteria) {
        const diffVals = Object.values(completedDifficulties || {});
        const medCount = diffVals.filter((d) => d === 'medium' || d === 'hard').length;
        const hardCount = diffVals.filter((d) => d === 'hard').length;
        if (criteria.requiredMediumCount && medCount < criteria.requiredMediumCount) {
          setGateWarning(
            `Success criteria not yet met: complete at least ${criteria.requiredMediumCount} activities at Medium ◆ or Hard ★ (${medCount}/${criteria.requiredMediumCount} completed).`
          );
          return;
        }
        if (criteria.requiredHardCount && hardCount < criteria.requiredHardCount) {
          setGateWarning(
            `Success criteria not yet met: complete at least ${criteria.requiredHardCount} activities at Hard ★ (${hardCount}/${criteria.requiredHardCount} completed).`
          );
          return;
        }
      }
      recordEvent('session_completed', { packageId: activePackage.packageId });
      if (ltiLaunchId) {
        const diffVals = Object.values(completedDifficulties || {});
        const completedMediumCount = diffVals.filter((d) => d === 'medium' || d === 'hard').length;
        const completedHardCount = diffVals.filter((d) => d === 'hard').length;
        const apiBase =
          import.meta.env.VITE_EDSTUDIO_API_BASE || 'https://edstudio.crowdtutor.org/api/edstudio';
        fetch(`${apiBase}/lti/complete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            launchId: ltiLaunchId,
            completedMediumCount,
            requiredMediumCount: 1,
            completedAllModes: true,
            completedHardCount,
          }),
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data?.recorded) {
              setLtiStatus(
                data.postedToLms
                  ? 'CourseLink participation grade recorded ✓'
                  : 'CourseLink LTI completion receipt recorded ✓'
              );
            }
          })
          .catch(() => {});
      }
      setView('complete');
    }
  };

  const buildEnvelope = async () => {
    if (encryptedEnvelope) return encryptedEnvelope;
    const payload = createTelemetrySession({
      packageId: activePackage.packageId,
      packageVersion: activePackage.version,
      sessionId,
      events,
    });
    if (activePackage.telemetryRecipients?.length > 0) {
      const env = await encryptForRecipients({
        packageId: activePackage.packageId,
        payload,
        recipients: activePackage.telemetryRecipients,
      });
      setEncryptedEnvelope(env);
      return env;
    }
    return payload;
  };

  const handleDownloadExport = async () => {
    setIsBusy(true);
    try {
      const data = await buildEnvelope();
      const isEnc = data.format === 'ctlog-envelope-v1';
      downloadJsonFile(data, `${activePackage.packageId}-${sessionId.slice(0, 8)}.${isEnc ? 'ctlog.enc.json' : 'demo-log.json'}`);
      setExportStatus(isEnc ? 'Encrypted log downloaded.' : 'Demo session log downloaded (unencrypted).');
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsBusy(false);
    }
  };

  const handleBlindDropboxSubmit = async () => {
    if (!activePackage?.dropboxUrl) return;
    setIsBusy(true);
    try {
      const data = await buildEnvelope();
      if (data.format !== 'ctlog-envelope-v1') throw new Error('Refusing unencrypted drop-box upload.');
      const res = await fetch(activePackage.dropboxUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Submission failed (${res.status}).`);
      setExportStatus('Anonymous encrypted log submitted to the blind drop-box.');
    } catch (err) {
      setErrorMessage(err.message);
    } finally {
      setIsBusy(false);
    }
  };

  const handleScannedQr = async (rawValue) => {
    setShowQrScanner(false);
    setErrorMessage('');
    try {
      const url = new URL(rawValue, window.location.origin);
      const trailParam = (url.searchParams.get('trail') || '').trim().toLowerCase();
      const trailHash = String(url.hash || '').match(/trail=([a-z0-9_-]+)/i);
      if (trailParam || trailHash) {
        setView('radar');
        return;
      }
      const demoParam = (url.searchParams.get('demo') || '').trim().toLowerCase();
      if (demoParam) {
        const resolved = resolveFeaturedDemo(url.search, url.hash, url.pathname);
        if (resolved.slug === demoParam) {
          await launchFeaturedDemo(resolved.pkg);
          return;
        }
        const apiBase =
          import.meta.env.VITE_EDSTUDIO_API_BASE || 'https://edstudio.crowdtutor.org/api/edstudio';
        const res = await fetch(`${apiBase}/demos/${encodeURIComponent(demoParam)}`);
        if (res.ok) {
          const data = await res.json();
          if (data?.pkg) {
            await launchPackage(data.pkg);
            return;
          }
        }
      }
      const parsed = parseQrAccessFragment(url.hash);
      if (parsed.packageUrl) {
        if (parsed.expiresAt || parsed.geoLock) {
          const init = evaluateAccessGate({ expiresAt: parsed.expiresAt, geoLock: parsed.geoLock });
          if (!init.allowed) {
            setPendingGate(parsed);
            setView('gate');
            return;
          }
        }
        await fetchAndLaunchPackage(parsed.packageUrl);
        return;
      }
      setErrorMessage('Unrecognized Crowd Tutor QR code.');
    } catch {
      setErrorMessage('Invalid QR code URL.');
    }
  };

  return (
    <div
      className="min-h-screen overflow-x-hidden overscroll-x-contain bg-gradient-to-br from-slate-50 via-teal-50/25 to-amber-50/35 text-slate-900"
      onTouchStart={(e) => {
        if (view !== 'runner') return;
        const t = e.touches?.[0];
        if (!t) return;
        swipeStartRef.current = { x: t.clientX, y: t.clientY, w: window.innerWidth };
      }}
      onTouchEnd={(e) => {
        if (view !== 'runner' || !swipeStartRef.current) return;
        const t = e.changedTouches?.[0];
        if (!t) return;
        const { x, y, w } = swipeStartRef.current;
        const dx = t.clientX - x;
        const dy = Math.abs(t.clientY - y);
        swipeStartRef.current = null;
        if (dy > 60) return;
        // Left-edge swipe navigates Back inside the app (instead of opening the left drawer)
        if (x <= 28 && dx >= 48) {
          const cur = navStateRef.current;
          const action = resolveBackAction({
            view: cur.view,
            stepIndex: cur.stepIndex,
            mobileDrawer: cur.mobileDrawer,
            hasTrailer: cur.hasTrailer,
          });
          if (action.type === 'close_drawer') setMobileDrawer(null);
          else if (action.type === 'navigate') {
            stopSpeech();
            setView(action.view);
            setStepIndex(action.stepIndex);
          }
        } else if (x >= w - 28 && dx <= -48) setMobileDrawer('right');
        else if (mobileDrawer === 'left' && dx <= -48) setMobileDrawer(null);
        else if (mobileDrawer === 'right' && dx >= 48) setMobileDrawer(null);
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Advisory Content Rating & Age Confirmation Modal (Zero-PII) */}
      {ageGatePackage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-900">
                Rated {ageGatePackage.rating}
              </span>
              <h2 id="age-gate-title" className="text-lg font-bold text-slate-900">
                Content Advisory
              </h2>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                  ageGatePackage.pkg.contentAdvisorySource === 'author_edited'
                    ? 'bg-slate-200 text-slate-800'
                    : 'bg-indigo-100 text-indigo-800'
                }`}
              >
                {ageGatePackage.pkg.contentAdvisorySource === 'author_edited'
                  ? 'Author-edited'
                  : 'AI-generated'}
              </span>
            </div>
            <p className="text-sm text-slate-700">
              <strong>{ageGatePackage.pkg.title}</strong> includes historical or mature themes:
            </p>
            {Array.isArray(ageGatePackage.pkg.contentWarnings) &&
              ageGatePackage.pkg.contentWarnings.length > 0 && (
                <ul className="space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                  {ageGatePackage.pkg.contentWarnings.map((w, i) => (
                    <li key={i}>• {w}</li>
                  ))}
                </ul>
              )}
            <p className="text-[11px] text-slate-600">
              No birthdate or personal information is collected or stored.
            </p>
            <div className="flex flex-wrap justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAgeGatePackage(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Go Back
              </button>
              <button
                type="button"
                onClick={() =>
                  launchPackage(ageGatePackage.pkg, {
                    persist: ageGatePackage.persist,
                    ageConfirmed: true,
                  })
                }
                className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
              >
                {ageGatePackage.rating === '18A'
                  ? 'I am 18+ — Proceed'
                  : ageGatePackage.rating === '14A'
                  ? 'I am 14+ — Proceed'
                  : 'I Understand — Proceed'}
              </button>
            </div>
          </div>
        </div>
      )}

      <header
        className={`sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur ${
          view === 'runner' ? 'hidden lg:block' : ''
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => {
              stopSpeech();
              try {
                globalThis.sessionStorage?.removeItem('ct_lite_resume_v1');
              } catch {
                // ignore
              }
              setView('entry');
            }}
            aria-label="Return to Crowd Tutor Lite home"
            className="flex items-center gap-2.5 rounded-xl text-left transition hover:opacity-85 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <img
              src={crowdTutorLogo}
              alt=""
              aria-hidden="true"
              className="h-9 w-9 rounded-xl bg-white object-contain p-0.5 shadow-sm ring-1 ring-slate-200/80"
            />
            <div>
              <h1 className="text-sm font-bold tracking-tight sm:text-base">{t('app.title', locale)}</h1>
              <p className="text-[11px] font-medium text-teal-700">{t('app.subtitle', locale)}</p>
            </div>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLocaleOverride(locale === 'fr-CA' ? 'en-CA' : 'fr-CA')}
              aria-label="Switch language between English and French"
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 hover:bg-slate-100"
              title="Toggle en-CA / fr-CA"
            >
              {locale === 'fr-CA' ? 'FR · EN' : 'EN · FR'}
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t('app.privacyBadge', locale)}
            </span>
          </div>
        </div>
      </header>

      {/* Mobile edge drawer backdrop & handle buttons */}
      {view === 'runner' && mobileDrawer && (
        <button
          type="button"
          aria-label="Close side panel"
          onClick={() => setMobileDrawer(null)}
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
        />
      )}
      {/* Mobile right-edge sources tab removed — Sources & Glossary now live in Guide! */}

      {/* Mobile fixed 5-button bottom navigation dock (Guide | Mode | Map | Difficulty | Emotions) */}
      {view === 'runner' && activePackage && currentActivity && (
        <nav
          aria-label="Quick mission controls"
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/95 px-1 py-1.5 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden"
        >
          {[
            { id: 'guide', label: 'Guide', icon: BookOpen },
            { id: 'mode', label: 'Mode', icon: List },
            { id: 'map', label: 'Map', icon: Compass, highlight: true },
            { id: 'difficulty', label: 'Difficulty', icon: Zap },
            { id: 'emotions', label: 'Emotions', icon: Flame },
          ].map((item) => {
            const active = mobileDrawer === item.id;
            const BtnIcon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMobileDrawer(active ? null : item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold transition ${
                  pulsingDock === item.id ? 'ring-2 ring-amber-400 animate-pulse ' : ''
                }${
                  item.highlight
                    ? active
                      ? 'bg-teal-700 text-white shadow-sm'
                      : 'bg-teal-50 text-teal-800 border border-teal-200'
                    : active
                      ? 'bg-teal-50 text-teal-800'
                      : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <BtnIcon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Mission Map & Progress Graph Sheet (mobile bottom sheet & desktop modal) */}
      {view === 'runner' && activePackage && currentActivity && mobileDrawer === 'map' && (
        <MissionMapSheet
          graph={buildProgressGraph({
            concepts: activePackage.concepts || [],
            activities: activePackage.activities || [],
            currentActivity,
            isActivitySatisfied,
            responses,
            difficulty,
            completedDifficulties,
          })}
          locale={locale}
          onClose={() => setMobileDrawer(null)}
          onSelectConcept={(conceptId) => jumpToConcept(conceptId)}
          onSelectActivity={(actId) => jumpToActivityById(actId)}
        />
      )}

      {/* Mobile partial-screen bottom sheet popup */}
      {view === 'runner' &&
        activePackage &&
        currentActivity &&
        ['guide', 'mode', 'difficulty', 'emotions'].includes(mobileDrawer) && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Select ${mobileDrawer}`}
            className="fixed inset-x-0 bottom-[56px] z-50 max-h-[60vh] overflow-y-auto rounded-t-2xl border border-slate-200 bg-white p-4 shadow-2xl lg:hidden"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {mobileDrawer === 'guide' && 'Glossary & Sources'}
                {mobileDrawer === 'mode' && 'Instructional Modes'}
                {mobileDrawer === 'difficulty' && t('nav.difficulty', locale)}
                {mobileDrawer === 'emotions' && t('affect.title', locale)}
              </p>
              <button
                type="button"
                onClick={() => setMobileDrawer(null)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
              >
                Close
              </button>
            </div>

            {mobileDrawer === 'guide' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Unlocked Concepts &amp; Glossary
                  </p>
                  {(activePackage.concepts || [])
                    .filter((c) => {
                      const isCurrent = c.id === currentActivity.conceptId;
                      const isMastered = masteredConceptIds.includes(c.id);
                      const prereqsOk = !(c.prerequisites || []).some(
                        (pid) => (activePackage.concepts || []).some((x) => x.id === pid) && !masteredConceptIds.includes(pid)
                      );
                      return isCurrent || isMastered || prereqsOk;
                    })
                    .map((c) => {
                      const isCurrent = c.id === currentActivity.conceptId;
                      const isMastered = masteredConceptIds.includes(c.id);
                      const hasActivity = (activePackage.activities || []).some((a) => a.conceptId === c.id);
                      return (
                        <div key={c.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-slate-900">{c.title}</span>
                            {c.nodeKind === 'micro' && (
                              <span className="shrink-0 rounded-full bg-teal-100 px-2 py-0.5 text-[9px] font-bold uppercase text-teal-800">
                                Intro
                              </span>
                            )}
                          </div>
                          {c.summary && <p className="text-[11px] leading-relaxed text-slate-600">{c.summary}</p>}
                          {hasActivity && !isCurrent && (
                            <button
                              type="button"
                              onClick={() => {
                                jumpToConcept(c.id);
                                setMobileDrawer(null);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-teal-800 hover:bg-teal-50"
                            >
                              {isMastered ? 'Replay Concept' : 'Go to Concept'} <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                          {isCurrent && (
                            <span className="inline-block text-[10px] font-semibold uppercase tracking-wide text-teal-700">
                              Currently viewing
                            </span>
                          )}
                        </div>
                      );
                    })}
                </div>

                {(currentEpisode?.sources || []).length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Sources &amp; Citations
                    </p>
                    {(currentEpisode.sources || []).map((s, i) => (
                      <a
                        key={i}
                        href={s.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-[11px] text-slate-700 hover:bg-slate-100"
                      >
                        <span className="truncate">{s.title}</span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {mobileDrawer === 'mode' && (
              <div className="grid grid-cols-2 gap-2">
                {MMMAAP_PHASES.map((phase) => {
                  const isActive = currentActivity.phase === phase;
                  return (
                    <button
                      key={phase}
                      type="button"
                      onClick={() => {
                        jumpToPhase(phase);
                        setMobileDrawer(null);
                      }}
                      className={`rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                        isActive ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700 border border-slate-100'
                      }`}
                    >
                      {t(`phase.${phase}`, locale)}
                    </button>
                  );
                })}
              </div>
            )}

            {mobileDrawer === 'difficulty' && (
              <div className="space-y-2">
                <div className="flex gap-2">
                  {['easy', 'medium', 'hard'].map((d) => {
                    const track = currentActivity?.byDifficulty?.[d];
                    const isAvailable = Boolean(
                      currentActivity?.byDifficulty &&
                        (Array.isArray(track) ? track.length > 0 : Boolean(track))
                    );
                    return (
                      <button
                        key={d}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => {
                          if (!isAvailable) return;
                          setDifficulty(d);
                          recordEvent('difficulty_changed', { difficulty: d });
                          setMobileDrawer(null);
                        }}
                        className={`flex-1 rounded-xl py-2.5 text-xs font-bold capitalize transition ${
                          !isAvailable
                            ? 'cursor-not-allowed border border-slate-100 bg-slate-50 text-slate-300'
                            : difficulty === d
                              ? 'bg-teal-600 text-white'
                              : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
                {!currentActivity?.byDifficulty && (
                  <p className="text-[11px] text-slate-500">
                    Single-tier activity (difficulty tracks apply to tiered quizzes).
                  </p>
                )}
              </div>
            )}

            {mobileDrawer === 'emotions' && (
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'bored', emoji: '😴', label: t('affect.bored', locale) },
                  { id: 'engaged', emoji: '🤩', label: t('affect.engaged', locale) },
                  { id: 'confused', emoji: '🤔', label: t('affect.confused', locale) },
                  { id: 'stuck', emoji: '😤', label: t('affect.stuck', locale) },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      handleAffectiveFeedback(item.id);
                      setMobileDrawer(null);
                    }}
                    className="flex flex-col items-center gap-1 rounded-xl border border-slate-100 bg-slate-50 py-3 text-xs font-medium transition hover:border-teal-300 hover:bg-teal-50"
                  >
                    <span className="text-xl" aria-hidden="true">{item.emoji}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

      <main id="main-content" className={`mx-auto max-w-7xl px-4 sm:py-8 ${view === 'runner' ? 'pt-3 pb-24 lg:pb-8' : 'py-6'}`}>
        {errorMessage && (
          <div role="alert" className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
        {statusMessage && (
          <div role="status" aria-live="polite" className="mb-5 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm font-medium text-teal-800">
            {statusMessage}
          </div>
        )}
        {ltiStatus && (
          <div role="status" aria-live="polite" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-900">
            {ltiStatus}
          </div>
        )}

        {/* EXPLORATION RADAR (FOG OF WAR) */}
        {view === 'radar' && (
          <ExplorationRadarWidget
            trail={GUELPH_RADAR_TRAIL}
            onBackHome={() => setView('entry')}
            onOpenUnlockedConcept={async (stop) => {
              await launchFeaturedDemo();
              const sorted = sortPackageActivities(GUELPH_FRANCHISE_DEMO);
              const idx = sorted.activities.findIndex((a) => a.conceptId === stop.conceptId);
              setView('runner');
              if (idx >= 0) setStepIndex(idx);
            }}
          />
        )}

        {/* ENTRY SCREEN */}
        {view === 'entry' && (
          <section className="mx-auto max-w-3xl space-y-6 py-4">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <img
                src={invitationLeaf}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 -top-5 h-32 w-32 select-none opacity-15"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900">
                  <Film className="h-3.5 w-3.5" /> {featuredDemo.badge}
                </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                {featuredDemo.pkg.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {featuredDemo.description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => launchFeaturedDemo(featuredDemo.pkg)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
                >
                  <Sparkles className="h-4 w-4" />
                  {featuredDemo.ctaLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setShowQrScanner(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  <QrCode className="h-4 w-4 text-teal-700" />
                  Scan QR Code
                </button>
                <input ref={fileInputRef} type="file" accept="application/json,.json,.ctpkg" className="hidden" onChange={handleFileUpload} />
              </div>

              </div>
              {savedPackagePreview && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <div className="flex items-center gap-2.5 text-sm">
                    <Lock className="h-4 w-4 text-amber-700" />
                    <div>
                      <p className="font-semibold text-slate-900">Saved on this device</p>
                      <p className="text-xs text-slate-600">{savedPackagePreview.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={handleResumeSaved} className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700">
                      Resume
                    </button>
                    <button type="button" onClick={handleClearSaved} aria-label="Clear saved lesson" className="rounded-lg border border-amber-300 p-1.5 text-amber-800 hover:bg-amber-100">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* GEO / EXPIRY GATE */}
        {view === 'gate' && pendingGate && (
          <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold">Classroom Check Required</h2>
                <p className="text-xs text-slate-600">This QR code includes a time or proximity check.</p>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button type="button" disabled={isBusy} onClick={handleVerifyGate} className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60">
                <Unlock className="h-4 w-4" />
                {isBusy ? 'Verifying...' : 'Verify & Unlock'}
              </button>
              <button type="button" onClick={() => { setPendingGate(null); setView('entry'); }} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Cancel
              </button>
            </div>
          </section>
        )}

        {/* DISNEY+ STYLE HERO LAUNCH SCREEN */}
        {view === 'hero' && activePackage && (
          <section className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white shadow-2xl">
            <div
              className="relative flex min-h-[380px] flex-col justify-between bg-gradient-to-br from-slate-900 via-teal-950 to-slate-950 bg-cover bg-center p-7 sm:p-12"
              style={
                activePackage.coverImageUrl
                  ? {
                      backgroundImage: `linear-gradient(135deg, rgba(15,23,42,0.88), rgba(19,78,74,0.78)), url("${activePackage.coverImageUrl}")`,
                    }
                  : undefined
              }
            >
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
                <span className="rounded-full bg-amber-400/20 px-3 py-1 text-amber-300 border border-amber-400/30">
                  {activePackage.contentRating || 'G'} ·{' '}
                  {activePackage.contentAdvisorySource === 'author_edited' ? 'Author-edited' : 'AI-generated'}
                </span>
                {activePackage.overviewTrailer?.estimatedMinutes && (
                  <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
                    ~{activePackage.overviewTrailer.estimatedMinutes} min
                  </span>
                )}
                <span className="rounded-full bg-white/10 px-3 py-1 text-slate-200">
                  {(activePackage.concepts || []).length} concept{(activePackage.concepts || []).length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="my-6 flex flex-col items-center text-center sm:items-start sm:text-left">
                <button
                  type="button"
                  aria-label="Play mission with narration and trailer"
                  onClick={startMissionFromHero}
                  className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-teal-500 text-white shadow-lg shadow-teal-500/40 ring-4 ring-white/20 transition hover:scale-105 hover:bg-teal-400 focus:outline-none focus:ring-amber-300"
                >
                  <Play className="ml-1 h-9 w-9 fill-current" />
                </button>

                <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                  {activePackage.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                  {activePackage.overviewTrailer?.hookQuestion || activePackage.subtitle || 'Interactive learning mission ready to begin.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={startMissionFromHero}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-teal-500/30 transition hover:bg-teal-400"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Play Mission (Trailer + Narration)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setAutoRead(false);
                    setView('details');
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <List className="h-4 w-4" />
                  Details &amp; Choose Concept
                </button>
              </div>
            </div>
          </section>
        )}

        {/* OVERVIEW TRAILER VIEW */}
        {view === 'trailer' && activePackage?.overviewTrailer && (
          <section className="mx-auto max-w-3xl rounded-3xl border border-amber-300/60 bg-slate-950 p-7 text-white shadow-2xl sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Film className="h-3.5 w-3.5" /> Mission Overview Trailer
                {isSpeaking && <span className="ml-1 animate-pulse text-amber-200">· Reading aloud</span>}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {activePackage.overviewTrailer.audioUrl ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking && speakingTarget === 'trailer') {
                        stopSpeech();
                      } else {
                        startMissionFromHero();
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/40 bg-amber-500/20 px-3 py-1.5 text-xs font-semibold text-amber-100 hover:bg-amber-500/30"
                  >
                    {isSpeaking && speakingTarget === 'trailer' ? (
                      <><Square className="h-3 w-3 fill-current" /> Stop Narration</>
                    ) : (
                      <><Volume2 className="h-3.5 w-3.5" /> Play Narration</>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (isSpeaking) {
                        stopSpeech();
                      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                        const tr = activePackage.overviewTrailer;
                        const script = [tr.headline, tr.hookQuestion, ...(tr.teaserBeats || []), tr.cliffhanger]
                          .filter(Boolean)
                          .join('. ');
                        const u = new SpeechSynthesisUtterance(script);
                        u.rate = 0.98;
                        u.onend = () => setIsSpeaking(false);
                        u.onerror = () => setIsSpeaking(false);
                        setIsSpeaking(true);
                        window.speechSynthesis.speak(u);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    {isSpeaking ? <><Square className="h-3 w-3 fill-current" /> Stop</> : <><Volume2 className="h-3.5 w-3.5" /> Read Aloud</>}
                  </button>
                )}
              </div>
            </div>

            <div
              className={`rounded-2xl border p-5 space-y-4 transition-all duration-300 ${
                isSpeaking
                  ? 'border-amber-400 bg-amber-500/10 ring-2 ring-amber-300/60'
                  : 'border-white/10 bg-white/5'
              }`}
            >
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                {activePackage.overviewTrailer.headline}
              </h2>
              {activePackage.overviewTrailer.hookQuestion && (
                <p className="text-base italic text-amber-100">
                  {activePackage.overviewTrailer.hookQuestion}
                </p>
              )}
              {Array.isArray(activePackage.overviewTrailer.teaserBeats) && (
                <ul className="space-y-2 text-sm text-slate-200 list-disc pl-5">
                  {activePackage.overviewTrailer.teaserBeats.map((beat, idx) => (
                    <li key={idx}>{beat}</li>
                  ))}
                </ul>
              )}
              {activePackage.overviewTrailer.cliffhanger && (
                <p className="border-t border-white/10 pt-3 text-sm font-semibold text-amber-300">
                  {activePackage.overviewTrailer.cliffhanger}
                </p>
              )}
              {activePackage.successCriteria && (
                <div className="rounded-xl border border-teal-400/30 bg-teal-500/10 p-3.5 text-xs text-teal-100">
                  <p className="font-bold uppercase tracking-wider text-teal-300">Mission Success Criteria</p>
                  <p className="mt-1">
                    {activePackage.successCriteria.summary ||
                      `Complete all concepts${activePackage.successCriteria.requiredMediumCount ? ` with at least ${activePackage.successCriteria.requiredMediumCount} activities at Medium ◆ or Hard ★` : ''}.`}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setView('hero');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setView('details');
                  }}
                  className="rounded-xl border border-white/20 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                >
                  Browse Concepts
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setStepIndex(0);
                  setView('runner');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-teal-500/30 hover:bg-teal-400"
              >
                Start First Question
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        )}

        {/* DETAILS & CONCEPT PICKER (Skips Trailer + Auto-TTS) */}
        {view === 'details' && activePackage && (
          <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">Mission Details</p>
                <h2 className="mt-1 text-2xl font-extrabold text-slate-900">{activePackage.title}</h2>
                {activePackage.subtitle && <p className="mt-1 text-sm text-slate-600">{activePackage.subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={() => setView('hero')}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Back to Cover
              </button>
            </div>

            {Array.isArray(activePackage.contentWarnings) && activePackage.contentWarnings.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 flex flex-wrap items-center gap-2">
                <span>
                  <strong>Content Advisory ({activePackage.contentRating || 'PG'}):</strong>{' '}
                  {activePackage.contentWarnings.join(' · ')}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    activePackage.contentAdvisorySource === 'author_edited'
                      ? 'bg-slate-200 text-slate-800'
                      : 'bg-indigo-100 text-indigo-800'
                  }`}
                >
                  {activePackage.contentAdvisorySource === 'author_edited'
                    ? 'Author-edited'
                    : 'AI-generated'}
                </span>
              </div>
            )}

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-600">
                Choose a concept to begin (auto-narration stays off)
              </p>
              {(activePackage.concepts || []).map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setAutoRead(false);
                    const targetIdx = (activePackage.activities || []).findIndex((a) => a.conceptId === c.id);
                    setStepIndex(targetIdx >= 0 ? targetIdx : 0);
                    setView('runner');
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-teal-500 hover:bg-teal-50"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {idx + 1}. {c.title}
                    </p>
                    {c.summary && <p className="text-xs text-slate-600">{c.summary}</p>}
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-teal-700" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 3-COLUMN ADAPTIVE RUNNER */}
        {view === 'runner' && activePackage && currentActivity && (
          <div className="grid gap-5 lg:grid-cols-[240px_1fr_220px]">
            {/* LEFT SIDEBAR: Slide-out drawer on mobile, static column on desktop */}
            <aside
              aria-label="Mission navigation"
              className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[82vw] overflow-y-auto bg-slate-50 p-4 shadow-2xl transition-transform duration-300 lg:static lg:z-auto lg:w-auto lg:max-w-none lg:translate-x-0 lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none lg:order-1 min-w-0 space-y-4 ${
                mobileDrawer === 'left' ? 'translate-x-0' : '-translate-x-full'
              }`}
            >
              <div className="flex items-center justify-between gap-2 pb-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    try {
                      globalThis.sessionStorage?.removeItem('ct_lite_resume_v1');
                    } catch {
                      // ignore
                    }
                    setMobileDrawer(null);
                    setView('entry');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Home
                </button>
                <button
                  type="button"
                  onClick={() => setMobileDrawer(null)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                >
                  Close
                </button>
              </div>
              <div className="hidden lg:block">
                <button
                  type="button"
                  onClick={() => setMobileDrawer('map')}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-teal-200 bg-teal-50 px-3 py-2.5 text-xs font-bold text-teal-900 shadow-sm transition hover:bg-teal-100"
                >
                  <Compass className="h-4 w-4" /> Mission Map
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('nav.episodes', locale)}
                </p>
                <div className="space-y-1.5">
                  {(activePackage.concepts || []).map((c) => {
                    const isActive = c.id === currentActivity.conceptId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => jumpToConcept(c.id)}
                        className={`w-full rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                          isActive
                            ? 'border-teal-600 bg-teal-50 font-semibold text-teal-950'
                            : 'border-slate-100 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate">{c.title}</span>
                          {c.tier && <span className="text-[10px] font-bold text-slate-600">T{c.tier}</span>}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('nav.mode', locale)}
                </p>
                <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
                  {MMMAAP_PHASES.map((phase) => {
                    const isActive = currentActivity.phase === phase;
                    return (
                      <button
                        key={phase}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => jumpToPhase(phase)}
                        className={`rounded-lg px-2.5 py-1.5 text-left text-[11px] font-semibold transition ${
                          isActive
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {t(`phase.${phase}`, locale)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('nav.difficulty', locale)}
                </p>
                <div className="flex gap-1.5">
                  {['easy', 'medium', 'hard'].map((d) => {
                    const track = currentActivity?.byDifficulty?.[d];
                    const hasTrack = Boolean(
                      currentActivity?.byDifficulty &&
                        (Array.isArray(track) ? track.length > 0 : Boolean(track))
                    );
                    const isAvailable = hasTrack;
                    return (
                      <button
                        key={d}
                        type="button"
                        disabled={!isAvailable}
                        aria-disabled={!isAvailable}
                        aria-pressed={isAvailable && difficulty === d}
                        title={
                          isAvailable
                            ? `Switch to ${d} difficulty`
                            : `${d} track not available for this activity`
                        }
                        onClick={() => {
                          if (!isAvailable) return;
                          setDifficulty(d);
                          recordEvent('difficulty_changed', { difficulty: d });
                        }}
                        className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold capitalize transition ${
                          !isAvailable
                            ? 'cursor-not-allowed border border-slate-100 bg-slate-50 text-slate-300'
                            : difficulty === d
                              ? 'bg-teal-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
                {!currentActivity?.byDifficulty && (
                  <p className="text-[10px] text-slate-400">
                    Single-tier activity (difficulty tracks apply to tiered quizzes).
                  </p>
                )}
              </div>
            </aside>

            {/* CENTER STAGE (shown FIRST on mobile so question stays in frame!) */}
            <section className="order-1 min-w-0 space-y-4 lg:order-2">
              {/* Progress Bar + Color-Coded Mode Accent + Shape Difficulty Pill */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className={`h-1.5 w-full ${(MODE_ACCENTS[currentActivity.phase] || MODE_ACCENTS.active).bar}`} />
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600">
                    <div className="flex min-w-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          stopSpeech();
                          setMobileDrawer(null);
                          setView(activePackage ? 'hero' : 'entry');
                        }}
                        aria-label="Go to Home"
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        <Home className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Home</span>
                      </button>
                      <span className="truncate font-semibold text-slate-900">{currentEpisode?.title || activePackage.title}</span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        aria-pressed={!sfxMutedState}
                        aria-label={sfxMutedState ? 'Unmute sound effects' : 'Mute sound effects'}
                        title={sfxMutedState ? 'Sound FX: Off' : 'Sound FX: On'}
                        onClick={() => {
                          const next = !sfxMutedState;
                          setSfxMutedState(next);
                          setSfxMuted(next);
                          if (!next) playSoundFx('unlock');
                        }}
                        className={`rounded-lg border px-2 py-0.5 text-[10px] font-semibold transition ${
                          sfxMutedState
                            ? 'border-slate-200 bg-slate-50 text-slate-400'
                            : 'border-teal-200 bg-teal-50 text-teal-800'
                        }`}
                      >
                        {sfxMutedState ? 'SFX Off' : 'SFX On'}
                      </button>
                      <span>Step {stepIndex + 1} / {totalSteps}</span>
                    </div>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Lesson progress"
                    aria-valuenow={progressPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100"
                  >
                    <div className="h-full rounded-full bg-teal-600 transition-all duration-300" style={{ width: `${progressPct}%` }} />
                  </div>
                  {foundationCatchup && (
                    <div className="mt-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3 py-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-amber-950">
                        <span>
                          {foundationCatchup.isIntro
                            ? `Catch-Up Brief · ${foundationCatchup.total} quick foundations before ${foundationCatchup.coreTitle}`
                            : `Foundation ${foundationCatchup.completed} of ${foundationCatchup.total} before ${foundationCatchup.coreTitle}`}
                        </span>
                        <span className="text-amber-700">
                          {foundationCatchup.completed} / {foundationCatchup.total}
                        </span>
                      </div>
                      <div
                        role="progressbar"
                        aria-label="Foundation catch-up progress"
                        aria-valuenow={foundationCatchup.completed}
                        aria-valuemin={0}
                        aria-valuemax={foundationCatchup.total}
                        className="mt-1.5 grid gap-1"
                        style={{ gridTemplateColumns: `repeat(${foundationCatchup.total}, minmax(0, 1fr))` }}
                      >
                        {Array.from({ length: foundationCatchup.total }).map((_, idx) => (
                          <div
                            key={idx}
                            className={`h-1.5 rounded-full transition-all ${
                              idx < foundationCatchup.completed
                                ? 'bg-amber-600'
                                : 'bg-amber-200/80'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  <TransitionToast toast={adaptiveToast} onDismiss={dismissToast} />
                  {jitSession && !remedialSession && (
                    <div
                      role="status"
                      className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-indigo-950"
                    >
                      <div>
                        <span className="font-bold uppercase tracking-wide text-indigo-800">
                          Quick Context · {jitSession.microTitle} ({jitSession.microIdx + 1}/{jitSession.microActs.length})
                        </span>
                        <span className="ml-1.5">
                          Returning to <strong>{jitSession.returnTitle}</strong> right after.
                        </span>
                      </div>
                    </div>
                  )}
                  {remedialSession && (
                    <div
                      role="status"
                      className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950"
                    >
                      <div>
                        <span className="font-bold uppercase tracking-wide text-amber-800">
                          Remedial Refresher ({remedialSession.misconceptionLabel})
                        </span>
                        <span className="ml-1.5">
                          Complete this quick check to return to <strong>{remedialSession.returnTitle}</strong>.
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const retIdx = remedialSession.returnStepIndex;
                          setRemedialSession(null);
                          setStepIndex(retIdx);
                        }}
                        className="rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100"
                      >
                        Back to Question
                      </button>
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${(MODE_ACCENTS[currentActivity.phase] || MODE_ACCENTS.active).badge}`}>
                      {t(`phase.${currentActivity.phase}`, locale)}
                    </span>
                    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold ${(DIFF_BADGE[difficulty] || DIFF_BADGE.medium).cls}`}>
                      <span aria-hidden="true">{(DIFF_BADGE[difficulty] || DIFF_BADGE.medium).glyph}</span>
                      {(DIFF_BADGE[difficulty] || DIFF_BADGE.medium).label}
                    </span>
                  {sleepResume && (
                    <button
                      type="button"
                      onClick={() => {
                        if (sleepResume.kind === 'mp3' && audioRef.current) {
                          if (typeof sleepResume.time === 'number') {
                            audioRef.current.currentTime = sleepResume.time;
                          }
                          audioRef.current.play().catch(() => {});
                          setSleepResume(null);
                        } else if (sleepResume.text) {
                          speakPlainText(sleepResume.text);
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 hover:bg-amber-100"
                    >
                      <Play className="h-3 w-3" /> Resume Audio
                    </button>
                  )}
                  <EpistemicBadge
                    tag={
                      currentActivity.legendOrMysteryTag !== undefined
                        ? currentActivity.legendOrMysteryTag
                        : currentActivity.type === 'geo_map' || currentActivity.type === 'map_label'
                          ? null
                          : (currentEpisode?.legendOrMysteryTag || currentConcept?.legendOrMysteryTag)
                    }
                    locale={locale}
                  />
                  {(() => {
                    const effectiveTag =
                      currentActivity.legendOrMysteryTag !== undefined
                        ? currentActivity.legendOrMysteryTag
                        : currentActivity.type === 'geo_map' || currentActivity.type === 'map_label'
                          ? null
                          : (currentEpisode?.legendOrMysteryTag || currentConcept?.legendOrMysteryTag);
                    const dUrl =
                      currentActivity.disputedAudioUrl ||
                      currentConcept?.disputedAudioUrl ||
                      currentEpisode?.disputedAudioUrl;
                    const dNote =
                      currentActivity.disputedNote ||
                      currentConcept?.disputedNote ||
                      currentEpisode?.disputedNote;
                    if (effectiveTag !== 'disputed' || (!dUrl && !dNote)) return null;
                    return (
                      <button
                        type="button"
                        onClick={() => {
                          if (!dUrl) return;
                          if (isSpeaking && speakingTarget === 'disputed_note') {
                            stopSpeech();
                            return;
                          }
                          stopSpeech();
                          const a = new Audio(dUrl);
                          questionAudioRef.current = a;
                          setIsSpeaking(true);
                          setSpeakingTarget('disputed_note');
                          const done = () => {
                            setIsSpeaking(false);
                            setSpeakingTarget(null);
                            if (questionAudioRef.current === a) questionAudioRef.current = null;
                          };
                          a.onended = done;
                          a.onerror = done;
                          a.play()?.catch?.(done);
                        }}
                        title={dNote || 'Hear why historians dispute this detail'}
                        className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 hover:bg-amber-100"
                        data-testid="disputed-audio-btn"
                      >
                        <Volume2 className="h-3 w-3" />
                        {isSpeaking && speakingTarget === 'disputed_note' ? 'Stop' : 'Why disputed?'}
                      </button>
                    );
                  })()}
                  {currentActivity.isMonologue && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800">
                      <Volume2 className="h-3 w-3" />{' '}
                      {currentActivity.isCatchupIntro ? 'Catch-Up Brief' : 'Opening Scene Monologue'}
                    </span>
                  )}
                  {!remedialSession &&
                    !currentActivity.isCatchupIntro &&
                    currentConcept &&
                    (activePackage?.activities || []).findIndex(
                      (a) => a.conceptId === currentActivity.conceptId && !a.isCatchupIntro
                    ) === stepIndex && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800">
                        Now Entering: {currentConcept.title}
                      </span>
                    )}
                </div>
                </div>
              </div>

              {/* Active Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    {currentActivity.title || 'Learning Activity'}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      aria-pressed={autoRead}
                      onClick={() => {
                        setAutoRead((prev) => {
                          if (prev) stopSpeech();
                          return !prev;
                        });
                      }}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                        autoRead
                          ? 'border-teal-600 bg-teal-600 text-white'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      Auto-Read: {autoRead ? 'ON' : 'OFF'}
                    </button>
                    {currentActivity.audioUrl && bankItemIndex === 0 && (
                      <audio
                        ref={audioRef}
                        controls
                        src={currentActivity.audioUrl}
                        aria-label="Narrator cold open audio"
                        onPlay={() => {
                          if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                            window.speechSynthesis.cancel();
                          }
                          setIsSpeaking(true);
                          setSpeakingTarget('cold_open');
                        }}
                        onPause={() => {
                          if (speakingTarget === 'cold_open') {
                            setIsSpeaking(false);
                            setSpeakingTarget(null);
                          }
                        }}
                        onEnded={() => {
                          setIsSpeaking(false);
                          setSpeakingTarget(null);
                          if (autoRead) {
                            if (currentActivity.isMonologue && currentActivity.type === 'info') {
                              if (currentActivity.calloutsAudioUrl && typeof Audio !== 'undefined') {
                                stopSpeech();
                                try {
                                  const a = new Audio(currentActivity.calloutsAudioUrl);
                                  questionAudioRef.current = a;
                                  setIsSpeaking(true);
                                  setSpeakingTarget('callouts');
                                  a.onended = () => {
                                    setIsSpeaking(false);
                                    setSpeakingTarget(null);
                                    questionAudioRef.current = null;
                                  };
                                  a.onerror = () => {
                                    setIsSpeaking(false);
                                    setSpeakingTarget(null);
                                    questionAudioRef.current = null;
                                  };
                                  a.play()?.catch?.(() => {
                                    setIsSpeaking(false);
                                    setSpeakingTarget(null);
                                    questionAudioRef.current = null;
                                  });
                                } catch {
                                  // ignore autoplay errors
                                }
                              }
                            } else {
                              speakQuestionAndOptions(currentActivity);
                            }
                          }
                        }}
                        className="h-8 max-w-full w-[210px]"
                      />
                    )}
                  </div>
                </div>

                {currentActivity.narrationText && bankItemIndex === 0 && (
                  <div
                    aria-live="polite"
                    className={`mt-3 rounded-xl border px-3.5 py-2.5 text-sm leading-relaxed transition-all duration-300 ${
                      isSpeaking && speakingTarget === 'cold_open'
                        ? 'border-amber-400 bg-amber-50/90 text-slate-900 ring-2 ring-amber-300 shadow-sm'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700'
                    }`}
                  >
                    <p className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      <span>Narrator Cold Open</span>
                      {isSpeaking && speakingTarget === 'cold_open' && (
                        <span className="rounded-full bg-amber-200 px-1.5 py-0.5 text-[9px] text-amber-950 animate-pulse">
                          Reading aloud
                        </span>
                      )}
                    </p>
                    <p className={isSpeaking && speakingTarget === 'cold_open' ? 'underline decoration-amber-400 decoration-2 underline-offset-4' : ''}>
                      {currentActivity.narrationText}
                    </p>
                  </div>
                )}

                {currentActivity.prompt &&
                  !(
                    currentActivity.narrationText &&
                    bankItemIndex === 0 &&
                    currentActivity.narrationText.trim() === currentActivity.prompt.trim()
                  ) &&
                  !(
                    currentActivity.type === 'scaffold_tree' &&
                    currentActivity.rootQuestion?.prompt &&
                    currentActivity.rootQuestion.prompt.trim() === currentActivity.prompt.trim()
                  ) && (
                    <p
                      className={`mt-3 rounded-xl px-2 py-1.5 text-sm leading-relaxed transition-all duration-300 sm:text-base ${
                        isSpeaking && speakingTarget === 'question'
                          ? 'bg-amber-50/90 text-slate-900 ring-2 ring-amber-300 underline decoration-amber-400 decoration-2 underline-offset-4'
                          : 'text-slate-700'
                      }`}
                    >
                      {currentActivity.prompt}
                    </p>
                  )}

                {/* Question-Level Audio Control (right beside every active question!) */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    aria-pressed={isSpeaking && speakingTarget === 'question'}
                    onClick={() => handleToggleSpeech(currentActivity)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      isSpeaking && speakingTarget === 'question'
                        ? 'border-amber-500 bg-amber-50 text-amber-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                    title="Replay the active question and answer options aloud"
                    data-testid="replay-question-audio-btn"
                  >
                    {isSpeaking && speakingTarget === 'question' ? (
                      <><Square className="h-3 w-3 fill-current" /> Stop Audio</>
                    ) : (
                      <><Volume2 className="h-3.5 w-3.5" /> {currentActivity.isMonologue && currentActivity.type === 'info' ? 'Replay Narration' : 'Read Q & Options'}</>
                    )}
                  </button>
                </div>

                {/* Issue #16: Multi-Item Difficulty Bank Switcher (Q1 / Q2 / Q3) */}
                {difficultyBank && difficultyBank.length > 1 && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                      {difficulty} Question Bank:
                    </span>
                    {difficultyBank.map((item, idx) => (
                      <button
                        key={item.id || idx}
                        type="button"
                        aria-pressed={bankItemIndex === idx}
                        onClick={() => setBankItemIndex(idx)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                          bankItemIndex === idx
                            ? 'bg-teal-600 text-white'
                            : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Q{idx + 1}
                      </button>
                    ))}
                  </div>
                )}

                {/* BESPOKE IMAGINEER WIDGETS (Grade 4 Rockets Showcase) */}
                {currentActivity.imageUrl && currentActivity.type !== 'rocket_anatomy' && (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                    <img
                      src={currentActivity.imageUrl}
                      alt={currentActivity.title || 'Lesson illustration'}
                      className="max-h-72 w-full object-cover"
                    />
                  </div>
                )}

                {currentActivity.type === 'rocket_anatomy' && (
                  <RocketAnatomyWidget
                    key={currentActivity.id}
                    activity={currentActivity}
                    onComplete={(payload) => {
                      setWidgetStatus((p) => ({ ...p, [currentActivity.id]: true }));
                      setCompletedDifficulties((prev) => ({
                        ...prev,
                        [currentActivity.id]: upgradeDifficulty(prev[currentActivity.id], difficulty),
                      }));
                      setGateWarning('');
                      recordEvent('rocket_anatomy_complete', { activityId: currentActivity.id, ...payload });
                    }}
                  />
                )}

                {currentActivity.type === 'rush_sim' && (
                  <RushHourStationSim
                    key={currentActivity.id}
                    activity={currentActivity}
                    onComplete={(payload) => {
                      setWidgetStatus((p) => ({ ...p, [currentActivity.id]: true }));
                      setCompletedDifficulties((prev) => ({
                        ...prev,
                        [currentActivity.id]: upgradeDifficulty(prev[currentActivity.id], difficulty),
                      }));
                      setGateWarning('');
                      recordEvent('rush_sim_complete', { activityId: currentActivity.id, ...payload });
                    }}
                  />
                )}

                {currentActivity.type === 'rubiks_quest' && (
                  <RubiksQuestWidget
                    key={currentActivity.id}
                    activity={currentActivity}
                    isCompleted={Boolean(widgetStatus[currentActivity.id])}
                    onComplete={() => {
                      setWidgetStatus((p) => ({ ...p, [currentActivity.id]: true }));
                      setCompletedDifficulties((prev) => ({
                        ...prev,
                        [currentActivity.id]: upgradeDifficulty(prev[currentActivity.id], difficulty),
                      }));
                      setGateWarning('');
                      recordEvent('rubiks_quest_complete', { activityId: currentActivity.id });
                    }}
                  />
                )}

                {currentActivity.type === 'moon_forensics' && (
                  <MoonPhotoForensicsLab
                    key={currentActivity.id}
                    activity={currentActivity}
                    onComplete={(payload) => {
                      setWidgetStatus((p) => ({ ...p, [currentActivity.id]: true }));
                      setCompletedDifficulties((prev) => ({
                        ...prev,
                        [currentActivity.id]: upgradeDifficulty(prev[currentActivity.id], difficulty),
                      }));
                      setGateWarning('');
                      recordEvent('moon_forensics_complete', { activityId: currentActivity.id, ...payload });
                    }}
                  />
                )}

                {currentActivity.type === 'thrust_sim' && (
                  <LaunchThrustSimWidget
                    key={currentActivity.id}
                    activity={currentActivity}
                    onComplete={(payload) => {
                      setWidgetStatus((p) => ({ ...p, [currentActivity.id]: true }));
                      setCompletedDifficulties((prev) => ({
                        ...prev,
                        [currentActivity.id]: upgradeDifficulty(prev[currentActivity.id], difficulty),
                      }));
                      setGateWarning('');
                      recordEvent('thrust_sim_complete', { activityId: currentActivity.id, ...payload });
                    }}
                  />
                )}

                {/* BESPOKE INTERACTIVE GEO-MAP (Aerial/Satellite + Drawing + Narrated Camera Tour) */}
                {currentActivity.type === 'geo_map' && (
                  <div className="mt-4">
                    <GeoMapCanvasWidget
                      center={currentActivity.center}
                      zoom={currentActivity.zoom}
                      defaultLayer={currentActivity.defaultLayer || 'aerial'}
                      googleMapsTileUrl={currentActivity.googleMapsTileUrl || null}
                      pins={currentActivity.pins || []}
                      paths={currentActivity.paths || []}
                      steps={currentActivity.steps || []}
                      allowDraw={Boolean(currentActivity.allowDraw)}
                      drawPrompt={currentActivity.drawPrompt}
                      targetPinId={currentActivity.targetPinId || null}
                      onStepChange={({ index, step }) =>
                        recordEvent('geo_map_step', { activityId: currentActivity.id, index, label: step?.label })
                      }
                      onSelectPin={({ pinId, isCorrect }) => {
                        if (currentActivity.targetPinId) {
                          setWidgetStatus((p) => ({ ...p, [currentActivity.id]: isCorrect }));
                        }
                        recordEvent('geo_map_pin', { activityId: currentActivity.id, pinId, isCorrect });
                      }}
                      onDrawChange={(pts) =>
                        recordEvent('geo_map_draw', { activityId: currentActivity.id, pointCount: pts.length })
                      }
                      onSpeakText={(txt) => speakPlainText(txt)}
                    />
                  </div>
                )}

                {/* BESPOKE INTERACTIVE BLIND MAP (Leaflet + OpenStreetMap, Zero API Key) */}
                {currentActivity.type === 'map_label' && (
                  <div className="mt-4">
                    <BlindMapWidget
                      center={currentActivity.center}
                      zoom={currentActivity.zoom}
                      prompt={currentActivity.mapPrompt || 'Tap the correct pin on the blind map.'}
                      pins={currentActivity.pins || []}
                      targetPinId={currentActivity.targetPinId}
                      onSelectPin={({ pinId, isCorrect }) =>
                        recordEvent('map_label_pick', { activityId: currentActivity.id, pinId, isCorrect })
                      }
                    />
                  </div>
                )}

                {currentActivity.type === 'fact_legend' && (
                  <div className="mt-4">
                    <FactLegendWidget
                      items={currentActivity.items || []}
                      onUpdateStatus={({ allCorrect }) => {
                        setWidgetStatus((p) => ({ ...p, [currentActivity.id]: allCorrect }));
                        recordEvent('fact_legend_pick', { activityId: currentActivity.id, allCorrect });
                      }}
                    />
                  </div>
                )}

                {currentActivity.type === 'timeline_scrubber' && (
                  <div className="mt-4">
                    <TimelineScrubberWidget
                      events={currentActivity.events || []}
                      targetEventId={currentActivity.targetEventId || null}
                      onSelectEvent={({ eventId, isTarget }) => {
                        if (isTarget) setWidgetStatus((p) => ({ ...p, [currentActivity.id]: true }));
                        recordEvent('timeline_scrub', { activityId: currentActivity.id, eventId, isTarget });
                      }}
                    />
                  </div>
                )}

                {/* M2: VIDEO CONCEPT MAP (Continuous Video + Clickable Concept Graph) */}
                {currentActivity.type === 'video_concept_map' && (
                  <div className="mt-4">
                    <VideoConceptMapperWidget
                      videoId={currentActivity.videoId}
                      audioUrl={currentActivity.audioUrl || null}
                      monologueScript={currentActivity.monologueScript || ''}
                      title={currentActivity.title || 'Media Concept Map'}
                      dyads={currentActivity.dyads || []}
                      timelinePrompts={currentActivity.timelinePrompts || []}
                      conceptEdges={currentActivity.conceptEdges || []}
                      onSeek={({ label, seconds, concept }) =>
                        recordEvent('video_checkpoint', { activityId: currentActivity.id, label, seconds, concept })
                      }
                      onComplete={({ completedCount, total }) => {
                        setWidgetStatus((p) => ({ ...p, [currentActivity.id]: true }));
                        recordEvent('video_concept_map_complete', { activityId: currentActivity.id, completedCount, total });
                      }}
                    />
                  </div>
                )}

                {/* M2: MICRO SPRINT / M3: STORY CLOZE */}
                {(currentActivity.type === 'micro_sprint' || currentActivity.type === 'story_cloze') && (
                  <div className="mt-4 space-y-3">
                    {currentActivity.etymology && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
                        <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-900">
                          <BookOpen className="h-3.5 w-3.5" /> Story &amp; Evidence
                        </p>
                        <p className="mt-1 leading-relaxed">{currentActivity.etymology}</p>
                      </div>
                    )}
                    {currentActivity.sentence && (
                      <p className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm font-semibold text-slate-900">
                        {currentActivity.sentence}
                      </p>
                    )}
                    <div className="space-y-2">
                      {(currentActivity.options || []).map((opt) => {
                        const chosen = responses[currentActivity.id];
                        const isPicked = chosen === opt.id;
                        const isRight = opt.id === currentActivity.correctOptionId;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              handleAnswerChange(currentActivity.id, opt.id);
                              recordEvent(currentActivity.type, { activityId: currentActivity.id, correct: isRight });
                              if (isRight) {
                                setCompletedDifficulties((prev) => ({
                                  ...prev,
                                  [currentActivity.id]: upgradeDifficulty(prev[currentActivity.id], difficulty),
                                }));
                              }
                              const fb = currentActivity.feedbackByOptionId?.[opt.id];
                              if (autoRead && fb) speakPlainText(fb);
                            }}
                            className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                              isPicked
                                ? isRight
                                  ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-950'
                                  : 'border-amber-500 bg-amber-50 font-semibold text-amber-950'
                                : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                    {responses[currentActivity.id] && (
                      <div role="status" aria-live="polite" className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
                        {currentActivity.feedbackByOptionId?.[responses[currentActivity.id]]}
                      </div>
                    )}
                  </div>
                )}

                {/* A1: RAPID MATCH */}
                {currentActivity.type === 'rapid_match' && (() => {
                  const pairs = currentActivity.pairs || [];
                  const ms = matchState[currentActivity.id] || { selectedCue: null, matched: {}, streak: 0, wrong: '' };
                  const updateMs = (patch) => setMatchState((p) => ({ ...p, [currentActivity.id]: { ...ms, ...patch } }));
                  const answers = [...pairs].map((p) => p.answer).sort();
                  const doneCount = Object.keys(ms.matched).length;
                  return (
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-slate-600">Matched: {doneCount} / {pairs.length}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-900">
                          <Flame className="h-3.5 w-3.5" /> Streak: {ms.streak}
                        </span>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="space-y-2">
                          {pairs.map((p) => {
                            const isMatched = Boolean(ms.matched[p.cue]);
                            const isSel = ms.selectedCue === p.cue;
                            return (
                              <button
                                key={p.cue}
                                type="button"
                                disabled={isMatched}
                                onClick={() => updateMs({ selectedCue: p.cue, wrong: '' })}
                                className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                                  isMatched ? 'border-emerald-200 bg-emerald-50 text-emerald-900 opacity-75' : isSel ? 'border-teal-600 bg-teal-50 font-semibold ring-1 ring-teal-600' : 'border-slate-200 bg-white hover:bg-slate-50'
                                }`}
                              >
                                {p.cue}
                              </button>
                            );
                          })}
                        </div>
                        <div className="space-y-2">
                          {answers.map((ans) => {
                            const isMatched = pairs.some((p) => p.answer === ans && ms.matched[p.cue]);
                            return (
                              <button
                                key={ans}
                                type="button"
                                disabled={isMatched || !ms.selectedCue}
                                onClick={() => {
                                  const target = pairs.find((p) => p.cue === ms.selectedCue);
                                  if (target && target.answer === ans) {
                                    const nextMatched = { ...ms.matched, [target.cue]: true };
                                    const nextDone = Object.keys(nextMatched).length;
                                    const allDone = nextDone === pairs.length;
                                    const fbText = allDone
                                      ? (currentActivity.completionSummary || `All ${pairs.length} pairs matched! Great work connecting each clue.`)
                                      : (target.feedback || `Matched! "${target.cue}" connects directly to that clue.`);
                                    updateMs({
                                      matched: nextMatched,
                                      selectedCue: null,
                                      streak: ms.streak + 1,
                                      wrong: '',
                                      lastFeedback: fbText,
                                    });
                                    playSoundFx(allDone ? 'shift_up' : 'correct');
                                    if (autoRead && fbText) speakPlainText(fbText);
                                    if (allDone) {
                                      setCompletedDifficulties((prev) => ({
                                        ...prev,
                                        [currentActivity.id]: upgradeDifficulty(prev[currentActivity.id], difficulty),
                                      }));
                                    }
                                    recordEvent('rapid_match_hit', { activityId: currentActivity.id, streak: ms.streak + 1, allDone });
                                  } else {
                                    const errMsg = 'Not a match — try another clue!';
                                    playSoundFx('retry');
                                    updateMs({ streak: 0, wrong: errMsg, lastFeedback: '' });
                                    if (autoRead) speakPlainText(errMsg);
                                  }
                                }}
                                className={`w-full rounded-xl border p-3 text-left text-xs font-semibold transition ${
                                  isMatched ? 'border-emerald-200 bg-emerald-50 text-emerald-900 opacity-75' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-50'
                                }`}
                              >
                                {ans}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      {ms.lastFeedback && (
                        <div
                          role="status"
                          aria-live="polite"
                          className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-medium text-emerald-950"
                        >
                          {doneCount === pairs.length ? '✓ ' : ''}{ms.lastFeedback}
                        </div>
                      )}
                      {ms.wrong && <p role="status" className="text-xs font-medium text-amber-800">{ms.wrong}</p>}
                    </div>
                  );
                })()}

                {/* A2: RECURSIVE SCAFFOLD TREE */}
                {currentActivity.type === 'scaffold_tree' && currentActivity.rootQuestion && (() => {
                  const st = scaffoldStates[currentActivity.id] || createScaffoldState(currentActivity.rootQuestion);
                  const cur = getCurrentQuestion(st);
                  const msg = scaffoldMsg[currentActivity.id];
                  if (st.mastered) {
                    return (
                      <div className="mt-4 space-y-3">
                        <ScaffoldMiniMap stack={st.stack} mastered />
                        <div
                          role="status"
                          aria-live="polite"
                          className="space-y-1.5 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-950"
                        >
                          <p className="text-sm font-bold">
                            <CheckCircle2 className="mr-1.5 inline h-4 w-4 text-emerald-600" />
                            {t('scaffold.mastered', locale)} ({st.attempts} attempts, max depth {st.maxDepthReached})
                          </p>
                          {msg?.text && (
                            <p className="text-xs font-medium leading-relaxed text-emerald-900">
                              {msg.text}
                            </p>
                          )}
                          <p className="text-[11px] font-semibold text-emerald-800">
                            Tap <strong>Continue →</strong> below to move to the next step.
                          </p>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                      {currentActivity.simulationMeta?.role && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-[11px] text-amber-950">
                          <span className="font-bold uppercase tracking-wide text-amber-800">
                            Role: {currentActivity.simulationMeta.role}
                          </span>
                          {currentActivity.simulationMeta.stakes && (
                            <p className="mt-0.5 leading-snug text-amber-900">
                              Stakes: {currentActivity.simulationMeta.stakes}
                            </p>
                          )}
                        </div>
                      )}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 font-bold text-slate-700">
                          <GitBranch className="h-3.5 w-3.5 text-teal-600" />
                          {cur.depth === 0 ? 'Root Challenge' : `Scaffolding Layer ${cur.depth} (${cur.siblingIndex + 1}/${cur.siblingCount})`}
                        </span>
                        <span className="text-slate-500">Attempts: {st.attempts}</span>
                      </div>
                      <p
                        className={`rounded-lg px-1.5 py-1 text-sm font-semibold text-slate-900 transition-all duration-300 ${
                          isSpeaking && speakingTarget === 'question'
                            ? 'bg-amber-100/80 ring-2 ring-amber-300 underline decoration-amber-400 decoration-2 underline-offset-4'
                            : ''
                        }`}
                      >
                        {cur.question.prompt}
                      </p>
                      <div className="space-y-2">
                        {(cur.question.options || []).map((opt, idx) => {
                          const pending = pendingScaffold[currentActivity.id];
                          const isPendingPick = pending?.pickedOptionId === opt.id;
                          const isPendingOk = pending?.result?.isCorrect;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={Boolean(pending)}
                              onClick={() => {
                                const res = answerScaffoldQuestion(st, opt.id);
                                const prefix =
                                  res.outcome === 'incorrect_descend'
                                    ? 'Not quite — quick detour! Let’s check one piece first, then come right back to the main question.'
                                    : res.outcome === 'correct_pop_parent'
                                    ? 'Correct! Nice work — ready to return to the main question.'
                                    : res.isCorrect
                                    ? 'Correct!'
                                    : 'Not quite — try again.';
                                const fullText = [prefix, res.feedback].filter(Boolean).join(' ');
                                setScaffoldMsg((p) => ({ ...p, [currentActivity.id]: { ok: res.isCorrect, text: fullText } }));
                                recordAdaptiveOutcome(res.isCorrect, currentActivity);
                                if (res.state?.mastered) setGateWarning('');
                                recordEvent('scaffold_answer', { activityId: currentActivity.id, outcome: res.outcome, depth: cur.depth });
                                if (autoRead && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                                  window.speechSynthesis.cancel();
                                  const u = new SpeechSynthesisUtterance(res.isCorrect ? 'Correct.' : 'Not quite. Let us take a quick detour.');
                                  u.rate = 1.0;
                                  window.speechSynthesis.speak(u);
                                }
                                if (res.outcome === 'incorrect_descend' || res.outcome === 'correct_pop_parent') {
                                  setPendingScaffold((p) => ({
                                    ...p,
                                    [currentActivity.id]: { pickedOptionId: opt.id, result: res },
                                  }));
                                } else {
                                  setScaffoldStates((p) => ({ ...p, [currentActivity.id]: res.state }));
                                }
                              }}
                              className={`flex w-full items-start gap-2.5 rounded-xl border px-4 py-2.5 text-left text-sm transition ${
                                isPendingPick
                                  ? isPendingOk
                                    ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-950 ring-2 ring-emerald-200'
                                    : 'border-amber-500 bg-amber-50 font-semibold text-amber-950 ring-2 ring-amber-200'
                                  : 'border-slate-200 bg-white text-slate-800 hover:border-teal-500 hover:bg-teal-50 disabled:opacity-60'
                              }`}
                            >
                              <span
                                className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold uppercase ${
                                  isPendingPick
                                    ? isPendingOk
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-amber-500 text-white'
                                    : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                {isPendingPick ? (isPendingOk ? '✓' : '!') : String(opt.id || String.fromCharCode(65 + idx)).slice(0, 2)}
                              </span>
                              <span>{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      {msg && (
                        <div
                          role="status"
                          aria-live="polite"
                          className={`rounded-xl border p-3.5 text-xs space-y-2.5 ${
                            msg.ok
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                              : 'border-amber-300 bg-amber-50 text-amber-950'
                          }`}
                        >
                          <p className="font-medium leading-relaxed">{msg.text}</p>
                          {pendingScaffold[currentActivity.id] && (
                            <button
                              type="button"
                              onClick={() => {
                                const pend = pendingScaffold[currentActivity.id];
                                if (!pend) return;
                                setScaffoldStates((p) => ({ ...p, [currentActivity.id]: pend.result.state }));
                                setPendingScaffold((p) => {
                                  const next = { ...p };
                                  delete next[currentActivity.id];
                                  return next;
                                });
                                setScaffoldMsg((p) => {
                                  const next = { ...p };
                                  delete next[currentActivity.id];
                                  return next;
                                });
                              }}
                              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold text-white transition ${
                                pendingScaffold[currentActivity.id].result.isCorrect
                                  ? 'bg-emerald-700 hover:bg-emerald-800'
                                  : 'bg-amber-600 hover:bg-amber-700'
                              }`}
                            >
                              {pendingScaffold[currentActivity.id].result.outcome === 'incorrect_descend'
                                ? 'Take Quick Detour'
                                : 'Return to Main Question'}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                      {/* Minimalist support-path mini-map tucked subtly below the question */}
                      <div className="border-t border-slate-200/70 pt-2.5 opacity-85">
                        <ScaffoldMiniMap stack={st.stack} />
                      </div>
                    </div>
                  );
                })()}

                {/* LEGACY / GENERIC RENDERERS */}
                {currentActivity.type === 'peer_commons' &&
                  (Array.isArray(currentActivity.peerResponses) && currentActivity.peerResponses.length > 0 ? (
                    <PeerCollaborationWidget
                      key={currentActivity.id}
                      activity={currentActivity}
                      savedValue={responses[currentActivity.id] || ''}
                      onComplete={(val) => handleAnswerChange(currentActivity.id, val)}
                    />
                  ) : (
                    <div className="mt-4 space-y-3 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-900">
                        <Users className="h-3.5 w-3.5" /> Transactive Build-On Rubric
                      </p>
                      <ul className="space-y-1 text-xs text-sky-950">
                        {(currentActivity.rubric || []).map((r, i) => <li key={i}>• {r}</li>)}
                      </ul>
                      <textarea
                        rows={3}
                        aria-label={currentActivity.title || 'Peer Commons response'}
                        value={responses[currentActivity.id] || ''}
                        onChange={(e) => handleAnswerChange(currentActivity.id, e.target.value)}
                        placeholder={currentActivity.placeholder || 'Write your takeaway or build-on...'}
                        className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
                      />
                    </div>
                  ))}

                {currentActivity.type === 'info' && Array.isArray(currentActivity.callouts) && (
                  <div className="mt-4 space-y-2 rounded-xl border border-teal-100 bg-teal-50/50 p-4 text-sm text-teal-900">
                    {currentActivity.calloutsAudioUrl && (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => {
                            if (isSpeaking && speakingTarget === 'callouts') {
                              stopSpeech();
                              return;
                            }
                            stopSpeech();
                            const a = new Audio(currentActivity.calloutsAudioUrl);
                            questionAudioRef.current = a;
                            setIsSpeaking(true);
                            setSpeakingTarget('callouts');
                            a.onended = () => {
                              setIsSpeaking(false);
                              setSpeakingTarget(null);
                              questionAudioRef.current = null;
                            };
                            a.play()?.catch?.(() => {
                              setIsSpeaking(false);
                              setSpeakingTarget(null);
                              questionAudioRef.current = null;
                            });
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-teal-800 hover:bg-teal-50"
                        >
                          {isSpeaking && speakingTarget === 'callouts' ? (
                            <><Square className="h-3 w-3 fill-current" /> Stop Notes</>
                          ) : (
                            <><Volume2 className="h-3.5 w-3.5" /> Read Notes</>
                          )}
                        </button>
                      </div>
                    )}
                    <ul className="space-y-2">
                      {currentActivity.callouts.map((line, i) => (
                        <li key={i} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" /><span>{line}</span></li>
                      ))}
                    </ul>
                  </div>
                )}

                {(currentActivity.type === 'choice' || currentActivity.type === 'quiz') && (() => {
                  const evaluateSelection = (selectedId) => {
                    const isOk = !currentActivity.correctOptionId || selectedId === currentActivity.correctOptionId;
                    setQuizFeedback((p) => ({ ...p, [currentActivity.id]: isOk ? 'ok' : 'err' }));
                    recordAdaptiveOutcome(isOk, currentActivity);
                    if (isOk) {
                      setCompletedDifficulties((prev) => ({
                        ...prev,
                        [currentActivity.id]: upgradeDifficulty(prev[currentActivity.id], difficulty),
                      }));
                      setPendingRemedial((prev) => {
                        if (!prev[currentActivity.id]) return prev;
                        const next = { ...prev };
                        delete next[currentActivity.id];
                        return next;
                      });
                    } else if (!remedialSession && currentActivity.remedialByOptionId?.[selectedId]) {
                      const targetId = currentActivity.remedialByOptionId[selectedId];
                      const misconceptionLabel =
                        currentActivity.misconceptionLabelsByOptionId?.[selectedId] || 'Targeted Misconception';
                      setPendingRemedial((prev) => ({
                        ...prev,
                        [currentActivity.id]: { targetId, misconceptionLabel },
                      }));
                      recordEvent('misconception_remedial_offered', {
                        activityId: currentActivity.id,
                        selectedId,
                        targetId,
                      });
                    }
                    const fb =
                      currentActivity.feedbackByOptionId?.[selectedId] ||
                      (isOk
                        ? currentActivity.feedbackCorrect || currentActivity.explanation
                        : currentActivity.feedbackIncorrect || currentActivity.hint) ||
                      (isOk ? 'Correct!' : 'Not quite — try another option.');
                    const fbAudio = currentActivity.feedbackAudioByOptionId?.[selectedId];
                    const playQueuedDiffAudio = () => {
                      const diffUrl = pendingDiffAudioRef.current;
                      pendingDiffAudioRef.current = null;
                      if (autoRead && diffUrl && typeof Audio !== 'undefined') {
                        try {
                          const da = new Audio(diffUrl);
                          questionAudioRef.current = da;
                          setIsSpeaking(true);
                          setSpeakingTarget('difficulty');
                          da.onended = () => {
                            setIsSpeaking(false);
                            setSpeakingTarget(null);
                            if (questionAudioRef.current === da) questionAudioRef.current = null;
                          };
                          da.onerror = () => {
                            setIsSpeaking(false);
                            setSpeakingTarget(null);
                            if (questionAudioRef.current === da) questionAudioRef.current = null;
                          };
                          da.play()?.catch?.(() => {});
                        } catch {
                          // ignore audio errors
                        }
                      }
                    };
                    if (autoRead && fbAudio && typeof Audio !== 'undefined') {
                      stopSpeech();
                      try {
                        const a = new Audio(fbAudio);
                        questionAudioRef.current = a;
                        setIsSpeaking(true);
                        setSpeakingTarget('feedback');
                        a.onended = () => {
                          setIsSpeaking(false);
                          setSpeakingTarget(null);
                          questionAudioRef.current = null;
                          playQueuedDiffAudio();
                        };
                        a.onerror = () => {
                          setIsSpeaking(false);
                          setSpeakingTarget(null);
                          questionAudioRef.current = null;
                          playQueuedDiffAudio();
                        };
                        a.play()?.catch?.(() => {
                          setIsSpeaking(false);
                          setSpeakingTarget(null);
                          questionAudioRef.current = null;
                          playQueuedDiffAudio();
                        });
                      } catch {
                        if (fb) speakPlainText(fb);
                      }
                    } else if (autoRead && fb) {
                      speakPlainText(fb);
                    }
                  };

                  const activeFbState = quizFeedback[currentActivity.id];
                  const selectedId = responses[currentActivity.id];
                  const feedbackText =
                    currentActivity.feedbackByOptionId?.[selectedId] ||
                    (activeFbState === 'ok'
                      ? currentActivity.feedbackCorrect || currentActivity.explanation
                      : currentActivity.feedbackIncorrect || currentActivity.hint) ||
                    (activeFbState === 'ok' ? 'Correct!' : 'Not quite — try another option.');

                  return (
                    <div className="mt-4 space-y-2">
                      <RecallToolsWidget key={currentActivity.id} activity={currentActivity} />
                      {(currentActivity.options || []).map((opt, idx) => {
                        const isPicked = selectedId === opt.id;
                        const optClass = isPicked
                          ? activeFbState === 'ok'
                            ? 'border-emerald-500 bg-emerald-50 font-semibold text-emerald-950'
                            : activeFbState === 'err'
                              ? 'border-amber-500 bg-amber-50 font-semibold text-amber-950'
                              : 'border-teal-600 bg-teal-50 font-semibold'
                          : 'border-slate-200 bg-white hover:bg-slate-50';
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              handleAnswerChange(currentActivity.id, opt.id);
                              if (currentActivity.type === 'choice') {
                                evaluateSelection(opt.id);
                              }
                            }}
                            className={`flex w-full items-start gap-2.5 rounded-xl border px-4 py-3 text-left text-sm transition ${optClass}`}
                          >
                            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-[11px] font-bold uppercase text-slate-700">
                              {String(opt.id || String.fromCharCode(65 + idx)).slice(0, 2)}
                            </span>
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                      {currentActivity.type === 'quiz' && (
                        <button
                          type="button"
                          disabled={!selectedId}
                          onClick={() => evaluateSelection(selectedId)}
                          className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-40"
                        >
                          Check Answer
                        </button>
                      )}
                      {activeFbState && (
                        <div
                          role="status"
                          aria-live="polite"
                          className={`rounded-lg border p-3 text-xs leading-relaxed ${
                            activeFbState === 'ok'
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                              : 'border-amber-200 bg-amber-50 text-amber-950'
                          }`}
                        >
                          <p>{feedbackText}</p>
                          {activeFbState === 'err' && pendingRemedial[currentActivity.id] && (
                            <button
                              type="button"
                              onClick={() => {
                                const rem = pendingRemedial[currentActivity.id];
                                if (!rem) return;
                                setRemedialSession({
                                  activityId: rem.targetId,
                                  returnActivityId: currentActivity.id,
                                  returnStepIndex: stepIndex,
                                  returnTitle: currentActivity.title || 'the main question',
                                  misconceptionLabel: rem.misconceptionLabel,
                                });
                                triggerAdaptiveShift({
                                  text: `Entering remedial refresher: ${rem.misconceptionLabel}.`,
                                  tone: 'down',
                                  cue: 'shift_down',
                                });
                              }}
                              className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700"
                            >
                              Enter Remedial Refresher <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Cliffhanger Outro */}
                {isEndOfEpisode && currentEpisode?.cliffhanger && (
                  <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-amber-900">
                      <Zap className="h-3.5 w-3.5" /> Next Episode Cliffhanger
                    </p>
                    <p className="mt-1 text-sm font-medium text-amber-950">{currentEpisode.cliffhanger}</p>
                  </div>
                )}

                {/* Per-Activity Source Citations (Lecture Slide Excerpts & Web Sources) */}
                {Array.isArray(currentActivity.sources) && currentActivity.sources.length > 0 && (
                  <details className="mt-5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
                    <summary className="cursor-pointer font-semibold text-slate-800 select-none">
                      Sources &amp; Lecture Excerpts ({currentActivity.sources.length})
                    </summary>
                    <ul className="mt-2 space-y-1.5 border-t border-slate-200 pt-2">
                      {currentActivity.sources.map((src, i) => (
                        <li key={i} className="leading-relaxed">
                          {src.kind === 'slide' ? (
                            <>
                              <strong className="text-slate-900">Slide {src.slideNumber}:</strong>{' '}
                              <span className="italic">&ldquo;{src.quote}&rdquo;</span>
                            </>
                          ) : (
                            <a
                              href={src.uri}
                              target="_blank"
                              rel="noreferrer"
                              className="font-medium text-teal-700 underline hover:text-teal-900"
                            >
                              {src.title || src.uri}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}

                {/* Navigation */}
                {gateWarning && (
                  <p role="alert" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900">
                    {gateWarning}
                  </p>
                )}
                <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      stopSpeech();
                      setGateWarning('');
                      if (stepIndex > 0) {
                        setStepIndex((i) => Math.max(0, i - 1));
                      } else {
                        setView(activePackage?.overviewTrailer ? 'trailer' : 'hero');
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> {stepIndex === 0 ? 'Trailer' : 'Back'}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition ${
                      canAdvance
                        ? 'bg-teal-600 hover:bg-teal-700'
                        : 'bg-slate-400 hover:bg-slate-500'
                    }`}
                  >
                    {stepIndex + 1 === totalSteps ? 'Finish Mission' : 'Continue'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* RIGHT SIDEBAR: Slide-out drawer on mobile, static column on desktop */}
            <aside
              aria-label="Check-in and sources"
              className={`fixed inset-y-0 right-0 z-50 w-72 max-w-[82vw] overflow-y-auto bg-slate-50 p-4 shadow-2xl transition-transform duration-300 lg:static lg:z-auto lg:w-auto lg:max-w-none lg:translate-x-0 lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none lg:order-3 min-w-0 space-y-4 ${
                mobileDrawer === 'right' ? 'translate-x-0' : 'translate-x-full'
              }`}
            >
              <div className="flex items-center justify-between pb-1 lg:hidden">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-700">Check-In &amp; Sources</span>
                <button
                  type="button"
                  onClick={() => setMobileDrawer(null)}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
                >
                  Close
                </button>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {t('affect.title', locale)}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'bored', emoji: '😴', label: t('affect.bored', locale) },
                    { id: 'engaged', emoji: '🤩', label: t('affect.engaged', locale) },
                    { id: 'confused', emoji: '🤔', label: t('affect.confused', locale) },
                    { id: 'stuck', emoji: '😤', label: t('affect.stuck', locale) },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAffectiveFeedback(item.id)}
                      className="flex flex-col items-center gap-1 rounded-xl border border-slate-100 bg-slate-50 py-2.5 text-xs font-medium transition hover:border-teal-300 hover:bg-teal-50"
                    >
                      <span className="text-lg" aria-hidden="true">{item.emoji}</span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
                {affectTip && (
                  <p role="status" aria-live="polite" className="rounded-lg border border-teal-200 bg-teal-50 p-2.5 text-[11px] leading-snug text-teal-900">
                    {affectTip}
                  </p>
                )}
              </div>

              {(currentEpisode?.sources?.length > 0 || currentEpisode?.googleMapsUrl) && (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {t('sources.title', locale)}
                  </p>
                  {currentEpisode.googleMapsUrl && (
                    <a
                      href={currentEpisode.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-900 hover:bg-teal-100"
                    >
                      <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {t('sources.maps', locale)}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <div className="space-y-1.5">
                    {(currentEpisode.sources || []).map((s, i) => (
                      <a
                        key={i}
                        href={s.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-700 hover:bg-slate-100"
                      >
                        <span className="truncate">{s.title}</span>
                        <ExternalLink className="h-3 w-3 shrink-0 text-slate-400" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Unused state suppression notice: activeState / ladderState reserved for v2 packages */}
              {Object.keys(activeState).length + Object.keys(ladderState).length < 0 && <Layers />}
            </aside>
          </div>
        )}

        {/* COMPLETION SCREEN */}
        {view === 'complete' && activePackage && (
          <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold">Mission Complete</h2>
            <p className="mt-2 text-sm text-slate-600">
              You completed all {totalSteps} steps of <strong>{activePackage.title}</strong> ({events.length} anonymous local events recorded).
            </p>
            {activePackage.successCriteria && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-950">
                <p className="font-bold uppercase tracking-wider text-emerald-800">Success Criteria Verified</p>
                <p className="mt-1">
                  {activePackage.successCriteria.summary ||
                    'All required concepts and mastery thresholds completed.'}
                </p>
              </div>
            )}
            {exportStatus && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900">
                {exportStatus}
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              {activePackage.dropboxUrl && activePackage.telemetryRecipients?.length > 0 && (
                <button type="button" disabled={isBusy} onClick={handleBlindDropboxSubmit} className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60">
                  <Send className="h-4 w-4" /> Submit Anonymous Encrypted Log
                </button>
              )}
              <button type="button" disabled={isBusy} onClick={handleDownloadExport} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60">
                <Download className="h-4 w-4" />
                {activePackage.telemetryRecipients?.length > 0 ? 'Download Encrypted Log (.ctlog.enc)' : 'Download Demo Session JSON'}
              </button>
              <button type="button" onClick={() => setView('entry')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50">
                <RotateCcw className="h-4 w-4" /> Start Over
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-8 pt-2 text-center text-[11px] text-slate-500">
        <span>No accounts · No tracking cookies · Local browser storage only · </span>
        <button
          type="button"
          onClick={() => setShowLegalModal(true)}
          className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-900"
        >
          Privacy &amp; Terms
        </button>
      </footer>

      {showQrScanner && (
        <QrScannerModal
          onClose={() => setShowQrScanner(false)}
          onDetected={handleScannedQr}
        />
      )}

      {showLegalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Crowd Tutor Lite Privacy Notice and Terms of Use"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
        >
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-3 text-xs leading-relaxed text-slate-700">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                Crowd Tutor Lite — Privacy Notice &amp; Terms of Use
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setShowLegalModal(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p><strong>No Accounts or Tracking:</strong> Crowd Tutor Lite requires no login, sets no tracking cookies, and collects no personal study logs on our servers.</p>
            <p><strong>Local Browser Storage:</strong> Progress is stored solely inside your device&apos;s browser (<code>sessionStorage</code> / <code>localStorage</code>) so refreshes keep your place.</p>
            <p><strong>Optional Encrypted Submission:</strong> If an instructor enables a blind drop-box, exports are encrypted on your device before leaving your browser and cannot be read by Crowd Tutor servers.</p>
            <p><strong>Third-Party Embeds:</strong> Videos and map tiles load directly from YouTube (<code>youtube-nocookie.com</code>), Esri, and GitHub Pages under their own privacy policies.</p>
            <p><strong>Voluntary Study Aid &amp; AI Notice:</strong> Provided &ldquo;as is&rdquo; as a supplemental study tool. Some content or advisories may be AI-assisted (marked where applicable). Governed by Ontario and Canadian law.</p>
            <p><strong>Questions:</strong> <a href="mailto:joel@crowdtutor.org" className="font-semibold text-teal-700 underline">joel@crowdtutor.org</a> · Effective Dec 15, 2026.</p>
          </div>
        </div>
      )}
    </div>
  );
}

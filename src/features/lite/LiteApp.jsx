import { useEffect, useState, useRef } from 'react';
import {
  ShieldCheck,
  Upload,
  Lock,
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
} from 'lucide-react';
import {
  validateMmmaapPackage,
  createTelemetrySession,
} from './schema/mmmaapPackage.js';
import { encryptForRecipients } from './utils/crypto.js';
import { evaluateAccessGate, parseQrAccessFragment } from './utils/geoGate.js';
import {
  saveSealedPackage,
  loadSealedPackage,
  clearSealedPackage,
} from './utils/localVault.js';
import { DEMO_MMMAAP_PACKAGE } from './data/samplePackage.js';

const PHASE_LABELS = {
  multisensory: 'M1 · Multisensory',
  motivational: 'M2 · Motivational',
  meaningful: 'M3 · Meaningful (Roots)',
  active: 'A1 · Active (Dual-Phase)',
  applied: 'A2 · Applied (Ladder)',
  peer: 'P1 · Peer Commons',
};

function makeRandomId() {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }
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

export default function LiteApp() {
  const [view, setView] = useState('entry'); // 'entry' | 'gate' | 'runner' | 'complete'
  const [activePackage, setActivePackage] = useState(null);
  const [savedPackagePreview, setSavedPackagePreview] = useState(null);
  const [pendingGate, setPendingGate] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  // Runner state
  const [stepIndex, setStepIndex] = useState(0);
  const [responses, setResponses] = useState({});
  const [quizFeedback, setQuizFeedback] = useState({});
  const [activeState, setActiveState] = useState({}); // { [activityId]: { unlocked, drillIndex, streak, answers } }
  const [ladderState, setLadderState] = useState({}); // { [activityId]: { tier: 'medium'|'easy'|'hard', mediumChoice, mediumChecked } }
  const [sessionId, setSessionId] = useState(() => makeRandomId());
  const [events, setEvents] = useState([]);

  // Export state
  const [exportStatus, setExportStatus] = useState('');
  const [encryptedEnvelope, setEncryptedEnvelope] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const fileInputRef = useRef(null);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    stopSpeech();
    return () => stopSpeech();
  }, [stepIndex, view]);

  const buildNarrationText = (activity) => {
    if (!activity) return '';
    const parts = [activity.title, activity.prompt];
    if (activity.etymology) parts.push(`Etymology: ${activity.etymology}`);
    if (activity.discoveryLineage) parts.push(`History: ${activity.discoveryLineage}`);
    if (activity.analogicalBridge) parts.push(`Analogy: ${activity.analogicalBridge}`);
    if (Array.isArray(activity.callouts)) parts.push(...activity.callouts);
    if (activity.phase1?.mnemonicKey) parts.push(`Mnemonic key: ${activity.phase1.mnemonicKey}`);
    return parts.filter(Boolean).join('. ');
  };

  const handleToggleSpeech = (activity) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setErrorMessage('Text-to-speech is not supported in this browser.');
      return;
    }
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const text = buildNarrationText(activity);
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const recordEvent = (type, detail = {}) => {
    setEvents((prev) => [
      ...prev,
      { type, timestamp: new Date().toISOString(), ...detail },
    ]);
  };

  const launchPackage = async (pkg, { persist = true } = {}) => {
    const check = validateMmmaapPackage(pkg);
    if (!check.valid) {
      setErrorMessage(`Invalid lesson package: ${check.errors[0]}`);
      return;
    }
    setErrorMessage('');
    setActivePackage(pkg);
    setStepIndex(0);
    setResponses({});
    setQuizFeedback({});
    setActiveState({});
    setLadderState({});
    setEncryptedEnvelope(null);
    setExportStatus('');
    const newSessionId = makeRandomId();
    setSessionId(newSessionId);
    setEvents([{ type: 'session_started', timestamp: new Date().toISOString(), packageId: pkg.packageId }]);
    setView('runner');

    if (persist) {
      try {
        await saveSealedPackage(pkg);
        setSavedPackagePreview({ packageId: pkg.packageId, title: pkg.title });
      } catch {
        // Non-fatal in private browsing contexts without IndexedDB
      }
    }
  };

  // Load any locally sealed package & inspect QR URL hash fragment on first mount
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const stored = await loadSealedPackage();
        if (mounted && stored) {
          setSavedPackagePreview({ packageId: stored.packageId, title: stored.title });
        }
      } catch {
        // IndexedDB unavailable or empty
      }

      if (window.location.hash && window.location.hash.includes('pkg=')) {
        const parsed = parseQrAccessFragment(window.location.hash);
        // Immediately scrub the fragment from the URL bar / history
        window.history.replaceState(null, '', window.location.pathname + window.location.search);

        if (!mounted || !parsed.packageUrl) return;

        if (parsed.expiresAt || parsed.geoLock) {
          const initialCheck = evaluateAccessGate({
            expiresAt: parsed.expiresAt,
            geoLock: parsed.geoLock,
          });
          if (!initialCheck.allowed) {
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

  const fetchAndLaunchPackage = async (packageUrl) => {
    setIsBusy(true);
    setErrorMessage('');
    setStatusMessage('Downloading lesson package...');
    try {
      const res = await fetch(packageUrl, { credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!res.ok) {
        throw new Error(`Could not fetch lesson (${res.status}).`);
      }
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
      if (pendingGate.geoLock) {
        userCoords = await requestGeolocation();
      }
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
      const text = await file.text();
      const parsed = JSON.parse(text);
      await launchPackage(parsed);
    } catch {
      setErrorMessage('Could not parse file. Please upload a valid MMMAAP lesson JSON.');
    } finally {
      e.target.value = '';
    }
  };

  const handleResumeSaved = async () => {
    setErrorMessage('');
    try {
      const stored = await loadSealedPackage();
      if (!stored) {
        setSavedPackagePreview(null);
        setErrorMessage('No saved lesson was found in this browser.');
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

  const currentActivity = activePackage?.activities?.[stepIndex] || null;
  const totalSteps = activePackage?.activities?.length || 0;
  const progressPct = totalSteps > 0 ? Math.round(((stepIndex + 1) / totalSteps) * 100) : 0;

  const currentConcept = activePackage?.concepts?.find(
    (c) => c.id === currentActivity?.conceptId
  );

  const handleAnswerChange = (activityId, value) => {
    setResponses((prev) => ({ ...prev, [activityId]: value }));
  };

  const handleCheckQuiz = (activity) => {
    const selected = responses[activity.id];
    if (!selected) return;
    const isCorrect = selected === activity.correctOptionId;
    setQuizFeedback((prev) => ({ ...prev, [activity.id]: isCorrect ? 'correct' : 'hint' }));
    recordEvent('quiz_attempt', {
      activityId: activity.id,
      conceptId: activity.conceptId,
      correct: isCorrect,
    });
  };

  const handleNext = () => {
    if (!currentActivity) return;
    recordEvent('step_completed', {
      activityId: currentActivity.id,
      conceptId: currentActivity.conceptId,
      phase: currentActivity.phase,
      hasResponse: responses[currentActivity.id] !== undefined && responses[currentActivity.id] !== '',
    });

    if (stepIndex + 1 < totalSteps) {
      setStepIndex((i) => i + 1);
    } else {
      recordEvent('session_completed', { packageId: activePackage.packageId });
      setView('complete');
    }
  };

  const buildEnvelope = async () => {
    if (encryptedEnvelope) return encryptedEnvelope;
    const payload = createTelemetrySession({
      packageId: activePackage.packageId,
      packageVersion: activePackage.version,
      sessionId,
      events: [
        ...events,
        ...Object.entries(responses).map(([activityId, value]) => ({
          type: 'response_snapshot',
          activityId,
          value,
        })),
      ],
    });

    if (Array.isArray(activePackage.telemetryRecipients) && activePackage.telemetryRecipients.length > 0) {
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
    setErrorMessage('');
    try {
      const data = await buildEnvelope();
      const isEncrypted = data.format === 'ctlog-envelope-v1';
      const ext = isEncrypted ? 'ctlog.enc.json' : 'demo-log.json';
      downloadJsonFile(data, `${activePackage.packageId}-${sessionId.slice(0, 8)}.${ext}`);
      setExportStatus(
        isEncrypted
          ? 'Encrypted log downloaded. Only your instructor’s key can open this file.'
          : 'Demo session log downloaded (unencrypted — no instructor public key was attached).'
      );
    } catch (err) {
      setErrorMessage(err.message || 'Could not export session log.');
    } finally {
      setIsBusy(false);
    }
  };

  const handleBlindDropboxSubmit = async () => {
    if (!activePackage?.dropboxUrl) return;
    setIsBusy(true);
    setErrorMessage('');
    try {
      const data = await buildEnvelope();
      if (data.format !== 'ctlog-envelope-v1') {
        throw new Error('Refusing to submit unencrypted log to drop-box.');
      }
      const res = await fetch(activePackage.dropboxUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        throw new Error(`Submission failed (${res.status}). You can download the file instead.`);
      }
      setExportStatus('Anonymous encrypted log submitted to the blind drop-box.');
    } catch (err) {
      setErrorMessage(err.message || 'Drop-box submission failed.');
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50/30 to-amber-50/40 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-slate-200/80 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                Crowd Tutor Lite
              </h1>
              <p className="text-[11px] font-medium text-teal-700">
                Zero-Backend Adaptive Learning Player
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            No Account • Private
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        {errorMessage && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {statusMessage && (
          <div className="mb-6 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm font-medium text-teal-800">
            {statusMessage}
          </div>
        )}

        {/* ENTRY SCREEN */}
        {view === 'entry' && (
          <section className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Learn privately, right in your browser.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Scan your instructor&apos;s classroom QR code, upload a lesson package, or explore
                the built-in demo. Your responses stay on your device unless you export an
                encrypted session log.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => launchPackage(DEMO_MMMAAP_PACKAGE)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                >
                  <Sparkles className="h-4 w-4" />
                  Try Demo Lesson
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
                >
                  <Upload className="h-4 w-4" />
                  Load Lesson JSON
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json,.ctpkg"
                  className="hidden"
                  onChange={handleFileUpload}
                />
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
                    <button
                      type="button"
                      onClick={handleResumeSaved}
                      className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
                    >
                      Resume
                    </button>
                    <button
                      type="button"
                      onClick={handleClearSaved}
                      aria-label="Clear saved lesson"
                      className="rounded-lg border border-amber-300 p-1.5 text-amber-800 hover:bg-amber-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="grid gap-3 text-xs text-slate-600 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <p className="font-semibold text-slate-900">No Student PII</p>
                <p className="mt-1">No names, emails, logins, or tracking cookies required.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <p className="font-semibold text-slate-900">Device-Sealed Storage</p>
                <p className="mt-1">Saved lessons are encrypted in IndexedDB with a non-extractable key.</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white/80 p-4">
                <p className="font-semibold text-slate-900">Instructor-Only Logs</p>
                <p className="mt-1">Session exports use RSA-OAEP + AES-GCM public-key encryption.</p>
              </div>
            </div>
          </section>
        )}

        {/* GEO / EXPIRY GATE */}
        {view === 'gate' && pendingGate && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Classroom Check Required</h2>
                <p className="text-xs text-slate-600">
                  This QR code includes a time or proximity check before unlocking.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={isBusy}
                onClick={handleVerifyGate}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
              >
                <Unlock className="h-4 w-4" />
                {isBusy ? 'Verifying...' : 'Verify & Unlock Lesson'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPendingGate(null);
                  setView('entry');
                }}
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </section>
        )}

        {/* MMMAAP RUNNER */}
        {view === 'runner' && activePackage && currentActivity && (
          <section className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-600">
                <span className="truncate font-semibold text-slate-900">{activePackage.title}</span>
                <span>
                  Step {stepIndex + 1} of {totalSteps}
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-teal-800">
                  {PHASE_LABELS[currentActivity.phase] || currentActivity.phase}
                </span>
                {currentConcept && (
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                    Concept: {currentConcept.title}
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  {currentActivity.title || 'Learning Activity'}
                </h2>
                {currentActivity.audioUrl ? (
                  <audio controls src={currentActivity.audioUrl} className="h-8 max-w-[220px]" />
                ) : (
                  <button
                    type="button"
                    onClick={() => handleToggleSpeech(currentActivity)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                      isSpeaking
                        ? 'border-teal-600 bg-teal-50 text-teal-900'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="h-3 w-3 fill-current" /> Stop
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" /> Listen
                      </>
                    )}
                  </button>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {currentActivity.prompt}
              </p>

              {/* EXTRACTED SLIDE MEDIA */}
              {Array.isArray(currentActivity.mediaRefs) &&
                currentActivity.mediaRefs.length > 0 &&
                activePackage.assetsBaseUrl && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {currentActivity.mediaRefs.map((refName) => {
                      const cleanName = String(refName).replace(/[^a-zA-Z0-9._-]/g, '');
                      const src = `${activePackage.assetsBaseUrl.replace(/\/$/, '')}/${encodeURIComponent(cleanName)}`;
                      return (
                        <figure
                          key={cleanName}
                          className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                        >
                          <img
                            src={src}
                            alt={`Slide asset ${cleanName}`}
                            loading="lazy"
                            onError={(e) => {
                              e.currentTarget.closest('figure').style.display = 'none';
                            }}
                            className="max-h-64 w-full object-contain"
                          />
                        </figure>
                      );
                    })}
                  </div>
                )}

              {/* M3: MEANINGFUL (Etymology, Discovery Lineage & Analogical Bridge) */}
              {currentActivity.type === 'meaningful' && (
                <div className="mt-5 space-y-3">
                  {currentActivity.etymology && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-amber-900">
                        <BookOpen className="h-3.5 w-3.5" /> Etymological Root
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-amber-950">
                        {currentActivity.etymology}
                      </p>
                    </div>
                  )}
                  {currentActivity.discoveryLineage && (
                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-indigo-900">
                        Discovery Lineage &amp; History
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-indigo-950">
                        {currentActivity.discoveryLineage}
                      </p>
                    </div>
                  )}
                  {currentActivity.analogicalBridge && (
                    <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-4">
                      <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
                        Analogical Bridge
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-teal-950">
                        {currentActivity.analogicalBridge}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* A1: ACTIVE TWO-PHASE COGNITIVE ENGINE */}
              {currentActivity.type === 'active_dual_phase' && (() => {
                const st = activeState[currentActivity.id] || {
                  unlocked: false,
                  drillIndex: 0,
                  streak: 0,
                  selected: {},
                };
                const updateActive = (patch) =>
                  setActiveState((prev) => ({
                    ...prev,
                    [currentActivity.id]: { ...st, ...patch },
                  }));
                const items = currentActivity.phase2?.items || [];
                const item = items[st.drillIndex];
                const chosenId = item ? st.selected[item.id] : null;
                const isCorrect = item && chosenId === item.correctOptionId;

                return (
                  <div className="mt-5 space-y-5">
                    {/* Phase 1: Slow Elaborative Encoding */}
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-700">
                        Phase 1 · Slow Elaborative Encoding
                      </p>
                      {currentActivity.phase1?.mnemonicKey && (
                        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
                          <strong>Mnemonic Key:</strong> {currentActivity.phase1.mnemonicKey}
                        </div>
                      )}
                      {currentActivity.phase1?.bridge && (
                        <p className="text-sm text-slate-700">{currentActivity.phase1.bridge}</p>
                      )}
                      {currentActivity.phase1?.selfExplainPrompt && (
                        <div>
                          <p className="text-xs font-semibold text-slate-800">
                            {currentActivity.phase1.selfExplainPrompt}
                          </p>
                          <textarea
                            rows={3}
                            value={responses[currentActivity.id] || ''}
                            onChange={(e) => handleAnswerChange(currentActivity.id, e.target.value)}
                            placeholder={currentActivity.phase1.placeholder || 'Explain in your own words...'}
                            className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                          />
                        </div>
                      )}
                      {!st.unlocked && (
                        <button
                          type="button"
                          onClick={() => {
                            updateActive({ unlocked: true });
                            recordEvent('active_gate_attested', {
                              activityId: currentActivity.id,
                              conceptId: currentActivity.conceptId,
                            });
                          }}
                          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                        >
                          <CheckCircle2 className="h-4 w-4 text-teal-400" />
                          {currentActivity.phase1?.gateLabel || 'I’ve Encoded This → Start Rapid Recall'}
                        </button>
                      )}
                    </div>

                    {/* Phase 2: Fast-Paced Rapid Retrieval Speed Drill */}
                    {st.unlocked && item && (
                      <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-4 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs font-bold uppercase tracking-wide text-teal-900">
                            Phase 2 · Rapid Recall ({st.drillIndex + 1}/{items.length})
                          </p>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                            <Flame className="h-3.5 w-3.5" /> Streak: {st.streak}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">{item.question}</p>
                        <div className="space-y-2">
                          {item.options.map((opt) => {
                            const picked = chosenId === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => {
                                  if (chosenId) return;
                                  const correct = opt.id === item.correctOptionId;
                                  const nextStreak = correct ? st.streak + 1 : 0;
                                  updateActive({
                                    streak: nextStreak,
                                    selected: { ...st.selected, [item.id]: opt.id },
                                  });
                                  recordEvent('speed_drill_attempt', {
                                    activityId: currentActivity.id,
                                    drillItemId: item.id,
                                    correct,
                                    streak: nextStreak,
                                  });
                                }}
                                className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                                  picked
                                    ? opt.id === item.correctOptionId
                                      ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-950'
                                      : 'border-red-500 bg-red-50 font-semibold text-red-950'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                        {chosenId && (
                          <div
                            className={`rounded-lg border p-3 text-xs ${
                              isCorrect
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                : 'border-amber-200 bg-amber-50 text-amber-950'
                            }`}
                          >
                            {item.feedbackByOptionId?.[chosenId] ||
                              (isCorrect ? 'Correct!' : 'Review the concept root and try the next item.')}
                          </div>
                        )}
                        {chosenId && st.drillIndex + 1 < items.length && (
                          <button
                            type="button"
                            onClick={() => updateActive({ drillIndex: st.drillIndex + 1 })}
                            className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                          >
                            Next Drill Item <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* A2: APPLIED HIERARCHICAL MASTERY LADDER */}
              {currentActivity.type === 'applied_ladder' && (() => {
                const lst = ladderState[currentActivity.id] || {
                  tier: 'medium',
                  mediumChoice: null,
                  mediumChecked: false,
                };
                const setTier = (tier) => {
                  setLadderState((prev) => ({
                    ...prev,
                    [currentActivity.id]: { ...lst, tier },
                  }));
                  recordEvent('ladder_tier_changed', {
                    activityId: currentActivity.id,
                    tier,
                  });
                };

                return (
                  <div className="mt-5 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: 'easy', label: 'Easy · Scaffolding (3 Steps)' },
                        { id: 'medium', label: 'Medium · Benchmark' },
                        { id: 'hard', label: 'Hard · Capstone' },
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTier(t.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                            lst.tier === t.id
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <Layers className="h-3.5 w-3.5" />
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {lst.tier === 'easy' && currentActivity.easy && (
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-3">
                        <p className="text-sm font-bold text-emerald-950">{currentActivity.easy.title}</p>
                        {currentActivity.easy.steps?.map((s, i) => (
                          <div key={i} className="rounded-lg border border-emerald-200 bg-white p-3 text-sm">
                            <p className="font-semibold text-slate-900">{s.label}</p>
                            <p className="mt-1 text-slate-700">{s.prompt}</p>
                            {s.hint && <p className="mt-1 text-xs text-emerald-800">Hint: {s.hint}</p>}
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => setTier('medium')}
                          className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                        >
                          Return to Medium Benchmark
                        </button>
                      </div>
                    )}

                    {lst.tier === 'medium' && currentActivity.medium && (
                      <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 space-y-3">
                        <p className="text-sm font-bold text-amber-950">{currentActivity.medium.title}</p>
                        <p className="text-sm text-slate-800">{currentActivity.medium.scenario}</p>
                        <div className="space-y-2">
                          {currentActivity.medium.options?.map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setLadderState((prev) => ({
                                  ...prev,
                                  [currentActivity.id]: {
                                    ...lst,
                                    mediumChoice: opt.id,
                                    mediumChecked: true,
                                  },
                                }))
                              }
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${
                                lst.mediumChoice === opt.id
                                  ? 'border-teal-600 bg-teal-50 font-semibold text-teal-950'
                                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                        {lst.mediumChecked && (
                          <div
                            className={`rounded-lg border p-3 text-xs ${
                              lst.mediumChoice === currentActivity.medium.correctOptionId
                                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                                : 'border-amber-200 bg-amber-50 text-amber-950'
                            }`}
                          >
                            {lst.mediumChoice === currentActivity.medium.correctOptionId
                              ? currentActivity.medium.optimalFeedback
                              : currentActivity.medium.suboptimalFeedback}
                          </div>
                        )}
                      </div>
                    )}

                    {lst.tier === 'hard' && currentActivity.hard && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 space-y-3">
                        <p className="text-sm font-bold text-rose-950">{currentActivity.hard.title}</p>
                        <p className="text-sm text-slate-800">{currentActivity.hard.scenario}</p>
                        <textarea
                          rows={4}
                          value={responses[`${currentActivity.id}-hard`] || ''}
                          onChange={(e) => handleAnswerChange(`${currentActivity.id}-hard`, e.target.value)}
                          placeholder={currentActivity.hard.placeholder || 'Draft your synthesis...'}
                          className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
                        />
                        {Array.isArray(currentActivity.hard.rubric) && (
                          <ul className="space-y-1 text-xs text-rose-900">
                            {currentActivity.hard.rubric.map((r, i) => (
                              <li key={i}>• {r}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* P1: PEER COMMONS & INVITATION LEAF */}
              {currentActivity.type === 'peer_commons' && (
                <div className="mt-5 space-y-3 rounded-xl border border-sky-200 bg-sky-50/50 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-900">
                    <Users className="h-3.5 w-3.5" /> Transactive Build-On Rubric
                  </p>
                  {Array.isArray(currentActivity.rubric) && (
                    <ul className="space-y-1 text-xs text-sky-950">
                      {currentActivity.rubric.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  )}
                  <textarea
                    rows={4}
                    value={responses[currentActivity.id] || ''}
                    onChange={(e) => handleAnswerChange(currentActivity.id, e.target.value)}
                    placeholder={currentActivity.placeholder || 'Write your Invitation Leaf peer explanation...'}
                    className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
                  />
                </div>
              )}

              {/* INFO CALLOUTS */}
              {currentActivity.type === 'info' && Array.isArray(currentActivity.callouts) && (
                <ul className="mt-5 space-y-2 rounded-xl border border-teal-100 bg-teal-50/50 p-4 text-sm text-teal-900">
                  {currentActivity.callouts.map((line, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* CHOICE / QUIZ */}
              {(currentActivity.type === 'choice' || currentActivity.type === 'quiz') &&
                Array.isArray(currentActivity.options) && (
                  <div className="mt-5 space-y-2.5">
                    {currentActivity.options.map((opt) => {
                      const selected = responses[currentActivity.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleAnswerChange(currentActivity.id, opt.id)}
                          className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition ${
                            selected
                              ? 'border-teal-600 bg-teal-50 font-semibold text-teal-900 ring-1 ring-teal-600'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}

                    {currentActivity.type === 'quiz' && (
                      <div className="pt-2">
                        <button
                          type="button"
                          disabled={!responses[currentActivity.id]}
                          onClick={() => handleCheckQuiz(currentActivity)}
                          className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-40"
                        >
                          Check Answer
                        </button>

                        {quizFeedback[currentActivity.id] === 'correct' && (
                          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                            <strong>Spot on!</strong> {currentActivity.explanation}
                          </div>
                        )}
                        {quizFeedback[currentActivity.id] === 'hint' && (
                          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                            <strong>Try again — Hint:</strong> {currentActivity.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

              {/* REFLECTION */}
              {currentActivity.type === 'reflection' && (
                <textarea
                  rows={4}
                  value={responses[currentActivity.id] || ''}
                  onChange={(e) => handleAnswerChange(currentActivity.id, e.target.value)}
                  placeholder={currentActivity.placeholder || 'Write your brief reflection here...'}
                  className="mt-5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
              )}

              {/* SCALE (1-5) */}
              {currentActivity.type === 'scale' && (
                <div className="mt-5">
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((num) => {
                      const active = responses[currentActivity.id] === num;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => handleAnswerChange(currentActivity.id, num)}
                          className={`flex-1 rounded-xl border py-3 text-sm font-bold transition ${
                            active
                              ? 'border-teal-600 bg-teal-600 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-slate-500">
                    <span>{currentActivity.minLabel || '1 — Low'}</span>
                    <span>{currentActivity.maxLabel || '5 — High'}</span>
                  </div>
                </div>
              )}

              {/* NAVIGATION */}
              <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
                <button
                  type="button"
                  disabled={stepIndex === 0}
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
                >
                  {stepIndex + 1 === totalSteps ? 'Finish Lesson' : 'Continue'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* COMPLETION & ENCRYPTED EXPORT */}
        {view === 'complete' && activePackage && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">Lesson Complete</h2>
            <p className="mt-2 text-sm text-slate-600">
              You completed all {totalSteps} steps of <strong>{activePackage.title}</strong>.
              Your anonymous session recorded {events.length} learning events locally.
            </p>

            {exportStatus && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-900">
                {exportStatus}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              {activePackage.dropboxUrl && activePackage.telemetryRecipients?.length > 0 && (
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={handleBlindDropboxSubmit}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  Submit Anonymous Encrypted Log
                </button>
              )}

              <button
                type="button"
                disabled={isBusy}
                onClick={handleDownloadExport}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60"
              >
                <Download className="h-4 w-4" />
                {activePackage.telemetryRecipients?.length > 0
                  ? 'Download Encrypted Log (.ctlog.enc)'
                  : 'Download Demo Session JSON'}
              </button>

              <button
                type="button"
                onClick={() => setView('entry')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-4 w-4" />
                Start Over
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

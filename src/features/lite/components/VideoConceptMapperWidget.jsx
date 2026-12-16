import { useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  GitBranch,
  Play,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Info,
} from 'lucide-react';
import { playSoundFx } from '../utils/soundFx.js';

const GRACE_SECONDS = 5;

function formatTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * Active Video Concept Mapper (`video_concept_map`) for Crowd Tutor Lite.
 *
 * Replaces passive jump buttons with continuous active learning:
 *   - Syncs to YouTube playback via `enablejsapi=1` `postMessage` (`infoDelivery.currentTime`).
 *   - Always presents ONE active relational dyad beneath the video:
 *       [ Left Option ]  <-- drag/swipe/tap [ Center Concept + Relation ] -->  [ Right Option ]
 *   - Soft grace window (`endSeconds + 5s`): missed dyads quietly join an end-of-video
 *     Review Queue without pausing playback or penalizing the learner.
 *   - Correctly answered dyads snap into a live growing Concept Map strip below!
 */
export default function VideoConceptMapperWidget({
  videoId,
  audioUrl = null,
  monologueScript = '',
  title = 'Media Concept Map',
  dyads = [],
  timelinePrompts = [],
  conceptEdges = [],
  onSeek,
  onComplete,
  initialStartSeconds = null,
}) {
  const iframeRef = useRef(null);
  const audioElRef = useRef(null);
  const dragStartXRef = useRef(null);

  const [seekTarget, setSeekTarget] = useState(
    typeof initialStartSeconds === 'number' ? initialStartSeconds : null
  );
  const [activeIdx, setActiveIdx] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [results, setResults] = useState({}); // { [dyadId]: { ok: boolean, side: 'left'|'right', feedback: string } }
  const [queuedIds, setQueuedIds] = useState([]);
  const [reviewingQueue, setReviewingQueue] = useState(false);
  const [inspectedDyadId, setInspectedDyadId] = useState(null);

  const hasDyads = Array.isArray(dyads) && dyads.length > 0;
  const stateRef = useRef({ activeIdx, results, reviewingQueue, dyads, hasDyads });
  useEffect(() => {
    stateRef.current = { activeIdx, results, reviewingQueue, dyads, hasDyads };
  }, [activeIdx, results, reviewingQueue, dyads, hasDyads]);

  // Shared soft grace-window checker for BOTH YouTube postMessage and <audio> timeupdate
  const handleMediaTime = (ct) => {
    if (typeof ct !== 'number' || !Number.isFinite(ct)) return;
    const st = stateRef.current;
    if (!st.hasDyads || st.reviewingQueue) return;
    const cur = st.dyads[st.activeIdx];
    if (!cur) return;
    const alreadyDone = Boolean(st.results[cur.id]?.ok);
    if (typeof cur.endSeconds === 'number' && !alreadyDone && ct > cur.endSeconds + GRACE_SECONDS) {
      setQueuedIds((prev) => (prev.includes(cur.id) ? prev : [...prev, cur.id]));
      if (st.activeIdx + 1 < st.dyads.length) {
        setActiveIdx((i) => Math.min(i + 1, st.dyads.length - 1));
      }
    }
  };

  // Listen to YouTube iframe postMessage time updates (`infoDelivery.currentTime`)
  useEffect(() => {
    if (!videoId || audioUrl || typeof window === 'undefined') return undefined;
    const onMsg = (event) => {
      if (!event.origin || !event.origin.includes('youtube')) return;
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        handleMediaTime(data?.info?.currentTime);
      } catch {
        // ignore non-JSON messages
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [videoId, audioUrl]);

  // Ask YouTube iframe to send periodic listening updates once loaded
  const handleIframeLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
    } catch {
      // ignore cross-origin restrictions
    }
  };

  if (!videoId && !audioUrl) return null;

  const params = new URLSearchParams({ rel: '0', modestbranding: '1', enablejsapi: '1' });
  if (typeof seekTarget === 'number') {
    params.set('start', String(seekTarget));
    params.set('autoplay', '1');
  }
  const embedUrl = videoId ? `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}` : '';
  const watchUrl = videoId
    ? `https://www.youtube.com/watch?v=${videoId}${typeof seekTarget === 'number' ? `&t=${seekTarget}s` : ''}`
    : '';

  const jumpToTimestamp = (seconds, label, concept) => {
    if (audioUrl && audioElRef.current && typeof seconds === 'number') {
      audioElRef.current.currentTime = seconds;
      audioElRef.current.play().catch(() => {});
    } else if (typeof seconds === 'number') {
      setSeekTarget(seconds);
    }
    onSeek?.({ label: label || formatTime(seconds), seconds, concept });
  };

  // Determine which dyad is currently on stage
  const currentQueueList = queuedIds
    .map((id) => dyads.find((d) => d.id === id))
    .filter((d) => d && !results[d.id]?.ok);

  const activeDyad = hasDyads
    ? reviewingQueue
      ? currentQueueList[0] || null
      : dyads[activeIdx] || null
    : null;

  const completedDyads = hasDyads ? dyads.filter((d) => results[d.id]?.ok) : [];
  const allCompleted = hasDyads && completedDyads.length === dyads.length;

  const submitSide = (side) => {
    if (!activeDyad) return;
    const isOk = side === activeDyad.correctSide;
    const fb =
      activeDyad.feedback ||
      (isOk
        ? `Locked in: ${activeDyad.center} ${activeDyad.relationLabel || 'connects to'} ${side === 'left' ? activeDyad.left : activeDyad.right}.`
        : 'Not quite — try the other connection!');
    setResults((prev) => ({ ...prev, [activeDyad.id]: { ok: isOk, side, feedback: fb } }));
    setDragOffset(0);

    if (isOk) {
      const nextCompletedCount = completedDyads.length + (results[activeDyad.id]?.ok ? 0 : 1);
      playSoundFx(nextCompletedCount === dyads.length ? 'shift_up' : 'correct');
      setQueuedIds((prev) => prev.filter((id) => id !== activeDyad.id));
      if (nextCompletedCount === dyads.length) {
        onComplete?.({ completedCount: nextCompletedCount, total: dyads.length });
      }
      // Keep feedback visible until the learner explicitly clicks "Next Link →"
    } else {
      playSoundFx('retry');
    }
  };

  const handlePointerDown = (e) => {
    dragStartXRef.current = e.clientX;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const handlePointerMove = (e) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    setDragOffset(Math.max(-96, Math.min(96, dx)));
  };
  const handlePointerUp = () => {
    if (dragStartXRef.current === null) return;
    const dx = dragOffset;
    dragStartXRef.current = null;
    setDragOffset(0);
    if (dx <= -44) submitSide('left');
    else if (dx >= 44) submitSide('right');
  };

  const lastResult = activeDyad ? results[activeDyad.id] : null;

  return (
    <div className="space-y-3">
      {/* Media Player: MP3 Audio Timeline OR Continuous YouTube Video */}
      <div className="space-y-1.5">
        {audioUrl ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <audio
              ref={audioElRef}
              controls
              src={audioUrl}
              onTimeUpdate={(e) => handleMediaTime(e.currentTarget.currentTime)}
              className="w-full"
            />
            {monologueScript && (
              <p className="max-h-28 overflow-y-auto rounded-lg border border-slate-200 bg-white p-2.5 text-xs leading-relaxed text-slate-700">
                {monologueScript}
              </p>
            )}
          </div>
        ) : (
          <div className="aspect-video overflow-hidden rounded-xl border border-slate-200 bg-slate-950">
            <iframe
              ref={iframeRef}
              key={`${videoId}-${seekTarget ?? 'full'}`}
              title={title}
              src={embedUrl}
              onLoad={handleIframeLoad}
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
          <span>
            {hasDyads
              ? `Active Mapper · ${completedDyads.length} / ${dyads.length} links built${currentQueueList.length > 0 ? ` · ${currentQueueList.length} queued` : ''}`
              : audioUrl
                ? 'Audio timeline active · Scrub freely or jump to any link.'
                : 'Full documentary unlocked · Click any node below to jump.'}
          </span>
          {watchUrl && (
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:underline"
            >
              Open on YouTube <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>

      {/* ACTIVE DYAD SWIPE CARD */}
      {hasDyads && !allCompleted && activeDyad && (
        <div
          className="rounded-xl border border-sky-200 bg-sky-50/60 p-3 space-y-2.5"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') submitSide('left');
            else if (e.key === 'ArrowRight') submitSide('right');
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wide text-sky-900">
              {reviewingQueue ? (
                <>
                  <RotateCcw className="h-3 w-3" /> Review Queue ({currentQueueList.length} left)
                </>
              ) : (
                <>
                  <GitBranch className="h-3.5 w-3.5" /> Link {activeIdx + 1} / {dyads.length}
                </>
              )}
            </span>
            {typeof activeDyad.startSeconds === 'number' && (
              <button
                type="button"
                onClick={() => jumpToTimestamp(activeDyad.startSeconds, formatTime(activeDyad.startSeconds), activeDyad.center)}
                className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-bold text-white hover:bg-slate-800"
              >
                <Play className="h-2.5 w-2.5" />
                {formatTime(activeDyad.startSeconds)}
                {typeof activeDyad.endSeconds === 'number' ? `–${formatTime(activeDyad.endSeconds)}` : ''}
              </button>
            )}
          </div>

          <p className="text-center text-xs font-medium text-slate-700">
            Drag or swipe the center card toward the best match:
          </p>

          {/* Left <- [ Draggable Center Chip ] -> Right */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            <button
              type="button"
              onClick={() => submitSide('left')}
              className="flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-center text-[11px] font-semibold leading-snug text-slate-800 shadow-sm transition hover:border-teal-500 hover:bg-teal-50"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-teal-700" />
              <span>{activeDyad.left}</span>
            </button>

            <div
              role="presentation"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              style={{ transform: `translateX(${dragOffset}px)`, touchAction: 'none' }}
              className="flex max-w-[140px] cursor-grab select-none flex-col items-center justify-center rounded-xl border-2 border-teal-600 bg-teal-700 px-2.5 py-2 text-center text-white shadow-md active:cursor-grabbing"
            >
              <span className="text-[11px] font-bold leading-tight">{activeDyad.center}</span>
              <span className="mt-1 rounded-full bg-teal-900/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-teal-100">
                {activeDyad.relationLabel || 'relates to'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => submitSide('right')}
              className="flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-center text-[11px] font-semibold leading-snug text-slate-800 shadow-sm transition hover:border-teal-500 hover:bg-teal-50"
            >
              <ArrowRight className="h-3.5 w-3.5 text-teal-700" />
              <span>{activeDyad.right}</span>
            </button>
          </div>

          {lastResult && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg border p-2.5 text-xs space-y-2 ${
                lastResult.ok
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                  : 'border-amber-300 bg-amber-50 text-amber-950'
              }`}
            >
              <p className="leading-relaxed">{lastResult.ok ? '✓ ' : ''}{lastResult.feedback}</p>
              {lastResult.ok && !reviewingQueue && activeIdx + 1 < dyads.length && (
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => Math.min(i + 1, dyads.length - 1))}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-800"
                >
                  Next Link <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>
          )}

          {/* Queue & manual advance controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
            {currentQueueList.length > 0 && !reviewingQueue ? (
              <button
                type="button"
                onClick={() => setReviewingQueue(true)}
                className="inline-flex items-center gap-1 font-semibold text-amber-800 hover:underline"
              >
                <Clock className="h-3 w-3" /> Review {currentQueueList.length} queued
              </button>
            ) : (
              <span />
            )}
            {!reviewingQueue && activeIdx + 1 < dyads.length && (
              <button
                type="button"
                onClick={() => {
                  if (!results[activeDyad.id]?.ok) {
                    setQueuedIds((prev) => (prev.includes(activeDyad.id) ? prev : [...prev, activeDyad.id]));
                  }
                  setActiveIdx((i) => i + 1);
                }}
                className="font-semibold text-slate-600 hover:text-slate-900 hover:underline"
              >
                Skip to next →
              </button>
            )}
          </div>
        </div>
      )}

      {/* Completion Banner */}
      {hasDyads && allCompleted && (
        <div role="status" className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs font-semibold text-emerald-950">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>Concept map complete! All {dyads.length} video links assembled below.</span>
        </div>
      )}

      {/* Live Growing Concept Map Strip (with persistent Info toggle per link) */}
      {completedDyads.length > 0 && (
        <div className="rounded-xl border border-emerald-200 bg-white p-3 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
            Your Concept Map ({completedDyads.length} / {dyads.length}) · Tap any link for details
          </p>
          <div className="flex flex-wrap gap-1.5">
            {completedDyads.map((d) => {
              const target = d.correctSide === 'left' ? d.left : d.right;
              const isOpen = inspectedDyadId === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setInspectedDyadId(isOpen ? null : d.id)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition ${
                    isOpen
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-950 hover:bg-emerald-100'
                  }`}
                >
                  <span>{d.center}</span>
                  <span className={isOpen ? 'text-emerald-100' : 'text-emerald-600'}>
                    —{d.relationLabel || '→'}→
                  </span>
                  <span>{target}</span>
                  <Info className="ml-0.5 h-3 w-3 shrink-0 opacity-80" />
                </button>
              );
            })}
          </div>
          {inspectedDyadId && (() => {
            const d = completedDyads.find((x) => x.id === inspectedDyadId);
            if (!d) return null;
            return (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2.5 text-xs text-emerald-950 space-y-1.5">
                <p className="leading-relaxed">
                  <strong>{d.center}:</strong> {d.feedback || results[d.id]?.feedback}
                </p>
                {typeof d.startSeconds === 'number' && (
                  <button
                    type="button"
                    onClick={() => jumpToTimestamp(d.startSeconds, formatTime(d.startSeconds), d.center)}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-800 hover:underline"
                  >
                    <Play className="h-3 w-3" /> Jump to {formatTime(d.startSeconds)} in video
                  </button>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Optional compact chapter chips below when no dyads exist (legacy fallback) */}
      {!hasDyads && timelinePrompts.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {timelinePrompts.map((tp, idx) => {
            const edge = conceptEdges.find((e) => e.fromIndex === idx);
            return (
              <button
                key={`${tp.label}-${idx}`}
                type="button"
                onClick={() => jumpToTimestamp(tp.seconds, tp.label, tp.concept)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-800 hover:border-teal-400 hover:bg-teal-50"
              >
                <span className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[9px] text-white">{tp.label}</span>
                <span>{tp.concept || tp.label}</span>
                {edge?.label && <span className="text-[10px] text-slate-400">→ {edge.label}</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

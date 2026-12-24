import React, { useEffect, useRef, useState } from 'react';
import {
  RotateCcw,
  Shuffle,
  CheckCircle2,
  Sparkles,
  Eye,
  Volume2,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Maximize2,
  X,
  Lightbulb,
  Play,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const NARRATIVE_MODES = [
  { id: 'garden', label: 'Garden & Elevator', badge: '🏡' },
  { id: 'animal', label: 'Animal Hide & Seek', badge: '🐶' },
  { id: 'rhythm', label: 'Rhythm & Arrows', badge: '🎵' },
];

const ARROW_ICONS = {
  up: ArrowUp,
  down: ArrowDown,
  left: ArrowLeft,
  right: ArrowRight,
  cw: RotateCw,
  ccw: RotateCcw,
};

function buildHintSpec(step, stage, activityId) {
  const n = String(step?.notation || '').trim();
  if (['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'"].includes(n)) {
    return { kind: 'move', notation: n };
  }
  if (n === 'Y-top') return { kind: 'orient', color: 'white' };
  if (n === 'orient' || n === 'flip' || n === 'x2') {
    return { kind: 'orient', color: stage?.orientDown || 'yellow' };
  }
  if (String(activityId || '').includes('l1')) {
    return { kind: 'daisy' };
  }
  return { kind: 'text', fallbackText: step?.beatLabel || 'Try swiping the glowing face!' };
}

/**
 * Gamified Rubik's Cube Quest Widget for Crowd Tutor Lite.
 * Uses `./rubiks-engine.html?embedded=1` (zero duplicate controls!) inside both
 * the inline card AND a distraction-free Full-Screen Mobile Play overlay with
 * orientation-aware 3D Hint Arrows & slow-motion Demo Moves.
 */
export default function RubiksQuestWidget({ activity, isCompleted = false, onComplete }) {
  const [narrativeId, setNarrativeId] = useState('garden');
  const [showAdultNotation, setShowAdultNotation] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const inlineIframeRef = useRef(null);
  const fullIframeRef = useRef(null);

  const stage = activity?.rubiksStage || {};
  const narratives = stage.narratives || {};
  const activeNarrative = narratives[narrativeId] || narratives.garden || {
    title: activity?.title || 'Play the Cube!',
    script: activity?.prompt || '',
    steps: [],
  };

  const steps = Array.isArray(activeNarrative.steps) ? activeNarrative.steps : [];
  const currentStep = steps[activeBeat] || null;
  const cueText = currentStep
    ? `${currentStep.beatLabel}${showAdultNotation && currentStep.notation ? ` (${currentStep.notation})` : ''}`
    : activeNarrative.title;

  const canDemoMove = ['R', "R'", 'L', "L'", 'U', "U'", 'D', "D'", 'F', "F'"].includes(
    String(currentStep?.notation || '').trim()
  );

  const getActiveRef = () => (isFullscreen ? fullIframeRef.current : inlineIframeRef.current);

  const sendToActive = (payload) => {
    try {
      getActiveRef()?.contentWindow?.postMessage(payload, '*');
    } catch {
      // Ignore if iframe is not yet ready
    }
  };

  useEffect(() => {
    sendToActive({ type: 'rubiks:cue', text: cueText });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cueText, isFullscreen]);

  const handleIframeLoad = (iframeEl) => {
    try {
      if (stage.orientDown) {
        iframeEl?.contentWindow?.postMessage({ type: 'rubiks:orient', color: stage.orientDown }, '*');
      }
      iframeEl?.contentWindow?.postMessage({ type: 'rubiks:cue', text: cueText }, '*');
    } catch {
      // ignore
    }
  };

  const triggerHint = () => {
    sendToActive({ type: 'rubiks:hint', spec: buildHintSpec(currentStep, stage, activity?.id) });
  };

  const triggerDemoMove = () => {
    if (!canDemoMove) return;
    sendToActive({ type: 'rubiks:demoMove', notation: String(currentStep.notation).trim() });
  };

  const stepBeat = (delta) => {
    if (steps.length === 0) return;
    const nextIdx = (activeBeat + delta + steps.length) % steps.length;
    setActiveBeat(nextIdx);
    const nextStep = steps[nextIdx];
    sendToActive({ type: 'rubiks:hint', spec: buildHintSpec(nextStep, stage, activity?.id) });
  };

  return (
    <div className="space-y-3.5 rounded-2xl border border-teal-200 bg-gradient-to-br from-sky-50/70 via-white to-amber-50/60 p-3.5 shadow-sm sm:p-4">
      {/* Narrative Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 text-[11px] font-semibold sm:text-xs">
          {NARRATIVE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setNarrativeId(m.id);
                setActiveBeat(0);
              }}
              className={`rounded-lg px-2.5 py-1 transition ${
                narrativeId === m.id
                  ? 'bg-white text-slate-900 shadow-sm ring-1 ring-teal-200'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m.badge} {m.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAdultNotation((v) => !v)}
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
            showAdultNotation
              ? 'border-indigo-300 bg-indigo-50 text-indigo-800'
              : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Eye className="h-3 w-3" />
          {showAdultNotation ? 'Notation: ON' : 'Notation: OFF'}
        </button>
      </div>

      {/* Storyboard PNG + Toddler Script */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:grid-cols-[150px_1fr] sm:items-center">
        {stage.imageUrl ? (
          <img
            src={stage.imageUrl}
            alt={stage.imageAlt || activeNarrative.title}
            className="h-36 w-full rounded-xl border border-slate-100 object-cover sm:h-28 sm:w-36"
          />
        ) : (
          <div className="flex h-28 w-full items-center justify-center rounded-xl bg-teal-50 sm:w-36">
            <Sparkles className="h-8 w-8 text-teal-600" />
          </div>
        )}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
            <Volume2 className="h-3 w-3" /> Say It To Your 3-Year-Old
          </div>
          <h4 className="text-sm font-extrabold text-slate-900 sm:text-base">{activeNarrative.title}</h4>
          <p className="text-xs leading-relaxed text-slate-700">{activeNarrative.script}</p>
        </div>
      </div>

      {/* Primary Mobile CTA: Begin Full-Screen 3D Play */}
      <button
        type="button"
        onClick={() => setIsFullscreen(true)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-slate-800 active:scale-[0.99]"
      >
        <Maximize2 className="h-4 w-4 text-emerald-400" />
        Begin Full-Screen 3D Play (with Hint Arrows)
      </button>

      {/* Interactive SVG Arrow Beats */}
      {steps.length > 0 && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <span>Tap a Beat for Live 3D Arrow Hint</span>
            <span>
              Beat {activeBeat + 1} / {steps.length}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {steps.map((step, idx) => {
              const Icon = ARROW_ICONS[step.arrow] || ArrowUp;
              const active = idx === activeBeat;
              return (
                <button
                  key={`${step.beatLabel}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveBeat(idx);
                    sendToActive({ type: 'rubiks:hint', spec: buildHintSpec(step, stage, activity?.id) });
                  }}
                  className={`flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition ${
                    active
                      ? 'border-teal-500 bg-teal-50 shadow-sm ring-2 ring-teal-500/25'
                      : 'border-slate-200 bg-white hover:border-teal-300'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      active ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-extrabold text-slate-900">{step.beatLabel}</span>
                  {showAdultNotation && step.notation && (
                    <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-indigo-700">
                      {step.notation}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Clean Embedded 3D Preview (zero duplicate controls!) */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#14171f] shadow-lg">
        <iframe
          ref={inlineIframeRef}
          src="./rubiks-engine.html?embedded=1"
          title="3D Interactive Rubik's Cube Preview"
          onLoad={() => handleIframeLoad(inlineIframeRef.current)}
          className="h-[300px] w-full border-0 sm:h-[360px]"
          allow="accelerometer; gyroscope"
        />
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-slate-700 bg-slate-900 px-2.5 py-2 text-[11px]">
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={triggerHint}
              className="inline-flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1.5 font-extrabold text-slate-950 hover:bg-amber-400"
            >
              <Lightbulb className="h-3.5 w-3.5" /> Hint Arrow
            </button>
            {canDemoMove && (
              <button
                type="button"
                onClick={triggerDemoMove}
                className="inline-flex items-center gap-1 rounded-lg border border-sky-400/50 bg-sky-500/20 px-2.5 py-1.5 font-bold text-sky-200 hover:bg-sky-500/30"
              >
                <Play className="h-3 w-3" /> Demo Move
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => sendToActive({ type: 'rubiks:orient', color: 'yellow' })}
              className="rounded-lg border border-slate-600 bg-slate-800 px-2 py-1 font-semibold text-slate-200 hover:bg-slate-700"
              title="Yellow Down"
            >
              ● Y
            </button>
            <button
              type="button"
              onClick={() => sendToActive({ type: 'rubiks:orient', color: 'white' })}
              className="rounded-lg border border-slate-600 bg-slate-800 px-2 py-1 font-semibold text-slate-200 hover:bg-slate-700"
              title="White Down"
            >
              ○ W
            </button>
            <button
              type="button"
              onClick={() => sendToActive({ type: 'rubiks:shuffle' })}
              className="inline-flex items-center rounded-lg bg-emerald-600 px-2 py-1 font-bold text-white hover:bg-emerald-500"
              aria-label="Shuffle cube"
            >
              <Shuffle className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => sendToActive({ type: 'rubiks:reset' })}
              className="inline-flex items-center rounded-lg bg-rose-600 px-2 py-1 font-bold text-white hover:bg-rose-500"
              aria-label="Reset cube"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Inline Completion Check-Off */}
      <button
        type="button"
        onClick={() => onComplete?.()}
        disabled={isCompleted}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
          isCompleted
            ? 'border border-emerald-300 bg-emerald-50 text-emerald-800'
            : 'bg-teal-600 text-white shadow-sm hover:bg-teal-700'
        }`}
      >
        <CheckCircle2 className="h-4 w-4" />
        {isCompleted ? 'Level Complete! Try the Next Game ✓' : stage.completeLabel || 'We Tried This Move Together — Level Complete!'}
      </button>

      {/* Full-Screen Distraction-Free 3D Mobile Overlay */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-Screen 3D Rubik's Cube Play"
          className="fixed inset-0 z-50 flex flex-col bg-[#14171f] text-white"
        >
          {/* Top HUD */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/95 px-3 py-2.5">
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-100 hover:bg-slate-700"
            >
              <X className="h-4 w-4" /> Done
            </button>
            <div className="min-w-0 flex-1 truncate text-center text-xs font-extrabold text-teal-300">
              {activeNarrative.title}
            </div>
            <button
              type="button"
              onClick={triggerHint}
              className="inline-flex items-center gap-1 rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:bg-amber-400"
            >
              <Lightbulb className="h-4 w-4" /> Hint
            </button>
          </div>

          {/* Full-Bleed 3D Cube Stage */}
          <div className="relative flex-1 overflow-hidden">
            <iframe
              ref={fullIframeRef}
              src="./rubiks-engine.html?embedded=1"
              title="Full-Screen 3D Interactive Rubik's Cube"
              onLoad={() => handleIframeLoad(fullIframeRef.current)}
              className="h-full w-full border-0"
              allow="accelerometer; gyroscope"
            />
          </div>

          {/* Bottom Beat Navigation & Controls Dock */}
          <div className="space-y-2 border-t border-slate-800 bg-slate-900/95 px-3 pb-5 pt-2.5">
            {steps.length > 0 && (
              <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-2.5 py-2">
                <button
                  type="button"
                  onClick={() => stepBeat(-1)}
                  aria-label="Previous beat"
                  className="rounded-lg bg-slate-700 p-1.5 text-slate-100 hover:bg-slate-600"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex min-w-0 flex-1 items-center justify-center gap-2 text-center">
                  {currentStep && (
                    <>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal-500 text-slate-950">
                        {React.createElement(ARROW_ICONS[currentStep.arrow] || ArrowUp, { className: 'h-4 w-4' })}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-extrabold text-white">
                          {currentStep.beatLabel}
                          {showAdultNotation && currentStep.notation ? ` · ${currentStep.notation}` : ''}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Beat {activeBeat + 1} of {steps.length}
                        </div>
                      </div>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => stepBeat(1)}
                  aria-label="Next beat"
                  className="rounded-lg bg-teal-600 p-1.5 text-white hover:bg-teal-500"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => sendToActive({ type: 'rubiks:orient', color: 'yellow' })}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-bold text-slate-200"
                >
                  ● Y-Down
                </button>
                <button
                  type="button"
                  onClick={() => sendToActive({ type: 'rubiks:orient', color: 'white' })}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-bold text-slate-200"
                >
                  ○ W-Down
                </button>
                {canDemoMove && (
                  <button
                    type="button"
                    onClick={triggerDemoMove}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1.5 text-[11px] font-bold text-white"
                  >
                    <Play className="h-3 w-3" /> Demo
                  </button>
                )}
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => sendToActive({ type: 'rubiks:shuffle' })}
                  className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-bold text-white"
                >
                  Shuffle
                </button>
                <button
                  type="button"
                  onClick={() => sendToActive({ type: 'rubiks:reset' })}
                  className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-[11px] font-bold text-white"
                >
                  Reset
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onComplete?.();
                setIsFullscreen(false);
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-teal-500"
            >
              <CheckCircle2 className="h-4 w-4" />
              {isCompleted ? 'Level Complete — Close Full-Screen' : 'Level Complete! Return to Quest'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

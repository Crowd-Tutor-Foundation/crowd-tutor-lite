import React, { useEffect, useRef, useState } from 'react';
import {
  RotateCcw,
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
  Magnet,
} from 'lucide-react';
import { VERIFIED_RUBIKS_PRESETS } from '../utils/rubiksScrambleEngine.js';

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
  return { kind: 'text', fallbackText: step?.beatLabel || 'Swipe the glowing face!' };
}

/**
 * Full-Screen-First Gamified Rubik's Cube Quest Widget.
 * Single WebGL instance (zero duplicated inline iframe!):
 *   - Lesson card shows the 3-narrative switcher, storybook PNG, SVG arrow beat strip,
 *     and one big "Open Full-Screen 3D Cube" launch button.
 *   - Full-screen mode loads `./rubiks-engine.html?embedded=1` at the expert speedcuber
 *     3-face home angle (Top + Front + Right), with Hold-to-Peek spring-back,
 *     90° corner snaps, orientation-aware 3D Hint Arrows, and slow-mo Demo Moves.
 */
export default function RubiksQuestWidget({ activity, isCompleted = false, onComplete }) {
  const [narrativeId, setNarrativeId] = useState('garden');
  const [showAdultNotation, setShowAdultNotation] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [snapBack, setSnapBack] = useState(true);
  const [selectedPresetId, setSelectedPresetId] = useState(
    () => activity?.rubiksStage?.presetId || 'micro_equator_lift'
  );
  const [solvedBanner, setSolvedBanner] = useState('');
  const [completedPresetIds, setCompletedPresetIds] = useState({});
  const fullIframeRef = useRef(null);
  const peekDragRef = useRef(null);
  const [isPeeking, setIsPeeking] = useState(false);

  const stage = activity?.rubiksStage || {};
  const availablePresets = (Array.isArray(stage.presetOptions) && stage.presetOptions.length > 0
    ? stage.presetOptions
    : [stage.presetId || 'micro_equator_lift', 'medium_daisy_combo', 'hard_full_challenge']
  )
    .map((id) => VERIFIED_RUBIKS_PRESETS[id])
    .filter(Boolean);
  const activePreset =
    VERIFIED_RUBIKS_PRESETS[selectedPresetId] || availablePresets[0] || VERIFIED_RUBIKS_PRESETS.micro_equator_lift;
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

  const sendToCube = (payload) => {
    try {
      fullIframeRef.current?.contentWindow?.postMessage(payload, '*');
    } catch {
      // Ignore if iframe is not mounted yet
    }
  };

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const onMessage = (event) => {
      if (event.data?.type !== 'rubiks:solved') return;
      const curIdx = availablePresets.findIndex((p) => p.id === activePreset?.id);
      setCompletedPresetIds((prev) => ({ ...prev, [activePreset?.id]: true }));
      const nextPreset = curIdx >= 0 && curIdx < availablePresets.length - 1 ? availablePresets[curIdx + 1] : null;
      if (nextPreset) {
        setSolvedBanner(`🎉 Solved! Advancing to ${nextPreset.label}...`);
        window.setTimeout(() => {
          setSelectedPresetId(nextPreset.id);
          applyPreset(nextPreset);
          setSolvedBanner('');
        }, 1150);
      } else {
        setSolvedBanner('🏆 All micro-steps solved! Great job!');
        onComplete?.();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFullscreen, activePreset?.id, availablePresets.length]);

  useEffect(() => {
    if (isFullscreen) {
      sendToCube({ type: 'rubiks:cue', text: cueText });
    }
  }, [cueText, isFullscreen]);

  const applyPreset = (preset) => {
    if (!preset) return;
    sendToCube({
      type: 'rubiks:applySetup',
      moves: preset.setupMoves,
      hintNotation: preset.hintNotation,
    });
  };

  const handleLoad = () => {
    applyPreset(activePreset);
    sendToCube({ type: 'rubiks:setSnapBack', enabled: snapBack });
    sendToCube({ type: 'rubiks:cue', text: cueText });
  };

  const toggleSnapBack = () => {
    const next = !snapBack;
    setSnapBack(next);
    sendToCube({ type: 'rubiks:setSnapBack', enabled: next });
  };

  const triggerHint = () => {
    sendToCube({ type: 'rubiks:hint', spec: buildHintSpec(currentStep, stage, activity?.id) });
  };

  const triggerDemoMove = () => {
    if (!canDemoMove) return;
    sendToCube({ type: 'rubiks:demoMove', notation: String(currentStep.notation).trim() });
  };

  const handlePeekDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    peekDragRef.current = { x: e.clientX, y: e.clientY };
    setIsPeeking(true);
  };

  const handlePeekMove = (e) => {
    if (!peekDragRef.current) return;
    const dx = e.clientX - peekDragRef.current.x;
    const dy = e.clientY - peekDragRef.current.y;
    peekDragRef.current = { x: e.clientX, y: e.clientY };
    sendToCube({ type: 'rubiks:peekDelta', dx, dy });
  };

  const handlePeekUp = () => {
    if (!peekDragRef.current) return;
    peekDragRef.current = null;
    setIsPeeking(false);
    sendToCube({ type: 'rubiks:peekEnd' });
  };

  const stepBeat = (delta) => {
    if (steps.length === 0) return;
    const nextIdx = (activeBeat + delta + steps.length) % steps.length;
    setActiveBeat(nextIdx);
    sendToCube({ type: 'rubiks:hint', spec: buildHintSpec(steps[nextIdx], stage, activity?.id) });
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
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:grid-cols-[164px_1fr] sm:items-center">
        {stage.imageUrl ? (
          <img
            src={stage.imageUrl}
            alt={stage.imageAlt || activeNarrative.title}
            className="h-40 w-full rounded-xl border border-slate-100 object-cover sm:h-32 sm:w-40"
          />
        ) : (
          <div className="flex h-32 w-full items-center justify-center rounded-xl bg-teal-50 sm:w-40">
            <Sparkles className="h-8 w-8 text-teal-600" />
          </div>
        )}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
            <Volume2 className="h-3 w-3" /> Say It To Your 3-Year-Old
          </div>
          <h4 className="text-base font-extrabold text-slate-900">{activeNarrative.title}</h4>
          <p className="text-xs leading-relaxed text-slate-700">{activeNarrative.script}</p>
        </div>
      </div>

      {/* Preview Beat Strip */}
      {steps.length > 0 && (
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {steps.map((step, idx) => {
            const Icon = ARROW_ICONS[step.arrow] || ArrowUp;
            const active = idx === activeBeat;
            return (
              <button
                key={`${step.beatLabel}-${idx}`}
                type="button"
                onClick={() => setActiveBeat(idx)}
                className={`flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition ${
                  active
                    ? 'border-teal-500 bg-teal-50 shadow-sm ring-2 ring-teal-500/20'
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
      )}

      {/* Predetermined Setup Difficulty / Micro-Step Picker */}
      {availablePresets.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {availablePresets.map((preset) => {
            const active = preset.id === activePreset?.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedPresetId(preset.id);
                  if (isFullscreen) applyPreset(preset);
                }}
                className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                  active
                    ? 'border-amber-400 bg-amber-100 text-amber-950 shadow-sm'
                    : completedPresetIds[preset.id]
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300'
                }`}
              >
                {completedPresetIds[preset.id] ? '✓ ' : ''}
                {preset.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Single Primary Launch Button (fast, zero WebGL overhead until opened!) */}
      <button
        type="button"
        onClick={() => setIsFullscreen(true)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-4 text-sm font-extrabold text-white shadow-lg transition hover:bg-slate-800 active:scale-[0.99]"
      >
        <Maximize2 className="h-5 w-5 text-emerald-400" />
        Open Full-Screen 3D Cube (3-Face View + Hint Arrows)
      </button>

      {/* Completion Check-Off */}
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

      {/* Single Full-Screen Distraction-Free 3D Stage */}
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
              <X className="h-4 w-4" /> Exit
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

          {/* Full-Bleed 3D Stage */}
          <div className="relative flex-1 overflow-hidden">
            <iframe
              ref={fullIframeRef}
              src="./rubiks-engine.html?embedded=1"
              title="Full-Screen 3D Interactive Rubik's Cube"
              onLoad={handleLoad}
              className="h-full w-full border-0"
              allow="accelerometer; gyroscope"
            />
            {solvedBanner && (
              <div className="pointer-events-none absolute inset-x-4 top-4 rounded-2xl border border-emerald-400 bg-emerald-950/90 px-4 py-3 text-center text-sm font-extrabold text-emerald-200 shadow-2xl">
                {solvedBanner}
              </div>
            )}
          </div>

          {/* Speedcuber Thumb Dock */}
          <div className="space-y-2 border-t border-slate-800 bg-slate-900/95 px-3 pb-5 pt-2.5">
            {steps.length > 0 && (
              <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/90 px-2 py-1.5">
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
                          Beat {activeBeat + 1}/{steps.length} · Drag bg to peek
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

            {/* Dedicated Thumb Peek Swipe Pad (prevents accidental cube turns!) */}
            <div
              role="application"
              aria-label="Dedicated peek swipe pad — drag to look around the cube, release to snap back"
              onPointerDown={handlePeekDown}
              onPointerMove={handlePeekMove}
              onPointerUp={handlePeekUp}
              onPointerCancel={handlePeekUp}
              className={`flex h-12 w-full touch-none select-none items-center justify-center rounded-xl border text-xs font-extrabold transition ${
                isPeeking
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                  : 'border-slate-700 bg-slate-800/90 text-slate-300'
              }`}
            >
              {isPeeking
                ? 'Peeking… Release to snap back'
                : '⇄  Peek Pad — Swipe here to look around (no accidental turns)'}
            </div>

            {/* Corner-Snap & Peek Row */}
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => sendToCube({ type: 'rubiks:snapLeft' })}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-bold text-slate-100 hover:bg-slate-700"
                  title="Snap 90° left around cube"
                >
                  ↶ View
                </button>
                <button
                  type="button"
                  onClick={() => sendToCube({ type: 'rubiks:snapRight' })}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-[11px] font-bold text-slate-100 hover:bg-slate-700"
                  title="Snap 90° right around cube"
                >
                  View ↷
                </button>
                <button
                  type="button"
                  onClick={toggleSnapBack}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold ${
                    snapBack
                      ? 'border-teal-500/70 bg-teal-500/20 text-teal-200'
                      : 'border-slate-700 bg-slate-800 text-slate-400'
                  }`}
                  title="Spring back to 3-face home angle after peeking"
                >
                  <Magnet className="h-3 w-3" /> {snapBack ? 'Snap' : 'Free'}
                </button>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => sendToCube({ type: 'rubiks:orient', color: 'yellow' })}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1.5 text-[11px] font-bold text-slate-200"
                >
                  ● Y
                </button>
                <button
                  type="button"
                  onClick={() => sendToCube({ type: 'rubiks:orient', color: 'white' })}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1.5 text-[11px] font-bold text-slate-200"
                >
                  ○ W
                </button>
                {canDemoMove && (
                  <button
                    type="button"
                    onClick={triggerDemoMove}
                    className="inline-flex items-center gap-1 rounded-lg bg-sky-600 px-2 py-1.5 text-[11px] font-bold text-white"
                  >
                    <Play className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => sendToCube({ type: 'rubiks:shuffle' })}
                  className="rounded-lg bg-emerald-600 px-2 py-1.5 text-[11px] font-bold text-white"
                >
                  Mix
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(activePreset)}
                  className="rounded-lg bg-rose-600 px-2 py-1.5 text-[11px] font-bold text-white"
                  title="Reset back to this predetermined micro-problem"
                >
                  ↺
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
              {isCompleted ? 'Level Complete — Close' : 'Level Complete! Return to Quest'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

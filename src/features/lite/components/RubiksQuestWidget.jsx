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
} from 'lucide-react';

const NARRATIVE_MODES = [
  { id: 'garden', label: 'Garden & Elevator', badge: '🏡 Story' },
  { id: 'animal', label: 'Animal Hide & Seek', badge: '🐶 Play' },
  { id: 'rhythm', label: 'Rhythm & Arrows', badge: '🎵 Beat' },
];

const ARROW_ICONS = {
  up: ArrowUp,
  down: ArrowDown,
  left: ArrowLeft,
  right: ArrowRight,
  cw: RotateCw,
  ccw: RotateCcw,
};

/**
 * Gamified Rubik's Cube Quest Widget for Crowd Tutor Lite.
 * Embeds the user's exact 3D Rubik's Cube engine via isolated iframe
 * (`./rubiks-engine.html`) so `dist-lite/assets/*.js` stays 100% free of Three.js.
 *
 * Includes:
 *   - 3-narrative live switcher (Garden & Elevator / Animal Hide-and-Seek / Rhythm & Arrows)
 *   - Optional storybook PNG illustration + crisp SVG directional arrow sequence
 *   - Optional Adult Notation toggle (`R U R' U'`)
 *   - One-tap postMessage controls to orient Yellow/White Down, Shuffle, Reset, or send a cue
 */
export default function RubiksQuestWidget({ activity, isCompleted = false, onComplete }) {
  const [narrativeId, setNarrativeId] = useState('garden');
  const [showAdultNotation, setShowAdultNotation] = useState(false);
  const [activeBeat, setActiveBeat] = useState(0);
  const iframeRef = useRef(null);

  const stage = activity?.rubiksStage || {};
  const narratives = stage.narratives || {};
  const activeNarrative = narratives[narrativeId] || narratives.garden || {
    title: activity?.title || 'Play the Cube!',
    script: activity?.prompt || '',
    steps: [],
  };

  const steps = Array.isArray(activeNarrative.steps) ? activeNarrative.steps : [];
  const cueText = steps[activeBeat]
    ? `${steps[activeBeat].beatLabel}${showAdultNotation && steps[activeBeat].notation ? ` (${steps[activeBeat].notation})` : ''}`
    : activeNarrative.title;

  const sendToCube = (payload) => {
    try {
      iframeRef.current?.contentWindow?.postMessage(payload, '*');
    } catch {
      // Ignore if iframe is not yet ready
    }
  };

  useEffect(() => {
    sendToCube({ type: 'rubiks:cue', text: cueText });
  }, [cueText]);

  const handleLoad = () => {
    if (stage.orientDown) {
      sendToCube({ type: 'rubiks:orient', color: stage.orientDown });
    }
    sendToCube({ type: 'rubiks:cue', text: cueText });
  };

  return (
    <div className="space-y-4 rounded-2xl border border-teal-200 bg-gradient-to-br from-sky-50/70 via-white to-amber-50/60 p-4 shadow-sm">
      {/* Narrative Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 text-xs font-semibold">
          {NARRATIVE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setNarrativeId(m.id);
                setActiveBeat(0);
              }}
              className={`rounded-lg px-2.5 py-1.5 transition ${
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
          {showAdultNotation ? "Adult Notation: ON" : "Adult Notation: OFF"}
        </button>
      </div>

      {/* Story Card (Optional PNG Illustration + Toddler Script) */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:grid-cols-[160px_1fr] sm:items-center">
        {stage.imageUrl ? (
          <img
            src={stage.imageUrl}
            alt={stage.imageAlt || activeNarrative.title}
            className="h-36 w-full rounded-xl border border-slate-100 object-cover sm:h-32 sm:w-40"
          />
        ) : (
          <div className="flex h-28 w-full items-center justify-center rounded-xl bg-teal-50 text-3xl sm:w-40">
            <Sparkles className="h-8 w-8 text-teal-600" />
          </div>
        )}
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
            <Volume2 className="h-3 w-3" /> Say It To Your 3-Year-Old
          </div>
          <h4 className="text-base font-extrabold text-slate-900">{activeNarrative.title}</h4>
          <p className="text-xs leading-relaxed text-slate-700">{activeNarrative.script}</p>
        </div>
      </div>

      {/* Interactive SVG Arrow Sequence Strip */}
      {steps.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
            <span>Tap Each Beat As You Turn</span>
            <span>
              Beat {activeBeat + 1} / {steps.length}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {steps.map((step, idx) => {
              const Icon = ARROW_ICONS[step.arrow] || ArrowUp;
              const active = idx === activeBeat;
              return (
                <button
                  key={`${step.beatLabel}-${idx}`}
                  type="button"
                  onClick={() => setActiveBeat(idx)}
                  className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-center transition ${
                    active
                      ? 'border-teal-500 bg-teal-50 shadow-sm ring-2 ring-teal-500/25'
                      : 'border-slate-200 bg-white hover:border-teal-300'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      active ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-extrabold text-slate-900">{step.beatLabel}</span>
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

      {/* Isolated 3D Cube Engine Iframe */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#1a1a1a] shadow-lg">
        <iframe
          ref={iframeRef}
          src="./rubiks-engine.html"
          title="3D Interactive Rubik's Cube"
          onLoad={handleLoad}
          className="h-[380px] w-full border-0 sm:h-[430px]"
          allow="accelerometer; gyroscope"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-700 bg-slate-900 px-3 py-2 text-xs">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => sendToCube({ type: 'rubiks:orient', color: 'yellow' })}
              className="rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1 font-semibold text-slate-200 hover:bg-slate-700"
            >
              ● Yellow Down
            </button>
            <button
              type="button"
              onClick={() => sendToCube({ type: 'rubiks:orient', color: 'white' })}
              className="rounded-lg border border-slate-600 bg-slate-800 px-2.5 py-1 font-semibold text-slate-200 hover:bg-slate-700"
            >
              ○ White Down
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => sendToCube({ type: 'rubiks:shuffle' })}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 font-bold text-white hover:bg-emerald-500"
            >
              <Shuffle className="h-3.5 w-3.5" /> Shuffle
            </button>
            <button
              type="button"
              onClick={() => sendToCube({ type: 'rubiks:reset' })}
              className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2.5 py-1 font-bold text-white hover:bg-rose-500"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* Gamified Stage Check-Off */}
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
    </div>
  );
}

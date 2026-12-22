import React, { useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, HelpCircle, RotateCcw } from 'lucide-react';

const DEFAULT_PARTS = [
  {
    id: 'nose_cone',
    label: 'Nose Cone',
    role: 'Slices smoothly through air so drag does not slow the rocket down.',
    hotspot: { top: '12%', left: '50%' },
  },
  {
    id: 'payload',
    label: 'Payload Bay',
    role: 'Protects the precious cargo—like a satellite, rover, or astronaut capsule.',
    hotspot: { top: '28%', left: '50%' },
  },
  {
    id: 'fuel_tanks',
    label: 'Fuel & Oxidizer Tanks',
    role: 'Holds the biggest share of a rocket’s weight—fuel plus oxygen so engines can burn in space!',
    hotspot: { top: '52%', left: '50%' },
  },
  {
    id: 'engine',
    label: 'Engine Nozzle',
    role: 'Shoots super-hot gas straight downward to push the rocket upward.',
    hotspot: { top: '79%', left: '50%' },
  },
  {
    id: 'fins',
    label: 'Fins',
    role: 'Keeps the rocket flying straight up instead of wobbling sideways.',
    hotspot: { top: '82%', left: '24%' },
  },
];

/**
 * Custom Imagineer Interactive Widget: Rocket Anatomy Builder & Labeler.
 * Grade 4 learners tap each part hotspot on the cutaway illustration (or SVG fallback)
 * and match it to the correct rocket job. Zero external dependencies, accessible.
 */
export default function RocketAnatomyWidget({ activity, onComplete }) {
  const parts = useMemo(
    () => (Array.isArray(activity?.parts) && activity.parts.length >= 3 ? activity.parts : DEFAULT_PARTS),
    [activity]
  );
  const imageUrl = activity?.imageUrl || null;

  const [selectedPartId, setSelectedPartId] = useState(parts[0]?.id || null);
  const [matched, setMatched] = useState({}); // { [partId]: true }
  const [feedback, setFeedback] = useState(null); // { ok, text }

  const activePart = parts.find((p) => p.id === selectedPartId) || parts[0];
  const matchedCount = Object.keys(matched).length;
  const allMatched = matchedCount >= parts.length;

  const handleGuess = (guessedPartId) => {
    if (!activePart) return;
    if (guessedPartId === activePart.id) {
      const next = { ...matched, [activePart.id]: true };
      setMatched(next);
      setFeedback({
        ok: true,
        text: `Yes! ${activePart.label}: ${activePart.role}`,
      });
      const nextRemaining = parts.find((p) => !next[p.id]);
      if (nextRemaining) {
        setSelectedPartId(nextRemaining.id);
      } else if (onComplete) {
        onComplete({ matchedParts: Object.keys(next), total: parts.length });
      }
    } else {
      const wrong = parts.find((p) => p.id === guessedPartId);
      setFeedback({
        ok: false,
        text: `Good try! That job belongs to another spot — remember, ${wrong?.label || 'that part'} sits somewhere else on the rocket.`,
      });
    }
  };

  return (
    <div
      className="mt-4 space-y-4 rounded-2xl border border-teal-200 bg-gradient-to-br from-sky-50/70 via-white to-teal-50/60 p-4"
      data-testid="rocket-anatomy-widget"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-teal-900">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" /> Rocket Anatomy Lab
        </span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-teal-800 shadow-sm ring-1 ring-teal-200">
          {matchedCount} / {parts.length} parts matched
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Visual cutaway canvas with tappable numbered hotspots */}
        <div className="relative mx-auto flex aspect-[3/4] w-full max-w-[260px] items-center justify-center overflow-hidden rounded-2xl border border-sky-200 bg-sky-100/70 shadow-inner">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt="Cutaway illustration of a space rocket showing its major parts"
              className="h-full w-full object-cover"
            />
          ) : (
            <svg viewBox="0 0 180 240" className="h-full w-full p-4" aria-hidden="true">
              <path d="M90 16 C112 46 116 74 116 100 L64 100 C64 74 68 46 90 16 Z" fill="#f97316" />
              <rect x="64" y="100" width="52" height="86" rx="6" fill="#ffffff" stroke="#0f766e" strokeWidth="3" />
              <circle cx="90" cy="126" r="13" fill="#bae6fd" stroke="#0369a1" strokeWidth="3" />
              <path d="M64 156 L42 198 L64 186 Z" fill="#0d9488" />
              <path d="M116 156 L138 198 L116 186 Z" fill="#0d9488" />
              <path d="M74 186 L106 186 L112 208 L68 208 Z" fill="#334155" />
              <path d="M78 208 Q90 236 102 208 Z" fill="#fb923c" />
            </svg>
          )}

          {parts.map((part, idx) => {
            const isActive = activePart?.id === part.id;
            const isDone = Boolean(matched[part.id]);
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setSelectedPartId(part.id)}
                aria-label={`Inspect rocket part ${idx + 1}${isDone ? `: ${part.label} matched` : ''}`}
                style={{ top: part.hotspot.top, left: part.hotspot.left }}
                className={`absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-extrabold shadow-md transition ${
                  isDone
                    ? 'border-white bg-emerald-600 text-white'
                    : isActive
                      ? 'scale-110 border-white bg-amber-500 text-white ring-4 ring-amber-300/60'
                      : 'border-white bg-slate-900/85 text-white hover:scale-105'
                }`}
              >
                {isDone ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
              </button>
            );
          })}
        </div>

        {/* Right panel: active clue + matching buttons */}
        <div className="flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
              <p className="flex items-center gap-1.5 font-bold uppercase tracking-wide text-amber-800">
                <HelpCircle className="h-3.5 w-3.5" /> Spot #{parts.findIndex((p) => p.id === activePart?.id) + 1} Job Clue
              </p>
              <p className="mt-1 text-sm font-medium leading-snug text-slate-900">
                {activePart?.role}
              </p>
            </div>

            <p className="text-xs font-semibold text-slate-600">
              Which rocket part matches this spot?
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {parts.map((part) => {
                const isDone = Boolean(matched[part.id]);
                return (
                  <button
                    key={part.id}
                    type="button"
                    disabled={isDone && !allMatched}
                    onClick={() => handleGuess(part.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                      isDone
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50'
                    }`}
                  >
                    <span>{part.label}</span>
                    {isDone && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          {feedback && (
            <div
              role="status"
              className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                feedback.ok
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {allMatched && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900">
              <span>Awesome! You built and labeled the whole rocket!</span>
              <button
                type="button"
                onClick={() => {
                  setMatched({});
                  setSelectedPartId(parts[0]?.id || null);
                  setFeedback(null);
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

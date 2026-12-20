import React from 'react';
import {
  Compass,
  TrendingUp,
  TrendingDown,
  Sparkles,
  RotateCcw,
  Layers,
  X,
} from 'lucide-react';

const TONE_STYLES = {
  up: {
    container:
      'border-amber-300/90 bg-gradient-to-r from-amber-50 via-white to-orange-50 text-amber-950 shadow-amber-500/20',
    iconBg: 'bg-amber-500 text-white shadow-sm shadow-amber-500/30',
    eyebrow: 'text-amber-700',
    defaultEyebrow: 'Level Up',
    Icon: TrendingUp,
  },
  down: {
    container:
      'border-emerald-300/90 bg-gradient-to-r from-emerald-50 via-white to-teal-50 text-emerald-950 shadow-emerald-500/20',
    iconBg: 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/30',
    eyebrow: 'text-emerald-700',
    defaultEyebrow: 'Warm-Up Shift',
    Icon: TrendingDown,
  },
  mode: {
    container:
      'border-teal-300/90 bg-gradient-to-r from-teal-50 via-white to-cyan-50 text-teal-950 shadow-teal-500/20',
    iconBg: 'bg-teal-600 text-white shadow-sm shadow-teal-600/30',
    eyebrow: 'text-teal-700',
    defaultEyebrow: 'Mode Switch',
    Icon: Layers,
  },
  remedial: {
    container:
      'border-amber-300/90 bg-gradient-to-r from-amber-50 via-white to-yellow-50 text-amber-950 shadow-amber-500/20',
    iconBg: 'bg-amber-600 text-white shadow-sm shadow-amber-600/30',
    eyebrow: 'text-amber-700',
    defaultEyebrow: 'Quick Refresher',
    Icon: RotateCcw,
  },
  concept: {
    container:
      'border-indigo-300/90 bg-gradient-to-r from-indigo-50 via-white to-violet-50 text-indigo-950 shadow-indigo-500/20',
    iconBg: 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30',
    eyebrow: 'text-indigo-700',
    defaultEyebrow: 'New Chapter',
    Icon: Sparkles,
  },
  info: {
    container:
      'border-indigo-300/90 bg-gradient-to-r from-indigo-50 via-white to-sky-50 text-indigo-950 shadow-indigo-500/20',
    iconBg: 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30',
    eyebrow: 'text-indigo-700',
    defaultEyebrow: 'Transition',
    Icon: Compass,
  },
};

/**
 * Floating game-style transition toast / snackbar.
 * Displays momentarily at top-center whenever the learner changes concept,
 * enters/returns from a JIT detour, switches instructional mode, or shifts difficulty.
 */
export default function TransitionToast({ toast, onDismiss }) {
  if (!toast || !toast.text) return null;

  const toneKey = toast.tone && TONE_STYLES[toast.tone] ? toast.tone : 'info';
  const style = TONE_STYLES[toneKey];
  const { Icon } = style;
  const eyebrow = toast.eyebrow || style.defaultEyebrow;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <div
        key={toast.id || toast.text}
        className={`pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl border px-3.5 py-2.5 shadow-xl backdrop-blur-md transition-all duration-300 motion-reduce:transition-none ${
          toast.exiting ? '-translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
        } ${style.container}`}
        data-testid="transition-toast"
        data-tone={toneKey}
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}
          aria-hidden="true"
        >
          <Icon className="h-4.5 w-4.5" />
        </span>

        <div className="min-w-0 flex-1">
          <p className={`text-[10px] font-extrabold uppercase tracking-wider ${style.eyebrow}`}>
            {eyebrow}
          </p>
          <p className="text-xs font-semibold leading-snug sm:text-[13px]">{toast.text}</p>
        </div>

        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-black/5 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

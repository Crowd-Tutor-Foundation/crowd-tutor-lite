import { useState } from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';

/**
 * Bespoke Timeline Scrubber widget (Issue #12).
 * Uses a native accessible range slider + milestone quick-jump buttons.
 */
export default function TimelineScrubberWidget({ events = [], targetEventId = null, onSelectEvent }) {
  const [index, setIndex] = useState(0);
  const current = events[index] || null;
  const reachedTarget = !targetEventId || current?.id === targetEventId;

  const selectAt = (idx) => {
    setIndex(idx);
    const ev = events[idx];
    if (ev) {
      onSelectEvent?.({
        eventId: ev.id,
        isTarget: !targetEventId || ev.id === targetEventId,
      });
    }
  };

  if (!events.length) return null;

  return (
    <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
          <Clock className="h-3.5 w-3.5 text-teal-600" /> Historical Timeline Scrubber
        </p>
        {current && (
          <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-bold text-teal-900">
            {current.year}
          </span>
        )}
      </div>

      <input
        type="range"
        min={0}
        max={Math.max(0, events.length - 1)}
        step={1}
        value={index}
        aria-label="Scrub timeline milestones"
        onChange={(e) => selectAt(Number(e.target.value))}
        className="w-full accent-teal-600"
      />

      <div className="flex flex-wrap gap-1.5">
        {events.map((ev, i) => (
          <button
            key={ev.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => selectAt(i)}
            className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
              i === index
                ? 'border-teal-600 bg-teal-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {ev.year}
          </button>
        ))}
      </div>

      {current && (
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900">{current.title}</h4>
            {targetEventId && reachedTarget && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" /> Milestone found
              </span>
            )}
          </div>
          <p className="text-xs leading-relaxed text-slate-700">{current.detail}</p>
        </div>
      )}
    </div>
  );
}

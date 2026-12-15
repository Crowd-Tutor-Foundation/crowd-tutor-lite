import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Scale } from 'lucide-react';

const BUCKETS = [
  { id: 'confirmed', label: 'Verified Fact', active: 'border-emerald-600 bg-emerald-50 text-emerald-900' },
  { id: 'disputed', label: 'Disputed', active: 'border-amber-600 bg-amber-50 text-amber-900' },
  { id: 'local_legend_unverified', label: 'Unverified Legend', active: 'border-purple-600 bg-purple-50 text-purple-900' },
];

/**
 * Bespoke Fact vs. Legend Sorter widget (Issue #12).
 * Keyboard-accessible (button-based, no drag-only requirement).
 */
export default function FactLegendWidget({ items = [], onUpdateStatus }) {
  const [picks, setPicks] = useState({});

  const handlePick = (item, bucketId) => {
    const next = { ...picks, [item.id]: bucketId };
    setPicks(next);
    const allCorrect = items.length > 0 && items.every((it) => next[it.id] === it.status);
    onUpdateStatus?.({ picks: next, allCorrect });
  };

  const correctCount = items.filter((it) => picks[it.id] === it.status).length;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
          <Scale className="h-3.5 w-3.5 text-teal-600" /> Fact vs. Legend Sorter
        </p>
        <span className="text-[11px] font-semibold text-slate-600">
          {correctCount} / {items.length} verified
        </span>
      </div>

      <div className="space-y-2.5">
        {items.map((item) => {
          const picked = picks[item.id];
          const isCorrect = picked === item.status;
          return (
            <div key={item.id} className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
              <p className="text-sm font-medium text-slate-900">{item.claim}</p>
              <div className="flex flex-wrap gap-1.5">
                {BUCKETS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={picked === b.id}
                    onClick={() => handlePick(item, b.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      picked === b.id
                        ? b.active
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
              {picked && (
                <p className={`flex items-start gap-1.5 text-xs ${isCorrect ? 'text-emerald-800' : 'text-amber-900'}`}>
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    {isCorrect
                      ? item.note || 'Correct classification.'
                      : 'Not quite — check the historical confidence and try another label.'}
                  </span>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

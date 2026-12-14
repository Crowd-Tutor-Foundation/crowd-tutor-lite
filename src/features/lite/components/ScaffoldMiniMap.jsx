import { CheckCircle2, ArrowDown, CornerLeftUp } from 'lucide-react';

/**
 * Compact visual mini-map showing where the learner currently sits inside a
 * recursive question scaffolding DAG/stack (Root -> Sub-Question -> Leaf).
 *
 * Zero external dependencies and fully screen-reader accessible.
 *
 * @param {{ stack: Array<{ siblings: Array<{ id: string }>, index: number }>, mastered?: boolean }} props
 */
export default function ScaffoldMiniMap({ stack = [], mastered = false }) {
  if (!Array.isArray(stack) || stack.length === 0) return null;
  const topDepth = stack.length - 1;

  return (
    <div
      role="navigation"
      aria-label="Scaffolding path mini-map"
      className="rounded-xl border border-slate-200 bg-white p-3 space-y-2"
    >
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-600">
        <span>Support Path Mini-Map</span>
        <span>{mastered ? 'Complete' : topDepth === 0 ? 'Main Question' : `Depth ${topDepth}`}</span>
      </div>

      <div className="space-y-1.5">
        {stack.map((frame, depth) => {
          const isTop = depth === topDepth;
          return (
            <div key={depth} className="space-y-1">
              {depth > 0 && (
                <div className="flex items-center gap-1 pl-2 text-[10px] font-semibold text-amber-700">
                  <ArrowDown className="h-3 w-3" />
                  <span>Step down for support</span>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-1.5" style={{ paddingLeft: `${Math.min(depth, 3) * 12}px` }}>
                <span className="w-8 shrink-0 font-mono text-[10px] font-bold text-slate-600">
                  {depth === 0 ? 'Root' : `L${depth}`}
                </span>
                {frame.siblings.map((sib, idx) => {
                  const isCurrent = !mastered && isTop && idx === frame.index;
                  const isPassed = mastered || idx < frame.index;
                  const isWaitingParent = !mastered && !isTop && idx === frame.index;

                  const label = depth === 0 ? 'Main' : `Step ${idx + 1}`;

                  if (isCurrent) {
                    return (
                      <span
                        key={sib.id || idx}
                        aria-current="step"
                        className="inline-flex items-center gap-1 rounded-full border border-teal-600 bg-teal-600 px-2.5 py-0.5 text-[11px] font-bold text-white ring-2 ring-teal-200"
                      >
                        {label} (Here)
                      </span>
                    );
                  }
                  if (isPassed) {
                    return (
                      <span
                        key={sib.id || idx}
                        className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {label}
                      </span>
                    );
                  }
                  if (isWaitingParent) {
                    return (
                      <span
                        key={sib.id || idx}
                        className="inline-flex items-center gap-1 rounded-full border border-dashed border-amber-400 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900"
                      >
                        <CornerLeftUp className="h-3 w-3" />
                        {label} (Return)
                      </span>
                    );
                  }
                  return (
                    <span
                      key={sib.id || idx}
                      className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

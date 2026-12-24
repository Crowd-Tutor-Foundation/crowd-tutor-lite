import React, { useMemo, useState } from 'react';
import {
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  RotateCcw,
  ListOrdered,
  Brain,
} from 'lucide-react';

function deterministicShuffle(items) {
  if (items.length <= 1) return [...items];
  // Rotate by half + swap ends so order is visibly scrambled without Math.random flakiness
  const arr = items.map((text, correctIdx) => ({ text, correctIdx }));
  const rotated = [...arr.slice(1), arr[0]];
  if (rotated.length >= 3) {
    const tmp = rotated[0];
    rotated[0] = rotated[rotated.length - 2];
    rotated[rotated.length - 2] = tmp;
  }
  return rotated;
}

/**
 * Interactive Recall Aids for `Remember` (`active`) activities:
 *   1. `hideCueOnRecall`: Displays the `elaborativeCue` card with a hide/peek toggle
 *      so learners retrieve from memory instead of reading the answer directly above options.
 *   2. `sequenceSteps`: Zero-dependency tap/keyboard-accessible procedural ordering check
 *      where learners reconstruct the exact order of operations with per-step feedback.
 */
export default function RecallToolsWidget({ activity }) {
  const cueText = String(activity?.elaborativeCue || '').trim();
  const shouldHideToggle = Boolean(activity?.hideCueOnRecall && cueText);
  const [cueHidden, setCueHidden] = useState(false);

  const rawSteps = useMemo(
    () =>
      Array.isArray(activity?.sequenceSteps)
        ? activity.sequenceSteps.map((s) => String(s || '').trim()).filter(Boolean)
        : [],
    [activity]
  );

  const [order, setOrder] = useState(() => deterministicShuffle(rawSteps));
  const [seqOpen, setSeqOpen] = useState(false);
  const [seqChecked, setSeqChecked] = useState(false);

  if (!cueText && rawSteps.length < 2) return null;

  const moveStep = (idx, dir) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= order.length) return;
    setOrder((prev) => {
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, item);
      return copy;
    });
    setSeqChecked(false);
  };

  const correctCount = order.filter((item, idx) => item.correctIdx === idx).length;
  const allCorrect = rawSteps.length >= 2 && correctCount === rawSteps.length;

  return (
    <div className="mt-3 space-y-2.5" data-testid="recall-tools-widget">
      {/* 1. Hide-and-Recall Elaborative Cue */}
      {cueText && (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 text-xs text-indigo-950">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-bold uppercase tracking-wide text-indigo-800">
              <Brain className="h-3.5 w-3.5" /> Memory Anchor Cue
            </span>
            {shouldHideToggle && (
              <button
                type="button"
                onClick={() => setCueHidden((h) => !h)}
                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-900 hover:bg-indigo-100/70"
                data-testid="toggle-recall-cue"
              >
                {cueHidden ? (
                  <>
                    <Eye className="h-3 w-3" /> Peek Cue
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3 w-3" /> Hide Cue &amp; Test Recall
                  </>
                )}
              </button>
            )}
          </div>
          {cueHidden ? (
            <p className="mt-2 rounded-lg border border-dashed border-indigo-300 bg-white/70 px-3 py-2 text-[11px] italic text-indigo-700">
              Cue hidden for active retrieval — answer from memory below, or click &ldquo;Peek Cue&rdquo; if you need a hint.
            </p>
          ) : (
            <p className="mt-1.5 leading-relaxed text-indigo-950">{cueText}</p>
          )}
        </div>
      )}

      {/* 2. Procedural Recall: Order-of-Operations Check */}
      {rawSteps.length >= 2 && (
        <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-teal-900">
              <ListOrdered className="h-3.5 w-3.5" /> Procedural Recall · Put Steps in Order
            </span>
            <button
              type="button"
              onClick={() => setSeqOpen((o) => !o)}
              className="rounded-lg border border-teal-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-teal-900 hover:bg-teal-100/60"
              data-testid="toggle-sequence-recall"
            >
              {seqOpen ? 'Hide Order Drill' : 'Practice Sequence'}
            </button>
          </div>

          {seqOpen && (
            <div className="mt-2.5 space-y-2" data-testid="sequence-recall-panel">
              <p className="text-[11px] text-teal-900">
                Use the arrow buttons to arrange the {rawSteps.length} steps in the exact sequence they happen:
              </p>
              <ol className="space-y-1.5">
                {order.map((item, idx) => {
                  const isSpotOn = seqChecked && item.correctIdx === idx;
                  const isOff = seqChecked && item.correctIdx !== idx;
                  return (
                    <li
                      key={item.correctIdx}
                      className={`flex items-center gap-2 rounded-lg border bg-white px-2.5 py-2 text-xs transition ${
                        isSpotOn
                          ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                          : isOff
                            ? 'border-amber-300 bg-amber-50/70 text-amber-950'
                            : 'border-slate-200 text-slate-800'
                      }`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[10px] font-bold text-slate-700">
                        {idx + 1}
                      </span>
                      <span className="min-w-0 flex-1 leading-snug">{item.text}</span>
                      {isSpotOn && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-label="Correct position" />
                      )}
                      <div className="flex shrink-0 items-center gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveStep(idx, -1)}
                          aria-label={`Move step ${idx + 1} up`}
                          className="rounded p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === order.length - 1}
                          onClick={() => moveStep(idx, 1)}
                          aria-label={`Move step ${idx + 1} down`}
                          className="rounded p-1 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOrder(deterministicShuffle(rawSteps));
                    setSeqChecked(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-white"
                >
                  <RotateCcw className="h-3 w-3" /> Reshuffle
                </button>
                <button
                  type="button"
                  onClick={() => setSeqChecked(true)}
                  className="rounded-lg bg-teal-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-teal-800"
                >
                  Check Order
                </button>
              </div>

              {seqChecked && (
                <p
                  className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold ${
                    allCorrect
                      ? 'bg-emerald-100 text-emerald-900'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {allCorrect
                    ? `Exact sequence locked in (${correctCount}/${rawSteps.length})! Nice procedural recall.`
                    : `${correctCount}/${rawSteps.length} steps in the right spot — nudge the highlighted steps and check again.`}
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

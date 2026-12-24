import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Scale, ExternalLink, GitBranch, Sparkles, RotateCcw } from 'lucide-react';

const BUCKETS = [
  { id: 'confirmed', label: 'Verified Fact', active: 'border-emerald-600 bg-emerald-50 text-emerald-900' },
  { id: 'disputed', label: 'Disputed', active: 'border-amber-600 bg-amber-50 text-amber-900' },
  { id: 'local_legend_unverified', label: 'Unverified Legend', active: 'border-purple-600 bg-purple-50 text-purple-900' },
];

function SourceLinks({ sources }) {
  if (!Array.isArray(sources) || sources.length === 0) return null;
  return (
    <div className="mt-1.5 flex flex-wrap gap-1.5">
      {sources.map((src, idx) => (
        <a
          key={src.url || idx}
          href={src.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-900 hover:bg-sky-100"
        >
          <ExternalLink className="h-2.5 w-2.5" />
          {src.title || src.label || 'Source'}
        </a>
      ))}
    </div>
  );
}

/**
 * Progressive Fact vs. Disputed vs. Legend Sorter.
 * Supports BOTH:
 *   1. Classic 3-button epistemic classification (`status`).
 *   2. Progressive 4-level Axiom-Branching Reasoning Trees (`reasoningTree`),
 *      which slowly disclose new evidence, inline grounded sources, and deeper
 *      follow-up questions until the learner reaches the core axiom—instead of
 *      forcing repeated guesses with "Not quite".
 */
export default function FactLegendWidget({ items = [], onUpdateStatus }) {
  const [picks, setPicks] = useState({});
  // For reasoningTree items: { [itemId]: { stack: [node], history: [{ feedback, sources, level }], resolved: bool, axiomText: string } }
  const [branches, setBranches] = useState({});

  const notifyParent = (nextPicks, nextBranches) => {
    const allCorrect =
      items.length > 0 &&
      items.every((it) =>
        it.reasoningTree ? Boolean(nextBranches[it.id]?.resolved) : nextPicks[it.id] === it.status
      );
    onUpdateStatus?.({ picks: nextPicks, branches: nextBranches, allCorrect });
  };

  const handleClassicPick = (item, bucketId) => {
    const nextPicks = { ...picks, [item.id]: bucketId };
    setPicks(nextPicks);
    notifyParent(nextPicks, branches);
  };

  const handleReasoningPick = (item, currentNode, opt) => {
    const prev = branches[item.id] || { stack: [item.reasoningTree], history: [], resolved: false };
    const nextHistory = [
      ...prev.history,
      {
        level: prev.stack.length,
        chosenLabel: opt.label,
        feedback: opt.feedback || '',
        sources: opt.sources || [],
        isAxiom: Boolean(opt.isAxiom || opt.resolves),
      },
    ];

    if (opt.resolves || opt.isAxiom || !opt.next) {
      const nextBranches = {
        ...branches,
        [item.id]: {
          stack: prev.stack,
          history: nextHistory,
          resolved: true,
          axiomText: opt.axiom || opt.feedback || item.explanation || '',
          sources: opt.sources || item.sources || [],
        },
      };
      setBranches(nextBranches);
      notifyParent(picks, nextBranches);
      return;
    }

    const nextBranches = {
      ...branches,
      [item.id]: {
        stack: [...prev.stack, opt.next],
        history: nextHistory,
        resolved: false,
      },
    };
    setBranches(nextBranches);
    notifyParent(picks, nextBranches);
  };

  const resetBranch = (item) => {
    const nextBranches = { ...branches };
    delete nextBranches[item.id];
    setBranches(nextBranches);
    notifyParent(picks, nextBranches);
  };

  const verifiedCount = items.filter((it) =>
    it.reasoningTree ? Boolean(branches[it.id]?.resolved) : picks[it.id] === it.status
  ).length;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-700">
          <Scale className="h-3.5 w-3.5 text-teal-600" /> Fact vs. Disputed vs. Legend · Progressive Reasoning
        </p>
        <span className="text-[11px] font-semibold text-slate-600">
          {verifiedCount} / {items.length} verified
        </span>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          // Progressive 4-level axiom-branching reasoning mode
          if (item.reasoningTree) {
            const st = branches[item.id] || {
              stack: [item.reasoningTree],
              history: [],
              resolved: false,
            };
            const currentNode = st.stack[st.stack.length - 1];
            const depth = st.stack.length;

            return (
              <div key={item.id} className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-900">{item.claim}</p>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-800">
                    <GitBranch className="h-3 w-3" />
                    {st.resolved ? 'Axiom Reached' : `Level ${depth} / 4`}
                  </span>
                </div>

                {/* Inline claim sources */}
                <SourceLinks sources={item.sources} />

                {/* Disclosed reasoning trail */}
                {st.history.length > 0 && (
                  <div className="space-y-1.5 border-l-2 border-indigo-200 pl-3">
                    {st.history.map((h, i) => (
                      <div key={i} className="rounded-lg bg-slate-50 px-2.5 py-2 text-xs text-slate-700">
                        <p className="font-semibold text-slate-900">
                          Step {h.level}: {h.chosenLabel}
                        </p>
                        {h.feedback && <p className="mt-0.5 leading-relaxed">{h.feedback}</p>}
                        <SourceLinks sources={h.sources} />
                      </div>
                    ))}
                  </div>
                )}

                {st.resolved ? (
                  <div className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-950">
                    <div className="space-y-1">
                      <p className="flex items-center gap-1.5 font-bold text-emerald-800">
                        <Sparkles className="h-3.5 w-3.5" /> Core Evidence &amp; Axiom
                      </p>
                      <p className="leading-relaxed">{st.axiomText}</p>
                      <SourceLinks sources={st.sources} />
                    </div>
                    <button
                      type="button"
                      onClick={() => resetBranch(item)}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-100"
                    >
                      <RotateCcw className="h-3 w-3" /> Replay Path
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 rounded-xl border border-indigo-100 bg-indigo-50/40 p-3">
                    <p className="text-xs font-bold text-indigo-950">{currentNode.prompt}</p>
                    <div className="space-y-1.5">
                      {(currentNode.options || []).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleReasoningPick(item, currentNode, opt)}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          }

          // Classic 3-button fallback mode
          const picked = picks[item.id];
          const isCorrect = picked === item.status;
          return (
            <div key={item.id} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-sm font-medium text-slate-900">{item.claim}</p>
              <SourceLinks sources={item.sources} />
              <div className="flex flex-wrap gap-1.5">
                {BUCKETS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={picked === b.id}
                    onClick={() => handleClassicPick(item, b.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      picked === b.id ? b.active : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
              {picked && (
                <p className={`flex items-start gap-1.5 text-xs ${isCorrect ? 'text-emerald-800' : 'text-amber-800'}`}>
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>{isCorrect ? item.explanation : 'Not quite — check the historical confidence and try another label.'}</span>
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

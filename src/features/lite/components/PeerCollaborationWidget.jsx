import React, { useMemo, useState } from 'react';
import {
  Users,
  Sparkles,
  MessageSquareQuote,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Eye,
  RotateCcw,
} from 'lucide-react';
import {
  detectGibberishOrShort,
  detectThemes,
  selectContrastingPeers,
  checkSynthesisReferences,
} from '../utils/peerNlp.js';

/**
 * 3-Stage In-Browser NLP Peer Collaboration Widget (`Talk It Over`).
 * Runs 100% locally in the browser — zero network requests, zero right/wrong grading.
 */
export default function PeerCollaborationWidget({ activity, savedValue, onComplete }) {
  const themeClusters = useMemo(
    () => (Array.isArray(activity?.themeClusters) ? activity.themeClusters : []),
    [activity]
  );
  const peerResponses = useMemo(
    () => (Array.isArray(activity?.peerResponses) ? activity.peerResponses : []),
    [activity]
  );
  const minInitialChars = activity?.minInitialChars || 40;
  const minSynthesisChars = activity?.minSynthesisChars || 50;

  // Restore saved synthesis if learner already completed this step
  const alreadyDone = Boolean(savedValue && String(savedValue).trim().length >= 5);

  const [stage, setStage] = useState(alreadyDone ? 3 : 1);
  const [draft, setDraft] = useState('');
  const [stage1Feedback, setStage1Feedback] = useState(null);
  const [stage1Themes, setStage1Themes] = useState(null);
  const [contrastingPeers, setContrastingPeers] = useState(() =>
    alreadyDone ? peerResponses.slice(0, 2) : []
  );
  const [showAllPeers, setShowAllPeers] = useState(false);

  const [synthesis, setSynthesis] = useState(alreadyDone ? String(savedValue) : '');
  const [stage3Feedback, setStage3Feedback] = useState(null);
  const [completed, setCompleted] = useState(alreadyDone);
  const [checkedRubric, setCheckedRubric] = useState({});

  const labelForTheme = (id) =>
    themeClusters.find((c) => c.id === id)?.label || id;

  const handleStage1Submit = () => {
    const quality = detectGibberishOrShort(draft, minInitialChars);
    if (!quality.ok) {
      setStage1Feedback({ ok: false, message: quality.message });
      return;
    }
    const themes = detectThemes(draft, themeClusters);
    const picked = selectContrastingPeers(themes.coveredIds, peerResponses, 2);
    setStage1Themes(themes);
    setContrastingPeers(picked);
    setStage1Feedback({
      ok: true,
      message:
        themes.coveredLabels.length > 0
          ? `Nice framing! Your response touches on: ${themes.coveredLabels.join(', ')}. Now compare it with two contrasting peer perspectives.`
          : 'Great start! Now compare your take with two peer perspectives that highlight different angles.',
    });
    setStage(2);
  };

  const handleStage3Submit = () => {
    const check = checkSynthesisReferences(
      synthesis,
      contrastingPeers.length > 0 ? contrastingPeers : peerResponses.slice(0, 2),
      themeClusters,
      minSynthesisChars
    );
    if (!check.ok) {
      setStage3Feedback(check);
      return;
    }
    setStage3Feedback({
      ok: true,
      message: 'Strong synthesis! You engaged with another perspective and deepened your response.',
      referencedPeers: check.referencedPeers,
      referencedThemes: check.referencedThemes,
    });
    setCompleted(true);
    if (onComplete) {
      onComplete(synthesis.trim());
    }
  };

  const displayedPeers = showAllPeers ? peerResponses : contrastingPeers;

  return (
    <div className="mt-4 space-y-4 rounded-2xl border border-sky-200 bg-sky-50/50 p-4" data-testid="peer-collab-widget">
      {/* Stage stepper header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/70 pb-3">
        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-sky-900">
          <Users className="h-3.5 w-3.5" /> Talk It Over · 3-Stage Reflection
        </p>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold">
          {[
            { num: 1, label: 'Your Take' },
            { num: 2, label: 'Peer Views' },
            { num: 3, label: 'Rise Above' },
          ].map((s) => {
            const active = stage === s.num;
            const done = stage > s.num || (s.num === 3 && completed);
            return (
              <button
                key={s.num}
                type="button"
                disabled={s.num > 1 && stage < s.num && !completed}
                onClick={() => {
                  if (s.num === 1 || stage >= s.num || completed) setStage(s.num);
                }}
                className={`rounded-full px-2.5 py-0.5 transition ${
                  active
                    ? 'bg-sky-700 text-white shadow-sm'
                    : done
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-white/70 text-slate-500'
                }`}
              >
                {s.num}. {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Rubric self-check chips */}
      {Array.isArray(activity?.rubric) && activity.rubric.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {activity.rubric.map((r, i) => {
            const isChecked = Boolean(checkedRubric[i]);
            return (
              <button
                key={i}
                type="button"
                onClick={() => setCheckedRubric((prev) => ({ ...prev, [i]: !prev[i] }))}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition ${
                  isChecked
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'border-sky-200 bg-white text-sky-900 hover:bg-sky-100/60'
                }`}
              >
                <CheckCircle2 className={`h-3 w-3 ${isChecked ? 'text-emerald-600' : 'text-sky-400'}`} />
                {r}
              </button>
            );
          })}
        </div>
      )}

      {/* STAGE 1: Open Initial Response */}
      {stage === 1 && (
        <div className="space-y-2.5" data-testid="peer-stage-1">
          <p className="text-xs font-semibold text-sky-950">
            Stage 1 — Share your initial stance in your own words. There is no right or wrong answer here.
          </p>
          <textarea
            rows={3}
            aria-label={activity?.title || 'Initial peer reflection'}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              if (stage1Feedback && !stage1Feedback.ok) setStage1Feedback(null);
            }}
            placeholder={activity?.placeholder || 'Explain your perspective in a sentence or two...'}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-slate-500">
              {draft.trim().length} / {minInitialChars} min chars · checked locally in your browser
            </span>
            <button
              type="button"
              onClick={handleStage1Submit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-sky-800"
            >
              Compare with Peers <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {stage1Feedback && !stage1Feedback.ok && (
            <p className="flex items-start gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              {stage1Feedback.message}
            </p>
          )}
        </div>
      )}

      {/* STAGE 2: Contrasting Peer Perspectives */}
      {stage === 2 && (
        <div className="space-y-3" data-testid="peer-stage-2">
          {stage1Themes?.coveredLabels?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="font-semibold text-sky-900">Themes we spotted in your take:</span>
              {stage1Themes.coveredLabels.map((lbl) => (
                <span key={lbl} className="rounded-full bg-teal-100 px-2 py-0.5 font-semibold text-teal-900">
                  {lbl}
                </span>
              ))}
            </div>
          )}

          <p className="text-xs font-semibold text-sky-950">
            Stage 2 — Here are {showAllPeers ? 'all hypothetical' : 'two contrasting'} student perspectives to consider alongside yours:
          </p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {displayedPeers.map((peer) => (
              <div
                key={peer.id}
                className="flex flex-col gap-2 rounded-xl border border-sky-200 bg-white p-3 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                    <MessageSquareQuote className="h-3.5 w-3.5 text-sky-600" />
                    {peer.name}
                  </span>
                  {peer.role && (
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      {peer.role}
                    </span>
                  )}
                </div>
                <p className="text-xs leading-relaxed text-slate-700">&ldquo;{peer.text}&rdquo;</p>
                {Array.isArray(peer.themes) && peer.themes.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-1 pt-1">
                    {peer.themes.map((tId) => (
                      <span
                        key={tId}
                        className="rounded-md bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-800"
                      >
                        {labelForTheme(tId)}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              {peerResponses.length > contrastingPeers.length && (
                <button
                  type="button"
                  onClick={() => setShowAllPeers((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-sky-900 hover:bg-sky-100/60"
                >
                  <Eye className="h-3 w-3" />
                  {showAllPeers ? 'Show top 2 contrasting' : `View all ${peerResponses.length} perspectives`}
                </button>
              )}
              <button
                type="button"
                onClick={() => setStage(1)}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-white"
              >
                <RotateCcw className="h-3 w-3" /> Edit take
              </button>
            </div>
            <button
              type="button"
              onClick={() => setStage(3)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-sky-800"
            >
              Write Rise-Above <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: Rise-Above Synthesis */}
      {stage === 3 && (
        <div className="space-y-2.5" data-testid="peer-stage-3">
          <p className="text-xs font-semibold text-sky-950">
            Stage 3 — Revise or build on your original take by explicitly referencing one of the peer views you read (by name or idea).
          </p>
          {draft && (
            <div className="rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-[11px] text-slate-600">
              <span className="font-bold uppercase tracking-wide text-slate-500">Your Stage 1 take: </span>
              {draft}
            </div>
          )}
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            <span className="font-semibold text-sky-900">Peers to weave in:</span>
            {(contrastingPeers.length > 0 ? contrastingPeers : peerResponses.slice(0, 2)).map((p) => (
              <span key={p.id} className="rounded-full bg-white px-2 py-0.5 font-semibold text-sky-800 shadow-sm">
                {p.name}
              </span>
            ))}
          </div>
          <textarea
            rows={3}
            aria-label={activity?.title || 'Rise-above peer synthesis'}
            value={synthesis}
            onChange={(e) => {
              setSynthesis(e.target.value);
              if (stage3Feedback && !stage3Feedback.ok) setStage3Feedback(null);
            }}
            placeholder="E.g., Reading Priya's point about..., I'd refine my view to..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-slate-500">
              {synthesis.trim().length} / {minSynthesisChars} min chars · no right/wrong grade
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStage(2)}
                className="rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-white"
              >
                Back to Peers
              </button>
              <button
                type="button"
                onClick={handleStage3Submit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-800"
              >
                <Sparkles className="h-3.5 w-3.5" /> {completed ? 'Update Reflection' : 'Submit Reflection'}
              </button>
            </div>
          </div>

          {stage3Feedback && !stage3Feedback.ok && (
            <p className="flex items-start gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
              {stage3Feedback.message}
            </p>
          )}
          {completed && (
            <p className="flex items-start gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
              {stage3Feedback?.message || 'Reflection complete — you can now continue to the next step.'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

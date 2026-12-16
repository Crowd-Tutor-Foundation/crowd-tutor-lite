import { useState } from 'react';
import { Check, Lock, X, ArrowUp, Compass } from 'lucide-react';
import { t } from '../i18n/index.js';

/**
 * Colorblind-safe SVG difficulty markers:
 *   - easy   -> solid emerald Circle
 *   - medium -> solid teal Diamond
 *   - hard   -> solid amber Star
 *   - retry  -> hollow amber Circle with ×
 *   - locked -> subtle padlock
 *   - open   -> hollow slate Circle
 */
function DifficultyDot({ state, difficulty = 'medium', size = 16 }) {
  if (state === 'locked') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-slate-100 text-slate-400"
      >
        <Lock className="h-2.5 w-2.5" />
      </span>
    );
  }
  if (state === 'retry') {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-amber-500 bg-amber-50 text-amber-700"
      >
        <X className="h-2.5 w-2.5" />
      </span>
    );
  }
  if (state === 'open') {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="5.5" fill="none" stroke="#94a3b8" strokeWidth="1.8" />
      </svg>
    );
  }
  // Completed: distinct shape per difficulty (colorblind-safe!)
  if (difficulty === 'easy') {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6" fill="#059669" />
      </svg>
    );
  }
  if (difficulty === 'hard') {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
        <polygon
          points="8,1.5 10,6 15,6.5 11.2,9.7 12.4,14.5 8,11.9 3.6,14.5 4.8,9.7 1,6.5 6,6"
          fill="#d97706"
        />
      </svg>
    );
  }
  // medium -> Diamond
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <polygon points="8,1.5 14.5,8 8,14.5 1.5,8" fill="#0d9488" />
    </svg>
  );
}

function StatusBadge({ status }) {
  if (status === 'complete') {
    return (
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
        <Check className="h-3 w-3" />
      </span>
    );
  }
  if (status === 'locked') {
    return (
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-slate-500">
        <Lock className="h-3 w-3" />
      </span>
    );
  }
  if (status === 'current') {
    return (
      <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-50" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-teal-600" />
      </span>
    );
  }
  return (
    <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 bg-white" />
  );
}

export default function MissionMapSheet({
  graph,
  locale = 'en-CA',
  onClose,
  onSelectConcept,
  onSelectActivity,
}) {
  const [tab, setTab] = useState('mission'); // 'mission' | 'concept'

  if (!graph) return null;
  const { missionSummary, conceptRowsBottomUp, selectedConcept } = graph;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mission progress map"
      className="fixed inset-x-0 bottom-[60px] z-50 flex max-h-[78vh] flex-col rounded-t-2xl border border-slate-200 bg-white shadow-2xl lg:inset-auto lg:left-1/2 lg:top-1/2 lg:w-full lg:max-w-xl lg:-translate-x-1/2 lg:-translate-y-1/2 lg:rounded-2xl"
    >
      {/* Header + Overall Completion Bar */}
      <div className="border-b border-slate-100 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-teal-700" />
            <h3 className="text-sm font-bold text-slate-900">Mission Map</h3>
          </div>
          <button
            type="button"
            aria-label="Close mission map"
            onClick={onClose}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-semibold text-slate-600">
            <span>
              {missionSummary.completedActivities} / {missionSummary.totalActivities} items complete
            </span>
            <span>
              {missionSummary.completedConcepts} / {missionSummary.totalConcepts} concepts ({missionSummary.pct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-teal-600 transition-all duration-300"
              style={{ width: `${missionSummary.pct}%` }}
            />
          </div>
          <p className="text-[10px] font-medium text-slate-500">
            Target: Medium ◆ ({missionSummary.diamondOrHigherCount || 0}/{missionSummary.totalActivities} at ◆ or ★)
            {missionSummary.starCount > 0 ? ` · ${missionSummary.starCount} ★ Capstone` : ''}
          </p>
        </div>

        {/* 2-View Toggle */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            aria-pressed={tab === 'mission'}
            onClick={() => setTab('mission')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              tab === 'mission' ? 'bg-white text-teal-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Mission Graph
          </button>
          <button
            type="button"
            aria-pressed={tab === 'concept'}
            onClick={() => setTab('concept')}
            className={`rounded-lg py-1.5 text-xs font-semibold transition ${
              tab === 'concept' ? 'bg-white text-teal-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            This Concept
          </button>
        </div>
      </div>

      {/* Scrollable Graph Canvas */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {tab === 'mission' && (
          <div className="space-y-2">
            <p className="flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              <ArrowUp className="h-3 w-3" /> Climb upward as you complete each concept
            </p>
            <div className="flex flex-col items-center gap-2">
              {conceptRowsBottomUp.map((row, rowIdx) => (
                <div key={row.level} className="w-full space-y-2">
                  <div className="flex flex-wrap justify-center gap-2">
                    {row.nodes.map((node) => {
                      const canClick = node.unlocked && Boolean(node.firstActivityId);
                      return (
                        <button
                          key={node.id}
                          type="button"
                          disabled={!canClick}
                          aria-disabled={!canClick}
                          aria-label={`${node.title}, ${node.status}, ${node.doneModes} of ${node.totalModesWithActs} modes complete${node.lockedReason ? `. ${node.lockedReason}` : ''}`}
                          onClick={() => {
                            if (!canClick) return;
                            onSelectConcept?.(node.id);
                            onClose?.();
                          }}
                          className={`w-full max-w-sm rounded-xl border p-3 text-left transition ${
                            node.status === 'complete'
                              ? 'border-emerald-400 bg-emerald-50/70'
                              : node.status === 'current'
                                ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-200'
                                : node.status === 'locked'
                                  ? 'cursor-not-allowed border-dashed border-slate-200 bg-slate-50 opacity-70'
                                  : 'border-slate-200 bg-white hover:border-teal-400'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <StatusBadge status={node.status} />
                              <span className="truncate text-xs font-bold text-slate-900">
                                {node.title}
                              </span>
                            </div>
                            <span className="shrink-0 text-[10px] font-semibold text-slate-500">
                              {node.doneModes}/{node.totalModesWithActs}
                            </span>
                          </div>
                          {/* 6-segment MMMAAP mode progress bar */}
                          <div className="mt-2 grid grid-cols-6 gap-1">
                            {node.modes.map((m) => (
                              <span
                                key={m.phase}
                                title={`${t(`phase.${m.phase}`, locale)}: ${m.satisfiedCount}/${m.total}`}
                                className={`h-1.5 rounded-full ${
                                  m.total === 0
                                    ? 'bg-slate-100'
                                    : m.complete
                                      ? 'bg-emerald-500'
                                      : m.satisfiedCount > 0
                                        ? 'bg-teal-400'
                                        : 'bg-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                          {node.status === 'locked' && node.lockedReason && (
                            <p className="mt-1.5 text-[10px] font-medium text-slate-500">
                              {node.lockedReason}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  {rowIdx < conceptRowsBottomUp.length - 1 && (
                    <div className="flex justify-center text-slate-300" aria-hidden="true">
                      <ArrowUp className="h-4 w-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'concept' && selectedConcept && (
          <div className="space-y-3">
            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                Active Concept
              </p>
              <p className="mt-0.5 text-sm font-bold text-teal-950">{selectedConcept.title}</p>
              <p className="text-[11px] text-teal-800">
                {selectedConcept.doneModes} / {selectedConcept.totalModesWithActs} modes complete
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {selectedConcept.modes.map((m) => {
                if (m.status === 'empty') return null;
                const canClick = m.unlocked && Boolean(m.firstActivityId);
                return (
                  <div
                    key={m.phase}
                    className={`rounded-xl border p-3 space-y-2 ${
                      m.status === 'complete'
                        ? 'border-emerald-300 bg-emerald-50/60'
                        : m.status === 'current'
                          ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-200'
                          : m.status === 'locked'
                            ? 'border-dashed border-slate-200 bg-slate-50 opacity-75'
                            : 'border-slate-200 bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      disabled={!canClick}
                      onClick={() => {
                        if (!canClick) return;
                        onSelectActivity?.(m.firstActivityId);
                        onClose?.();
                      }}
                      className="flex w-full items-center justify-between gap-2 text-left disabled:cursor-not-allowed"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <StatusBadge status={m.status} />
                        <span className="truncate text-xs font-bold text-slate-900">
                          {t(`phase.${m.phase}`, locale)}
                        </span>
                      </div>
                      <span className="shrink-0 text-[10px] font-semibold text-slate-500">
                        {m.satisfiedCount}/{m.total}
                      </span>
                    </button>

                    {/* Question / Item Dots */}
                    <div className="flex flex-wrap items-center gap-1.5 pl-7">
                      {m.dots.map((dot) => (
                        <button
                          key={dot.id}
                          type="button"
                          disabled={!dot.unlocked}
                          aria-label={`${dot.title} (${dot.state}${dot.state === 'complete' ? `, ${dot.difficulty}` : ''})`}
                          title={`${dot.title}${dot.state === 'complete' ? ` · ${dot.difficulty}` : ''}`}
                          onClick={() => {
                            if (!dot.unlocked) return;
                            onSelectActivity?.(dot.id);
                            onClose?.();
                          }}
                          className="rounded-full p-0.5 transition hover:scale-110 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                          <DifficultyDot state={dot.state} difficulty={dot.difficulty} />
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Colorblind-Safe Shape Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-slate-100 bg-slate-50 px-3 py-2 text-[10px] font-semibold text-slate-600 rounded-b-2xl">
        <span className="inline-flex items-center gap-1">
          <DifficultyDot state="complete" difficulty="easy" size={12} /> Easy
        </span>
        <span className="inline-flex items-center gap-1">
          <DifficultyDot state="complete" difficulty="medium" size={12} /> Medium
        </span>
        <span className="inline-flex items-center gap-1">
          <DifficultyDot state="complete" difficulty="hard" size={12} /> Hard
        </span>
        <span className="inline-flex items-center gap-1">
          <DifficultyDot state="retry" size={12} /> Retry
        </span>
        <span className="inline-flex items-center gap-1">
          <DifficultyDot state="locked" size={12} /> Locked
        </span>
      </div>
    </div>
  );
}

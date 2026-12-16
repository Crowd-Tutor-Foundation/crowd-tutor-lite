import { MMMAAP_PHASES } from '../schema/mmmaapPackage.js';

/**
 * Pure, testable progress & dependency graph selector for Crowd Tutor Lite.
 *
 * Computes:
 *   - Bottom-up concept dependency layers (Tier 1 foundations at bottom -> capstone at top)
 *   - Hard-lock status for concepts (requires all prerequisite concepts complete)
 *   - Hard-lock status for modes within a concept (sequential M1->M2->M3->A1->A2->P1)
 *   - Per-mode item/question completion dots tagged with difficulty ('easy'|'medium'|'hard')
 */

export function computeConceptTiersBottomUp(concepts = []) {
  const byId = new Map(concepts.map((c) => [c.id, c]));
  const depthMemo = new Map();

  const getDepth = (id, visiting = new Set()) => {
    if (depthMemo.has(id)) return depthMemo.get(id);
    if (visiting.has(id)) return 0; // cycle guard
    const node = byId.get(id);
    const prereqs = Array.isArray(node?.prerequisites)
      ? node.prerequisites.filter((pid) => byId.has(pid))
      : [];
    if (prereqs.length === 0) {
      depthMemo.set(id, 0);
      return 0;
    }
    visiting.add(id);
    const depth = 1 + Math.max(...prereqs.map((pid) => getDepth(pid, visiting)));
    visiting.delete(id);
    depthMemo.set(id, depth);
    return depth;
  };

  concepts.forEach((c) => getDepth(c.id));

  // If no explicit prerequisites exist, treat sequential order as gentle bottom-up ladder tiers
  const hasExplicitEdges = concepts.some((c) =>
    Array.isArray(c.prerequisites) && c.prerequisites.some((pid) => byId.has(pid))
  );

  const tierMap = new Map();
  concepts.forEach((c, idx) => {
    const level = hasExplicitEdges ? (depthMemo.get(c.id) || 0) : idx;
    if (!tierMap.has(level)) tierMap.set(level, []);
    tierMap.get(level).push(c);
  });

  // Sort HIGHEST level FIRST so rendering top-to-bottom visually climbs BOTTOM-UP
  const levelsDesc = [...tierMap.keys()].sort((a, b) => b - a);
  return {
    levelsDesc: levelsDesc.map((level) => ({ level, concepts: tierMap.get(level) })),
    hasExplicitEdges,
  };
}

const DIFF_RANK = { easy: 1, medium: 2, hard: 3 };

/**
 * Upgrade a stored difficulty only when the new difficulty is higher (easy < medium < hard).
 */
export function upgradeDifficulty(prev, next) {
  if (!next || !DIFF_RANK[next]) return prev || 'medium';
  if (!prev || !DIFF_RANK[prev]) return next;
  return DIFF_RANK[next] >= DIFF_RANK[prev] ? next : prev;
}

/**
 * Build the complete Mission Map graph state.
 */
export function buildProgressGraph({
  concepts = [],
  activities = [],
  currentActivity = null,
  isActivitySatisfied = () => false,
  responses = {},
  difficulty = 'medium',
  completedDifficulties = {},
}) {
  const byConcept = new Map();
  concepts.forEach((c) => byConcept.set(c.id, []));
  activities.forEach((act) => {
    if (!byConcept.has(act.conceptId)) byConcept.set(act.conceptId, []);
    byConcept.get(act.conceptId).push(act);
  });

  const conceptDoneMap = new Map();
  const conceptModeSummary = new Map();

  concepts.forEach((c) => {
    const acts = byConcept.get(c.id) || [];
    const doneActs = acts.filter((a) => isActivitySatisfied(a));
    const allDone = acts.length > 0 && doneActs.length === acts.length;
    conceptDoneMap.set(c.id, allDone);

    const modes = MMMAAP_PHASES.map((phase) => {
      const modeActs = acts.filter((a) => a.phase === phase);
      const satisfiedCount = modeActs.filter((a) => isActivitySatisfied(a)).length;
      const attemptedCount = modeActs.filter((a) => Boolean(responses[a.id])).length;
      const complete = modeActs.length > 0 && satisfiedCount === modeActs.length;
      return { phase, total: modeActs.length, satisfiedCount, attemptedCount, complete, activities: modeActs };
    });

    conceptModeSummary.set(c.id, modes);
  });

  const { levelsDesc, hasExplicitEdges } = computeConceptTiersBottomUp(concepts);

  // Determine hard-lock status for each concept
  const conceptNodes = concepts.map((c, idx) => {
    const acts = byConcept.get(c.id) || [];
    const completed = conceptDoneMap.get(c.id) || false;
    const isCurrent = currentActivity?.conceptId === c.id;
    const modes = conceptModeSummary.get(c.id) || [];
    const doneModes = modes.filter((m) => m.complete).length;
    const totalModesWithActs = modes.filter((m) => m.total > 0).length;

    let unlocked = true;
    let lockedReason = '';

    const explicitPrereqs = Array.isArray(c.prerequisites)
      ? c.prerequisites.filter((pid) => conceptDoneMap.has(pid))
      : [];

    if (explicitPrereqs.length > 0) {
      const missing = explicitPrereqs.filter((pid) => !conceptDoneMap.get(pid));
      if (missing.length > 0) {
        unlocked = false;
        const names = missing
          .map((id) => concepts.find((x) => x.id === id)?.title || id)
          .join(', ');
        lockedReason = `Complete ${names} first`;
      }
    } else if (!hasExplicitEdges && idx > 0) {
      const prevConcept = concepts[idx - 1];
      if (!conceptDoneMap.get(prevConcept.id)) {
        unlocked = false;
        lockedReason = `Complete ${prevConcept.title} first`;
      }
    }

    // Current concept is always treated as unlocked for viewing
    if (isCurrent) unlocked = true;

    const status = completed
      ? 'complete'
      : isCurrent
        ? 'current'
        : unlocked
          ? doneModes > 0 || acts.some((a) => isActivitySatisfied(a))
            ? 'in_progress'
            : 'unlocked'
          : 'locked';

    return {
      id: c.id,
      title: c.title,
      status,
      unlocked,
      lockedReason,
      completed,
      isCurrent,
      doneModes,
      totalModesWithActs,
      modes,
      firstActivityId: acts[0]?.id || null,
    };
  });

  const nodeById = new Map(conceptNodes.map((n) => [n.id, n]));
  const conceptRowsBottomUp = levelsDesc.map(({ level, concepts: row }) => ({
    level,
    nodes: row.map((c) => nodeById.get(c.id)),
  }));

  // Single-concept drill-down tree (6 modes in M1->M2->M3->A1->A2->P1 order)
  const selectedConceptId = currentActivity?.conceptId || concepts[0]?.id || null;
  const selectedNode = nodeById.get(selectedConceptId) || null;
  let priorModesComplete = true;

  const selectedModeNodes = (selectedNode?.modes || []).map((m) => {
    const isCurrentMode = currentActivity?.phase === m.phase;
    const hasActivities = m.total > 0;
    const unlocked = hasActivities && (priorModesComplete || isCurrentMode || m.complete || m.satisfiedCount > 0);
    const status = !hasActivities
      ? 'empty'
      : m.complete
        ? 'complete'
        : isCurrentMode
          ? 'current'
          : unlocked
            ? m.attemptedCount > 0 || m.satisfiedCount > 0
              ? 'in_progress'
              : 'unlocked'
            : 'locked';

    const dots = m.activities.map((act, idx) => {
      const done = isActivitySatisfied(act);
      const attempted = Boolean(responses[act.id]);
      const earnedDiff = completedDifficulties[act.id] || act.completedDifficulty || difficulty || 'medium';
      return {
        id: act.id,
        label: `Item ${idx + 1}`,
        title: act.title || `Item ${idx + 1}`,
        state: done ? 'complete' : attempted ? 'retry' : unlocked ? 'open' : 'locked',
        difficulty: earnedDiff,
        unlocked,
      };
    });

    // Hard-lock gate: next mode requires all activities in this mode complete (if any exist)
    if (hasActivities && !m.complete) {
      priorModesComplete = false;
    }

    return {
      phase: m.phase,
      status,
      unlocked,
      complete: m.complete,
      satisfiedCount: m.satisfiedCount,
      total: m.total,
      firstActivityId: m.activities[0]?.id || null,
      dots,
    };
  });

  const totalActivities = activities.length;
  const satisfiedActs = activities.filter((a) => isActivitySatisfied(a));
  const completedActivities = satisfiedActs.length;
  const completedConcepts = conceptNodes.filter((n) => n.completed).length;
  const diamondOrHigherCount = satisfiedActs.filter((a) => {
    const d = completedDifficulties[a.id] || a.completedDifficulty || 'medium';
    return d === 'medium' || d === 'hard';
  }).length;
  const starCount = satisfiedActs.filter((a) => {
    const d = completedDifficulties[a.id] || a.completedDifficulty;
    return d === 'hard';
  }).length;

  return {
    missionSummary: {
      totalActivities,
      completedActivities,
      totalConcepts: concepts.length,
      completedConcepts,
      diamondOrHigherCount,
      starCount,
      pct: totalActivities > 0 ? Math.round((completedActivities / totalActivities) * 100) : 0,
    },
    conceptRowsBottomUp,
    conceptNodes,
    selectedConcept: selectedNode
      ? {
          id: selectedNode.id,
          title: selectedNode.title,
          doneModes: selectedNode.doneModes,
          totalModesWithActs: selectedNode.totalModesWithActs,
          modes: selectedModeNodes,
        }
      : null,
  };
}

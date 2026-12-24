/**
 * Automated Module Depth, Concept Hierarchy & MMMAAP Mode-Difficulty Frequency Audit.
 *
 * Inspects any MMMAAP package and reports:
 *   - core vs. micro (`nodeKind: 'micro'`) concept counts
 *   - valid JIT micro-concept attachment count (`jitMicroIds[]`)
 *   - per-core-concept coverage across all 6 MMMAAP modes
 *   - per-(concept, mode, difficulty) question frequency counts
 *   - count of activities with grounded inline sources (`sources[]` or item-level `sources[]`)
 */

export const ALL_MMMAAP_MODES = [
  'meaningful',
  'motivational',
  'multisensory',
  'active',
  'applied',
  'peer',
];

export function auditModuleDepth(pkg) {
  const concepts = Array.isArray(pkg?.concepts) ? pkg.concepts : [];
  const activities = Array.isArray(pkg?.activities) ? pkg.activities : [];

  const coreConcepts = concepts.filter((c) => c.nodeKind !== 'micro' && c.role !== 'foundation');
  const microConcepts = concepts.filter((c) => c.nodeKind === 'micro');
  const microIds = new Set(microConcepts.map((c) => c.id));

  const jitAttachments = [];
  for (const act of activities) {
    for (const mid of act.jitMicroIds || []) {
      jitAttachments.push({ activityId: act.id, microId: mid, validMicro: microIds.has(mid) });
    }
  }

  const perCoreCoverage = coreConcepts.map((c) => {
    const acts = activities.filter((a) => a.conceptId === c.id);
    const modesCovered = new Set(acts.map((a) => a.phase).filter(Boolean));
    const missingModes = ALL_MMMAAP_MODES.filter((m) => !modesCovered.has(m));
    const modeDifficultyCounts = {};

    for (const act of acts) {
      const m = act.phase || 'unknown';
      if (!modeDifficultyCounts[m]) {
        modeDifficultyCounts[m] = { base: 0, easy: 0, medium: 0, hard: 0 };
      }
      modeDifficultyCounts[m].base += 1;
      if (act.byDifficulty && typeof act.byDifficulty === 'object') {
        for (const d of ['easy', 'medium', 'hard']) {
          const slot = act.byDifficulty[d];
          if (Array.isArray(slot)) modeDifficultyCounts[m][d] += slot.length;
          else if (slot && typeof slot === 'object') modeDifficultyCounts[m][d] += 1;
        }
      }
    }

    return {
      conceptId: c.id,
      title: c.title,
      activityCount: acts.length,
      modesCovered: Array.from(modesCovered),
      missingModes,
      modeDifficultyCounts,
    };
  });

  const sourcedActivitiesCount = activities.filter(
    (a) =>
      (Array.isArray(a.sources) && a.sources.length > 0) ||
      (Array.isArray(a.items) && a.items.some((it) => Array.isArray(it.sources) && it.sources.length > 0))
  ).length;

  return {
    totalConcepts: concepts.length,
    coreCount: coreConcepts.length,
    microCount: microConcepts.length,
    jitAttachmentCount: jitAttachments.length,
    invalidJitCount: jitAttachments.filter((j) => !j.validMicro).length,
    totalActivities: activities.length,
    sourcedActivitiesCount,
    perCoreCoverage,
    conceptsMissingModes: perCoreCoverage
      .filter((c) => c.missingModes.length > 0)
      .map((c) => ({ conceptId: c.conceptId, missingModes: c.missingModes })),
  };
}

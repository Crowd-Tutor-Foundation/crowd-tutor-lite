import { describe, it, expect } from 'vitest';
import { buildProgressGraph, computeConceptTiersBottomUp, upgradeDifficulty } from './progressGraph.js';

describe('progressGraph (bottom-up DAG + hard-lock mode tree)', () => {
  const concepts = [
    { id: 'c1', title: 'Foundations' },
    { id: 'c2', title: 'Core Application', prerequisites: ['c1'] },
    { id: 'c3', title: 'Capstone', prerequisites: ['c2'] },
  ];

  const activities = [
    { id: 'a1', conceptId: 'c1', phase: 'meaningful', title: 'Intro' },
    { id: 'a2', conceptId: 'c1', phase: 'motivational', title: 'Hook' },
    { id: 'a3', conceptId: 'c2', phase: 'meaningful', title: 'C2 Intro' },
    { id: 'a4', conceptId: 'c3', phase: 'applied', title: 'C3 Applied' },
  ];

  it('orders dependency rows bottom-up (capstone first in render array, foundations at bottom)', () => {
    const { levelsDesc } = computeConceptTiersBottomUp(concepts);
    expect(levelsDesc.map((r) => r.level)).toEqual([2, 1, 0]);
    expect(levelsDesc[0].concepts[0].id).toBe('c3');
    expect(levelsDesc[2].concepts[0].id).toBe('c1');
  });

  it('hard-locks downstream concepts until prerequisites are complete', () => {
    const doneSet = new Set(['a1']); // c1 NOT finished yet
    const graph = buildProgressGraph({
      concepts,
      activities,
      currentActivity: activities[0],
      isActivitySatisfied: (a) => doneSet.has(a.id),
      responses: {},
      difficulty: 'medium',
    });

    const byId = new Map(graph.conceptNodes.map((n) => [n.id, n]));
    expect(byId.get('c1').unlocked).toBe(true);
    expect(byId.get('c2').unlocked).toBe(false);
    expect(byId.get('c2').status).toBe('locked');
    expect(byId.get('c3').unlocked).toBe(false);
  });

  it('unlocks next concept and next mode once prerequisite items are satisfied', () => {
    const doneSet = new Set(['a1', 'a2']); // c1 finished!
    const graph = buildProgressGraph({
      concepts,
      activities,
      currentActivity: activities[0],
      isActivitySatisfied: (a) => doneSet.has(a.id),
      responses: {},
      difficulty: 'hard',
    });

    const byId = new Map(graph.conceptNodes.map((n) => [n.id, n]));
    expect(byId.get('c1').completed).toBe(true);
    expect(byId.get('c2').unlocked).toBe(true);
    expect(byId.get('c3').unlocked).toBe(false);

    const m1 = graph.selectedConcept.modes.find((m) => m.phase === 'meaningful');
    const m2 = graph.selectedConcept.modes.find((m) => m.phase === 'motivational');
    expect(m1.complete).toBe(true);
    expect(m1.dots[0].difficulty).toBe('hard');
    expect(m2.complete).toBe(true);
  });

  it('tracks monotonic difficulty upgrades and counts Diamond (Medium+) and Star (Hard) badges', () => {
    expect(upgradeDifficulty('easy', 'medium')).toBe('medium');
    expect(upgradeDifficulty('hard', 'easy')).toBe('hard');
    expect(upgradeDifficulty(undefined, 'easy')).toBe('easy');

    const doneSet = new Set(['a1', 'a2', 'a3']);
    const graph = buildProgressGraph({
      concepts,
      activities,
      currentActivity: activities[0],
      isActivitySatisfied: (a) => doneSet.has(a.id),
      responses: {},
      completedDifficulties: { a1: 'easy', a2: 'medium', a3: 'hard' },
    });

    expect(graph.missionSummary.completedActivities).toBe(3);
    expect(graph.missionSummary.diamondOrHigherCount).toBe(2);
    expect(graph.missionSummary.starCount).toBe(1);
    const m1 = graph.selectedConcept.modes.find((m) => m.phase === 'meaningful');
    expect(m1.dots[0].difficulty).toBe('easy');
  });
});

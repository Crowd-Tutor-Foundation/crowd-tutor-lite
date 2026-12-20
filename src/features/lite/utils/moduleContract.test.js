import { describe, it, expect } from 'vitest';
import { DEMO_REGISTRY } from '../data/demoRegistry.js';
import { validateMmmaapPackage } from '../schema/mmmaapPackage.js';

describe('Scalable Module Release Contract (all DEMO_REGISTRY packages)', () => {
  const entries = Object.entries(DEMO_REGISTRY);

  it.each(entries)('%s passes schema validation and link integrity checks', (slug, entry) => {
    const pkg = entry.pkg;
    const validation = validateMmmaapPackage(pkg);
    expect(validation.valid, `${slug}: ${validation.errors.join('; ')}`).toBe(true);

    const concepts = Array.isArray(pkg.concepts) ? pkg.concepts : [];
    const conceptIds = new Set(concepts.map((c) => c.id));
    const activities = Array.isArray(pkg.activities) ? pkg.activities : [];
    const remedial = Array.isArray(pkg.remedialActivities) ? pkg.remedialActivities : [];
    const allById = new Map([...activities, ...remedial].map((a) => [a.id, a]));

    // 1. All prerequisites and targetConceptId references resolve
    for (const c of concepts) {
      for (const pid of c.prerequisites || []) {
        expect(conceptIds.has(pid), `${slug}: dangling prerequisite ${pid} on ${c.id}`).toBe(true);
      }
    }

    // 2. Every choice/quiz has complete feedbackByOptionId and valid remedialByOptionId
    for (const act of [...activities, ...remedial]) {
      if (act.targetConceptId) {
        expect(conceptIds.has(act.targetConceptId), `${slug}: dangling targetConceptId ${act.targetConceptId}`).toBe(true);
      }
      if (act.type === 'choice' || act.type === 'quiz') {
        expect(Array.isArray(act.options) && act.options.length > 0, `${slug}: ${act.id} missing options`).toBe(true);
        if (act.correctOptionId) {
          const optIds = new Set(act.options.map((o) => o.id));
          expect(optIds.has(act.correctOptionId), `${slug}: ${act.id} invalid correctOptionId`).toBe(true);
          for (const opt of act.options) {
            const fb = act.feedbackByOptionId?.[opt.id];
            expect(Boolean(fb && String(fb).trim().length > 5), `${slug}: ${act.id} missing feedback for option ${opt.id}`).toBe(true);
          }
        }
        for (const [optId, remId] of Object.entries(act.remedialByOptionId || {})) {
          expect(allById.has(remId), `${slug}: ${act.id} option ${optId} points to missing remedial ${remId}`).toBe(true);
        }
      }
      if (act.isMonologue) {
        expect(Boolean(act.audioUrl || act.narrationText), `${slug}: monologue ${act.id} missing narration`).toBe(true);
      }
      if (act.narrationText && act.prompt) {
        expect(
          act.narrationText.trim() !== act.prompt.trim(),
          `${slug}: ${act.id} duplicates narrationText verbatim inside prompt`
        ).toBe(true);
      }
    }

    // 3. Validate Just-in-Time (JIT) micro-concept attachments
    const conceptsById = new Map(concepts.map((c) => [c.id, c]));
    for (const act of activities) {
      for (const mid of act.jitMicroIds || []) {
        const mc = conceptsById.get(mid);
        expect(Boolean(mc), `${slug}: ${act.id} references missing jitMicroId "${mid}"`).toBe(true);
        expect(mc?.nodeKind, `${slug}: jitMicroId "${mid}" must have nodeKind="micro"`).toBe('micro');
      }
    }
    if (slug === 'wyndham') {
      // Story opens with the slow-fade world-context grounding card, then the core episode monologue
      expect(activities[0]?.id).toBe('world-1820s-bush-gamble-intro');
      expect(activities[1]?.id).toBe('ep-wyndham-street-monologue');
      const ep1 = conceptsById.get('ep-wyndham-street');
      const frontLoadedMicro = (ep1?.prerequisites || []).filter(
        (pid) => conceptsById.get(pid)?.nodeKind === 'micro'
      );
      expect(frontLoadedMicro, 'wyndham: ep-wyndham-street must not front-load micro prerequisites').toEqual([]);
    }

    // 4. Concept intro audio bumpers (required on modules that ship narrated audio)
    const hasAnyStudioAudio = activities.some((a) => Boolean(a.audioUrl || a.questionAudioUrl));
    if (hasAnyStudioAudio) {
      const activeConceptIds = new Set(activities.map((a) => a.conceptId).filter(Boolean));
      for (const c of concepts) {
        if (!activeConceptIds.has(c.id)) continue;
        // Skip Season 2/draft concepts whose activities have zero audio wired yet
        const conceptHasAudio = activities.some(
          (a) => a.conceptId === c.id && Boolean(a.audioUrl || a.questionAudioUrl)
        );
        if (conceptHasAudio) {
          expect(
            Boolean(c.introAudioUrl),
            `${slug}: voiced concept "${c.id}" is missing introAudioUrl bumper`
          ).toBe(true);
        }
      }
    }

    // 5. Success criteria (when defined) must be achievable
    if (pkg.successCriteria) {
      const gradableCount = activities.filter((a) => a.type !== 'info').length;
      if (typeof pkg.successCriteria.requiredMediumCount === 'number') {
        expect(pkg.successCriteria.requiredMediumCount).toBeLessThanOrEqual(gradableCount);
      }
      if (typeof pkg.successCriteria.requiredHardCount === 'number') {
        expect(pkg.successCriteria.requiredHardCount).toBeLessThanOrEqual(gradableCount);
      }
    }
  });
});

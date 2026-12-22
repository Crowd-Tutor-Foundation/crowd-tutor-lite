import { describe, it, expect } from 'vitest';
import { DEMO_REGISTRY } from '../data/demoRegistry.js';

/**
 * Automated Audio Stitching & Coverage Contract.
 * Verifies every voiced module (`audioUrl` or `questionAudioUrl` present on any activity):
 *   1. Every activity has a studio MP3 (`audioUrl` or `questionAudioUrl`) so it never falls back to browser TTS.
 *   2. Every choice/quiz option has a dedicated `feedbackAudioByOptionId[opt.id]` MP3.
 *   3. Every active concept has a spoken `introAudioUrl` bumper.
 */
describe('Audio stitching & MP3 coverage contract', () => {
  for (const [slug, entry] of Object.entries(DEMO_REGISTRY)) {
    const pkg = entry.pkg;
    const activities = pkg.activities || [];
    const concepts = pkg.concepts || [];
    const hasAnyAudio = activities.some((a) => Boolean(a.audioUrl || a.questionAudioUrl));
    if (!hasAnyAudio) continue;

    // For `wyndham`, only Episode 1 (`ep-wyndham-street` + `world-1820s-upper-canada-rush`) is voiced right now;
    // Episodes 2-4 are un-voiced drafts. For `rockets` (and all new demos), EVERY activity is gated.
    const scopeActs =
      slug === 'wyndham'
        ? activities.filter(
            (a) => a.conceptId === 'ep-wyndham-street' || a.conceptId === 'world-1820s-upper-canada-rush'
          )
        : activities;

    it(`${slug}: every scoped activity has a studio MP3 (no silent browser TTS fallback)`, () => {
      const missing = scopeActs
        .filter((a) => !a.audioUrl && !a.questionAudioUrl)
        .map((a) => `${a.id} (${a.title})`);
      expect(missing, `${slug} activities missing MP3: ${missing.join(', ')}`).toEqual([]);
    });

    it(`${slug}: every choice/quiz option has feedbackAudioByOptionId MP3`, () => {
      const missingFeedback = [];
      for (const act of scopeActs) {
        if (act.type !== 'choice' && act.type !== 'quiz') continue;
        for (const opt of act.options || []) {
          if (!act.feedbackAudioByOptionId?.[opt.id]) {
            missingFeedback.push(`${act.id}.${opt.id}`);
          }
        }
      }
      expect(
        missingFeedback,
        `${slug} options missing feedback MP3: ${missingFeedback.join(', ')}`
      ).toEqual([]);
    });

    it(`${slug}: every scoped concept has a spoken introAudioUrl bumper`, () => {
      const used = new Set(scopeActs.map((a) => a.conceptId).filter(Boolean));
      const missingIntros = concepts
        .filter((c) => used.has(c.id) && !c.introAudioUrl)
        .map((c) => c.id);
      expect(missingIntros).toEqual([]);
    });
  }
});

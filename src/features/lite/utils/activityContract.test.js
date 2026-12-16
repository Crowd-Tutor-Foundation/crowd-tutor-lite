import { describe, it, expect } from 'vitest';
import { GUELPH_FRANCHISE_DEMO } from '../data/guelphFranchiseSample.js';

const SUPPORTED_TYPES = new Set([
  'info',
  'choice',
  'quiz',
  'micro_sprint',
  'story_cloze',
  'rapid_match',
  'scaffold_tree',
  'peer_commons',
  'video_concept_map',
  'map_label',
  'geo_map',
  'fact_legend',
  'timeline_scrubber',
]);

describe('Activity schema contract (LiteApp compatibility)', () => {
  it('ensures every activity in GUELPH_FRANCHISE_DEMO uses a LiteApp-rendered type', () => {
    const acts = GUELPH_FRANCHISE_DEMO.activities || [];
    expect(acts.length).toBeGreaterThan(0);
    for (const act of acts) {
      expect(SUPPORTED_TYPES.has(act.type), `Unsupported type "${act.type}" on ${act.id}`).toBe(true);
    }
  });

  it('ensures video_concept_map always carries a non-empty videoId', () => {
    for (const act of GUELPH_FRANCHISE_DEMO.activities || []) {
      if (act.type === 'video_concept_map') {
        expect(Boolean(act.videoId), `Missing videoId on ${act.id}`).toBe(true);
      }
    }
  });

  it('ensures narrated demo items display matching visible narrationText', () => {
    for (const act of GUELPH_FRANCHISE_DEMO.activities || []) {
      if (act.audioUrl) {
        expect(Boolean(act.narrationText || act.prompt), `Missing visible text for audio on ${act.id}`).toBe(true);
      }
    }
  });

  it('ensures LiteApp buildNarrationText reads visible narrationText when no MP3 audioUrl exists', async () => {
    const fs = await import('fs');
    const path = await import('path');
    const src = fs.readFileSync(path.resolve('src/features/lite/LiteApp.jsx'), 'utf8');
    expect(src).toMatch(/if\s*\(\s*activity\.narrationText\s*&&\s*!activity\.audioUrl\s*\)/);
  });

  it('ensures GUELPH_FRANCHISE_DEMO includes a grounded overviewTrailer', () => {
    const tr = GUELPH_FRANCHISE_DEMO.overviewTrailer;
    expect(tr).toBeTruthy();
    expect(typeof tr.headline).toBe('string');
    expect(Array.isArray(tr.teaserBeats)).toBe(true);
    expect(tr.teaserBeats.length).toBeGreaterThan(0);
  });
});

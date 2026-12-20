import { describe, it, expect } from 'vitest';
import {
  detectGibberishOrShort,
  detectThemes,
  selectContrastingPeers,
  checkSynthesisReferences,
} from './peerNlp.js';

const CLUSTERS = [
  { id: 'terrain_spine', label: 'Terrain & Central Spine', keywords: ['slope', 'hill', 'river', 'spine', 'wyndham', 'ridge'] },
  { id: 'london_ledgers', label: 'London Ledgers & Speed', keywords: ['london', 'ledger', 'shareholder', 'profit', 'grid', 'cheap'] },
  { id: 'settler_urgency', label: 'Settler Survival & Identity', keywords: ['settler', 'morale', 'home', 'future', 'landmark', 'civic'] },
  { id: 'indigenous_stewardship', label: 'Indigenous Land Context', keywords: ['indigenous', 'displacement', 'crown', 'treaty', 'stewardship'] },
];

const PEERS = [
  { id: 'p1', name: 'Priya N.', themes: ['terrain_spine', 'settler_urgency'], stance: 'The ridge demanded a spine.' },
  { id: 'p2', name: 'Devon K.', themes: ['london_ledgers'], stance: 'Shareholders just needed cheap lots.' },
  { id: 'p3', name: 'Amara T.', themes: ['indigenous_stewardship', 'london_ledgers'], stance: 'Neither plan asked the people already here.' },
  { id: 'p4', name: 'Liam R.', themes: ['settler_urgency'], stance: 'Civic drama kept settlers from leaving.' },
];

describe('peerNlp', () => {
  it('flags empty, short, repeated-char, and keyboard-mash responses', () => {
    expect(detectGibberishOrShort('').ok).toBe(false);
    expect(detectGibberishOrShort('too short').ok).toBe(false);
    expect(detectGibberishOrShort('aaaaaaaaaaaaa this is just filler text here yes').ok).toBe(false);
    expect(detectGibberishOrShort('sdfghjkl zxcvbnm qwerty plmokn ijbuhv ygctfx rdzse').ok).toBe(false);
    const valid = detectGibberishOrShort(
      'I think Galt angled Wyndham Street because the river slope made a straight grid awkward.'
    );
    expect(valid.ok).toBe(true);
  });

  it('detects semantic theme clusters using keyword stems', () => {
    const res = detectThemes(
      'London shareholders wanted cheap rectangular grids to show fast profit on their ledgers.',
      CLUSTERS
    );
    expect(res.coveredIds).toContain('london_ledgers');
    expect(res.missingIds).toContain('terrain_spine');
    expect(res.missingIds).toContain('indigenous_stewardship');
  });

  it('selects contrasting peer perspectives with minimal theme overlap', () => {
    const selected = selectContrastingPeers(['london_ledgers'], PEERS, 2);
    expect(selected).toHaveLength(2);
    const ids = selected.map((p) => p.id);
    // Priya (0 overlap, 2 novel) should be ranked first
    expect(ids[0]).toBe('p1');
    expect(ids).not.toContain('p2');
  });

  it('re-prompts Stage 3 synthesis when peers are not referenced, listing contrasting themes', () => {
    const shown = selectContrastingPeers(['london_ledgers'], PEERS, 2);
    const weak = checkSynthesisReferences(
      'I still hold my exact same opinion from before because building fast is always the best choice overall.',
      shown,
      CLUSTERS
    );
    expect(weak.ok).toBe(false);
    expect(weak.reason).toBe('missing_peer_reference');
    expect(weak.suggestedThemes.length).toBeGreaterThan(0);
    expect(weak.message).toMatch(/peer/i);

    const strong = checkSynthesisReferences(
      'Reading Priya changed how I balance profit with the river slope—Wyndham Street kept the ridge useful for settlers too.',
      shown,
      CLUSTERS
    );
    expect(strong.ok).toBe(true);
    expect(strong.referencedPeers).toContain('Priya N.');
  });
});

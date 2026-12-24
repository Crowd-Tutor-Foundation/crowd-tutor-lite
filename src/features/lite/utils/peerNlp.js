/**
 * Zero-dependency client-side NLP helpers for the 3-stage Peer Collaboration flow.
 * Runs 100% locally in the learner's browser — zero network requests, zero AI grading.
 */

export function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]+/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^['-]+|['-]+$/g, ''))
    .filter(Boolean);
}

/**
 * Checks whether an open response is too short, repetitive, or looks like gibberish.
 * @returns {{ ok: boolean, reason: string | null, message: string | null }}
 */
export function detectGibberishOrShort(text, minChars = 40) {
  const trimmed = String(text || '').trim();
  if (!trimmed) {
    return {
      ok: false,
      reason: 'empty',
      message: 'Share a quick thought first—a sentence or two is plenty to get started.',
    };
  }
  if (trimmed.length < minChars) {
    return {
      ok: false,
      reason: 'too_short',
      message: `Please elaborate a little more (at least ${minChars} characters; currently ${trimmed.length}).`,
    };
  }
  // Repeated single character (e.g. "aaaaaaa" or "zzzzz")
  if (/(.)\1{4,}/.test(trimmed.toLowerCase())) {
    return {
      ok: false,
      reason: 'repeated_chars',
      message: 'It looks like some characters repeated—try writing a complete sentence in your own words.',
    };
  }

  const tokens = tokenize(trimmed);
  if (tokens.length < 6) {
    return {
      ok: false,
      reason: 'too_few_words',
      message: 'Try adding a few more words so we can pick up the main idea in your response.',
    };
  }

  const uniqueRatio = new Set(tokens).size / tokens.length;
  if (tokens.length >= 8 && uniqueRatio < 0.4) {
    return {
      ok: false,
      reason: 'repetitive',
      message: 'Several words repeat heavily—please elaborate with a fuller explanation in your own words.',
    };
  }

  const lettersOnly = trimmed.toLowerCase().replace(/[^a-z]/g, '');
  if (lettersOnly.length > 0) {
    const vowels = (lettersOnly.match(/[aeiouy]/g) || []).length;
    const vowelRatio = vowels / lettersOnly.length;
    if (vowelRatio < 0.18 || vowelRatio > 0.78) {
      return {
        ok: false,
        reason: 'gibberish',
        message: 'That looks like scrambled text—please share a clear thought in your own words.',
      };
    }
  }

  // Long consonant runs (keyboard mash like "sdfghjkl")
  const mashWord = tokens.some((w) => w.length >= 6 && /[bcdfghjklmnpqrstvwxz]{5,}/.test(w));
  if (mashWord) {
    return {
      ok: false,
      reason: 'gibberish',
      message: 'Some words look like random keystrokes—please rewrite your thought clearly so we can match peer perspectives.',
    };
  }

  return { ok: true, reason: null, message: null };
}

/**
 * Matches learner text against author-defined semantic theme clusters.
 * @param {string} text
 * @param {Array<{ id: string, label: string, keywords: string[] }>} themeClusters
 */
export function detectThemes(text, themeClusters = []) {
  const lower = String(text || '').toLowerCase();
  const tokens = tokenize(lower);
  const coveredIds = [];
  const missingIds = [];
  const coveredLabels = [];
  const missingLabels = [];
  const matchedKeywordsById = {};

  for (const cluster of themeClusters || []) {
    if (!cluster || !cluster.id) continue;
    const keywords = Array.isArray(cluster.keywords) ? cluster.keywords : [];
    const matched = [];
    for (const kw of keywords) {
      const k = String(kw || '').toLowerCase().trim();
      if (!k) continue;
      if (k.includes(' ')) {
        if (lower.includes(k)) matched.push(k);
      } else if (tokens.some((tok) => tok === k || (k.length >= 4 && tok.startsWith(k)))) {
        matched.push(k);
      }
    }
    if (matched.length > 0) {
      coveredIds.push(cluster.id);
      coveredLabels.push(cluster.label || cluster.id);
      matchedKeywordsById[cluster.id] = matched;
    } else {
      missingIds.push(cluster.id);
      missingLabels.push(cluster.label || cluster.id);
    }
  }

  return {
    coveredIds,
    missingIds,
    coveredLabels,
    missingLabels,
    matchedKeywordsById,
  };
}

/**
 * Selects hypothetical peer responses whose theme tags contrast most with the learner's response.
 * Prioritizes fewest overlapping themes, then most novel (uncovered) themes.
 */
export function selectContrastingPeers(coveredIds = [], peerResponses = [], count = 2) {
  if (!Array.isArray(peerResponses) || peerResponses.length === 0) return [];
  const coveredSet = new Set(coveredIds || []);

  const scored = peerResponses.map((peer, idx) => {
    const themes = Array.isArray(peer.themes) ? peer.themes : [];
    let overlap = 0;
    let novel = 0;
    for (const tId of themes) {
      if (coveredSet.has(tId)) overlap += 1;
      else novel += 1;
    }
    // Lower score = stronger contrast
    const contrastScore = overlap * 3 - novel * 2;
    return { peer, overlap, novel, contrastScore, idx };
  });

  scored.sort((a, b) => {
    if (a.contrastScore !== b.contrastScore) return a.contrastScore - b.contrastScore;
    if (a.overlap !== b.overlap) return a.overlap - b.overlap;
    return a.idx - b.idx;
  });

  return scored.slice(0, Math.min(count, scored.length)).map((s) => s.peer);
}

/**
 * Stage 3 synthesis check: ensures the revised response meets minimum length/clarity
 * AND references at least one contrasting peer's name or theme.
 */
export function checkSynthesisReferences(synthesisText, shownPeers = [], themeClusters = [], minChars = 50) {
  const quality = detectGibberishOrShort(synthesisText, minChars);
  if (!quality.ok) {
    return {
      ok: false,
      reason: quality.reason,
      message: quality.message,
      referencedPeers: [],
      referencedThemes: [],
      suggestedThemes: [],
    };
  }

  const lower = String(synthesisText || '').toLowerCase();
  const tokens = new Set(tokenize(lower));

  const referencedPeers = [];
  const candidateThemeIds = new Set();
  for (const peer of shownPeers || []) {
    const firstName = String(peer.name || '').trim().split(/\s+/)[0].toLowerCase();
    const fullName = String(peer.name || '').trim().toLowerCase();
    if ((fullName && lower.includes(fullName)) || (firstName && firstName.length >= 2 && tokens.has(firstName))) {
      referencedPeers.push(peer.name);
    }
    for (const tId of peer.themes || []) candidateThemeIds.add(tId);
  }

  const candidateClusters = (themeClusters || []).filter((c) => candidateThemeIds.has(c.id));
  const themeCheck = detectThemes(synthesisText, candidateClusters);
  const referencedThemes = themeCheck.coveredLabels;

  const hasPeerLink = referencedPeers.length > 0 || referencedThemes.length > 0;
  if (!hasPeerLink) {
    const suggestedThemes = candidateClusters.slice(0, 2).map((c) => c.label);
    const themeHint =
      suggestedThemes.length > 0
        ? ` Try connecting to ideas like "${suggestedThemes.join('" or "')}".`
        : '';
    return {
      ok: false,
      reason: 'missing_peer_reference',
      message: `Good revision! Now try explicitly engaging with one of your peers' perspectives (by name or idea).${themeHint}`,
      referencedPeers,
      referencedThemes,
      suggestedThemes,
    };
  }

  return {
    ok: true,
    reason: null,
    message: null,
    referencedPeers,
    referencedThemes,
    suggestedThemes: [],
  };
}

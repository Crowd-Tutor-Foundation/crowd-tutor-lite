// Unified en-US-Chirp3-HD-Charon audio manifest for Episode 1 (served from GCS)
const AUDIO_BASE = "https://storage.googleapis.com/crowdtutor-media/audio";
const a0 = `${AUDIO_BASE}/wyndham-catchup-intro.mp3`;
const a1 = `${AUDIO_BASE}/wyndham-catchup-callouts.mp3`;
const a2 = `${AUDIO_BASE}/wyndham-monologue-gemini.mp3`;
const a3 = `${AUDIO_BASE}/wyndham-monologue-callouts-gemini.mp3`;
const aWorldRush = `${AUDIO_BASE}/world-1820s-rush-gemini.mp3`;
const a4 = `${AUDIO_BASE}/canada-company-m1.mp3`;
const a5 = `${AUDIO_BASE}/canada-company-a1.mp3`;
const a6 = `${AUDIO_BASE}/speed-river-m1.mp3`;
const a7 = `${AUDIO_BASE}/speed-river-a1.mp3`;
const a8 = `${AUDIO_BASE}/john-galt-m1.mp3`;
const a9 = `${AUDIO_BASE}/john-galt-a1.mp3`;
const a10 = `${AUDIO_BASE}/radial-fan-m1.mp3`;
const a11 = `${AUDIO_BASE}/radial-fan-a1.mp3`;
const a12 = `${AUDIO_BASE}/rem-canada-ledger-vs-fan.mp3`;
const a13 = `${AUDIO_BASE}/rem-wyndham-grid-vs-radial.mp3`;
const a14 = `${AUDIO_BASE}/wyndham-meaningful.mp3`;
const a15 = `${AUDIO_BASE}/wyndham-motivational.mp3`;
const a16 = `${AUDIO_BASE}/wyndham-multisensory.mp3`;
const a17 = `${AUDIO_BASE}/wyndham-active.mp3`;
const a18 = `${AUDIO_BASE}/wyndham-applied.mp3`;
const a19 = `${AUDIO_BASE}/wyndham-peer.mp3`;
const a20 = `${AUDIO_BASE}/fb-ent-canada-company-m1-a.mp3`;
const a21 = `${AUDIO_BASE}/fb-ent-canada-company-m1-b.mp3`;
const a22 = `${AUDIO_BASE}/fb-ent-canada-company-m1-c.mp3`;
const a23 = `${AUDIO_BASE}/fb-ent-canada-company-a1-a.mp3`;
const a24 = `${AUDIO_BASE}/fb-ent-canada-company-a1-b.mp3`;
const a25 = `${AUDIO_BASE}/fb-ent-canada-company-a1-c.mp3`;
const a26 = `${AUDIO_BASE}/fb-ent-speed-river-guelph-m1-a.mp3`;
const a27 = `${AUDIO_BASE}/fb-ent-speed-river-guelph-m1-b.mp3`;
const a28 = `${AUDIO_BASE}/fb-ent-speed-river-guelph-m1-c.mp3`;
const a29 = `${AUDIO_BASE}/fb-ent-speed-river-guelph-a1-a.mp3`;
const a30 = `${AUDIO_BASE}/fb-ent-speed-river-guelph-a1-b.mp3`;
const a31 = `${AUDIO_BASE}/fb-ent-speed-river-guelph-a1-c.mp3`;
const a32 = `${AUDIO_BASE}/fb-ent-john-galt-m1-a.mp3`;
const a33 = `${AUDIO_BASE}/fb-ent-john-galt-m1-b.mp3`;
const a34 = `${AUDIO_BASE}/fb-ent-john-galt-m1-c.mp3`;
const a35 = `${AUDIO_BASE}/fb-ent-john-galt-a1-a.mp3`;
const a36 = `${AUDIO_BASE}/fb-ent-john-galt-a1-b.mp3`;
const a37 = `${AUDIO_BASE}/fb-ent-john-galt-a1-c.mp3`;
const a38 = `${AUDIO_BASE}/fb-ent-radial-fan-plan-m1-a.mp3`;
const a39 = `${AUDIO_BASE}/fb-ent-radial-fan-plan-m1-b.mp3`;
const a40 = `${AUDIO_BASE}/fb-ent-radial-fan-plan-m1-c.mp3`;
const a41 = `${AUDIO_BASE}/fb-ent-radial-fan-plan-a1-a.mp3`;
const a42 = `${AUDIO_BASE}/fb-ent-radial-fan-plan-a1-b.mp3`;
const a43 = `${AUDIO_BASE}/fb-ent-radial-fan-plan-a1-c.mp3`;
const a44 = `${AUDIO_BASE}/fb-rem-canada-ledger-vs-fan-a.mp3`;
const a45 = `${AUDIO_BASE}/fb-rem-canada-ledger-vs-fan-b.mp3`;
const a46 = `${AUDIO_BASE}/fb-rem-wyndham-grid-vs-radial-a.mp3`;
const a47 = `${AUDIO_BASE}/fb-rem-wyndham-grid-vs-radial-b.mp3`;
const a48 = `${AUDIO_BASE}/fb-ep-wyndham-street-meaningful-opt-central-spine.mp3`;
const a49 = `${AUDIO_BASE}/fb-ep-wyndham-street-meaningful-opt-frontier-grid.mp3`;
const a50 = `${AUDIO_BASE}/fb-ep-wyndham-street-meaningful-opt-edge-boundary.mp3`;
const a51 = `${AUDIO_BASE}/fb-ep-wyndham-street-meaningful-opt-surveyor-tribute.mp3`;
const a52 = `${AUDIO_BASE}/fb-ep-wyndham-street-motivational-opt-stake-spine.mp3`;
const a53 = `${AUDIO_BASE}/fb-ep-wyndham-street-motivational-opt-frontier-grid.mp3`;
const a54 = `${AUDIO_BASE}/fb-ep-wyndham-street-motivational-opt-wait-london.mp3`;
const a55 = `${AUDIO_BASE}/fb-ep-wyndham-street-motivational-opt-cabin-only.mp3`;
const a56 = `${AUDIO_BASE}/fb-ep-wyndham-street-active-opt-wyndham.mp3`;
const a57 = `${AUDIO_BASE}/fb-ep-wyndham-street-active-opt-carden.mp3`;
const a58 = `${AUDIO_BASE}/fb-ep-wyndham-street-active-opt-woolwich.mp3`;
const a59 = `${AUDIO_BASE}/fb-ep-wyndham-street-active-opt-macdonell.mp3`;

export const EPISODE_1_AUDIO = {
  "ep-wyndham-catchup-intro": {
    audioUrl: a0,
    calloutsAudioUrl: a1,
  },
  "world-1820s-bush-gamble-intro": {
    audioUrl: aWorldRush,
  },
  "ep-wyndham-street-monologue": {
    audioUrl: a2,
    calloutsAudioUrl: a3,
  },
  "ent-canada-company-m1": {
    questionAudioUrl: a4,
    feedbackAudioByOptionId: {
      "a": a20,
      "b": a21,
      "c": a22,
    },
  },
  "ent-canada-company-a1": {
    questionAudioUrl: a5,
    feedbackAudioByOptionId: {
      "a": a23,
      "b": a24,
      "c": a25,
    },
  },
  "ent-speed-river-guelph-m1": {
    questionAudioUrl: a6,
    feedbackAudioByOptionId: {
      "a": a26,
      "b": a27,
      "c": a28,
    },
  },
  "ent-speed-river-guelph-a1": {
    questionAudioUrl: a7,
    feedbackAudioByOptionId: {
      "a": a29,
      "b": a30,
      "c": a31,
    },
  },
  "ent-john-galt-m1": {
    questionAudioUrl: a8,
    feedbackAudioByOptionId: {
      "a": a32,
      "b": a33,
      "c": a34,
    },
  },
  "ent-john-galt-a1": {
    questionAudioUrl: a9,
    feedbackAudioByOptionId: {
      "a": a35,
      "b": a36,
      "c": a37,
    },
  },
  "ent-radial-fan-plan-m1": {
    questionAudioUrl: a10,
    feedbackAudioByOptionId: {
      "a": a38,
      "b": a39,
      "c": a40,
    },
  },
  "ent-radial-fan-plan-a1": {
    questionAudioUrl: a11,
    feedbackAudioByOptionId: {
      "a": a41,
      "b": a42,
      "c": a43,
    },
  },
  "rem-canada-ledger-vs-fan": {
    questionAudioUrl: a12,
    feedbackAudioByOptionId: {
      "a": a44,
      "b": a45,
    },
  },
  "rem-wyndham-grid-vs-radial": {
    questionAudioUrl: a13,
    feedbackAudioByOptionId: {
      "a": a46,
      "b": a47,
    },
  },
  "ep-wyndham-street-meaningful": {
    questionAudioUrl: a14,
    feedbackAudioByOptionId: {
      "opt-central-spine": a48,
      "opt-frontier-grid": a49,
      "opt-edge-boundary": a50,
      "opt-surveyor-tribute": a51,
    },
  },
  "ep-wyndham-street-motivational": {
    questionAudioUrl: a15,
    feedbackAudioByOptionId: {
      "opt-stake-spine": a52,
      "opt-frontier-grid": a53,
      "opt-wait-london": a54,
      "opt-cabin-only": a55,
    },
  },
  "ep-wyndham-street-multisensory": {
    questionAudioUrl: a16,
  },
  "ep-wyndham-street-active": {
    questionAudioUrl: a17,
    feedbackAudioByOptionId: {
      "opt-wyndham": a56,
      "opt-carden": a57,
      "opt-woolwich": a58,
      "opt-macdonell": a59,
    },
  },
  "ep-wyndham-street-applied": {
    questionAudioUrl: a18,
  },
  "ep-wyndham-street-peer": {
    questionAudioUrl: a19,
  },
};

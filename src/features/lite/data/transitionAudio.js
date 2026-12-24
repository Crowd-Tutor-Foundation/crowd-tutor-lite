// Spoken en-US-Chirp3-HD-Charon transition cues (served from GCS)
const AUDIO_BASE = "https://storage.googleapis.com/crowdtutor-media/audio";
const t0 = `${AUDIO_BASE}/tr-jit-enter-canada.mp3`;
const t1 = `${AUDIO_BASE}/tr-jit-enter-galt.mp3`;
const t2 = `${AUDIO_BASE}/tr-jit-enter-river.mp3`;
const t3 = `${AUDIO_BASE}/tr-jit-enter-fan.mp3`;
const t4 = `${AUDIO_BASE}/tr-jit-return-canada.mp3`;
const t5 = `${AUDIO_BASE}/tr-jit-return-galt.mp3`;
const t6 = `${AUDIO_BASE}/tr-jit-return-river.mp3`;
const t7 = `${AUDIO_BASE}/tr-jit-return-fan.mp3`;
const t8 = `${AUDIO_BASE}/tr-mode-meaningful.mp3`;
const t9 = `${AUDIO_BASE}/tr-mode-motivational.mp3`;
const t10 = `${AUDIO_BASE}/tr-mode-multisensory.mp3`;
const t11 = `${AUDIO_BASE}/tr-mode-active.mp3`;
const t12 = `${AUDIO_BASE}/tr-mode-applied.mp3`;
const t13 = `${AUDIO_BASE}/tr-mode-peer.mp3`;
const t14 = `${AUDIO_BASE}/tr-diff-easy.mp3`;
const t15 = `${AUDIO_BASE}/tr-diff-medium.mp3`;
const t16 = `${AUDIO_BASE}/tr-diff-hard.mp3`;

export const TRANSITION_AUDIO = {
  jitEnter: {
    "ent-canada-company": t0,
    "ent-john-galt": t1,
    "ent-speed-river-guelph": t2,
    "ent-radial-fan-plan": t3,
  },
  jitReturn: {
    "ent-canada-company": t4,
    "ent-john-galt": t5,
    "ent-speed-river-guelph": t6,
    "ent-radial-fan-plan": t7,
  },
  mode: {
    "meaningful": t8,
    "motivational": t9,
    "multisensory": t10,
    "active": t11,
    "applied": t12,
    "peer": t13,
  },
  difficulty: {
    "easy": t14,
    "medium": t15,
    "hard": t16,
  },
};

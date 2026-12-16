/**
 * Lightweight, zero-dependency Web Audio API sound cues for Crowd Tutor Lite.
 *
 * All cues are soft, brief (80–240ms) sine/triangle chimes with gentle gain
 * envelopes — never harsh arcade buzzers — and respect a persistent mute flag.
 */

const MUTE_KEY = 'ct_lite_sfx_muted_v1';
let sharedCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedCtx) sharedCtx = new Ctx();
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function isSfxMuted() {
  try {
    return globalThis.localStorage?.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSfxMuted(muted) {
  try {
    globalThis.localStorage?.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}

function playTone(ctx, { freq, startOffset = 0, duration = 0.14, gain = 0.06, type = 'sine' }) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.exponentialRampToValueAtTime(gain, now + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const RECIPES = {
  // Soft ascending fifth (C5 -> G5)
  correct: [
    { freq: 523.25, startOffset: 0, duration: 0.12, gain: 0.055, type: 'sine' },
    { freq: 783.99, startOffset: 0.09, duration: 0.18, gain: 0.05, type: 'sine' },
  ],
  // Gentle muted tap / warm minor step (never a harsh buzzer)
  retry: [
    { freq: 329.63, startOffset: 0, duration: 0.09, gain: 0.04, type: 'triangle' },
    { freq: 293.66, startOffset: 0.07, duration: 0.12, gain: 0.035, type: 'triangle' },
  ],
  // Warm rising triad (level up to Medium ◆ / Hard ★)
  shift_up: [
    { freq: 523.25, startOffset: 0, duration: 0.1, gain: 0.045, type: 'sine' },
    { freq: 659.25, startOffset: 0.07, duration: 0.1, gain: 0.045, type: 'sine' },
    { freq: 1046.5, startOffset: 0.14, duration: 0.2, gain: 0.05, type: 'sine' },
  ],
  // Calm settling 2-note cue (supportive switch to Easy ● warm-up)
  shift_down: [
    { freq: 440, startOffset: 0, duration: 0.12, gain: 0.04, type: 'sine' },
    { freq: 392, startOffset: 0.1, duration: 0.16, gain: 0.035, type: 'sine' },
  ],
  // Soft bell ping when a new mode/concept unlocks
  unlock: [
    { freq: 880, startOffset: 0, duration: 0.22, gain: 0.045, type: 'sine' },
  ],
};

/**
 * Play a subtle named sound effect cue unless muted or unsupported.
 * @param {'correct'|'retry'|'shift_up'|'shift_down'|'unlock'} cue
 */
export function playSoundFx(cue) {
  if (isSfxMuted()) return;
  const notes = RECIPES[cue];
  if (!notes) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  notes.forEach((n) => playTone(ctx, n));
}

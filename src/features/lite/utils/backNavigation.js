/**
 * Pure, testable back-navigation state machine for Crowd Tutor Lite.
 * Keeps mobile edge-swipe Back and browser Back inside the app instead
 * of bouncing the learner out to the previous website.
 */

export function buildHashUrl(view, stepIndex = 0) {
  if (view === 'runner') return `#/runner/${Math.max(0, Number(stepIndex) || 0)}`;
  if (view === 'trailer') return '#/trailer';
  if (view === 'details') return '#/details';
  return '#/hero';
}

/**
 * Determine the next in-app action when Back is triggered (via popstate or gesture).
 * @returns {{ type: 'close_drawer' | 'navigate' | 'allow_exit', view?: string, stepIndex?: number }}
 */
export function resolveBackAction({
  view,
  stepIndex = 0,
  mobileDrawer = null,
  hasTrailer = false,
  poppedState = null,
}) {
  if (mobileDrawer) {
    return { type: 'close_drawer', view, stepIndex };
  }

  if (poppedState && typeof poppedState.ctView === 'string') {
    return {
      type: 'navigate',
      view: poppedState.ctView,
      stepIndex: Number.isInteger(poppedState.ctStep) ? poppedState.ctStep : 0,
    };
  }

  if (view === 'runner' && stepIndex > 0) {
    return { type: 'navigate', view: 'runner', stepIndex: stepIndex - 1 };
  }
  if (view === 'runner') {
    return { type: 'navigate', view: hasTrailer ? 'trailer' : 'hero', stepIndex: 0 };
  }
  if (view === 'trailer' || view === 'details') {
    return { type: 'navigate', view: 'hero', stepIndex: 0 };
  }
  return { type: 'allow_exit' };
}

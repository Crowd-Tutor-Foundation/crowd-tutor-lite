import { describe, it, expect } from 'vitest';
import { buildHashUrl, resolveBackAction } from './backNavigation.js';

describe('Crowd Tutor Lite back-swipe navigation simulation', () => {
  it('closes an open mobile drawer first without changing view or step', () => {
    const action = resolveBackAction({
      view: 'runner',
      stepIndex: 3,
      mobileDrawer: 'left',
      hasTrailer: true,
    });
    expect(action).toEqual({ type: 'close_drawer', view: 'runner', stepIndex: 3 });
  });

  it('uses tagged popstate entry when available', () => {
    const action = resolveBackAction({
      view: 'runner',
      stepIndex: 2,
      poppedState: { ctView: 'runner', ctStep: 1 },
    });
    expect(action).toEqual({ type: 'navigate', view: 'runner', stepIndex: 1 });
  });

  it('steps cleanly backward through runner -> step 0 -> trailer -> hero on untagged/refresh popstate', () => {
    // Simulated sequence after a hard refresh directly on step 2
    const step1 = resolveBackAction({ view: 'runner', stepIndex: 2, hasTrailer: true, poppedState: null });
    expect(step1).toEqual({ type: 'navigate', view: 'runner', stepIndex: 1 });

    const step0 = resolveBackAction({ view: step1.view, stepIndex: step1.stepIndex, hasTrailer: true, poppedState: null });
    expect(step0).toEqual({ type: 'navigate', view: 'runner', stepIndex: 0 });

    const trailer = resolveBackAction({ view: step0.view, stepIndex: step0.stepIndex, hasTrailer: true, poppedState: null });
    expect(trailer).toEqual({ type: 'navigate', view: 'trailer', stepIndex: 0 });

    const hero = resolveBackAction({ view: trailer.view, stepIndex: trailer.stepIndex, hasTrailer: true, poppedState: null });
    expect(hero).toEqual({ type: 'navigate', view: 'hero', stepIndex: 0 });

    const exit = resolveBackAction({ view: hero.view, stepIndex: hero.stepIndex, hasTrailer: true, poppedState: null });
    expect(exit).toEqual({ type: 'allow_exit' });
  });

  it('builds distinct hash URLs for each view and step so mobile Chrome keeps user-activated entries', () => {
    expect(buildHashUrl('hero')).toBe('#/hero');
    expect(buildHashUrl('trailer')).toBe('#/trailer');
    expect(buildHashUrl('details')).toBe('#/details');
    expect(buildHashUrl('runner', 0)).toBe('#/runner/0');
    expect(buildHashUrl('runner', 4)).toBe('#/runner/4');
  });
});

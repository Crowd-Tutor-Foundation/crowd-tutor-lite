// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

vi.mock('./components/GeoMapCanvasWidget.jsx', () => ({
  default: ({ activity, onComplete }) => (
    <div data-testid="mock-geo-map">
      <p>{activity?.title}</p>
      <button type="button" onClick={() => onComplete?.({ selectedPinId: activity?.targetPinId || 'pin-1' })}>
        Complete Map Tour
      </button>
    </div>
  ),
}));

import LiteApp from './LiteApp.jsx';

describe('LiteApp end-to-end JIT walkthrough (Entry -> Trailer -> Core Opening -> JIT Detour -> Remedial -> Return)', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
    window.scrollTo = vi.fn();
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline'));
    globalThis.Audio = class {
      play() { return Promise.resolve(); }
      pause() {}
    };
    window.HTMLMediaElement.prototype.play = () => Promise.resolve();
    window.HTMLMediaElement.prototype.pause = () => {};
  });

  it('opens directly on the core Wyndham monologue, triggers JIT micro-concepts with remedial detour, and returns to the core question', async () => {
    render(<LiteApp />);

    // 1. Entry -> Age Gate -> Hero -> Trailer -> Start First Question
    fireEvent.click(screen.getByRole('button', { name: /Play Downtown Guelph Demo/i }));
    fireEvent.click(await screen.findByRole('button', { name: /I Understand — Proceed/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Play Mission \(Trailer \+ Narration\)/i }));
    await waitFor(() => {
      expect(screen.getByText(/Mission Overview Trailer/i)).toBeTruthy();
      expect(screen.getByText(/Mission Success Criteria/i)).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: /Start First Question/i }));

    // 2. Opens on the slow-fade world-context grounding card, then the core monologue
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /The 1820s Bush Gamble/i })).toBeTruthy();
      expect(screen.getAllByText(/Opening Scene Monologue/i).length).toBeGreaterThanOrEqual(1);
    });
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Grid or Gamble\? Standing in the Mud/i })).toBeTruthy();
      expect(screen.getAllByText(/Opening Scene Monologue/i).length).toBeGreaterThanOrEqual(1);
    });
    // Advance -> enters ep-wyndham-street-meaningful -> triggers JIT detour 1 (The Canada Company)
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    await waitFor(() => {
      expect(screen.getByText(/Quick Context · The Canada Company/i)).toBeTruthy();
      expect(screen.getByRole('heading', { name: /London Ledgers in the Bush/i })).toBeTruthy();
    });

    // 3. Wrong answer -> demotes difficulty + offers Remedial Refresher
    fireEvent.click(screen.getByText(/Hand-crafted European plazas designed to win architecture prizes/i));
    await waitFor(() => {
      expect(screen.getByText(/Not quite\. The London board viewed Upper Canada/i)).toBeTruthy();
      expect(screen.getAllByText(/Shifted to easy warm-up/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByRole('button', { name: /Enter Remedial Refresher/i })).toBeTruthy();
    });

    // Enter & complete Remedial Refresher -> return to London Ledgers
    fireEvent.click(screen.getByRole('button', { name: /Enter Remedial Refresher/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/Remedial Refresher/i).length).toBeGreaterThanOrEqual(1);
    });
    fireEvent.click(screen.getByText(/Fast, cheap, uniform rectangular lots that sell predictably on paper/i));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /London Ledgers in the Bush/i })).toBeTruthy();
    });

    // Answer London Ledgers correctly -> advance to Canada Company quiz
    fireEvent.click(screen.getByText(/Fast, cheap, uniform lots that sold cleanly to settlers on paper/i));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    await waitFor(() => {
      expect(screen.getByText(/London board is tracking every acre/i)).toBeTruthy();
    });
    fireEvent.click(screen.getByText(/Oddly shaped lots and grand unapproved layouts threatened/i));
    fireEvent.click(screen.getByRole('button', { name: /Check Answer/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/Moved up to medium core challenge!/i).length).toBeGreaterThanOrEqual(1);
    });
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    // 4. Second JIT detour (John Galt) triggers right before Wyndham Street question
    await waitFor(() => {
      expect(screen.getByText(/Quick Context · The Novelist on the Frontier/i)).toBeTruthy();
      expect(screen.getByRole('heading', { name: /Stagecraft in the Mud/i })).toBeTruthy();
    });
    fireEvent.click(screen.getByText(/He cut the angled avenues straight into the forest/i));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    await waitFor(() => {
      expect(screen.getByText(/John Galt is treating this frontier clearing/i)).toBeTruthy();
    });
    fireEvent.click(screen.getByText(/To honour George Francis Wyndham, 4th Earl of Egremont/i));
    fireEvent.click(screen.getByRole('button', { name: /Check Answer/i }));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    // 4b. Third JIT detour (Radial Fan Blueprint — moved earlier before Wyndham Street question)
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Throwing Out the Checkerboard/i })).toBeTruthy();
    });
    fireEvent.click(screen.getByText(/Oddly angled wedge lots and tricky corners that complicate standard surveying/i));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Read the Pattern/i })).toBeTruthy();
    });
    fireEvent.click(screen.getByText(/A European-inspired radial sightline pulling movement from the Speed River/i));
    fireEvent.click(screen.getByRole('button', { name: /Check Answer/i }));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    // 5. Returned smoothly to the core Wyndham Street question!
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Wyndham Street: The Fan's Centre Rib/i })).toBeTruthy();
    });
    expect(screen.queryByRole('heading', { name: /Mission Complete/i })).toBeNull();
  }, 15000);

  it('blocks skipping required core questions and prevents premature Mission Complete', async () => {
    window.localStorage.setItem(
      'ct_lite_mastered_v1',
      JSON.stringify(['ent-canada-company', 'ent-john-galt', 'ent-radial-fan-plan'])
    );
    render(<LiteApp />);
    fireEvent.click(screen.getByRole('button', { name: /Play Downtown Guelph Demo/i }));
    fireEvent.click(await screen.findByRole('button', { name: /I Understand — Proceed/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Play Mission \(Trailer \+ Narration\)/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Start First Question/i }));

    // Step through slow-fade world context + core monologue -> skips already-mastered micro-concepts!
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Wyndham Street: The Fan's Centre Rib/i })).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    // Still blocked on Wyndham question
    expect(screen.getByRole('heading', { name: /Wyndham Street: The Fan's Centre Rib/i })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: /Mission Complete/i })).toBeNull();
  }, 15000);
});

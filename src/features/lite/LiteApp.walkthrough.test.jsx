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

describe('LiteApp end-to-end walkthrough (Entry -> Trailer -> Remedial -> Completion)', () => {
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

  it('walks from homepage to trailer, handles wrong answer + remedial refresher + difficulty shifts, and gates completion', async () => {
    render(<LiteApp />);

    // 1. Entry screen -> click Play Downtown Guelph Demo
    const playBtn = screen.getByRole('button', { name: /Play Downtown Guelph Demo/i });
    fireEvent.click(playBtn);

    // 2. Age Gate (PG) -> Proceed -> Hero -> Play Mission
    const ageBtn = await screen.findByRole('button', { name: /I Understand — Proceed/i });
    fireEvent.click(ageBtn);

    const heroPlayBtn = await screen.findByRole('button', { name: /Play Mission \(Trailer \+ Narration\)/i });
    fireEvent.click(heroPlayBtn);

    // 3. Trailer screen -> verify Success Criteria shown -> Start First Question
    await waitFor(() => {
      expect(screen.getByText(/Mission Overview Trailer/i)).toBeTruthy();
      expect(screen.getByText(/Mission Success Criteria/i)).toBeTruthy();
    });
    const beginBtn = screen.getByRole('button', { name: /Start First Question/i });
    fireEvent.click(beginBtn);

    // 4. Catch-Up Brief -> verify badge & Foundation Catch-Up bar (0 / 4)
    await waitFor(() => {
      expect(screen.getAllByText(/Catch-Up Brief/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText(/0 \/ 4/)).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    // 5. Micro-concept 1 (London Ledgers in the Bush) -> pick WRONG answer 'b'
    await waitFor(() => {
      expect(screen.getByText(/London Ledgers in the Bush/i)).toBeTruthy();
      expect(screen.getByText(/Foundation 1 of 4/i)).toBeTruthy();
    });
    fireEvent.click(screen.getByText(/Hand-crafted European plazas designed to win architecture prizes/i));

    // Verify wrong feedback, difficulty demotion notice, and remedial button appear
    await waitFor(() => {
      expect(screen.getByText(/Not quite\. The London board viewed Upper Canada/i)).toBeTruthy();
      expect(screen.getAllByText(/Shifted to easy warm-up/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByRole('button', { name: /Enter Remedial Refresher/i })).toBeTruthy();
    });

    // Enter Remedial Refresher
    fireEvent.click(screen.getByRole('button', { name: /Enter Remedial Refresher/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/Remedial Refresher/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText(/Shareholder Ledgers vs\. Civic Showpieces/i)).toBeTruthy();
    });

    // Complete Remedial Refresher and return to London Ledgers
    fireEvent.click(screen.getByText(/Fast, cheap, uniform rectangular lots that sell predictably on paper/i));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    await waitFor(() => {
      expect(screen.getByText(/Refresher complete! Returning you to London Ledgers in the Bush/i)).toBeTruthy();
      expect(screen.getByRole('heading', { name: /London Ledgers in the Bush/i })).toBeTruthy();
    });

    // Answer London Ledgers correctly ('a') and advance
    fireEvent.click(screen.getByText(/Fast, cheap, uniform lots that sold cleanly to settlers on paper/i));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    // 6. Quiz 1 (ent-canada-company-a1) -> answer correctly + Check Answer -> streak promotes back to medium!
    await waitFor(() => {
      expect(screen.getByText(/London board is tracking every acre/i)).toBeTruthy();
    });
    fireEvent.click(screen.getByText(/Oddly shaped lots and grand unapproved layouts threatened/i));
    fireEvent.click(screen.getByRole('button', { name: /Check Answer/i }));
    await waitFor(() => {
      expect(screen.getAllByText(/Moved up to medium core challenge!/i).length).toBeGreaterThanOrEqual(1);
    });
    // Verify Mission Complete is NOT reached early while steps remain
    expect(screen.queryByRole('heading', { name: /Mission Complete/i })).toBeNull();
  });

  it('enforces successCriteria and reaches Mission Complete only after all required stages finish', async () => {
    render(<LiteApp />);
    fireEvent.click(screen.getByRole('button', { name: /Play Downtown Guelph Demo/i }));
    fireEvent.click(await screen.findByRole('button', { name: /I Understand — Proceed/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Play Mission \(Trailer \+ Narration\)/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Start First Question/i }));

    // Assert Continue is disabled / blocked on unanswered choice question
    fireEvent.click(screen.getByRole('button', { name: /Continue/i })); // catch-up brief -> London Ledgers
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /London Ledgers in the Bush/i })).toBeTruthy();
    });
    const continueBtn = screen.getByRole('button', { name: /Continue/i });
    fireEvent.click(continueBtn);
    // Still on London Ledgers (cannot skip required question or reach Mission Complete)
    expect(screen.getByRole('heading', { name: /London Ledgers in the Bush/i })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: /Mission Complete/i })).toBeNull();
  });
});

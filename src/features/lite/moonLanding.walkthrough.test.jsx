// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LiteApp from './LiteApp.jsx';

describe('moon-landing slug walkthrough', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
    window.scrollTo = vi.fn();
    window.history.replaceState({}, '', '/?demo=moon-landing');
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline'));
    globalThis.Audio = class {
      play() { return Promise.resolve(); }
      pause() {}
    };
    window.HTMLMediaElement.prototype.play = () => Promise.resolve();
    window.HTMLMediaElement.prototype.pause = () => {};
  });

  it('renders the moon-landing entry, trailer, and opening cold-open cleanly', async () => {
    render(<LiteApp />);
    expect(screen.getByText(/Shadows on the Sea of Tranquility/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Play Moon Landing Investigation/i }));
    fireEvent.click(await screen.findByRole('button', { name: /I Understand — Proceed/i }));
    fireEvent.click(await screen.findByRole('button', { name: /Play Mission \(Trailer \+ Narration\)/i }));
    await waitFor(() => {
      expect(screen.getByText(/Did We Actually Walk on the Moon/i)).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: /Start First Question/i }));
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Welcome to the Archive Desk/i })).toBeTruthy();
    });
  });

  it('auto-resumes moon-landing at saved stepIndex after a page refresh', async () => {
    window.sessionStorage.setItem(
      'ct_lite_resume_v1',
      JSON.stringify({ packageId: 'moon-landing-forensics-demo', view: 'runner', stepIndex: 1 })
    );
    render(<LiteApp />);
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Why Risk Billions on a 1960s Moon Shot\?/i })).toBeTruthy();
    });
  });
});

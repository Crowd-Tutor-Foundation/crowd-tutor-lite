// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import RecallToolsWidget from './RecallToolsWidget.jsx';

const SAMPLE = {
  id: 'ep-test-active',
  elaborativeCue: 'Picture a hand-fan pinned at St. George’s Square.',
  hideCueOnRecall: true,
  sequenceSteps: [
    'Step One: River crossing',
    'Step Two: Central spine',
    'Step Three: Pin the square',
  ],
};

describe('RecallToolsWidget', () => {
  it('toggles elaborativeCue visibility for delayed recall', () => {
    render(<RecallToolsWidget activity={SAMPLE} />);
    expect(screen.getByText(/Picture a hand-fan pinned/i)).toBeTruthy();

    fireEvent.click(screen.getByTestId('toggle-recall-cue'));
    expect(screen.queryByText(/Picture a hand-fan pinned/i)).toBeNull();
    expect(screen.getByText(/Cue hidden for active retrieval/i)).toBeTruthy();

    fireEvent.click(screen.getByTestId('toggle-recall-cue'));
    expect(screen.getByText(/Picture a hand-fan pinned/i)).toBeTruthy();
  });

  it('opens procedural sequence recall and checks reordered steps', () => {
    render(<RecallToolsWidget activity={SAMPLE} />);
    fireEvent.click(screen.getByTestId('toggle-sequence-recall'));
    expect(screen.getByTestId('sequence-recall-panel')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: /Check Order/i }));
    expect(screen.getByText(/steps in the right spot|Exact sequence locked in/i)).toBeTruthy();
  });
});

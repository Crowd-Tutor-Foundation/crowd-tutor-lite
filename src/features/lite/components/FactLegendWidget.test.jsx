// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FactLegendWidget from './FactLegendWidget.jsx';

const TREE_ITEMS = [
  {
    id: 't1',
    claim: 'Claim under investigation',
    status: 'confirmed',
    sources: [{ title: 'NASA Archive', url: 'https://www.nasa.gov/' }],
    reasoningTree: {
      prompt: 'Level 1: What is your first instinct?',
      options: [
        {
          id: 'l1-wrong',
          label: 'Assume it is impossible without checking',
          feedback: 'Let us examine one layer deeper with archival evidence.',
          next: {
            prompt: 'Level 2: Which test checks the claim independently?',
            options: [
              {
                id: 'l2-axiom',
                label: 'Measure with independent instruments worldwide',
                resolves: true,
                axiom: 'Claims testable by independent observers outrank single-agency statements.',
              },
            ],
          },
        },
      ],
    },
  },
];

describe('FactLegendWidget progressive reasoning tree', () => {
  it('branches progressively down to the axiom with source links and calls onUpdateStatus', () => {
    const onUpdate = vi.fn();
    render(<FactLegendWidget items={TREE_ITEMS} onUpdateStatus={onUpdate} />);

    expect(screen.getByText(/Level 1 \/ 4/i)).toBeTruthy();
    expect(screen.getByText(/NASA Archive/i)).toBeTruthy();

    fireEvent.click(screen.getByText(/Assume it is impossible without checking/i));
    expect(screen.getByText(/Level 2 \/ 4/i)).toBeTruthy();
    expect(screen.getByText(/examine one layer deeper/i)).toBeTruthy();

    fireEvent.click(screen.getByText(/Measure with independent instruments worldwide/i));
    expect(screen.getByText(/Axiom Reached/i)).toBeTruthy();
    expect(screen.getByText(/1 \/ 1 verified/i)).toBeTruthy();
    expect(onUpdate).toHaveBeenLastCalledWith(expect.objectContaining({ allCorrect: true }));
  });
});

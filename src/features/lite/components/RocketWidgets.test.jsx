// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import RocketAnatomyWidget from './RocketAnatomyWidget.jsx';
import LaunchThrustSimWidget from './LaunchThrustSimWidget.jsx';

describe('RocketAnatomyWidget', () => {
  it('matches rocket parts and calls onComplete when all parts are matched', () => {
    const onComplete = vi.fn();
    render(<RocketAnatomyWidget onComplete={onComplete} />);
    expect(screen.getByText(/0 \/ 5 parts matched/i)).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Nose Cone' }));
    expect(screen.getByText(/1 \/ 5 parts matched/i)).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Payload Bay' }));
    fireEvent.click(screen.getByRole('button', { name: 'Fuel & Oxidizer Tanks' }));
    fireEvent.click(screen.getByRole('button', { name: 'Engine Nozzle' }));
    fireEvent.click(screen.getByRole('button', { name: 'Fins' }));

    expect(screen.getByText(/5 \/ 5 parts matched/i)).toBeTruthy();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

describe('LaunchThrustSimWidget', () => {
  it('simulates failure on heavy load and reaches orbit with thrust + staging', () => {
    const onComplete = vi.fn();
    render(<LaunchThrustSimWidget onComplete={onComplete} />);

    // Default thrust=55, payload=40, staging=false -> margin = -10 (stuck on pad)
    fireEvent.click(screen.getByTestId('launch-rocket-btn'));
    expect(screen.getByText(/Too heavy to lift off!/i)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();

    // Turn on booster staging (+28) -> margin = +18 (reaches space!)
    fireEvent.click(screen.getByLabelText(/Drop Empty Booster Stage/i));
    fireEvent.click(screen.getByTestId('launch-rocket-btn'));
    expect(screen.getByText(/reached SPACE|ORBIT ACHIEVED/i)).toBeTruthy();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

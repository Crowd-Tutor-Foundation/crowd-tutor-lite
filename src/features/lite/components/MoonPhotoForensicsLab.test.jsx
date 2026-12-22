// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import MoonPhotoForensicsLab from './MoonPhotoForensicsLab.jsx';

describe('MoonPhotoForensicsLab', () => {
  it('verifies all 3 viral Moon Landing photo claims and triggers onComplete', () => {
    const onComplete = vi.fn();
    render(<MoonPhotoForensicsLab onComplete={onComplete} />);

    // Case 1: wrong then right
    fireEvent.click(screen.getByText(/hidden studio fan/i));
    expect(screen.getByText(/Watch the video frames/i)).toBeTruthy();
    expect(onComplete).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText(/horizontal L-shaped metal rod/i));
    expect(screen.getByText(/1 \/ 3 claims investigated/i)).toBeTruthy();

    // Case 2
    fireEvent.click(screen.getByRole('button', { name: /Case 2/i }));
    fireEvent.click(screen.getByText(/Camera shutter speed was set fast/i));
    expect(screen.getByText(/2 \/ 3 claims investigated/i)).toBeTruthy();

    // Case 3
    fireEvent.click(screen.getByRole('button', { name: /Case 3/i }));
    fireEvent.click(screen.getByText(/Uneven hills, slopes, and camera perspective/i));
    expect(screen.getByText(/3 \/ 3 claims investigated/i)).toBeTruthy();
    expect(onComplete).toHaveBeenCalledTimes(1);
  });
});

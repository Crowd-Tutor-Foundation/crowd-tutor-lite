import { describe, it, expect } from 'vitest';
import { evaluateRadarProximity, formatDistanceMeters } from './radarDiscovery.js';

describe('radarDiscovery', () => {
  const stops = [
    { id: 's1', title: 'River Bend', lat: 43.5427, lng: -80.2452, radiusMeters: 150 },
    { id: 's2', title: 'Basilica Hill', lat: 43.5468, lng: -80.2512, radiusMeters: 120 },
  ];

  it('reveals nearby stops under fog of war and keeps previously discovered stops visible', () => {
    // Standing right at s1, far from s2
    const { withDistances, newlyDiscovered } = evaluateRadarProximity(
      { lat: 43.5427, lng: -80.2452 },
      stops,
      []
    );
    expect(newlyDiscovered).toEqual(['s1']);
    expect(withDistances.find((s) => s.id === 's1').isDiscovered).toBe(true);
    expect(withDistances.find((s) => s.id === 's2').isDiscovered).toBe(false);

    // Later at home (null coords): s1 remains permanently discovered
    const later = evaluateRadarProximity(null, stops, ['s1']);
    expect(later.withDistances.find((s) => s.id === 's1').isDiscovered).toBe(true);
    expect(later.withDistances.find((s) => s.id === 's2').isDiscovered).toBe(false);
  });

  it('formats distances cleanly', () => {
    expect(formatDistanceMeters(null)).toBe('—');
    expect(formatDistanceMeters(85)).toBe('85 m');
    expect(formatDistanceMeters(1500)).toBe('1.5 km');
  });
});

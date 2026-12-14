import { describe, it, expect } from 'vitest';
import {
  haversineDistanceMeters,
  evaluateAccessGate,
  buildQrAccessUrl,
  parseQrAccessFragment,
} from './geoGate.js';

describe('Crowd Tutor Lite geoGate utilities', () => {
  const uogCenter = { lat: 43.5327, lng: -80.2262 };
  const nearbyPoint = { lat: 43.5329, lng: -80.2262 }; // ~22m away
  const farPoint = { lat: 43.54, lng: -80.2262 }; // ~812m away

  it('computes reasonable Haversine distances', () => {
    expect(haversineDistanceMeters(uogCenter, uogCenter)).toBe(0);
    const nearDist = haversineDistanceMeters(uogCenter, nearbyPoint);
    expect(nearDist).toBeGreaterThan(15);
    expect(nearDist).toBeLessThan(35);

    const farDist = haversineDistanceMeters(uogCenter, farPoint);
    expect(farDist).toBeGreaterThan(700);
  });

  it('enforces expiry timestamps', () => {
    const now = Date.parse('2026-12-13T12:00:00Z');
    expect(evaluateAccessGate({ expiresAt: '2026-12-13T12:10:00Z' }, { nowMs: now }).allowed).toBe(true);
    expect(evaluateAccessGate({ expiresAt: '2026-12-13T11:59:59Z' }, { nowMs: now })).toEqual({
      allowed: false,
      reason: 'expired',
    });
  });

  it('enforces geo-lock radius and handles missing location', () => {
    const gate = { geoLock: { ...uogCenter, radiusMeters: 100 } };

    expect(evaluateAccessGate(gate, { userCoords: null })).toEqual({
      allowed: false,
      reason: 'location_required',
    });

    const inside = evaluateAccessGate(gate, { userCoords: nearbyPoint });
    expect(inside.allowed).toBe(true);
    expect(inside.distanceMeters).toBeLessThan(100);

    const outside = evaluateAccessGate(gate, { userCoords: farPoint });
    expect(outside.allowed).toBe(false);
    expect(outside.reason).toBe('outside_radius');
  });

  it('round-trips QR access parameters safely in the URL hash fragment', () => {
    const url = buildQrAccessUrl({
      baseUrl: 'https://lite.crowdtutor.org/',
      packageUrl: 'https://edstudio.crowdtutor.org/packages/bio101/v1/package.enc.json',
      contentKey: 'secret-content-key',
      expiresAt: '2026-12-13T13:00:00Z',
      geoLock: { lat: 43.5327, lng: -80.2262, radiusMeters: 75 },
    });

    expect(url).toContain('#pkg=');
    expect(url.split('#')[0]).not.toContain('secret-content-key');

    const parsed = parseQrAccessFragment(url);
    expect(parsed).toEqual({
      packageUrl: 'https://edstudio.crowdtutor.org/packages/bio101/v1/package.enc.json',
      contentKey: 'secret-content-key',
      expiresAt: '2026-12-13T13:00:00Z',
      geoLock: { lat: 43.5327, lng: -80.2262, radiusMeters: 75 },
    });
  });
});

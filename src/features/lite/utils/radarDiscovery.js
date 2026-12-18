import { haversineDistanceMeters } from './geoGate.js';

const RADAR_STORAGE_KEY = 'ct_lite_radar_discovered_v1';

/**
 * Return stops within their discovery radius of `userCoords` that are not yet discovered,
 * plus distance metadata for all stops.
 */
export function evaluateRadarProximity(userCoords, stops = [], discoveredIds = []) {
  const discoveredSet = new Set(discoveredIds || []);
  const newlyDiscovered = [];
  const withDistances = (stops || []).map((stop) => {
    const distanceMeters =
      userCoords && typeof userCoords.lat === 'number' && typeof userCoords.lng === 'number'
        ? Math.round(haversineDistanceMeters(userCoords, { lat: stop.lat, lng: stop.lng }))
        : null;
    const radius = Number(stop.radiusMeters || 120);
    const inRange = distanceMeters !== null && distanceMeters <= radius;
    const isDiscovered = discoveredSet.has(stop.id) || inRange;
    if (inRange && !discoveredSet.has(stop.id)) {
      newlyDiscovered.push(stop.id);
    }
    return {
      ...stop,
      distanceMeters,
      inRange,
      isDiscovered,
    };
  });

  return { withDistances, newlyDiscovered };
}

export function formatDistanceMeters(meters) {
  if (meters === null || meters === undefined || !Number.isFinite(meters)) return '—';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

export function loadDiscoveredStopIds() {
  try {
    const raw = globalThis.localStorage?.getItem(RADAR_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDiscoveredStopIds(ids) {
  try {
    globalThis.localStorage?.setItem(RADAR_STORAGE_KEY, JSON.stringify(Array.from(new Set(ids))));
  } catch {
    // Ignore storage quota errors
  }
}

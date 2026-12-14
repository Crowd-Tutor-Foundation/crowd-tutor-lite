/**
 * Best-effort classroom geo-lock, QR expiry validator, and URL fragment
 * builder/parser for Crowd Tutor Lite.
 *
 * NOTE: Client-side geolocation and timestamps provide casual classroom
 * friction only (not hard DRM), since browsers allow spoofing.
 * Using URL fragments (`#...`) ensures content keys are NEVER transmitted
 * to static servers in HTTP request logs.
 */

const EARTH_RADIUS_METERS = 6_371_000;

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

/**
 * Compute great-circle distance in meters between two WGS-84 coordinates
 * using the Haversine formula.
 *
 * @param {{ lat: number, lng: number }} a
 * @param {{ lat: number, lng: number }} b
 * @returns {number}
 */
export function haversineDistanceMeters(a, b) {
  if (
    !a ||
    !b ||
    typeof a.lat !== 'number' ||
    typeof a.lng !== 'number' ||
    typeof b.lat !== 'number' ||
    typeof b.lng !== 'number'
  ) {
    throw new Error('Both coordinates must contain numeric lat and lng values.');
  }

  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_METERS * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Evaluate whether a classroom QR payload is currently valid given time and
 * optional user coordinates.
 *
 * @param {{
 *   expiresAt?: string | number,
 *   geoLock?: { lat: number, lng: number, radiusMeters: number } | null
 * }} gate
 * @param {{
 *   nowMs?: number,
 *   userCoords?: { lat: number, lng: number } | null
 * }} [context]
 * @returns {{ allowed: boolean, reason?: string, distanceMeters?: number }}
 */
export function evaluateAccessGate(gate = {}, { nowMs = Date.now(), userCoords = null } = {}) {
  if (gate.expiresAt !== undefined && gate.expiresAt !== null) {
    const expiryMs =
      typeof gate.expiresAt === 'number' ? gate.expiresAt : Date.parse(gate.expiresAt);
    if (Number.isNaN(expiryMs)) {
      return { allowed: false, reason: 'invalid_expiry' };
    }
    if (nowMs > expiryMs) {
      return { allowed: false, reason: 'expired' };
    }
  }

  if (gate.geoLock) {
    const { lat, lng, radiusMeters } = gate.geoLock;
    if (typeof lat !== 'number' || typeof lng !== 'number' || typeof radiusMeters !== 'number') {
      return { allowed: false, reason: 'invalid_geolock' };
    }
    if (!userCoords) {
      return { allowed: false, reason: 'location_required' };
    }
    const distanceMeters = haversineDistanceMeters(userCoords, { lat, lng });
    if (distanceMeters > radiusMeters) {
      return { allowed: false, reason: 'outside_radius', distanceMeters };
    }
    return { allowed: true, distanceMeters };
  }

  return { allowed: true };
}

/**
 * Build a full URL with parameters placed in the hash fragment (`#...`) so
 * sensitive content keys never hit HTTP server access logs.
 *
 * @param {{
 *   baseUrl: string,
 *   packageUrl: string,
 *   contentKey?: string,
 *   expiresAt?: string,
 *   geoLock?: { lat: number, lng: number, radiusMeters: number } | null
 * }} params
 * @returns {string}
 */
export function buildQrAccessUrl({ baseUrl, packageUrl, contentKey, expiresAt, geoLock }) {
  const fragment = new URLSearchParams();
  fragment.set('pkg', packageUrl);
  if (contentKey) fragment.set('k', contentKey);
  if (expiresAt) fragment.set('exp', expiresAt);
  if (geoLock) {
    fragment.set('geo', `${geoLock.lat},${geoLock.lng},${geoLock.radiusMeters}`);
  }
  const cleanBase = baseUrl.split('#')[0];
  return `${cleanBase}#${fragment.toString()}`;
}

/**
 * Parse a QR access URL hash fragment back into structured parameters.
 *
 * @param {string} hashOrUrl
 * @returns {{
 *   packageUrl: string | null,
 *   contentKey: string | null,
 *   expiresAt: string | null,
 *   geoLock: { lat: number, lng: number, radiusMeters: number } | null
 * }}
 */
export function parseQrAccessFragment(hashOrUrl) {
  const hashIndex = hashOrUrl.indexOf('#');
  const rawHash = hashIndex >= 0 ? hashOrUrl.slice(hashIndex + 1) : hashOrUrl;
  const params = new URLSearchParams(rawHash);

  let geoLock = null;
  const geoRaw = params.get('geo');
  if (geoRaw) {
    const parts = geoRaw.split(',').map(Number);
    if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
      geoLock = { lat: parts[0], lng: parts[1], radiusMeters: parts[2] };
    }
  }

  return {
    packageUrl: params.get('pkg'),
    contentKey: params.get('k'),
    expiresAt: params.get('exp'),
    geoLock,
  };
}

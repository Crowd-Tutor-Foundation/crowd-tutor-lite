/**
 * Shared schema & lightweight runtime validators for Crowd Tutor Lite
 * and Educator Studio (edstudio.crowdtutor.org).
 *
 * Canonical MMMAAP modes per docs/mmmaap_framework.md:
 *   1. multisensory  (M1) - Dual-coding & perceptual-motor grounding
 *   2. motivational  (M2) - Curiosity gaps & cognitive disequilibrium
 *   3. meaningful    (M3) - Etymology, discovery lineage & narrative arc
 *   4. active        (A1) - Two-phase engine: Slow encoding + Rapid retrieval
 *   5. applied       (A2) - Hierarchical mastery ladder (Medium / Easy / Hard)
 *   6. peer          (P1) - Transactive build-ons, rubrics & Invitation Leaves
 *
 * ZERO imports from Firebase, Three.js, React Three Fiber, or Capacitor.
 * Safe for both browser (GitHub Pages) and Node.js runtimes.
 */

export const PACKAGE_SCHEMA_VERSION = '2.0.0';
export const ENVELOPE_FORMAT = 'ctlog-envelope-v1';
export const WRAPPED_KEY_FORMAT = 'ctkey-v1';

/**
 * Valid canonical MMMAAP instructional modes.
 */
export const MMMAAP_PHASES = Object.freeze([
  'multisensory',
  'motivational',
  'meaningful',
  'active',
  'applied',
  'peer',
]);

/**
 * Validate that a lesson package matches the canonical MMMAAP contract.
 * Returns { valid: boolean, errors: string[] }.
 *
 * @param {unknown} pkg
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateMmmaapPackage(pkg) {
  const errors = [];

  if (!pkg || typeof pkg !== 'object') {
    return { valid: false, errors: ['Package must be a non-null object.'] };
  }

  if (typeof pkg.packageId !== 'string' || !pkg.packageId.trim()) {
    errors.push('packageId must be a non-empty string.');
  }

  if (typeof pkg.version !== 'number' || !Number.isInteger(pkg.version) || pkg.version < 1) {
    errors.push('version must be a positive integer.');
  }

  if (typeof pkg.title !== 'string' || !pkg.title.trim()) {
    errors.push('title must be a non-empty string.');
  }

  if (!Array.isArray(pkg.concepts)) {
    errors.push('concepts must be an array.');
  } else {
    const conceptIds = new Set();
    pkg.concepts.forEach((concept, idx) => {
      if (!concept || typeof concept !== 'object') {
        errors.push(`concepts[${idx}] must be an object.`);
        return;
      }
      if (typeof concept.id !== 'string' || !concept.id.trim()) {
        errors.push(`concepts[${idx}].id must be a non-empty string.`);
      } else if (conceptIds.has(concept.id)) {
        errors.push(`Duplicate concept id: "${concept.id}".`);
      } else {
        conceptIds.add(concept.id);
      }
      if (typeof concept.title !== 'string' || !concept.title.trim()) {
        errors.push(`concepts[${idx}].title must be a non-empty string.`);
      }
      if (concept.prerequisites !== undefined && !Array.isArray(concept.prerequisites)) {
        errors.push(`concepts[${idx}].prerequisites must be an array if provided.`);
      }
    });
  }

  if (!Array.isArray(pkg.activities)) {
    errors.push('activities must be an array.');
  } else {
    pkg.activities.forEach((activity, idx) => {
      if (!activity || typeof activity !== 'object') {
        errors.push(`activities[${idx}] must be an object.`);
        return;
      }
      if (typeof activity.id !== 'string' || !activity.id.trim()) {
        errors.push(`activities[${idx}].id must be a non-empty string.`);
      }
      if (!MMMAAP_PHASES.includes(activity.phase)) {
        errors.push(`activities[${idx}].phase must be one of: ${MMMAAP_PHASES.join(', ')}.`);
      }
      if (typeof activity.conceptId !== 'string' || !activity.conceptId.trim()) {
        errors.push(`activities[${idx}].conceptId must be a non-empty string.`);
      }
    });
  }

  if (pkg.telemetryRecipients !== undefined) {
    if (!Array.isArray(pkg.telemetryRecipients)) {
      errors.push('telemetryRecipients must be an array if provided.');
    } else {
      pkg.telemetryRecipients.forEach((recipient, idx) => {
        if (!recipient || typeof recipient !== 'object') {
          errors.push(`telemetryRecipients[${idx}] must be an object.`);
          return;
        }
        if (typeof recipient.keyId !== 'string' || !recipient.keyId.trim()) {
          errors.push(`telemetryRecipients[${idx}].keyId must be a non-empty string.`);
        }
        if (!recipient.publicKeyJwk || typeof recipient.publicKeyJwk !== 'object') {
          errors.push(`telemetryRecipients[${idx}].publicKeyJwk must be a JWK object.`);
        }
      });
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Create a normalized telemetry session payload with zero PII fields.
 *
 * @param {{ packageId: string, packageVersion: number, sessionId: string, events?: Array<object> }} params
 */
export function createTelemetrySession({ packageId, packageVersion, sessionId, events = [] }) {
  return {
    schemaVersion: PACKAGE_SCHEMA_VERSION,
    packageId,
    packageVersion,
    sessionId,
    startedAt: new Date().toISOString(),
    events: Array.isArray(events) ? events : [],
  };
}

/**
 * Validate an encrypted multi-recipient telemetry envelope.
 *
 * @param {unknown} envelope
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateEncryptedEnvelope(envelope) {
  const errors = [];

  if (!envelope || typeof envelope !== 'object') {
    return { valid: false, errors: ['Envelope must be a non-null object.'] };
  }
  if (envelope.format !== ENVELOPE_FORMAT) {
    errors.push(`format must equal "${ENVELOPE_FORMAT}".`);
  }
  if (typeof envelope.packageId !== 'string' || !envelope.packageId.trim()) {
    errors.push('packageId must be a non-empty string.');
  }
  if (typeof envelope.iv !== 'string' || !envelope.iv) {
    errors.push('iv must be a base64 string.');
  }
  if (typeof envelope.ciphertext !== 'string' || !envelope.ciphertext) {
    errors.push('ciphertext must be a base64 string.');
  }
  if (!Array.isArray(envelope.recipients) || envelope.recipients.length === 0) {
    errors.push('recipients must be a non-empty array.');
  } else {
    envelope.recipients.forEach((r, idx) => {
      if (!r || typeof r !== 'object') {
        errors.push(`recipients[${idx}] must be an object.`);
        return;
      }
      if (typeof r.keyId !== 'string' || !r.keyId.trim()) {
        errors.push(`recipients[${idx}].keyId must be a non-empty string.`);
      }
      if (typeof r.wrappedKey !== 'string' || !r.wrappedKey) {
        errors.push(`recipients[${idx}].wrappedKey must be a base64 string.`);
      }
    });
  }

  return { valid: errors.length === 0, errors };
}

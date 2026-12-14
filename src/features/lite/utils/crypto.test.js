// @vitest-environment node
import { webcrypto } from 'node:crypto';
import { describe, it, expect, beforeAll } from 'vitest';

beforeAll(() => {
  if (!globalThis.crypto?.subtle) {
    Object.defineProperty(globalThis, 'crypto', { value: webcrypto, configurable: true });
  }
});
import {
  generateTelemetryKeyPair,
  wrapPrivateKeyWithPassphrase,
  unwrapPrivateKeyWithPassphrase,
  encryptForRecipients,
  decryptForRecipient,
  generateLocalDeviceKey,
  encryptWithKey,
  decryptWithKey,
} from './crypto.js';
import {
  validateMmmaapPackage,
  validateEncryptedEnvelope,
  createTelemetrySession,
} from '../schema/mmmaapPackage.js';

describe('Crowd Tutor Lite crypto & schema utilities', () => {
  it('wraps and unwraps a private key with a passphrase (and rejects wrong passphrase)', async () => {
    const keyPair = await generateTelemetryKeyPair({ label: 'Prof. Ada' });

    const wrapped = await wrapPrivateKeyWithPassphrase({
      ...keyPair,
      passphrase: 'correct-horse-battery-staple',
      iterations: 1000, // Keep unit tests fast
    });

    expect(wrapped.format).toBe('ctkey-v1');
    expect(wrapped.keyId).toBe(keyPair.keyId);
    expect(wrapped.encryptedPrivateKey).toBeTruthy();
    expect(wrapped.encryptedPrivateKey).not.toContain(keyPair.privateKeyJwk.d);

    const unwrapped = await unwrapPrivateKeyWithPassphrase(
      wrapped,
      'correct-horse-battery-staple'
    );
    expect(unwrapped.keyId).toBe(keyPair.keyId);
    expect(unwrapped.privateKeyJwk.d).toBe(keyPair.privateKeyJwk.d);

    await expect(
      unwrapPrivateKeyWithPassphrase(wrapped, 'wrong-passphrase')
    ).rejects.toThrow();
  });

  it('encrypts telemetry for multiple recipients (PI + Escrow) and both decrypt cleanly', async () => {
    const pi = await generateTelemetryKeyPair({ label: 'Faculty PI' });
    const escrow = await generateTelemetryKeyPair({ label: 'Department Escrow' });
    const outsider = await generateTelemetryKeyPair({ label: 'Unauthorized' });

    const session = createTelemetrySession({
      packageId: 'pkg-bio-101',
      packageVersion: 1,
      sessionId: 'anon-session-42',
      events: [{ type: 'answer', conceptId: 'c1', correct: true }],
    });

    const envelope = await encryptForRecipients({
      packageId: 'pkg-bio-101',
      payload: session,
      recipients: [pi, escrow],
    });

    expect(validateEncryptedEnvelope(envelope).valid).toBe(true);
    expect(JSON.stringify(envelope)).not.toContain('anon-session-42');

    const byPi = await decryptForRecipient(envelope, pi);
    const byEscrow = await decryptForRecipient(envelope, escrow);

    expect(byPi).toEqual(session);
    expect(byEscrow).toEqual(session);

    await expect(decryptForRecipient(envelope, outsider)).rejects.toThrow(/No wrapped key/);
  });

  it('creates a non-extractable local device key and round-trips encrypted data', async () => {
    const deviceKey = await generateLocalDeviceKey();
    expect(deviceKey.extractable).toBe(false);

    const secret = { lesson: 'Cell Division', slides: [1, 2, 3] };
    const encrypted = await encryptWithKey(deviceKey, secret);
    expect(encrypted.ciphertext).not.toContain('Cell Division');

    const decrypted = await decryptWithKey(deviceKey, encrypted);
    expect(decrypted).toEqual(secret);
  });

  it('validates MMMAAP package schemas and catches invalid entries', () => {
    const validPkg = {
      packageId: 'pkg-uog-01',
      version: 1,
      title: 'Intro to Neuroplasticity',
      concepts: [{ id: 'c1', title: 'Synaptic Pruning', prerequisites: [] }],
      activities: [{ id: 'a1', conceptId: 'c1', phase: 'meaningful', prompt: 'Origin & roots?' }],
    };
    expect(validateMmmaapPackage(validPkg)).toEqual({ valid: true, errors: [] });

    const invalidPkg = {
      packageId: '',
      version: 0,
      title: '',
      concepts: [{ id: 'c1', title: 'A' }, { id: 'c1', title: 'Dup' }],
      activities: [{ id: 'a1', conceptId: 'c1', phase: 'invalid_phase' }],
    };
    const result = validateMmmaapPackage(invalidPkg);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(4);
  });
});

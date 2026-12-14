/**
 * Zero-dependency Web Crypto utilities for Crowd Tutor Lite & Educator Studio.
 *
 * Capabilities:
 * - RSA-OAEP-2048 (SHA-256) keypair generation for faculty / escrow recipients
 * - Multi-recipient hybrid envelope encryption (AES-GCM-256 DEK wrapped per public key)
 * - Passphrase-protected private key wrapping (.ctkey.json) using PBKDF2 + AES-GCM-256
 * - Non-extractable local AES-GCM key generation for IndexedDB at-rest re-encryption
 *
 * Works natively in modern browsers and Node.js 19+ (globalThis.crypto.subtle).
 */

import { ENVELOPE_FORMAT, WRAPPED_KEY_FORMAT } from '../schema/mmmaapPackage.js';

const DEFAULT_PBKDF2_ITERATIONS = 600_000;
const RSA_MODULUS_LENGTH = 2048;
const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function getSubtle() {
  if (!globalThis.crypto || !globalThis.crypto.subtle) {
    throw new Error('Web Crypto API (crypto.subtle) is not available in this environment.');
  }
  return globalThis.crypto.subtle;
}

/**
 * Convert ArrayBuffer / Uint8Array to standard Base64 string.
 * @param {ArrayBuffer | Uint8Array} buffer
 * @returns {string}
 */
export function bytesToBase64(buffer) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  if (typeof globalThis.Buffer !== 'undefined') {
    return globalThis.Buffer.from(bytes).toString('base64');
  }
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

/**
 * Convert Base64 string to Uint8Array.
 * @param {string} base64
 * @returns {Uint8Array}
 */
export function base64ToBytes(base64) {
  if (typeof globalThis.Buffer !== 'undefined') {
    return new Uint8Array(globalThis.Buffer.from(base64, 'base64'));
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Compute a short SHA-256 fingerprint ID for a public key JWK.
 * Used as a human-verifiable keyId (e.g., for backup checks & multi-recipient lookup).
 *
 * @param {JsonWebKey} publicKeyJwk
 * @returns {Promise<string>}
 */
export async function computeKeyFingerprint(publicKeyJwk) {
  const subtle = getSubtle();
  const canonical = JSON.stringify({
    kty: publicKeyJwk.kty,
    n: publicKeyJwk.n,
    e: publicKeyJwk.e,
  });
  const digest = await subtle.digest('SHA-256', textEncoder.encode(canonical));
  const hex = Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  return hex.slice(0, 16).toUpperCase();
}

/**
 * Generate an RSA-OAEP-2048 (SHA-256) keypair exported as JWKs with a short keyId.
 *
 * @param {{ label?: string }} [options]
 * @returns {Promise<{ keyId: string, label: string, createdAt: string, publicKeyJwk: JsonWebKey, privateKeyJwk: JsonWebKey }>}
 */
export async function generateTelemetryKeyPair({ label = 'Primary Instructor' } = {}) {
  const subtle = getSubtle();
  const keyPair = await subtle.generateKey(
    {
      name: 'RSA-OAEP',
      modulusLength: RSA_MODULUS_LENGTH,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: 'SHA-256',
    },
    true,
    ['encrypt', 'decrypt']
  );

  const publicKeyJwk = await subtle.exportKey('jwk', keyPair.publicKey);
  const privateKeyJwk = await subtle.exportKey('jwk', keyPair.privateKey);
  const keyId = await computeKeyFingerprint(publicKeyJwk);

  return {
    keyId,
    label,
    createdAt: new Date().toISOString(),
    publicKeyJwk,
    privateKeyJwk,
  };
}

/**
 * Derive an AES-GCM-256 key from a passphrase and salt using PBKDF2.
 *
 * @param {string} passphrase
 * @param {Uint8Array} salt
 * @param {number} iterations
 * @returns {Promise<CryptoKey>}
 */
async function derivePassphraseKey(passphrase, salt, iterations) {
  const subtle = getSubtle();
  const baseKey = await subtle.importKey(
    'raw',
    textEncoder.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey']
  );

  return subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Wrap a private key JWK with a user passphrase into a portable `.ctkey.json` object.
 * Never stores the plaintext private key.
 *
 * @param {{ keyId: string, label?: string, publicKeyJwk: JsonWebKey, privateKeyJwk: JsonWebKey, passphrase: string, iterations?: number }} params
 */
export async function wrapPrivateKeyWithPassphrase({
  keyId,
  label = 'Primary Instructor',
  publicKeyJwk,
  privateKeyJwk,
  passphrase,
  iterations = DEFAULT_PBKDF2_ITERATIONS,
}) {
  if (!passphrase || passphrase.length < 8) {
    throw new Error('Passphrase must be at least 8 characters long.');
  }

  const subtle = getSubtle();
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const wrappingKey = await derivePassphraseKey(passphrase, salt, iterations);

  const encrypted = await subtle.encrypt(
    { name: 'AES-GCM', iv },
    wrappingKey,
    textEncoder.encode(JSON.stringify(privateKeyJwk))
  );

  return {
    format: WRAPPED_KEY_FORMAT,
    keyId,
    label,
    createdAt: new Date().toISOString(),
    kdf: {
      name: 'PBKDF2',
      hash: 'SHA-256',
      iterations,
      salt: bytesToBase64(salt),
    },
    cipher: {
      name: 'AES-GCM',
      iv: bytesToBase64(iv),
    },
    publicKeyJwk,
    encryptedPrivateKey: bytesToBase64(encrypted),
  };
}

/**
 * Unwrap a `.ctkey.json` wrapped private key using its passphrase.
 * Throws if the passphrase is wrong or the payload was tampered with.
 *
 * @param {object} wrappedBundle
 * @param {string} passphrase
 * @returns {Promise<{ keyId: string, label: string, privateKeyJwk: JsonWebKey, publicKeyJwk: JsonWebKey }>}
 */
export async function unwrapPrivateKeyWithPassphrase(wrappedBundle, passphrase) {
  if (!wrappedBundle || wrappedBundle.format !== WRAPPED_KEY_FORMAT) {
    throw new Error(`Invalid wrapped key format. Expected "${WRAPPED_KEY_FORMAT}".`);
  }

  const subtle = getSubtle();
  const salt = base64ToBytes(wrappedBundle.kdf.salt);
  const iv = base64ToBytes(wrappedBundle.cipher.iv);
  const wrappingKey = await derivePassphraseKey(passphrase, salt, wrappedBundle.kdf.iterations);

  const decrypted = await subtle.decrypt(
    { name: 'AES-GCM', iv },
    wrappingKey,
    base64ToBytes(wrappedBundle.encryptedPrivateKey)
  );

  const privateKeyJwk = JSON.parse(textDecoder.decode(decrypted));
  return {
    keyId: wrappedBundle.keyId,
    label: wrappedBundle.label || '',
    privateKeyJwk,
    publicKeyJwk: wrappedBundle.publicKeyJwk,
  };
}

/**
 * Encrypt any JSON-serializable telemetry payload for one or more recipients
 * (e.g., Faculty PI + Department/Lab Escrow key).
 *
 * @param {{ packageId: string, payload: unknown, recipients: Array<{ keyId: string, label?: string, publicKeyJwk: JsonWebKey }> }} params
 */
export async function encryptForRecipients({ packageId, payload, recipients }) {
  if (!Array.isArray(recipients) || recipients.length === 0) {
    throw new Error('At least one recipient public key is required.');
  }

  const subtle = getSubtle();

  // 1. Generate a one-time AES-GCM-256 Data Encryption Key (DEK)
  const dek = await subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
  const rawDek = await subtle.exportKey('raw', dek);

  // 2. Encrypt payload once with the DEK
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const plaintextBytes = textEncoder.encode(JSON.stringify(payload));
  const ciphertextBuffer = await subtle.encrypt({ name: 'AES-GCM', iv }, dek, plaintextBytes);

  // 3. Wrap the DEK separately for each recipient's RSA-OAEP public key
  const wrappedRecipients = await Promise.all(
    recipients.map(async (recipient) => {
      const publicKey = await subtle.importKey(
        'jwk',
        recipient.publicKeyJwk,
        { name: 'RSA-OAEP', hash: 'SHA-256' },
        false,
        ['encrypt']
      );
      const wrappedKeyBuffer = await subtle.encrypt({ name: 'RSA-OAEP' }, publicKey, rawDek);
      return {
        keyId: recipient.keyId,
        label: recipient.label || '',
        wrappedKey: bytesToBase64(wrappedKeyBuffer),
      };
    })
  );

  return {
    format: ENVELOPE_FORMAT,
    packageId,
    createdAt: new Date().toISOString(),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(ciphertextBuffer),
    recipients: wrappedRecipients,
  };
}

/**
 * Decrypt a multi-recipient `.ctlog.enc` envelope using a matching recipient's private key JWK.
 *
 * @param {object} envelope
 * @param {{ keyId: string, privateKeyJwk: JsonWebKey }} recipient
 * @returns {Promise<any>}
 */
export async function decryptForRecipient(envelope, recipient) {
  if (!envelope || envelope.format !== ENVELOPE_FORMAT) {
    throw new Error(`Invalid envelope format. Expected "${ENVELOPE_FORMAT}".`);
  }

  const matched = envelope.recipients?.find((r) => r.keyId === recipient.keyId);
  if (!matched) {
    throw new Error(`No wrapped key found in envelope for keyId "${recipient.keyId}".`);
  }

  const subtle = getSubtle();
  const privateKey = await subtle.importKey(
    'jwk',
    recipient.privateKeyJwk,
    { name: 'RSA-OAEP', hash: 'SHA-256' },
    false,
    ['decrypt']
  );

  const rawDek = await subtle.decrypt(
    { name: 'RSA-OAEP' },
    privateKey,
    base64ToBytes(matched.wrappedKey)
  );

  const dek = await subtle.importKey('raw', rawDek, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const plaintextBuffer = await subtle.decrypt(
    { name: 'AES-GCM', iv: base64ToBytes(envelope.iv) },
    dek,
    base64ToBytes(envelope.ciphertext)
  );

  return JSON.parse(textDecoder.decode(plaintextBuffer));
}

/**
 * Generate a NON-EXTRACTABLE AES-GCM-256 key suitable for storing directly
 * inside IndexedDB to bind decrypted lesson packages to one browser profile.
 *
 * @returns {Promise<CryptoKey>}
 */
export async function generateLocalDeviceKey() {
  const subtle = getSubtle();
  return subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

/**
 * Encrypt JSON data using a CryptoKey (e.g., local non-extractable device key).
 *
 * @param {CryptoKey} key
 * @param {unknown} data
 * @returns {Promise<{ iv: string, ciphertext: string }>}
 */
export async function encryptWithKey(key, data) {
  const subtle = getSubtle();
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    textEncoder.encode(JSON.stringify(data))
  );
  return {
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(ciphertext),
  };
}

/**
 * Decrypt JSON data produced by `encryptWithKey`.
 *
 * @param {CryptoKey} key
 * @param {{ iv: string, ciphertext: string }} payload
 * @returns {Promise<any>}
 */
export async function decryptWithKey(key, payload) {
  const subtle = getSubtle();
  const plaintext = await subtle.decrypt(
    { name: 'AES-GCM', iv: base64ToBytes(payload.iv) },
    key,
    base64ToBytes(payload.ciphertext)
  );
  return JSON.parse(textDecoder.decode(plaintext));
}

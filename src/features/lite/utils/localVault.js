/**
 * Browser-local encrypted package vault backed by IndexedDB and a
 * NON-EXTRACTABLE AES-GCM-256 Web Crypto key.
 *
 * When a student unlocks a lesson package via QR code, we immediately
 * re-encrypt it at rest under a local device key stored inside IndexedDB.
 * Copying the raw IndexedDB files off disk does not reveal the plaintext key.
 */

import { generateLocalDeviceKey, encryptWithKey, decryptWithKey } from './crypto.js';

const DB_NAME = 'crowd_tutor_lite_vault_v1';
const DB_VERSION = 1;
const STORE_KEYS = 'keys';
const STORE_PACKAGES = 'packages';
const DEVICE_KEY_ID = 'local-device-key';

function openVaultDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_KEYS)) {
        db.createObjectStore(STORE_KEYS);
      }
      if (!db.objectStoreNames.contains(STORE_PACKAGES)) {
        db.createObjectStore(STORE_PACKAGES);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function getOrCreateDeviceKey(db) {
  const existing = await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_KEYS, 'readonly');
    const req = tx.objectStore(STORE_KEYS).get(DEVICE_KEY_ID);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });

  if (existing) return existing;

  const newKey = await generateLocalDeviceKey();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_KEYS, 'readwrite');
    tx.objectStore(STORE_KEYS).put(newKey, DEVICE_KEY_ID);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
  return newKey;
}

/**
 * Encrypt and persist a lesson package in IndexedDB under the local device key.
 * @param {object} pkg
 */
export async function saveSealedPackage(pkg) {
  const db = await openVaultDb();
  const key = await getOrCreateDeviceKey(db);
  const sealed = await encryptWithKey(key, pkg);
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PACKAGES, 'readwrite');
    tx.objectStore(STORE_PACKAGES).put(
      { packageId: pkg.packageId, savedAt: new Date().toISOString(), ...sealed },
      'active'
    );
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Load and decrypt the active lesson package from IndexedDB, or null if none exists.
 * @returns {Promise<object | null>}
 */
export async function loadSealedPackage() {
  const db = await openVaultDb();
  const record = await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PACKAGES, 'readonly');
    const req = tx.objectStore(STORE_PACKAGES).get('active');
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
  if (!record) return null;

  const key = await getOrCreateDeviceKey(db);
  return decryptWithKey(key, record);
}

/**
 * Remove the stored lesson package from IndexedDB (keeps browser state clean).
 */
export async function clearSealedPackage() {
  const db = await openVaultDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PACKAGES, 'readwrite');
    tx.objectStore(STORE_PACKAGES).delete('active');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

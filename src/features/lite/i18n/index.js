import enCA from './en-CA.js';
import frCA from './fr-CA.js';

const DICTIONARIES = {
  'en-CA': enCA,
  'fr-CA': frCA,
};

export const DEFAULT_LOCALE = 'en-CA';
export const SUPPORTED_LOCALES = ['en-CA', 'fr-CA'];

/**
 * Resolve a localized UI string with fallback to en-CA, then the raw key.
 * @param {string} key
 * @param {string} [locale='en-CA']
 */
export function t(key, locale = DEFAULT_LOCALE) {
  const dict = DICTIONARIES[locale] || DICTIONARIES[DEFAULT_LOCALE];
  return dict[key] ?? DICTIONARIES[DEFAULT_LOCALE][key] ?? key;
}

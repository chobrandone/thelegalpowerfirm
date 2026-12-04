import en from '@/i18n/en';
import fr from '@/i18n/fr';

export const LOCALES = ['en', 'fr'];
export const DEFAULT_LOCALE = 'en';
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const isLocale = (l) => LOCALES.includes(l);
/** The built-in UI text (see src/i18n). Use getDictionary from '@/lib/dictionary' on pages: it adds the admin's edits. */
export const getBaseDictionary = (locale) => (locale === 'fr' ? fr : en);

/** Flatten a dictionary into [{ path: 'home.heroTitle', value }] leaves (arrays use numeric keys). */
export function flattenDictionary(obj, prefix = '', out = []) {
  if (typeof obj === 'string' || typeof obj === 'number') out.push({ path: prefix, value: obj });
  else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) flattenDictionary(v, prefix ? `${prefix}.${k}` : k, out);
  }
  return out;
}

/** Pick the localized column of a DB record, e.g. tr(service, 'title', 'fr') → service.titleFr */
export function tr(record, field, locale) {
  if (!record) return '';
  const suffix = locale === 'fr' ? 'Fr' : 'En';
  return record[field + suffix] || record[field + 'En'] || '';
}

/** Localized href: lp('fr', '/about') → '/fr/about' */
export function lp(locale, path = '/') {
  return `/${locale}${path === '/' ? '' : path}`;
}

/** Split text stored with blank lines into paragraphs, or newlines into list items */
export const paragraphs = (text = '') => text.split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);
export const lines = (text = '') => text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

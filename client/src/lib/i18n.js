import en from '@/i18n/en';
import fr from '@/i18n/fr';

export const LOCALES = ['en', 'fr'];
export const DEFAULT_LOCALE = 'en';
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const isLocale = (l) => LOCALES.includes(l);
export const getDictionary = (locale) => (locale === 'fr' ? fr : en);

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

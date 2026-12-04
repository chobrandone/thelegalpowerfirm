import 'server-only';
import { cache } from 'react';
import { prisma } from '@/lib/prisma';
import { getBaseDictionary } from '@/lib/i18n';

function setPath(target, path, value) {
  const keys = path.split('.');
  let node = target;
  for (let i = 0; i < keys.length - 1; i++) {
    if (node == null || typeof node !== 'object' || !(keys[i] in node)) return; // unknown key: ignore
    node = node[keys[i]];
  }
  const last = keys.at(-1);
  if (node == null || typeof node !== 'object' || !(last in node)) return;
  node[last] = typeof node[last] === 'number' ? Number(value) || node[last] : value;
}

/** UI text for a locale: the built-in dictionary with the admin's edits applied. */
export const getDictionary = cache(async (locale) => {
  const dict = structuredClone(getBaseDictionary(locale));
  let rows = [];
  try {
    rows = await prisma.pageText.findMany({ where: { locale: locale === 'fr' ? 'fr' : 'en' } });
  } catch (err) {
    console.error('Page text overrides unavailable:', err.message);
  }
  for (const r of rows) setPath(dict, r.path, r.value);
  return dict;
});

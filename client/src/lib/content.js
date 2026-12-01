import { cache } from 'react';
import { prisma } from '@/lib/prisma';

export const DEFAULT_SETTINGS = {
  email: 'info@legalpowerfirm.cm',
  phone: '+237 653 332 269',
  whatsapp: '237653332269',
  addressEn: 'Yaoundé, Cameroon',
  addressFr: 'Yaoundé, Cameroun',
  hoursEn: 'Mon – Fri: 8:00 AM – 6:00 PM',
  hoursFr: 'Lun – Ven : 8 h 00 – 18 h 00',
  linkedin: '#',
  twitter: '#',
  facebook: '#',
  instagram: '#',
  notifyEmail: '',
};

export const getSettings = cache(async () => {
  const rows = await prisma.setting.findMany();
  return { ...DEFAULT_SETTINGS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
});

/** Settings with address/hours resolved to the visitor's language. */
export async function getLocalizedSettings(locale) {
  const s = await getSettings();
  const fr = locale === 'fr';
  return { ...s, address: (fr ? s.addressFr : s.addressEn) || s.addressEn, hours: (fr ? s.hoursFr : s.hoursEn) || s.hoursEn };
}

const ordered = [{ sortOrder: 'asc' }, { id: 'asc' }];

export const getServices = cache(() =>
  prisma.service.findMany({ where: { published: true }, orderBy: ordered }));

export const getService = cache((slug) =>
  prisma.service.findFirst({ where: { slug, published: true } }));

export const getTeam = cache(() =>
  prisma.teamMember.findMany({ where: { published: true }, orderBy: ordered }));

export const getFaqs = cache(() =>
  prisma.faq.findMany({ where: { published: true }, orderBy: ordered }));

export const getTestimonials = cache(() =>
  prisma.testimonial.findMany({ where: { published: true }, orderBy: ordered }));

export function whatsappUrl(settings, locale) {
  const msg = locale === 'fr'
    ? 'Bonjour, je souhaiterais me renseigner sur vos services juridiques.'
    : 'Hello, I would like to inquire about your legal services.';
  return `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export const telHref = (phone = '') => `tel:${phone.replace(/[^\d+]/g, '')}`;

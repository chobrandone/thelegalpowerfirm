import Consultation from '@/views/Consultation';
import { tr } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionary';
import { getServices, getLocalizedSettings } from '@/lib/content';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = (await getDictionary(locale)).consultation;
  return { title: t.metaTitle, description: t.metaDesc, alternates: { languages: { en: '/en/consultation', fr: '/fr/consultation' } } };
}

export default async function Page({ params, searchParams }) {
  const { locale } = await params;
  const { service: slug } = await searchParams;
  const [services, settings] = await Promise.all([getServices(), getLocalizedSettings(locale)]);
  const preselected = services.find((s) => s.slug === slug);
  return (
    <Consultation
      locale={locale}
      d={(await getDictionary(locale))}
      settings={settings}
      serviceTitles={services.map((s) => tr(s, 'title', locale))}
      defaultService={preselected ? tr(preselected, 'title', locale) : ''}
    />
  );
}

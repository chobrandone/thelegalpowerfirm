import Services from '@/views/Services';
import { getDictionary } from '@/lib/dictionary';
import { getServices, getLocalizedSettings } from '@/lib/content';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = (await getDictionary(locale)).services;
  return { title: t.metaTitle, description: t.metaDesc, alternates: { languages: { en: '/en/services', fr: '/fr/services' } } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  const [services, settings] = await Promise.all([getServices(), getLocalizedSettings(locale)]);
  return <Services locale={locale} d={(await getDictionary(locale))} services={services} settings={settings} />;
}

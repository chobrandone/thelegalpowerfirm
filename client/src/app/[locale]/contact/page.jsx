import Contact from '@/views/Contact';
import { tr } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionary';
import { getServices, getLocalizedSettings } from '@/lib/content';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = (await getDictionary(locale)).contact;
  return { title: t.metaTitle, description: t.metaDesc, alternates: { languages: { en: '/en/contact', fr: '/fr/contact' } } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  const [services, settings] = await Promise.all([getServices(), getLocalizedSettings(locale)]);
  return (
    <Contact
      locale={locale}
      d={(await getDictionary(locale))}
      settings={settings}
      serviceTitles={services.map((s) => tr(s, 'title', locale))}
    />
  );
}

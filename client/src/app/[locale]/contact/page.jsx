import Contact from '@/views/Contact';
import { getDictionary, tr } from '@/lib/i18n';
import { getServices, getLocalizedSettings } from '@/lib/content';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).contact;
  return { title: t.metaTitle, description: t.metaDesc, alternates: { languages: { en: '/en/contact', fr: '/fr/contact' } } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  const [services, settings] = await Promise.all([getServices(), getLocalizedSettings(locale)]);
  return (
    <Contact
      locale={locale}
      d={getDictionary(locale)}
      settings={settings}
      serviceTitles={services.map((s) => tr(s, 'title', locale))}
    />
  );
}

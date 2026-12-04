import FAQ from '@/views/FAQ';
import { getDictionary } from '@/lib/dictionary';
import { getFaqs, getLocalizedSettings } from '@/lib/content';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = (await getDictionary(locale)).faq;
  return { title: t.metaTitle, description: t.metaDesc, alternates: { languages: { en: '/en/faq', fr: '/fr/faq' } } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  const [faqs, settings] = await Promise.all([getFaqs(), getLocalizedSettings(locale)]);
  return <FAQ locale={locale} d={(await getDictionary(locale))} faqs={faqs} settings={settings} />;
}

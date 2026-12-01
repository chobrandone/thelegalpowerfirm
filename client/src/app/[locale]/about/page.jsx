import About from '@/views/About';
import { getDictionary } from '@/lib/i18n';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).about;
  return { title: t.metaTitle, description: t.metaDesc, alternates: { languages: { en: '/en/about', fr: '/fr/about' } } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  return <About locale={locale} d={getDictionary(locale)} />;
}

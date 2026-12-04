import About from '@/views/About';
import { getDictionary } from '@/lib/dictionary';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = (await getDictionary(locale)).about;
  return { title: t.metaTitle, description: t.metaDesc, alternates: { languages: { en: '/en/about', fr: '/fr/about' } } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  return <About locale={locale} d={(await getDictionary(locale))} />;
}

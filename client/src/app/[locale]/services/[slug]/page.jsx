import { notFound } from 'next/navigation';
import ServiceDetail from '@/views/ServiceDetail';
import { tr } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionary';
import { getService, getServices, getLocalizedSettings } from '@/lib/content';

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const service = await getService(slug);
  if (!service) return {};
  return {
    title: tr(service, 'title', locale),
    description: tr(service, 'summary', locale),
    alternates: { languages: { en: `/en/services/${slug}`, fr: `/fr/services/${slug}` } },
  };
}

export default async function Page({ params }) {
  const { locale, slug } = await params;
  const [service, services, settings] = await Promise.all([getService(slug), getServices(), getLocalizedSettings(locale)]);
  if (!service) notFound();
  return <ServiceDetail locale={locale} d={(await getDictionary(locale))} service={service} services={services} settings={settings} />;
}

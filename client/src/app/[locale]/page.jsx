import Home from '@/views/Home';
import { getDictionary } from '@/lib/i18n';
import { getServices, getTeam, getTestimonials, getLocalizedSettings } from '@/lib/content';

export default async function Page({ params }) {
  const { locale } = await params;
  const [services, team, testimonials, settings] = await Promise.all([
    getServices(), getTeam(), getTestimonials(), getLocalizedSettings(locale),
  ]);
  return (
    <Home
      locale={locale}
      d={getDictionary(locale)}
      services={services}
      ipService={services.find((s) => s.slug === 'intellectual-property')}
      team={team}
      testimonials={testimonials}
      settings={settings}
    />
  );
}

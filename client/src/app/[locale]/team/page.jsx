import Team from '@/views/Team';
import { getDictionary } from '@/lib/i18n';
import { getTeam, getLocalizedSettings } from '@/lib/content';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = getDictionary(locale).team;
  return { title: t.metaTitle, description: t.metaDesc, alternates: { languages: { en: '/en/team', fr: '/fr/team' } } };
}

export default async function Page({ params }) {
  const { locale } = await params;
  const [team, settings] = await Promise.all([getTeam(), getLocalizedSettings(locale)]);
  return <Team locale={locale} d={getDictionary(locale)} team={team} settings={settings} />;
}

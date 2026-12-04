import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ScrollTop from '@/components/ScrollTop';
import { isLocale, tr } from '@/lib/i18n';
import { getDictionary } from '@/lib/dictionary';
import { getLocalizedSettings, getServices, whatsappUrl } from '@/lib/content';
import '@/styles/main.css';
import '@/styles/v2.css';

// Content comes from the database and is edited in the admin dashboard,
// so public pages are rendered on each request.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = (await getDictionary(locale));
  return {
    metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
    title: { default: t.meta.title, template: '%s | LEGAL POWER FIRM' },
    description: t.meta.description,
    alternates: { languages: { en: '/en', fr: '/fr' } },
    openGraph: { siteName: 'LEGAL POWER FIRM', locale: locale === 'fr' ? 'fr_CM' : 'en_CM', type: 'website' },
  };
}

export const viewport = { width: 'device-width', initialScale: 1 };

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const t = (await getDictionary(locale));
  const [settings, services] = await Promise.all([getLocalizedSettings(locale), getServices()]);
  const serviceLinks = services.map((s) => ({ slug: s.slug, title: tr(s, 'title', locale) }));
  const footerServices = [...services].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 6)
    .map((s) => ({ slug: s.slug, title: tr(s, 'title', locale) }));

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Raleway:wght@300;400;500;600;700&display=swap"
        />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body>
        <Navbar locale={locale} t={{ ...t.nav, tagline: t.firm.tagline }} settings={settings} services={serviceLinks} />
        <main>{children}</main>
        <Footer locale={locale} t={t.footer} tagline={t.firm.tagline} settings={settings} services={footerServices} />
        <WhatsAppButton url={whatsappUrl(settings, locale)} label={t.common.whatsapp} />
        <ScrollTop label={t.common.backToTop} />
      </body>
    </html>
  );
}

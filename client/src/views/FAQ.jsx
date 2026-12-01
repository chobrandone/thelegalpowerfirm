import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import FaqAccordion from '@/components/FaqAccordion';
import CtaSection from '@/components/CtaSection';
import Arrow from '@/components/Arrow';
import { lp, tr } from '@/lib/i18n';
import { telHref } from '@/lib/content';

const Header = ({ tag, title }) => (
  <div className="section-header">
    <span className="section-tag">{tag}</span>
    <h2 className="section-title">{title[0]} <span>{title[1]}</span></h2>
    <div className="divider" />
  </div>
);

export default function FAQ({ locale, d, faqs, settings }) {
  const t = d.faq;
  const toItem = (f) => ({ id: f.id, q: tr(f, 'question', locale), a: tr(f, 'answer', locale) });
  const groups = [
    { key: 'general', header: <Header tag={t.generalTag} title={t.generalTitle} />, items: faqs.filter((f) => f.category !== 'fees').map(toItem) },
    { key: 'fees', header: <Header tag={t.feesTag} title={t.feesTitle} />, items: faqs.filter((f) => f.category === 'fees').map(toItem) },
  ];

  const contactCard = (
    <div className="navy-card" style={{ marginTop: '30px' }}>
      <h3>{t.stillTitle}</h3>
      <p>{t.stillText}</p>
      <div className="navy-card-links">
        <a href={telHref(settings.phone)}><span><i className="fas fa-phone" /></span>{settings.phone}</a>
        <a href={`mailto:${settings.email}`}><span><i className="fas fa-envelope" /></span>{settings.email}</a>
      </div>
      <Link href={lp(locale, '/contact')} className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>{t.sendMessage} <Arrow /></Link>
    </div>
  );

  return (
    <>
      <PageBanner locale={locale} homeLabel={d.common.home} title={t.banner[0]} highlight={t.banner[1]} crumb={t.crumb} />
      <section className="section">
        <div className="container">
          <FaqAccordion groups={groups} footer={contactCard} />
        </div>
      </section>
      <CtaSection
        title={t.ctaTitle}
        text={t.ctaText}
        primary={{ href: lp(locale, '/contact'), label: d.common.contactUs }}
        secondary={{ href: telHref(settings.phone), label: d.common.callUs, icon: 'fas fa-phone', external: true }}
      />
    </>
  );
}

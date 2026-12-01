import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';
import { lp, tr } from '@/lib/i18n';
import { telHref } from '@/lib/content';

export default function Services({ locale, d, services, settings }) {
  const t = d.services;
  return (
    <>
      <PageBanner locale={locale} homeLabel={d.common.home} title={t.banner[0]} highlight={t.banner[1]} crumb={t.crumb} />

      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag" style={{ paddingLeft: 0 }}>{t.tag}</span>
            <h2 className="section-title">{t.title[0]} <span>{t.title[1]}</span></h2>
            <div className="divider" />
            <p className="section-sub">{t.sub}</p>
          </div>
        </div>
      </section>

      <section className="section section-bg" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 0.1}>
                <Link href={lp(locale, `/services/${s.slug}`)} className="service-card service-card-link">
                  <div className="sc-icon"><i className={s.icon} /></div>
                  <div className="sc-title">{tr(s, 'title', locale)}</div>
                  <p className="sc-desc">{tr(s, 'summary', locale)}</p>
                  <span className="sc-link">{d.common.learnMore} <i className="fas fa-arrow-right" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title={t.ctaTitle}
        text={t.ctaText}
        primary={{ href: lp(locale, '/consultation'), label: d.common.bookConsultation }}
        secondary={{ href: telHref(settings.phone), label: d.common.callNow, icon: 'fas fa-phone', external: true }}
      />
    </>
  );
}

import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import Reveal from '@/components/Reveal';
import Arrow from '@/components/Arrow';
import CtaSection from '@/components/CtaSection';
import { lp, tr, paragraphs, lines } from '@/lib/i18n';
import { telHref } from '@/lib/content';

export default function ServiceDetail({ locale, d, service, services, settings }) {
  const t = d.serviceDetail;
  const title = tr(service, 'title', locale);
  const body = paragraphs(tr(service, 'body', locale));
  const items = lines(tr(service, 'items', locale));
  const intro = body.length ? body : [tr(service, 'summary', locale)];
  const bookHref = `${lp(locale, '/consultation')}?service=${encodeURIComponent(service.slug)}`;

  return (
    <>
      <PageBanner
        locale={locale}
        homeLabel={d.common.home}
        title={title}
        parent={{ href: lp(locale, '/services'), label: d.services.crumb }}
        crumb={title}
      />

      <section className="section">
        <div className="container service-detail">
          <div className="sd-main">
            <Reveal>
              <div className="sd-head">
                <div className="sc-icon"><i className={service.icon} /></div>
                <div>
                  <span className="section-tag">{t.overview}</span>
                  <h2 className="section-title">{title}</h2>
                </div>
              </div>
              <div className="divider" />
              {intro.map((p, i) => <p key={i} className="prose-p">{p}</p>)}
            </Reveal>

            {items.length > 0 && (
              <Reveal>
                <h3 className="sd-subtitle">{t.ourServices}</h3>
                <div className="sd-items">
                  {items.map((item) => (
                    <div key={item} className="sd-item">
                      <i className="fas fa-check-circle" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <aside className="sd-side">
            <div className="navy-card">
              <h3>{t.askTitle}</h3>
              <p>{t.askText}</p>
              <div className="navy-card-links">
                <a href={telHref(settings.phone)}><span><i className="fas fa-phone" /></span>{settings.phone}</a>
                <a href={`mailto:${settings.email}`}><span><i className="fas fa-envelope" /></span>{settings.email}</a>
              </div>
              <Link href={bookHref} className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>{d.common.bookConsultation} <Arrow /></Link>
            </div>

            <div className="sd-areas">
              <h4>{t.otherAreas}</h4>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={lp(locale, `/services/${s.slug}`)} className={s.slug === service.slug ? 'active' : ''}>
                      <i className={s.icon} /> {tr(s, 'title', locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaSection
        title={t.ctaTitle}
        text={t.ctaText}
        primary={{ href: bookHref, label: d.common.bookConsultation }}
        secondary={{ href: telHref(settings.phone), label: d.common.callNow, icon: 'fas fa-phone', external: true }}
      />
    </>
  );
}

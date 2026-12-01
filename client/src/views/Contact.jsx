import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import Reveal from '@/components/Reveal';
import InquiryForm from '@/components/InquiryForm';
import { lp } from '@/lib/i18n';
import { whatsappUrl } from '@/lib/content';

const WA_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';

export default function Contact({ locale, d, settings, serviceTitles }) {
  const t = d.contact;
  return (
    <>
      <PageBanner locale={locale} homeLabel={d.common.home} title={t.banner[0]} highlight={t.banner[1]} />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal direction="left">
              <span className="section-tag">{t.tag}</span>
              <h2 className="section-title">{t.title[0]} <span>{t.title[1]}</span></h2>
              <div className="divider" />
              <p className="section-sub" style={{ marginBottom: '35px' }}>{t.sub}</p>

              {[
                ['fas fa-map-marker-alt', t.office, settings.address],
                ['fas fa-phone-alt', t.phone, settings.phone],
                ['fas fa-envelope', t.email, settings.email],
                ['fas fa-clock', t.hours, settings.hours],
              ].map(([icon, label, val]) => (
                <div key={label} className="info-card">
                  <div className="info-icon"><i className={icon} /></div>
                  <div><div className="info-label">{label}</div><div className="info-val">{val}</div></div>
                </div>
              ))}

              <a href={whatsappUrl(settings, locale)} target="_blank" rel="noopener" className="wa-card">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={WA_PATH} /></svg>
                <div>
                  <div className="wa-card-t">{d.common.whatsapp}</div>
                  <div className="wa-card-s">{t.waSub}</div>
                </div>
                <i className="fas fa-arrow-right" style={{ marginLeft: 'auto' }} />
              </a>

              <p className="book-instead">
                <i className="fas fa-calendar-alt" /> {t.bookInstead}{' '}
                <Link href={lp(locale, '/consultation')}>{t.bookLink} <i className="fas fa-arrow-right" /></Link>
              </p>
            </Reveal>

            <Reveal direction="right">
              <InquiryForm type="CONTACT" locale={locale} f={d.form} title={t.formTitle} subtitle={t.formSub} services={serviceTitles} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

import PageBanner from '@/components/PageBanner';
import Reveal from '@/components/Reveal';
import InquiryForm from '@/components/InquiryForm';
import { telHref, whatsappUrl } from '@/lib/content';

export default function Consultation({ locale, d, settings, serviceTitles, defaultService }) {
  const t = d.consultation;
  return (
    <>
      <PageBanner locale={locale} homeLabel={d.common.home} title={t.banner[0]} highlight={t.banner[1]} crumb={t.crumb} />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal direction="left">
              <span className="section-tag">{t.tag}</span>
              <h2 className="section-title">{t.title[0]} <span>{t.title[1]}</span></h2>
              <div className="divider" />
              <p className="section-sub" style={{ marginBottom: '35px' }}>{t.sub}</p>

              <ol className="steps">
                {t.steps.map(([icon, title, desc], i) => (
                  <li key={title} className="step">
                    <div className="step-n">{i + 1}</div>
                    <div>
                      <div className="step-t"><i className={icon} /> {title}</div>
                      <div className="step-d">{desc}</div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="navy-card" style={{ marginTop: '30px' }}>
                <div className="navy-card-links">
                  <a href={telHref(settings.phone)}><span><i className="fas fa-phone" /></span>{settings.phone}</a>
                  <a href={`mailto:${settings.email}`}><span><i className="fas fa-envelope" /></span>{settings.email}</a>
                  <a href={whatsappUrl(settings, locale)} target="_blank" rel="noopener"><span><i className="fab fa-whatsapp" /></span>{d.common.whatsapp}</a>
                  <div><span><i className="fas fa-clock" /></span>{settings.hours}</div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right">
              <InquiryForm
                type="CONSULTATION"
                locale={locale}
                f={d.form}
                title={t.formTitle}
                subtitle={t.formSub}
                services={serviceTitles}
                defaultService={defaultService}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

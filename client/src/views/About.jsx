import PageBanner from '@/components/PageBanner';
import Reveal from '@/components/Reveal';
import CtaSection from '@/components/CtaSection';
import { lp } from '@/lib/i18n';

export default function About({ locale, d }) {
  const t = d.about;
  return (
    <>
      <PageBanner locale={locale} homeLabel={d.common.home} title={t.banner[0]} highlight={t.banner[1]} />

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <Reveal direction="left">
              <div className="about-visual">
                <div className="about-card"><span className="about-card-icon"><i className="fas fa-balance-scale" /></span></div>
                <div className="about-badge"><div className="about-badge-n">15+</div><div className="about-badge-t">{d.common.years}<br />{d.common.excellence}</div></div>
              </div>
            </Reveal>
            <Reveal direction="right">
              <span className="section-tag">{t.storyTag}</span>
              <h2 className="section-title">{t.storyTitle[0]} <span>{t.storyTitle[1]}</span> {t.storyTitle[2]}</h2>
              <div className="divider" />
              {t.story.map((p, i) => <p key={i} className="prose-p">{p}</p>)}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag" style={{ paddingLeft: 0 }}>{t.purposeTag}</span>
            <h2 className="section-title">{t.purposeTitle[0]} <span>{t.purposeTitle[1]}</span></h2>
            <div className="divider" />
          </div>
          <div className="grid-2" style={{ gap: '40px', alignItems: 'stretch' }}>
            <Reveal>
              <div className="vm-card vm-navy">
                <div className="vm-icon"><i className="fas fa-eye" /></div>
                <h3>{t.visionTitle[0]} <span>{t.visionTitle[1]}</span></h3>
                <p>&ldquo;{t.vision}&rdquo;</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="vm-card vm-gold">
                <div className="vm-icon"><i className="fas fa-bullseye" /></div>
                <h3>{t.missionTitle}</h3>
                <p>&ldquo;{t.mission}&rdquo;</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag" style={{ paddingLeft: 0 }}>{t.strengthsTag}</span>
            <h2 className="section-title">{t.strengthsTitle[0]} <span>{t.strengthsTitle[1]}</span></h2>
            <div className="divider" />
          </div>
          <div className="grid-3">
            {t.strengths.map(([icon, title, desc], i) => (
              <Reveal key={title} delay={(i % 3) * 0.1}>
                <div className="service-card" style={{ textAlign: 'center' }}>
                  <div className="sc-icon" style={{ margin: '0 auto 20px' }}><i className={icon} /></div>
                  <div className="sc-title">{title}</div>
                  <p className="sc-desc">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="stats-section" style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="section-header center" style={{ marginBottom: '50px' }}>
            <span className="section-tag" style={{ paddingLeft: 0, color: 'rgba(255,255,255,.7)' }}>{t.sectorsTag}</span>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>{t.sectorsTitle[0]} <span>{t.sectorsTitle[1]}</span></h2>
            <div className="divider" style={{ margin: '18px auto 0' }} />
          </div>
          <div className="grid-4" style={{ gap: '18px' }}>
            {t.industries.map((ind, i) => (
              <Reveal key={ind} delay={(i % 4) * 0.1}>
                <div className="industry-tile">{ind}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title={t.ctaTitle}
        text={t.ctaText}
        primary={{ href: lp(locale, '/contact'), label: d.common.getInTouch }}
        secondary={{ href: lp(locale, '/services'), label: d.common.ourServices }}
      />
    </>
  );
}

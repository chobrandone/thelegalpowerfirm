import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Arrow from '@/components/Arrow';
import { StatItem, TestiSlider } from '@/components/HomeWidgets';
import { lp, tr, lines, paragraphs } from '@/lib/i18n';
import { telHref } from '@/lib/content';

const Title = ({ parts }) => (
  <>{parts[0]} <span>{parts[1]}</span>{parts[2] ? ` ${parts[2]}` : ''}</>
);

export default function Home({ locale, d, services, ipService, team, testimonials, settings }) {
  const t = d.home;
  const featured = services.filter((s) => s.featured && s.slug !== 'intellectual-property').slice(0, 6);
  const homeServices = featured.length ? featured : services.slice(0, 6);
  const partner = team.find((m) => m.featured) || team[0];
  const ipItems = ipService ? lines(tr(ipService, 'items', locale)) : [];

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-badge"><i className="fas fa-balance-scale" /> {t.badge}</div>
            <h1>{t.heroTitle}<em>{t.heroEm}</em></h1>
            <p className="hero-desc">{t.heroDesc}</p>
            <div className="hero-actions">
              <Link href={lp(locale, '/services')} className="btn btn-gold">{t.heroPrimary} <Arrow /></Link>
              <Link href={lp(locale, '/consultation')} className="btn btn-white-o">{t.heroSecondary}</Link>
            </div>
            <div className="hero-stats">
              {t.heroStats.map(([n, s, l]) => (
                <div key={l}>
                  <div className="hero-stat-n"><span>{n}{s}</span></div>
                  <div className="hero-stat-l">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES BAR ─────────────────────────────────────────────────── */}
      <div className="features-bar">
        <div className="container">
          <div className="features-grid">
            {t.features.map(([icon, title, sub]) => (
              <div key={title} className="feature-item">
                <div className="feature-icon"><i className={icon} /></div>
                <div><div className="feature-title">{title}</div><div className="feature-sub">{sub}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── ABOUT PREVIEW ────────────────────────────────────────────────── */}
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
              <div className="about-side">
                <span className="section-tag">{t.aboutTag}</span>
                <h2 className="section-title"><Title parts={t.aboutTitle} /></h2>
                <div className="divider" />
                <p className="section-sub">{t.aboutText}</p>
                <div className="about-points">
                  {t.aboutPoints.map(([icon, title, desc]) => (
                    <div key={title} className="about-point">
                      <div className="ap-icon"><i className={icon} /></div>
                      <div><div className="ap-title">{title}</div><div className="ap-desc">{desc}</div></div>
                    </div>
                  ))}
                </div>
                <div className="about-sig">
                  {partner && <div className="sig-avatar">{partner.initials}</div>}
                  {partner && <div><div className="sig-name">{partner.name}</div><div className="sig-role">{tr(partner, 'role', locale)}</div></div>}
                  <Link href={lp(locale, '/about')} className="btn btn-gold" style={{ marginLeft: 'auto' }}>{d.common.learnMore} <Arrow /></Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ─────────────────────────────────────────────── */}
      <section className="section section-bg">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag" style={{ paddingLeft: 0 }}>{t.servicesTag}</span>
            <h2 className="section-title"><Title parts={t.servicesTitle} /></h2>
            <div className="divider" />
            <p className="section-sub">{t.servicesSub}</p>
          </div>
          <div className="grid-3">
            {homeServices.map((s, i) => (
              <Reveal key={s.id} delay={(i % 3) * 0.1}>
                <div className="service-card">
                  <div className="sc-icon"><i className={s.icon} /></div>
                  <div className="sc-title">{tr(s, 'title', locale)}</div>
                  <p className="sc-desc">{tr(s, 'summary', locale)}</p>
                  <Link href={lp(locale, `/services/${s.slug}`)} className="sc-link">{d.common.learnMore} <i className="fas fa-arrow-right" /></Link>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <Link href={lp(locale, '/services')} className="btn btn-navy">{t.viewAll} <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* ── INTELLECTUAL PROPERTY HIGHLIGHT ──────────────────────────────── */}
      {ipService && (
        <section className="section ip-highlight">
          <div className="container">
            <div className="grid-2">
              <Reveal direction="left">
                <span className="section-tag">{t.ipTag}</span>
                <h2 className="section-title"><Title parts={t.ipTitle} /></h2>
                <div className="divider" />
                <p className="section-sub">{t.ipText}</p>
                <Link href={lp(locale, `/services/${ipService.slug}`)} className="btn btn-gold" style={{ marginTop: '28px' }}>{t.ipCta} <Arrow /></Link>
              </Reveal>
              <Reveal direction="right">
                <div className="ip-grid">
                  {ipItems.map((item) => (
                    <div key={item} className="ip-chip"><i className="fas fa-check-circle" /> {item}</div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <section className="stats-section">
        <div className="container">
          <div className="grid-4">
            {t.stats.map(([n, s, l]) => <StatItem key={l} target={n} suffix={s} label={l} />)}
          </div>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <Reveal direction="left">
              <div className="why-box">
                <h3>{t.whyTitle[0]} <span>{t.whyTitle[1]}</span></h3>
                <p className="why-box-sub">{t.whySub}</p>
                <div className="why-list">
                  {t.why.map(([title, desc]) => (
                    <div key={title} className="why-item">
                      <div className="why-icon"><i className="fas fa-check-circle" /></div>
                      <div><div className="why-t">{title}</div><div className="why-d">{desc}</div></div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal direction="right">
              <div className="why-side">
                <span className="section-tag">{t.industriesTag}</span>
                <h2 className="section-title"><Title parts={t.industriesTitle} /></h2>
                <div className="divider" />
                <p className="section-sub">{t.industriesSub}</p>
                <div className="industries">
                  {t.industries.map((ind) => <div key={ind} className="ind-tag">{ind}</div>)}
                </div>
                <Link href={lp(locale, '/about')} className="btn btn-gold" style={{ marginTop: '28px' }}>{t.fullStory} <Arrow /></Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── TEAM PREVIEW ─────────────────────────────────────────────────── */}
      {team.length > 0 && (
        <section className="section section-bg">
          <div className="container">
            <div className="section-header center">
              <span className="section-tag" style={{ paddingLeft: 0 }}>{t.teamTag}</span>
              <h2 className="section-title"><Title parts={t.teamTitle} /></h2>
              <div className="divider" />
            </div>
            <div className="grid-3">
              {team.slice(0, 3).map((m, i) => (
                <Reveal key={m.id} delay={i * 0.1}>
                  <div className="team-card">
                    <div className="team-img">
                      <div className="team-initials-bg">{m.initials}</div>
                      {m.photoUrl
                        ? <img className="team-photo" src={m.photoUrl} alt={m.name} loading="lazy" />
                        : (
                          <div className="team-avatar" style={m.featured ? {} : { background: 'var(--navy-light)', color: 'var(--gold)' }}>
                            {m.featured ? m.initials : <i className="fas fa-user-tie" style={{ fontSize: '38px' }} />}
                          </div>
                        )}
                      {m.email && (
                        <div className="team-overlay">
                          <a href={`mailto:${m.email}`} className="tsb" aria-label={m.email}><i className="fas fa-envelope" /></a>
                        </div>
                      )}
                    </div>
                    <div className="team-info">
                      <div className="team-name">{m.name}</div>
                      <div className="team-role">{tr(m, 'role', locale)}</div>
                      <p className="team-bio">{paragraphs(tr(m, 'bio', locale))[0]}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '45px' }}>
              <Link href={lp(locale, '/team')} className="btn btn-navy">{t.fullTeam} <Arrow /></Link>
            </div>
          </div>
        </section>
      )}

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      {testimonials.length > 0 && (
        <section className="section testimonials">
          <div className="container">
            <div className="section-header center">
              <span className="section-tag" style={{ paddingLeft: 0 }}>{t.testiTag}</span>
              <h2 className="section-title"><Title parts={t.testiTitle} /></h2>
              <div className="divider" />
            </div>
            <TestiSlider
              testimonials={testimonials.map((x) => ({
                id: x.id, name: x.name, initials: x.initials,
                company: tr(x, 'company', locale), text: tr(x, 'text', locale),
              }))}
            />
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="cta-section">
        <div className="container">
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <div className="cta-actions">
            <Link href={lp(locale, '/consultation')} className="btn btn-navy">{d.common.bookConsultation} <Arrow /></Link>
            <a href={telHref(settings.phone)} className="btn btn-white-o"><i className="fas fa-phone" /> {d.common.callNow}</a>
          </div>
        </div>
      </section>
    </>
  );
}

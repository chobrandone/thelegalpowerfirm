import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import Reveal from '@/components/Reveal';
import Arrow from '@/components/Arrow';
import CtaSection from '@/components/CtaSection';
import { lp, tr, paragraphs } from '@/lib/i18n';
import { telHref } from '@/lib/content';

export default function Team({ locale, d, team, settings }) {
  const t = d.team;
  const featured = team.find((m) => m.featured) || team[0];
  const associates = team.filter((m) => m !== featured);
  const specialties = featured ? tr(featured, 'specialties', locale).split(',').map((s) => s.trim()).filter(Boolean) : [];

  return (
    <>
      <PageBanner locale={locale} homeLabel={d.common.home} title={t.banner[0]} highlight={t.banner[1]} />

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
          {featured && (
            <div className="grid-2" style={{ gap: '60px', marginBottom: '60px' }}>
              <Reveal direction="left">
                <div className="partner-visual" style={featured.photoUrl ? { backgroundImage: `linear-gradient(180deg,rgba(10,22,40,0) 60%,rgba(10,22,40,.35) 100%),url(${featured.photoUrl})`, backgroundPosition: 'center 18%' } : undefined}>
                  {!featured.photoUrl && (
                    <>
                      <div className="partner-visual-bg">{featured.initials}</div>
                      <div className="partner-visual-av">{featured.initials}</div>
                    </>
                  )}
                </div>
              </Reveal>
              <Reveal direction="right" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="role-pill">{tr(featured, 'role', locale)}</div>
                <h2 className="section-title" style={{ fontSize: '36px' }}>{featured.name}</h2>
                <div className="divider" />
                {paragraphs(tr(featured, 'bio', locale)).map((p, i) => <p key={i} className="prose-p">{p}</p>)}
                {specialties.length > 0 && (
                  <div className="check-grid" style={{ marginBottom: '30px' }}>
                    {specialties.map((s) => <div key={s}><i className="fas fa-check-circle" /> {s}</div>)}
                  </div>
                )}
                <Link href={lp(locale, '/consultation')} className="btn btn-gold" style={{ alignSelf: 'flex-start' }}>{t.consultWith} <Arrow /></Link>
              </Reveal>
            </div>
          )}

          {associates.length > 0 && (
            <>
              <div className="section-header center" style={{ marginTop: '40px' }}>
                <span className="section-tag" style={{ paddingLeft: 0 }}>{t.associatesTag}</span>
                <h2 className="section-title">{t.associatesTitle[0]} <span>{t.associatesTitle[1]}</span></h2>
                <div className="divider" />
              </div>
              <div className="grid-4">
                {associates.map((m, i) => (
                  <Reveal key={m.id} delay={(i % 4) * 0.1}>
                    <div className="team-card">
                      <div className="team-img">
                        <div className="team-initials-bg">{m.initials}</div>
                        {m.photoUrl
                          ? <img className="team-photo" src={m.photoUrl} alt={m.name} loading="lazy" />
                          : <div className="team-avatar" style={{ background: 'var(--navy-light)', color: 'var(--gold)' }}><i className="fas fa-user-tie" style={{ fontSize: '38px' }} /></div>}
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
            </>
          )}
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

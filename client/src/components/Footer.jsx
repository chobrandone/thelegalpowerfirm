import Link from 'next/link';
import { lp } from '@/lib/i18n';

export default function Footer({ locale, t, tagline, settings, services }) {
  const quickLinks = [
    ['/', t.links.home], ['/about', t.links.about], ['/services', t.links.services],
    ['/team', t.links.team], ['/faq', t.links.faq], ['/contact', t.links.contact],
    ['/consultation', t.links.consultation],
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href={lp(locale)} className="logo">
              <span className="logo-name">LEGAL <em>POWER</em> FIRM</span>
              <span className="logo-sub">{tagline}</span>
            </Link>
            <p className="footer-desc">{t.desc}</p>
            <div className="ft-social">
              <a href={settings.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>
              <a href={settings.twitter} target="_blank" rel="noopener" aria-label="X / Twitter"><i className="fab fa-twitter" /></a>
              <a href={settings.facebook} target="_blank" rel="noopener" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href={settings.instagram} target="_blank" rel="noopener" aria-label="Instagram"><i className="fab fa-instagram" /></a>
            </div>
          </div>

          <div>
            <h4 className="ft-title">{t.quickLinks}</h4>
            <ul className="ft-links">
              {quickLinks.map(([to, label]) => (
                <li key={to}><Link href={lp(locale, to)}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="ft-title">{t.practiceAreas}</h4>
            <ul className="ft-links">
              {services.map((s) => (
                <li key={s.slug}><Link href={lp(locale, `/services/${s.slug}`)}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="ft-title">{t.contact}</h4>
            <div className="ft-contact-item"><i className="fas fa-map-marker-alt ft-ci" /><span>{settings.address}</span></div>
            <div className="ft-contact-item"><i className="fas fa-phone ft-ci" /><span>{settings.phone}</span></div>
            <div className="ft-contact-item"><i className="fas fa-envelope ft-ci" /><span>{settings.email}</span></div>
            <div className="ft-contact-item"><i className="fas fa-clock ft-ci" /><span>{settings.hours}</span></div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} LEGAL POWER FIRM. {t.rights}</p>
          <p>{t.motto}</p>
        </div>
      </div>
    </footer>
  );
}

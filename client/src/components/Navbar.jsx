'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Site header. Receives already-localized strings and data from the server layout.
 * services: [{ slug, title }]
 */
export default function Navbar({ locale, t, settings, services }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const pathname = usePathname() || `/${locale}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever the route changes
  useEffect(() => { setOpen(false); setDropOpen(false); }, [pathname]);

  const href = (p) => `/${locale}${p === '/' ? '' : p}`;
  const isActive = (p) => (p === '/' ? pathname === href('/') : pathname.startsWith(href(p)));
  const ipPath = '/services/intellectual-property';

  const otherLocale = locale === 'fr' ? 'en' : 'fr';
  const switchHref = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), `/${otherLocale}`);
  const rememberLocale = () => {
    document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; samesite=lax`;
  };

  const links = [
    { to: '/', label: t.home },
    { to: '/about', label: t.about },
    { to: '/services', label: t.services, dropdown: true },
    { to: ipPath, label: t.ip },
    { to: '/team', label: t.team },
    { to: '/faq', label: t.faq },
    { to: '/contact', label: t.contact },
  ];

  return (
    <header id="header" className={scrolled ? 'scrolled' : ''}>
      <div className="header-top">
        <div className="container">
          <div className="ht-info">
            <a href={`mailto:${settings.email}`}><i className="fas fa-envelope" /> {settings.email}</a>
            <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}><i className="fas fa-phone" /> {settings.phone}</a>
            <span><i className="fas fa-map-marker-alt" /> {settings.address}</span>
          </div>
          <div className="ht-social">
            <a href={settings.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><i className="fab fa-linkedin" /></a>
            <a href={settings.twitter} target="_blank" rel="noopener" aria-label="X / Twitter"><i className="fab fa-twitter" /></a>
            <a href={settings.facebook} target="_blank" rel="noopener" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
            <Link href={switchHref} className="lang-switch" onClick={rememberLocale} hrefLang={otherLocale}>
              <i className="fas fa-globe" /> {otherLocale.toUpperCase()}
            </Link>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container">
          <Link href={href('/')} className="logo">
            <span className="logo-name">LEGAL <em>POWER</em> FIRM</span>
            <span className="logo-sub">{t.tagline}</span>
          </Link>

          <nav className={`nav${open ? ' open' : ''}`} aria-label="Main">
            {links.map(({ to, label, dropdown }) =>
              dropdown ? (
                <div key={to} className={`nav-drop${dropOpen ? ' open' : ''}`}>
                  <Link href={href(to)} className={`nav-link${isActive(to) && !isActive(ipPath) ? ' active' : ''}`}>
                    {label}
                  </Link>
                  <button
                    type="button"
                    className="nav-drop-toggle"
                    aria-label={label}
                    aria-expanded={dropOpen}
                    onClick={() => setDropOpen((o) => !o)}
                  >
                    <i className="fas fa-chevron-down" />
                  </button>
                  <div className="nav-drop-menu">
                    {services.map((s) => (
                      <Link key={s.slug} href={href(`/services/${s.slug}`)} className={isActive(`/services/${s.slug}`) ? 'active' : ''}>
                        {s.title}
                      </Link>
                    ))}
                    <Link href={href('/services')} className="nav-drop-all">
                      {t.allServices} <i className="fas fa-arrow-right" />
                    </Link>
                  </div>
                </div>
              ) : (
                <Link
                  key={to}
                  href={href(to)}
                  className={`nav-link${isActive(to) ? ' active' : ''}`}
                  aria-current={isActive(to) ? 'page' : undefined}
                >
                  {label}
                </Link>
              ),
            )}
            <Link href={switchHref} className="nav-link lang-mobile" onClick={rememberLocale}>
              <i className="fas fa-globe" /> {t.switchLang}
            </Link>
            <Link href={href('/consultation')} className="nav-cta">{t.cta}</Link>
          </nav>

          <button className="menu-toggle" aria-label={t.toggle} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span style={open ? { transform: 'rotate(45deg) translate(5px,5px)' } : {}} />
            <span style={open ? { opacity: 0 } : {}} />
            <span style={open ? { transform: 'rotate(-45deg) translate(5px,-5px)' } : {}} />
          </button>
        </div>
      </div>
    </header>
  );
}

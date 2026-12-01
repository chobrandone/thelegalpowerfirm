import Link from 'next/link';

// Rendered inside the [locale] layout. It has no access to params, so it
// shows both languages.
export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="nf-code">404</div>
        <h1 className="section-title">Page Not Found <span>· Page introuvable</span></h1>
        <div className="divider" style={{ margin: '18px auto' }} />
        <p className="section-sub" style={{ margin: '0 auto 30px' }}>
          The page you are looking for does not exist or has been moved.<br />
          La page que vous recherchez n’existe pas ou a été déplacée.
        </p>
        <div className="cta-actions" style={{ justifyContent: 'center' }}>
          <Link href="/en" className="btn btn-navy">Home</Link>
          <Link href="/fr" className="btn btn-gold">Accueil</Link>
        </div>
      </div>
    </section>
  );
}

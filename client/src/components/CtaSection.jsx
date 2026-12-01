import Link from 'next/link';
import Arrow from '@/components/Arrow';

/** Gold call-to-action band used at the bottom of most pages. */
export default function CtaSection({ title, text, primary, secondary }) {
  return (
    <section className="cta-section">
      <div className="container">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta-actions">
          <Link href={primary.href} className="btn btn-navy">{primary.label} <Arrow /></Link>
          {secondary && (
            secondary.external
              ? <a href={secondary.href} className="btn btn-white-o">{secondary.icon && <i className={secondary.icon} />} {secondary.label}</a>
              : <Link href={secondary.href} className="btn btn-white-o">{secondary.label}</Link>
          )}
        </div>
      </div>
    </section>
  );
}

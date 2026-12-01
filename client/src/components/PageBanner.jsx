import Link from 'next/link';
import { lp } from '@/lib/i18n';

export default function PageBanner({ locale, homeLabel, title, highlight, crumb, parent }) {
  return (
    <section className="page-banner">
      <div className="container page-banner-inner">
        <h1>
          {title} {highlight && <span>{highlight}</span>}
        </h1>
        <div className="breadcrumb">
          <Link href={lp(locale)}>{homeLabel}</Link>
          {parent && (
            <>
              <span className="bc-sep"><i className="fas fa-angle-right" /></span>
              <Link href={parent.href}>{parent.label}</Link>
            </>
          )}
          <span className="bc-sep"><i className="fas fa-angle-right" /></span>
          <span>{crumb || highlight || title}</span>
        </div>
      </div>
    </section>
  );
}

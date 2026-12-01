'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminNav({ items }) {
  const pathname = usePathname();
  return (
    <nav className="ad-nav" aria-label="Admin">
      {items.map((it) => {
        const active = it.exact ? pathname === it.href : pathname === it.href || pathname.startsWith(`${it.href}/`);
        return (
          <Link key={it.href} href={it.href} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>
            <i className={it.icon} /> <span>{it.label}</span>
            {it.badge ? <b className="ad-count">{it.badge}</b> : null}
          </Link>
        );
      })}
    </nav>
  );
}

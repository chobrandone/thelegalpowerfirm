import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { logout } from '@/lib/actions/admin';
import { prisma } from '@/lib/prisma';
import { RESOURCES } from '@/lib/admin/resources';
import AdminNav from '@/components/admin/AdminNav';

export default async function PanelLayout({ children }) {
  const session = await requireAdmin();
  const newCount = await prisma.inquiry.count({ where: { status: 'NEW' } });

  const items = [
    { href: '/admin', label: 'Dashboard', icon: 'fas fa-chart-pie', exact: true },
    { href: '/admin/inquiries', label: 'Requests', icon: 'fas fa-inbox', badge: newCount || null },
    ...Object.entries(RESOURCES).map(([key, r]) => ({ href: `/admin/${key}`, label: r.label, icon: r.icon })),
    { href: '/admin/content', label: 'Page text', icon: 'fas fa-pen-nib' },
    { href: '/admin/settings', label: 'Firm settings', icon: 'fas fa-cog' },
    { href: '/admin/users', label: 'Admin users', icon: 'fas fa-user-shield' },
  ];

  return (
    <div className="ad-shell">
      <aside className="ad-side">
        <Link href="/admin" className="ad-logo">LEGAL <em>POWER</em> FIRM</Link>
        <AdminNav items={items} />
        <div className="ad-side-foot">
          <a href="/en" target="_blank" rel="noopener"><i className="fas fa-external-link-alt" /> View website</a>
          <div className="ad-user"><i className="fas fa-user-circle" /> {session.name || session.email}</div>
          <form action={logout}>
            <button type="submit" className="ad-logout"><i className="fas fa-sign-out-alt" /> Sign out</button>
          </form>
        </div>
      </aside>
      <main className="ad-main">{children}</main>
    </div>
  );
}

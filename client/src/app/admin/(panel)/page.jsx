import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { PageHead, Badge, fmtDate } from '@/components/admin/ui';

export const metadata = { title: 'Dashboard' };

export default async function Dashboard() {
  const [newCount, consultations, contacts, services, team, faqs, recent] = await Promise.all([
    prisma.inquiry.count({ where: { status: 'NEW' } }),
    prisma.inquiry.count({ where: { type: 'CONSULTATION' } }),
    prisma.inquiry.count({ where: { type: 'CONTACT' } }),
    prisma.service.count({ where: { published: true } }),
    prisma.teamMember.count({ where: { published: true } }),
    prisma.faq.count({ where: { published: true } }),
    prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 8 }),
  ]);

  const cards = [
    ['fas fa-bell', 'New requests', newCount, '/admin/inquiries?status=NEW', 'gold'],
    ['fas fa-calendar-check', 'Consultation requests', consultations, '/admin/inquiries?type=CONSULTATION'],
    ['fas fa-envelope', 'Contact messages', contacts, '/admin/inquiries?type=CONTACT'],
    ['fas fa-briefcase', 'Published practice areas', services, '/admin/services'],
    ['fas fa-user-tie', 'Team members', team, '/admin/team'],
    ['fas fa-question-circle', 'FAQs', faqs, '/admin/faqs'],
  ];

  return (
    <>
      <PageHead title="Dashboard" subtitle="Overview of website requests and content." />
      <div className="ad-cards">
        {cards.map(([icon, label, n, href, tone]) => (
          <Link key={label} href={href} className={`ad-card${tone ? ` ${tone}` : ''}`}>
            <i className={icon} />
            <div><div className="ad-card-n">{n}</div><div className="ad-card-l">{label}</div></div>
          </Link>
        ))}
      </div>

      <section className="ad-panel">
        <div className="ad-panel-head">
          <h2>Latest requests</h2>
          <Link href="/admin/inquiries" className="ad-link">View all <i className="fas fa-arrow-right" /></Link>
        </div>
        {recent.length === 0 ? (
          <p className="ad-empty">No requests yet. Contact and consultation forms on the website will appear here.</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead><tr><th>Received</th><th>Type</th><th>Name</th><th>Practice area</th><th>Status</th></tr></thead>
              <tbody>
                {recent.map((q) => (
                  <tr key={q.id}>
                    <td><Link href={`/admin/inquiries/${q.id}`}>{fmtDate(q.createdAt)}</Link></td>
                    <td>{q.type === 'CONSULTATION' ? 'Consultation' : 'Contact'}</td>
                    <td><Link href={`/admin/inquiries/${q.id}`}>{q.firstName} {q.lastName}</Link></td>
                    <td>{q.service}</td>
                    <td><Badge value={q.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { PageHead, Flash, Badge, fmtDate } from '@/components/admin/ui';
import { INQUIRY_STATUSES } from '@/lib/admin/resources';

export const metadata = { title: 'Requests' };

const TYPES = [['', 'All'], ['CONSULTATION', 'Consultations'], ['CONTACT', 'Contact messages']];

export default async function Inquiries({ searchParams }) {
  const sp = await searchParams;
  const type = ['CONSULTATION', 'CONTACT'].includes(sp.type) ? sp.type : undefined;
  const status = INQUIRY_STATUSES.some(([s]) => s === sp.status) ? sp.status : undefined;
  const q = (sp.q || '').trim();

  const where = {
    ...(type && { type }),
    ...(status && { status }),
    ...(q && {
      OR: ['firstName', 'lastName', 'email', 'company', 'service', 'message'].map((f) => ({ [f]: { contains: q, mode: 'insensitive' } })),
    }),
  };
  const rows = await prisma.inquiry.findMany({ where, orderBy: { createdAt: 'desc' }, take: 200 });
  const link = (patch) => `/admin/inquiries?${new URLSearchParams({ ...(type && { type }), ...(status && { status }), ...(q && { q }), ...patch })}`;

  return (
    <>
      <PageHead title="Requests" subtitle="Consultation requests and contact-form messages from the website." />
      <Flash sp={sp} />

      <div className="ad-filters">
        <div className="ad-tabs">
          {TYPES.map(([v, l]) => (
            <Link key={l} href={link({ type: v })} className={(type || '') === v ? 'active' : ''}>{l}</Link>
          ))}
        </div>
        <form className="ad-search">
          {type && <input type="hidden" name="type" value={type} />}
          <select name="status" defaultValue={status || ''}>
            <option value="">Any status</option>
            {INQUIRY_STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <input type="search" name="q" defaultValue={q} placeholder="Search name, email, message…" />
          <button type="submit" className="ad-btn"><i className="fas fa-search" /> Filter</button>
        </form>
      </div>

      <section className="ad-panel">
        {rows.length === 0 ? (
          <p className="ad-empty">No requests match these filters.</p>
        ) : (
          <div className="ad-table-wrap">
            <table className="ad-table">
              <thead><tr><th>Received</th><th>Type</th><th>Name</th><th>Email / phone</th><th>Practice area</th><th>Requested slot</th><th>Status</th></tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className={r.status === 'NEW' ? 'is-new' : ''}>
                    <td><Link href={`/admin/inquiries/${r.id}`}>{fmtDate(r.createdAt)}</Link></td>
                    <td>{r.type === 'CONSULTATION' ? <><i className="fas fa-calendar-check" /> Consultation</> : <><i className="fas fa-envelope" /> Contact</>}</td>
                    <td><Link href={`/admin/inquiries/${r.id}`}><strong>{r.firstName} {r.lastName}</strong></Link>{r.company && <div className="ad-muted">{r.company}</div>}</td>
                    <td><a href={`mailto:${r.email}`}>{r.email}</a>{r.phone && <div className="ad-muted">{r.phone}</div>}</td>
                    <td>{r.service}</td>
                    <td>{r.preferredDate ? fmtDate(r.preferredDate, false) : ''}{r.preferredTime && <div className="ad-muted">{r.preferredTime}</div>}</td>
                    <td><Badge value={r.status} /></td>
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

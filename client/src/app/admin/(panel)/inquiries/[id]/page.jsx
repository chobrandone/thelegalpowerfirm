import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { updateInquiry, deleteInquiry } from '@/lib/actions/admin';
import { PageHead, Flash, Badge, DeleteForm, fmtDate } from '@/components/admin/ui';
import { INQUIRY_STATUSES } from '@/lib/admin/resources';
import en from '@/i18n/en';

export const metadata = { title: 'Request' };

export default async function InquiryDetail({ params, searchParams }) {
  const { id } = await params;
  const sp = await searchParams;
  const r = await prisma.inquiry.findUnique({ where: { id } });
  if (!r) notFound();

  const rows = [
    ['Type', r.type === 'CONSULTATION' ? 'Consultation request' : 'Contact message'],
    ['Received', fmtDate(r.createdAt)],
    ['Name', `${r.firstName} ${r.lastName}`],
    ['Email', <a key="e" href={`mailto:${r.email}`}>{r.email}</a>],
    ['Phone / WhatsApp', r.phone && <a key="p" href={`tel:${r.phone.replace(/[^\d+]/g, '')}`}>{r.phone}</a>],
    ['Company', r.company],
    ['Practice area', r.service],
    ['Meeting format', en.form.modes[r.meetingMode]],
    ['Preferred date', r.preferredDate && fmtDate(r.preferredDate, false)],
    ['Preferred time', en.form.times[r.preferredTime]],
    ['Website language', r.locale === 'fr' ? 'French' : 'English'],
  ].filter(([, v]) => v);

  const reply = `mailto:${r.email}?subject=${encodeURIComponent(r.locale === 'fr' ? 'Votre demande – LEGAL POWER FIRM' : 'Your enquiry – LEGAL POWER FIRM')}`;

  return (
    <>
      <PageHead title={`${r.firstName} ${r.lastName}`} subtitle={<><Badge value={r.status} /> {r.service}</>}>
        <Link href="/admin/inquiries" className="ad-btn"><i className="fas fa-arrow-left" /> All requests</Link>
        <a href={reply} className="ad-btn primary"><i className="fas fa-reply" /> Reply by email</a>
      </PageHead>
      <Flash sp={sp} />

      <div className="ad-grid-2">
        <section className="ad-panel">
          <h2>Details</h2>
          <dl className="ad-dl">
            {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <h2 style={{ marginTop: 24 }}>Message</h2>
          <div className="ad-message">{r.message}</div>
        </section>

        <section className="ad-panel">
          <h2>Follow-up</h2>
          <form action={updateInquiry.bind(null, r.id)}>
            <div className="ad-field">
              <label htmlFor="status">Status</label>
              <select id="status" name="status" defaultValue={r.status}>
                {INQUIRY_STATUSES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
            <div className="ad-field">
              <label htmlFor="adminNotes">Internal notes</label>
              <textarea id="adminNotes" name="adminNotes" rows={8} defaultValue={r.adminNotes} placeholder="Call notes, confirmed appointment time, assigned lawyer…" />
              <small>Only visible to admins.</small>
            </div>
            <button type="submit" className="ad-btn primary"><i className="fas fa-save" /> Save</button>
          </form>
          <hr className="ad-hr" />
          <DeleteForm action={deleteInquiry.bind(null, r.id)} label="Delete request" message="Delete this request permanently? This cannot be undone." />
        </section>
      </div>
    </>
  );
}

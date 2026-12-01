import 'server-only';
import nodemailer from 'nodemailer';

const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * Emails the firm about a new inquiry. Optional: does nothing unless SMTP_HOST,
 * SMTP_USER and SMTP_PASS are set. Failures are logged, never thrown — the
 * inquiry is already saved and visible in the admin dashboard.
 */
export async function sendNotification(inquiry, to) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !to) return;

  try {
    const port = Number(SMTP_PORT) || 587;
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    const kind = inquiry.type === 'CONSULTATION' ? 'Consultation request' : 'Contact message';
    const rows = [
      ['Name', `${inquiry.firstName} ${inquiry.lastName}`],
      ['Email', inquiry.email],
      ['Phone', inquiry.phone],
      ['Company', inquiry.company],
      ['Practice area', inquiry.service],
      ['Meeting format', inquiry.meetingMode],
      ['Preferred date', inquiry.preferredDate ? inquiry.preferredDate.toISOString().slice(0, 10) : ''],
      ['Preferred time', inquiry.preferredTime],
      ['Language', inquiry.locale.toUpperCase()],
    ].filter(([, v]) => v);

    await transporter.sendMail({
      from: `"LEGAL POWER FIRM Website" <${SMTP_USER}>`,
      to,
      replyTo: inquiry.email,
      subject: `${kind}: ${inquiry.firstName} ${inquiry.lastName}${inquiry.service ? ` — ${inquiry.service}` : ''}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px">
          <div style="background:#0a1628;padding:24px;text-align:center">
            <h2 style="color:#c5a43e;margin:0">LEGAL POWER FIRM</h2>
            <p style="color:rgba(255,255,255,.7);margin:6px 0 0">${kind}</p>
          </div>
          <table style="width:100%;border-collapse:collapse;margin-top:16px">
            ${rows.map(([k, v]) => `<tr><td style="padding:8px;border:1px solid #eee;font-weight:bold;width:160px">${esc(k)}</td><td style="padding:8px;border:1px solid #eee">${esc(v)}</td></tr>`).join('')}
          </table>
          <div style="margin-top:16px;padding:16px;background:#f9f9f9;border-left:4px solid #c5a43e;white-space:pre-wrap">${esc(inquiry.message)}</div>
          <p style="color:#888;font-size:12px">Manage this request in the website admin dashboard.</p>
        </div>`,
    });
  } catch (err) {
    console.error('Inquiry notification email failed', err);
  }
}

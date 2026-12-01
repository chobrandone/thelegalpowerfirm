import { getSettings } from '@/lib/content';
import { saveSettings } from '@/lib/actions/admin';
import { SETTINGS_FIELDS } from '@/lib/admin/resources';
import { PageHead, Flash, Fields } from '@/components/admin/ui';

export const metadata = { title: 'Firm settings' };

export default async function SettingsPage({ searchParams }) {
  const sp = await searchParams;
  const settings = await getSettings();
  const emailReady = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

  return (
    <>
      <PageHead title="Firm settings" subtitle="Contact details and links shown in the header, footer and contact pages." />
      <Flash sp={sp} />
      <section className="ad-panel">
        <form action={saveSettings} className="ad-form">
          <Fields fields={SETTINGS_FIELDS} values={settings} />
          <div className={`ad-note ${emailReady ? 'ok' : ''}`}>
            <i className={emailReady ? 'fas fa-check-circle' : 'fas fa-info-circle'} />{' '}
            {emailReady
              ? 'Email notifications are enabled: each new request is also emailed to the address above.'
              : 'Email notifications are off. Requests are still saved here; to also receive them by email, add SMTP_HOST, SMTP_USER and SMTP_PASS to the server environment variables.'}
          </div>
          <div className="ad-form-foot">
            <button type="submit" className="ad-btn primary"><i className="fas fa-save" /> Save settings</button>
          </div>
        </form>
      </section>
    </>
  );
}

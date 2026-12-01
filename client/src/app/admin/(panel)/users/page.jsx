import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { createAdminUser, changePassword, deleteAdminUser } from '@/lib/actions/admin';
import { PageHead, Flash, DeleteForm, fmtDate } from '@/components/admin/ui';

export const metadata = { title: 'Admin users' };

export default async function UsersPage({ searchParams }) {
  const sp = await searchParams;
  const session = await getSession();
  const users = await prisma.adminUser.findMany({ orderBy: { createdAt: 'asc' }, select: { id: true, email: true, name: true, createdAt: true } });

  return (
    <>
      <PageHead title="Admin users" subtitle="People who can sign in to this dashboard." />
      <Flash sp={sp} />

      <section className="ad-panel">
        <div className="ad-table-wrap">
          <table className="ad-table">
            <thead><tr><th>Name</th><th>Email</th><th>Added</th><th /></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td><strong>{u.name}</strong>{u.id === session.id && <span className="ad-muted"> (you)</span>}</td>
                  <td>{u.email}</td>
                  <td>{fmtDate(u.createdAt, false)}</td>
                  <td className="ad-actions">
                    {u.id !== session.id && <DeleteForm action={deleteAdminUser.bind(null, u.id)} label="Remove" message={`Remove admin access for ${u.email}?`} />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="ad-grid-2">
        <section className="ad-panel">
          <h2>Add an admin</h2>
          <form action={createAdminUser}>
            <div className="ad-field"><label htmlFor="n-name">Name</label><input id="n-name" name="name" required /></div>
            <div className="ad-field"><label htmlFor="n-email">Email</label><input id="n-email" name="email" type="email" required autoComplete="off" /></div>
            <div className="ad-field"><label htmlFor="n-pass">Password</label><input id="n-pass" name="password" type="password" minLength={10} required autoComplete="new-password" /><small>At least 10 characters. Share it with them securely.</small></div>
            <button type="submit" className="ad-btn primary"><i className="fas fa-user-plus" /> Add admin</button>
          </form>
        </section>
        <section className="ad-panel">
          <h2>Change your password</h2>
          <form action={changePassword}>
            <div className="ad-field"><label htmlFor="c-cur">Current password</label><input id="c-cur" name="current" type="password" required autoComplete="current-password" /></div>
            <div className="ad-field"><label htmlFor="c-new">New password</label><input id="c-new" name="next" type="password" minLength={10} required autoComplete="new-password" /></div>
            <button type="submit" className="ad-btn primary"><i className="fas fa-key" /> Change password</button>
          </form>
        </section>
      </div>
    </>
  );
}

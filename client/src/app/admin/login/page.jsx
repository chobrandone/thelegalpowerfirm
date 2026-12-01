import { redirect } from 'next/navigation';
import { login } from '@/lib/actions/admin';
import { getSession } from '@/lib/auth';

export const metadata = { title: 'Sign in' };

const ERRORS = {
  invalid: 'Incorrect email or password.',
  missing: 'Enter your email and password.',
};

export default async function LoginPage({ searchParams }) {
  if (await getSession()) redirect('/admin');
  const { error } = await searchParams;

  return (
    <div className="ad-login">
      <form action={login} className="ad-login-card">
        <div className="ad-logo">LEGAL <em>POWER</em> FIRM</div>
        <p className="ad-login-sub">Website administration</p>
        {error && <div className="ad-flash error" role="alert">{ERRORS[error] || 'Sign-in failed.'}</div>}
        <div className="ad-field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="username" required autoFocus />
        </div>
        <div className="ad-field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <button type="submit" className="ad-btn primary wide"><i className="fas fa-sign-in-alt" /> Sign in</button>
        <a href="/" className="ad-login-back"><i className="fas fa-arrow-left" /> Back to website</a>
      </form>
    </div>
  );
}

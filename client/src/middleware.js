import { NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

const LOCALES = ['en', 'fr'];

async function isAdmin(req) {
  const token = req.cookies.get('lpf_admin')?.value;
  const secret = process.env.AUTH_SECRET;
  if (!token || !secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export async function middleware(req) {
  const { pathname } = req.nextUrl;

  // Admin area: everything except the login page requires a valid session
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    if (pathname === '/admin/login' || (await isAdmin(req))) return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = '/admin/login';
    url.search = '';
    return NextResponse.redirect(url);
  }

  // Public site: already localized?
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) {
    return NextResponse.next();
  }

  // Otherwise redirect to the visitor's language (saved choice → browser language → English)
  const saved = req.cookies.get('NEXT_LOCALE')?.value;
  const browserFr = (req.headers.get('accept-language') || '').toLowerCase().startsWith('fr');
  const locale = LOCALES.includes(saved) ? saved : browserFr ? 'fr' : 'en';
  const url = req.nextUrl.clone();
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API routes, Next internals and static files
  matcher: ['/((?!api|_next|.*\..*).*)'],
};

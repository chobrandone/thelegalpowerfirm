import { notFound } from 'next/navigation';

// Any unknown path under /en or /fr renders the localized 404 page.
export default function CatchAll() {
  notFound();
}

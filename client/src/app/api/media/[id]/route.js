import { prisma } from '@/lib/prisma';

// Serves an uploaded image. Each upload gets a new id, so responses can be
// cached forever by browsers and the CDN.
export async function GET(_req, { params }) {
  const { id } = await params;
  const media = await prisma.media.findUnique({ where: { id } }).catch(() => null);
  if (!media) return new Response('Not found', { status: 404 });
  return new Response(media.data, {
    headers: {
      'Content-Type': media.mimeType,
      'Content-Length': String(media.data.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

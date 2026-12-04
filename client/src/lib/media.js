import 'server-only';
import { prisma } from '@/lib/prisma';

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // Vercel caps request bodies at 4.5 MB
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];
const MEDIA_PREFIX = '/api/media/';

/**
 * Resize (max 1000px wide) and re-encode an image as JPEG when sharp is
 * available; otherwise keep the original bytes.
 */
async function optimize(buffer, mimeType) {
  try {
    const { default: sharp } = await import('sharp');
    const out = await sharp(buffer).rotate().resize({ width: 1000, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    return { data: out, mimeType: 'image/jpeg' };
  } catch {
    return { data: buffer, mimeType };
  }
}

/** Store an uploaded File / Buffer and return its public URL. Throws a readable Error on invalid input. */
export async function saveImage(file, filename = '') {
  const isFile = typeof file?.arrayBuffer === 'function';
  const mimeType = isFile ? file.type : file.mimeType;
  if (!ALLOWED.includes(mimeType)) throw new Error('Photos must be JPG, PNG or WebP images.');
  const buffer = isFile ? Buffer.from(await file.arrayBuffer()) : file.data;
  if (buffer.length > MAX_UPLOAD_BYTES) throw new Error('Photos must be smaller than 4 MB.');
  const img = await optimize(buffer, mimeType);
  const media = await prisma.media.create({
    data: { filename: String(isFile ? file.name : filename).slice(0, 200), mimeType: img.mimeType, size: img.data.length, data: img.data },
  });
  return MEDIA_PREFIX + media.id;
}

/** Delete a stored image if the URL points at one of ours (ignored otherwise). */
export async function deleteImage(url) {
  if (typeof url !== 'string' || !url.startsWith(MEDIA_PREFIX)) return;
  await prisma.media.deleteMany({ where: { id: url.slice(MEDIA_PREFIX.length) } });
}

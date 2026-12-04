import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { TEAM } from './team-data.mjs';

const PHOTOS = new URL('./team-photos/', import.meta.url);

async function storePhoto(prisma, file) {
  let data = await readFile(fileURLToPath(new URL(file, PHOTOS)));
  try {
    const { default: sharp } = await import('sharp');
    data = await sharp(data).rotate().resize({ width: 1000, withoutEnlargement: true }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  } catch { /* keep the original file */ }
  const media = await prisma.media.create({ data: { filename: file, mimeType: 'image/jpeg', size: data.length, data } });
  return `/api/media/${media.id}`;
}

/** Create every team member (with photo). Returns the number created. */
export async function createTeam(prisma) {
  for (const { photo, ...member } of TEAM) {
    const photoUrl = photo ? await storePhoto(prisma, photo) : '';
    await prisma.teamMember.create({ data: { ...member, photoUrl } });
  }
  return TEAM.length;
}

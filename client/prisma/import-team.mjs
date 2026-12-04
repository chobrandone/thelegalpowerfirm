// Replace the team on the site with the members in team-data.mjs (and their photos).
//   node prisma/import-team.mjs           → shows what would change
//   node prisma/import-team.mjs --replace → deletes the current team and imports the new one
import { PrismaClient } from '@prisma/client';
import { TEAM } from './team-data.mjs';
import { createTeam } from './team-loader.mjs';

// Allow slow networks (e.g. slow DNS) more time to connect.
const url = process.env.DATABASE_URL || '';
const prisma = url && !/connect_timeout=/.test(url)
  ? new PrismaClient({ datasourceUrl: `${url}${url.includes('?') ? '&' : '?'}connect_timeout=60&pool_timeout=60` })
  : new PrismaClient();
const current = await prisma.teamMember.findMany({ orderBy: { sortOrder: 'asc' } });
console.log(`Current team (${current.length}): ${current.map((m) => m.name).join(', ') || '—'}`);
console.log(`New team (${TEAM.length}): ${TEAM.map((m) => m.name).join(', ')}`);

if (!process.argv.includes('--replace')) {
  console.log('\nDry run. Re-run with --replace to apply.');
} else {
  const oldPhotos = current.map((m) => m.photoUrl).filter((u) => u.startsWith('/api/media/')).map((u) => u.slice(11));
  await prisma.teamMember.deleteMany({ where: { id: { in: current.map((m) => m.id) } } });
  if (oldPhotos.length) await prisma.media.deleteMany({ where: { id: { in: oldPhotos } } });
  const n = await createTeam(prisma);
  console.log(`\nDone: ${current.length} removed, ${n} imported with photos.`);
}
await prisma.$disconnect();

# LEGAL POWER FIRM — Website

Bilingual (English / French), database-driven law-firm website with an admin dashboard.

**Stack:** Next.js 15 (App Router) · React 19 · Prisma 6 · PostgreSQL · Nodemailer (optional)

---

## What's included

| Area | Details |
|---|---|
| Public site | `/en/...` and `/fr/...` — Home, About, Practice areas, a page per practice area (incl. **Intellectual Property**), Team, FAQ, Contact, **Book a Consultation** |
| Language | Visitors are sent to `/fr` or `/en` based on their browser; the 🌐 switch in the header keeps them on the same page and remembers the choice |
| Forms | Contact form and consultation booking (date, time slot, in-person / phone / video). Saved to the database; optionally emailed to the firm |
| Admin `/admin` | Requests inbox (status + internal notes), practice areas, team, FAQs, testimonials, firm contact settings, admin users — all content editable in both languages, live immediately |

## Project structure

```
client/
├── prisma/
│   ├── schema.prisma     Database tables
│   └── seed.mjs          Starting content (EN + FR) — safe to re-run
├── src/
│   ├── app/[locale]/     Public pages (en / fr)
│   ├── app/admin/        Admin dashboard (login + panel)
│   ├── views/            Page layouts
│   ├── components/       Navbar, Footer, forms, admin UI…
│   ├── i18n/en.js, fr.js Fixed interface text in each language
│   ├── lib/              Database, auth, content loaders, server actions
│   ├── middleware.js     Language redirect + admin protection
│   └── styles/           main.css, v2.css (site), admin.css
└── .env.example          Environment variables reference
```

---

## Deploy on Vercel

1. **Import the repository** at vercel.com → *Add New… → Project*.
   Set **Root Directory** to `client`. Framework preset: Next.js (auto-detected).
2. **Add a database:** in the project, open *Storage → Create Database → Prisma Postgres* (free tier) and connect it to the project. Vercel adds `DATABASE_URL` automatically.
3. **Add environment variables** (*Settings → Environment Variables*):
   - `AUTH_SECRET` — a long random string (see `.env.example` for a one-line generator)
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD` — the first admin login
   - `SITE_URL` — e.g. `https://your-project.vercel.app`
   - optional `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` for email notifications
4. **Create the tables and starting content** — from your computer, with the production `DATABASE_URL` in `client/.env`:
   ```bash
   cd client
   npm install
   npx prisma db push
   npm run db:seed
   ```
5. **Deploy** (or redeploy). Then sign in at `https://<your-site>/admin` with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

## Deploy on Hostinger

Requires a plan that runs **Node.js** (VPS, or a hosting plan with *Node.js apps*). Basic shared hosting can't run this site.

- **Node.js app (hPanel):** point it at the `client` folder, Node 20+, build command `npm install && npm run build`, start command `npm start`. Add the same environment variables as above.
- **VPS:** install Node 20+, clone the repo, `cd client && npm install && npm run build`, then run `npm start` under a process manager (e.g. `pm2 start npm --name lpf -- start`) behind Nginx.

The database can stay on Prisma Postgres (just reuse the same `DATABASE_URL`), or use any PostgreSQL database.

---

## Local development

```bash
cd client
npm install
cp .env.example .env        # then fill in values
npm run db:local            # optional: built-in local Postgres on port 5434 (keep running)
npx prisma db push
npm run db:seed
npm run dev                 # http://localhost:3000
```

For the built-in local database use:
`DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5434/postgres?sslmode=disable&connection_limit=1&pgbouncer=true"`

## Editing content

- **Practice areas, team (with photo upload), FAQs, testimonials, contact details:** in `/admin` — changes appear on the site immediately. Uploaded photos are stored in the database and served from `/api/media/<id>`.
- **Page text** (hero, About story, section headings, button and form labels): `/admin` → *Page text*, in English and French. The original wording lives in `client/src/i18n/en.js` / `fr.js`; admin edits override it, and clearing a box restores the original.
- **Replacing the whole team in one go:** edit `client/prisma/team-data.mjs` and the photos in `client/prisma/team-photos/`, then run `node prisma/import-team.mjs` (dry run) and `node prisma/import-team.mjs --replace`.
- **Adding a field to an admin form:** add the column in `prisma/schema.prisma`, run `npx prisma db push`, then add the field to `src/lib/admin/resources.js`.

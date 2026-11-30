# Richard Owen Lesmana — Portfolio

Personal portfolio of **Richard Owen Lesmana**, a Computer Science student at BINUS University working where visual design and front-end development meet.

It is a full-stack Next.js app. The public site is bilingual (English / Bahasa Indonesia) and has dark and light themes. Content comes from a Supabase Postgres database, and a password-protected admin CMS lets you edit it without touching code.

---

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15** (App Router, React 19, Server Components, Server Actions) | One codebase for the pages, the API and the admin |
| Language | **TypeScript** | Type-safe from database to UI |
| Styling | **Tailwind CSS 4** + CSS variables | The theme switch changes a single class, and every colour comes from 8 tokens |
| Motion | **Motion** (Framer Motion) + **Lenis** | Spring physics, scroll-linked animation, smooth inertia scrolling |
| Database | **Supabase Postgres** via **Prisma 6** | Hosted Postgres with typed queries |
| File storage | **Supabase Storage** (bucket `portfolio-media`) | Images uploaded from the admin |
| Auth (admin) | Signed JWT cookie (**jose**) + password from `.env` | No user table needed for a single owner |
| Validation | **Zod** | Contact form and every admin form |
| E-mail (optional) | **Resend** REST API | Notifies you when someone sends a message |
| Fonts | Bodoni Moda (display) + Hanken Grotesk (text) via `next/font` | |

### Design system

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0F1B18` bottle-green night | `#EEF0EC` cool paper |
| `--surface` | `#16241F` | `#E3E7E1` |
| `--ink` | `#ECE8DF` porcelain | `#13201C` |
| `--muted` | `#9AA59F` | `#5B6862` |
| `--accent` | `#C8A96A` brushed brass | `#8A6B2E` deep brass |

### Motion inventory

- **Intro**: a 000→100 counter on the first visit of a session, then the curtain lifts.
- **Hero**: name letters rise from masks, the portrait wipes in, and both drift apart on scroll.
- **Work**: full-height project cards stick and stack; the card underneath shrinks and dims.
- **About**: the statement lights up word by word as you scroll.
- **Journey**: the timeline spine draws itself with scroll progress.
- **Page transitions**: a brass panel sweeps away on every navigation.
- **Theme switch**: the new theme spreads in a circle from the button (View Transitions API).
- **Cursor**: a trailing dot that becomes a ring over links and a "View" disc over projects (mouse only).
- **Magnetic buttons**, a wipe-in image reveal (images keep their real proportions and never crop), a scroll-aware navigation bar and a film-grain texture.
- **Batik kawung background**: the classic Javanese four-petal motif, drawn as an SVG tile in brass with a slight canting-like wobble, over a fine woven texture. It scrolls with the page like a length of cloth (`.batik-bg` in `globals.css`; strength set by `--batik-opacity` and `--weave-opacity` per theme). Two faint margin rules frame the content column on desktop.
- **Hero name over the portrait**: where the letters cross the photo, a dark copy of the name is clipped to the photo so it stays readable in both themes.
- Everything respects `prefers-reduced-motion`.

---

## Project structure

```
.
├── cv/                      # CV sources: cv-designed.html, cv-ats.html, QR code, rendered PDFs
├── prisma/
│   ├── schema.prisma        # Database models: Project, Experience, SkillGroup, Message
│   ├── seed-data.ts         # Initial content from the CV (EN + ID)
│   └── seed.ts              # `npm run db:seed`
├── public/
│   ├── cv/                  # Downloadable CV (copy of cv/Richard-Owen-Lesmana-CV.pdf)
│   ├── images/profile/      # Portrait (B&W) and avatar
│   ├── images/projects/     # Screenshots: shipdeckk/, judol/, kerjain/
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Fonts, metadata, theme + language providers
│   │   ├── globals.css              # Design tokens, Tailwind theme, grain, utilities
│   │   ├── (site)/                  # Public website
│   │   │   ├── layout.tsx           # Nav, footer, smooth scroll, cursor, intro
│   │   │   ├── template.tsx         # Page transition
│   │   │   ├── page.tsx             # Home: hero, work, about, skills, journey, contact
│   │   │   └── work/[slug]/page.tsx # Project case study
│   │   ├── admin/
│   │   │   ├── actions.ts           # Server Actions (login, CRUD, upload)
│   │   │   ├── login/page.tsx
│   │   │   └── (panel)/             # Protected: overview, projects, experience, skills, messages
│   │   └── api/
│   │       ├── contact/route.ts     # POST: validate, rate-limit, save, e-mail
│   │       └── projects/route.ts    # GET: public JSON of published projects
│   ├── components/
│   │   ├── motion/      # Reusable animation primitives, cursor, intro, smooth scroll
│   │   ├── site/        # Nav, footer, theme & language toggles
│   │   ├── home/        # Homepage sections
│   │   ├── project/     # Case-study page
│   │   ├── admin/       # CMS forms and widgets
│   │   └── providers.tsx
│   ├── lib/
│   │   ├── db.ts            # Prisma client
│   │   ├── auth.ts          # Session cookie sign / verify
│   │   ├── content.ts       # Database → view models in the visitor's language
│   │   ├── i18n.ts          # Interface strings EN / ID
│   │   ├── lang-server.ts   # Reads the language cookie
│   │   ├── profile.ts       # Name, e-mail, phone, GitHub, CV path
│   │   └── storage.ts       # Image upload (Supabase Storage or local)
│   └── middleware.ts        # Guards /admin
├── .env.example
└── next.config.ts
```

---

## Getting started

### 1. Requirements

- Node.js 20 or newer (built with Node 24)
- The Supabase project **RICHARD-OWEN-PORTFOLIO-2026** (already created, with its tables and content in place)

### 2. Install

```bash
npm install
```

### 3. Configure `.env`

A `.env` is already present, with a generated `ADMIN_PASSWORD` and `AUTH_SECRET`. If you clone the repo fresh, copy `.env.example` to `.env` instead.

You still need to fill in:

1. **`DATABASE_URL` and `DIRECT_URL`.** In the Supabase dashboard, open your project and click **Connect** → **ORMs** → **Prisma**. Copy both strings and replace `[YOUR-PASSWORD]` with your database password. If you don't know the password, go to **Project Settings → Database → Reset database password**.
2. **`SUPABASE_SECRET_KEY`** (for image uploads from the admin). Go to **Project Settings → API Keys → Secret keys**. If you leave it empty, uploads are saved to `public/uploads` on your machine.
3. *(optional)* **`RESEND_API_KEY`** and **`CONTACT_TO_EMAIL`** if you want an e-mail for every contact message.
4. Change **`ADMIN_PASSWORD`** to something you'll remember.

### 4. Run

```bash
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (sign in with `ADMIN_PASSWORD`)

The database already contains the content from the CV. To reset it to that content at any time:

```bash
npm run db:seed
```

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Generate the Prisma client and build for production |
| `npm start` | Serve the production build |
| `npm run typecheck` | TypeScript check without building |
| `npm run db:push` | Apply `schema.prisma` changes to Supabase (uses `DIRECT_URL`) |
| `npm run db:seed` | Load the CV content into the database |
| `npm run db:studio` | Browse the database in Prisma Studio |

---

## Using the admin CMS

| Page | What you can do |
|---|---|
| **Overview** | Counts and the latest messages |
| **Projects** | Create, edit, reorder, publish or unpublish, delete. Every text field has English and Indonesian versions. Upload a cover and gallery screenshots (desktop or mobile frame) with captions. |
| **Journey** | Experience and education entries on the timeline. Write one bullet point per line. |
| **Skills** | Skill groups, with skills separated by commas |
| **Messages** | Read contact-form messages, reply by e-mail, mark as read, delete |

Saving in the admin updates the public site immediately.

Personal details that rarely change (e-mail, phone, GitHub, CV file) live in `src/lib/profile.ts`. Interface text such as the hero intro, the about paragraphs and "How I work" lives in `src/lib/i18n.ts`.

---

## Database & security

- Tables: `projects`, `experiences`, `skill_groups`, `messages` (schema in `prisma/schema.prisma`).
- **Row Level Security is on for every table, with no public policies.** The Supabase Data API (anon / authenticated keys) cannot read or write them. Only this Next.js server, connecting as the database owner through Prisma, can. Supabase's advisor shows an info notice, "RLS enabled, no policy", and that is intentional.
- Storage bucket `portfolio-media` is public-read (so images load on the site). Uploads need the secret key, which stays on the server.
- Every admin page is guarded by `src/middleware.ts`, and every Server Action re-checks the session.
- The contact form is validated with Zod and has a honeypot field and a per-IP rate limit (5 messages per 10 minutes).

---

## Deploying to Vercel

1. Push the repo to GitHub (`.env` is ignored and will not be pushed).
2. In Vercel, click **Add New → Project** and import the repo. The framework is detected automatically.
3. Under **Environment Variables**, add everything from your `.env`. Set `NEXT_PUBLIC_SITE_URL` to your Vercel domain.
4. Deploy. The build command (`prisma generate && next build`) is already set in `package.json`.

The Supabase free plan pauses a project after a period of inactivity. If the site shows a database error, open the Supabase dashboard and restore the project.

### Optional extras on Vercel

| Feature | Variables | Notes |
|---|---|---|
| E-mail for every contact message | `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (`CONTACT_FROM_EMAIL` optional) | Create a key at resend.com. Without a verified domain Resend only delivers to the address you signed up with, so use that address as `CONTACT_TO_EMAIL`. The e-mail is styled like the site; replying answers the sender. |
| Image upload in the admin | `SUPABASE_URL`, `SUPABASE_SECRET_KEY` | Secret key from Supabase → Project Settings → API Keys → Secret keys. Files go to the public `portfolio-media` bucket. Large images are resized in the browser first (WebP, 2400px), which keeps them under Vercel's 4.5 MB request limit. |

After adding or changing variables, redeploy (Deployments → ⋯ → Redeploy) so the app picks them up.

---

## Updating the CV

The CV is written as HTML in `cv/` and printed to PDF with Chrome:

- `cv/cv-designed.html` → `cv/Richard-Owen-Lesmana-CV.pdf` (designed, with portfolio QR code; the one the site offers for download)
- `cv/cv-ats.html` → `cv/Richard-Owen-Lesmana-CV-ATS.pdf` (single column, plain text, for job portals that scan CVs)

After editing, run from the project folder (PowerShell):

```powershell
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
& $chrome --headless=new --no-pdf-header-footer --allow-file-access-from-files --virtual-time-budget=15000 --print-to-pdf="$PWD\cv\Richard-Owen-Lesmana-CV.pdf" "file:///$($PWD -replace '\\','/')/cv/cv-designed.html"
& $chrome --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\cv\Richard-Owen-Lesmana-CV-ATS.pdf" "file:///$($PWD -replace '\\','/')/cv/cv-ats.html"
Copy-Item cv\Richard-Owen-Lesmana-CV.pdf public\cv\
```

Check that each PDF is still one page, then commit and push.

---

## Changing the schema later

1. Edit `prisma/schema.prisma`.
2. Run `npm run db:push` to apply the change to Supabase.
3. For any new table, enable RLS in the Supabase SQL editor:
   ```sql
   alter table "your_table" enable row level security;
   revoke all on "your_table" from anon, authenticated;
   ```

---

© Richard Owen Lesmana. Content and images belong to their owner.

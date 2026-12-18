# Anand Raj — Portfolio

Personal portfolio built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, with Lenis smooth scrolling.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## What's inside

| Feature | Where |
| --- | --- |
| Opening screen (000 → 100 counter, "Click to enter", once per session) | `components/Loader.tsx` |
| Top bar: menu pill + live Bengaluru time; full-screen menu | `components/TopBar.tsx`, `components/MenuOverlay.tsx` |
| Hero with flip-calendar role card | `components/Hero.tsx` |
| Five arched doors that swing open on hover and wipe into each page | `components/Doors.tsx` |
| Selected work list with live device preview | `components/SelectedWork.tsx` |
| Sticky "Let's go back in time" timeline with odometer year | `components/Timeline.tsx` |
| Holographic 3D ability card (tilt, drag-spin, flip) | `components/AbilityCardModal.tsx` |
| Multi-step contact form + API route | `components/ContactModal.tsx`, `app/api/contact/route.ts` |
| Pull-cord light switch (dark mode) | `components/PullCord.tsx` |
| Service pages (`/web-development`, `/app-development`, `/ai-machine-learning`, `/ui-ux-design`, `/problem-solving`) | `app/[service]/page.tsx` |
| Code-drawn device mockups for each project | `components/Mockups.tsx` |

## Editing content

All text lives in **`lib/data.ts`**: roles, projects, services (doors), timeline, skills.

Placeholders to fill in:
- `site.email` and `site.socials` — left empty on purpose.
- `site.photo` — replace `public/images/anand-placeholder.svg` with your photo (e.g. `public/images/anand.jpg`, transparent-background PNG looks best).
- Project mockups are illustrations drawn in code; swap them for screenshots when you have them.
- Dashed "Placeholder" cards on the App, UI/UX and Problem-solving pages mark where real work should go.

## Contact form

The form posts to `/api/contact`, which sends an email through [Resend](https://resend.com).
Copy `.env.example` to `.env.local` and set:

```
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=you@example.com
```

Without these the API returns 503 and the form tells the visitor the message was **not** sent (and offers a pre-filled mailto link if `site.email` is set). It never shows a fake success.

## Deploy

Push to GitHub and import the repo on Vercel. Add the env vars above in the Vercel project settings.

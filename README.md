# Portfolio — Tobías Pazos

Personal developer portfolio. Next.js (App Router) + TypeScript + Tailwind CSS, deployed on Vercel.

## Development

```bash
npm install
npm run dev    # http://localhost:3000
npm run build  # production build
npm run lint
```

## Editing content

All copy lives in `/data` — no component changes needed for content updates:

- `data/site.ts` — name, tagline, links, email, site URL (update `url` after deploying).
- `data/projects.ts` — featured case studies and the "Other work" grid. Some delivered sites are missing URLs (marked `TODO`).
- `data/skills.ts` — skill groups.

Education entries live in `components/sections/about.tsx`.

## Before deploying

1. Replace `public/cv.pdf` (the repo ships a placeholder).
2. Fill in the missing `otherWork` URLs in `data/projects.ts`.
3. Set `site.url` in `data/site.ts` to the production domain (used for canonical/OpenGraph URLs).

## Design notes

- Single accent color: change `--accent` (light and dark values) in `app/globals.css`.
- Dark/light theme: applied pre-paint by an inline script in `app/layout.tsx`, toggled by `components/theme-toggle.tsx`, persisted in `localStorage`, defaults to the system preference.
- Client JavaScript is limited to the theme toggle and the scroll fade-in (`components/reveal.tsx`); everything else is server-rendered. Animations respect `prefers-reduced-motion` and content stays visible without JS.

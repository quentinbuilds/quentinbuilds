# quentinbuilds.com

Personal site of Quentin Feinäugle (Mr.Q). Blue-hour look, a scroll-driven "route map" through everything he builds, ASCII art throughout, and a Cal.com booking page. English, Swedish and German.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit content

Almost everything lives in **`content/site.ts`**: projects, hackathons (newest first), stats, early roles, playbook teasers, the note, and every string in EN / SV / DE.

## Add your media

| What | Where | Notes |
| --- | --- | --- |
| Portrait for the ASCII hero | `public/portrait.jpg` | Sharp, plain background, face centred, about 1200×1500. Until it exists a lit silhouette is used. |
| Photo strip | `public/photos/1.jpg` … `6.jpg` | Portrait orientation (3:4). Until they exist, dithered placeholders show. |

## Booking

Cal.com inline embed. Set `NEXT_PUBLIC_CAL_LINK` (for example `yourname/chat`) on Vercel, or change the default in `content/site.ts`.

## Deploy

Import the repo on [vercel.com/new](https://vercel.com/new) (framework: Next.js, no settings needed), add the env var above, then add the domain `quentinbuilds.com` under Project → Settings → Domains.

## Stack

Next.js 15 (App Router, static), TypeScript, GSAP ScrollTrigger, Lenis smooth scroll, canvas ASCII renderer. Respects `prefers-reduced-motion`.

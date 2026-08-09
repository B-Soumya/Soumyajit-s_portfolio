# SB // AI — Premium 3D AI Portfolio

Soumyajit Basak's interactive AI-command-center portfolio, built with
**Next.js 14 · TypeScript · React Three Fiber · Framer Motion · Tailwind CSS**.

## Features

- **AI-OS boot sequence** — glowing neural nodes connect → `INITIALIZING AI SYSTEM…` → `SYSTEM ONLINE` → name reveal (once per session, skippable)
- **3D neural-network hero** — R3F node cloud with travelling signal pulses, star dust, mouse-follow camera with idle drift
- **3D skill cloud** — draggable word sphere (touch-friendly chip fallback on mobile)
- **AI Lab** — animated architecture diagrams (ReadDocAI RAG stack + AI pricing engine) with live-style terminal sessions
- **Ask Soumyajit's AI** — floating assistant answering from portfolio content (fully client-side, zero cost)
- **3D tilt project cards**, magnetic buttons, glassmorphism, count-up impact metrics, scroll-reveal sections, marquees
- **SEO**: metadata, Open Graph + Twitter cards, JSON-LD Person schema, sitemap.xml, robots.txt, semantic headings
- **Performance**: 3D lazy-loaded (`next/dynamic`, no SSR), ~144 kB first-load JS, DPR capped, mobile serves lighter scenes, `prefers-reduced-motion` respected

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Deploy to Vercel (recommended)

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo → Deploy (zero config).
3. After deploy, update `SITE_URL` in `app/layout.tsx`, and the URLs in
   `app/sitemap.ts` + `app/robots.ts`, then push again.

## Edit your content

Everything — hero roles, about, experience, projects, skills, blog cards,
chat answers — lives in **`data/profile.ts`**. The AI assistant's knowledge
base (`CHAT_KB`) is at the bottom of the same file: add keyword → answer
entries to teach it more.

## Structure

```
app/            layout (SEO), page, globals.css, sitemap, robots
components/     BootSequence · Navbar · Hero · Scene3D · StatsBar · Marquee
                About · Skills · SkillCloud · Projects · AILab
                ArchitectureDiagram · Timeline · Blog · Contact · AIChat
                MagneticButton · Section
data/profile.ts single source of truth for all content + chat KB
lib/hooks.ts    useIsMobile · usePrefersReducedMotion
public/         og.png (social preview) · fonts/ (self-hosted 3D font)
```

# HelixStudio — Creative Agency Landing Page

Project 5 of 5 in the FLW landing page series. A cinematic, animation-heavy creative agency site built with Next.js 15, GSAP 3, and Lenis smooth scroll.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 |
| Animation | GSAP 3.14 + ScrollTrigger + SplitText |
| Smooth Scroll | Lenis 1.3 (synced to GSAP ticker) |
| Icons | Lucide React |
| Images | picsum.photos (seeded placeholders) |
| Fonts | Space Grotesk + Space Mono (Google Fonts) |

## Features

- **Preloader** — GSAP animated counter 0→100%, loading bar, yellow wipe reveal, fade out
- **Navbar** — `mix-blend-difference` transparent bar, fullscreen yellow overlay menu with `clip-path` curtain animation and staggered link reveal
- **Hero** — GSAP `SplitText` word-by-word reveal, cursor-parallax floating orbs, tagline scramble effect on hover
- **Work Showcase** — GSAP ScrollTrigger horizontal scroll: section pins while the 4-panel track slides left
- **Services** — ScrollTrigger pinned section, active service highlights as you scroll through; right panel fades in with description + skill tags
- **Stats** — 4 animated counters using GSAP `onUpdate`, border-grid layout
- **Team** — 4 portrait cards with CSS `grayscale(1)` → `grayscale(0)` hover transition, stagger entrance
- **Contact** — SplitText headline reveal, budget pill selector, animated success state on submit
- **Footer** — GSAP `clip-path: inset(100% → 0%)` slide-up reveal on scroll, yellow background with dark CTAs

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npx tsc --noEmit  # type check only
```

## Project Structure

```
project-5-helixstudio/
├── app/
│   ├── globals.css        # Tailwind v4, CSS custom props, keyframes
│   ├── layout.tsx         # Fonts + LenisProvider wrapper
│   └── page.tsx           # Page assembly with Preloader state gate
├── components/
│   ├── preloader/         # Preloader.tsx
│   ├── navbar/            # Navbar.tsx
│   ├── hero/              # Hero.tsx
│   ├── work/              # WorkShowcase.tsx
│   ├── services/          # Services.tsx
│   ├── stats/             # Stats.tsx
│   ├── team/              # Team.tsx
│   ├── contact/           # Contact.tsx
│   └── footer/            # Footer.tsx
├── constants/index.ts     # NAV_LINKS, WORK_PROJECTS, SERVICES, STATS, TEAM
├── hooks/
│   └── useTextScramble.ts # Custom text scramble (no ScrambleTextPlugin needed)
└── providers/
    └── LenisProvider.tsx  # Lenis + GSAP ticker sync
```

## Design Decisions

- **Dark theme** — `#0d0d0d` background with `#f5f5f0` text, `#e8ff47` acid yellow accent
- **Typography** — Space Grotesk (display, `font-black`) + Space Mono (labels, captions)
- **GSAP context** — Every `useEffect` wraps animations in `gsap.context()` for proper cleanup
- **Lenis sync** — `gsap.ticker.add(time => lenis.raf(time * 1000))` ensures smooth scroll plays nicely with ScrollTrigger
- **No ScrambleTextPlugin** — Custom `useTextScramble` hook replicates the effect without Club GSAP membership

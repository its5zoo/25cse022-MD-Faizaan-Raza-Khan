# Innotech Nexus — UI Pirates Prototype

**AVYAKT 5.0 | Innotech Club | CSE Department**  
*Chart the Unknown. Build the Next Frontier.*

## Concept
**Innotech Nexus — The Digital Odyssey** is a frontend-only React + TypeScript UI/UX prototype created for the **UI Pirates** competition under **AVYAKT 5.0**. Inspired by AAA maritime adventure art direction, it reimagines Innotech Club's four technical tracks as uncharted territories across a dark abyss-black, midnight-teal, and antique-gold interface while preserving the exact official Innotech logo and authentic club recruitment photographs.

## Implemented Deliverables
- **Global Sticky Header & Mobile Drawer (`src/components/layout/Header.tsx`):** Two-tier navigation with the official Innotech logo, scrollspy active link indicator, beveled `Join the Crew` CTA, and accessible mobile menu.
- **Cinematic Hero (`src/components/sections/HeroSection.tsx`):** Full-viewport artwork (`hero-odyssey.webp`) with directional contrast vignettes, `Cinzel` fluid display headline (`CHART THE UNKNOWN.`), dual CTAs, and scroll compass indicator.
- **Expedition Roadmap (`src/components/sections/RoadmapSection.tsx`):** Interactive 4-stage journey (*Discover → Learn → Build → Collaborate*) with clickable waypoints and live dossier details.
- **About Innotech (`src/components/sections/AboutSection.tsx`):** Editorial showcase presenting Innotech Club's mission, vision, and CSE Department / AVYAKT 5.0 context.
- **Latest from the Crew Carousel (`src/components/sections/CrewFeedSection.tsx`):** Category-filtered (`All`, `Recruitment`, `Technical Sessions`, `Hackathons`, `Workshops`, `Coding Challenges`), keyboard/touch/arrow-navigable carousel pairing verified club photos with clearly labeled concept tracks and dispatch modal previews.
- **Technical Domains & Interactive Explorer (`src/components/sections/DomainsSection.tsx`, `src/components/ui/DomainModal.tsx`):**
  1. **The Code Harbor** — Web Development (`HTML`, `CSS`, `JavaScript`, `React`, `Responsive Design`)
  2. **The Neural Abyss** — AI / ML (`Python`, `Data Analysis`, `Machine Learning`, `Neural Networks`)
  3. **The Creative Cove** — Design (`UI/UX`, `Visual Hierarchy`, `Prototyping`, `Accessibility`)
  4. **The Algorithm Fortress** — Competitive Programming (`Data Structures`, `Algorithms`, `Optimization`, `Problem-Solving`)
- **Community & Authentic Gallery (`src/components/sections/CommunitySection.tsx`):** Showcases verified photos from *Innotech Recruitment 2026* with click-to-inspect lightbox previews.
- **Workshops & Activities (`src/components/sections/ActivitiesSection.tsx`)** & **Resources / FAQ Accordion (`src/components/sections/ResourcesSection.tsx`)**.
- **Final Horizon CTA & Multi-Column Footer (`src/components/sections/FinalCtaSection.tsx`, `src/components/layout/Footer.tsx`)** + **Frontend-Only Join Crew Demo Modal (`src/components/ui/JoinCrewModal.tsx`)**.

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`) + Custom CSS design tokens (`src/styles/tokens.css`)
- GSAP + ScrollTrigger (`src/hooks/useCinematicMotion.ts`, respects `prefers-reduced-motion`)
- Lucide React icons

## Run Instructions
```bash
npm install
npm run dev
```

Build & lint verification:
```bash
npm run lint
npm run build
```

## AI Evidence
See [AI_USAGE.md](./AI_USAGE.md) for the complete record of AI tools, prompts, asset generation, design decisions, and iterative refinements.

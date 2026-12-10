# Innotech Nexus — UI Pirates Prototype

**AVYAKT 5.0 | Innotech Club | CSE Department**  
*Chart the Unknown. Build the Next Frontier.*

## Concept
**Innotech Nexus — The Digital Odyssey** is a frontend-only React + TypeScript UI/UX prototype created for the **UI Pirates** competition under **AVYAKT 5.0**. Inspired by AAA maritime adventure art direction, it reimagines Innotech Club's four technical tracks as uncharted territories across a dark abyss-black, midnight-teal, and antique-gold interface while preserving the exact official Innotech logo and authentic club recruitment photographs.

## Refined 7-Chapter Architecture
1. **Global Sticky Header & Mobile Drawer (`src/components/layout/Header.tsx`):** Two-tier navigation with the official Innotech logo, active scrollspy underline, metallic-sweep `Join the Crew` CTA, and accessible mobile drawer.
2. **Cinematic Video Hero (`src/components/sections/HeroSection.tsx`):** Full-viewport HTML5 `<video>` background (`Y3s3_Animatedkeyart_2k.webm`) with `hero-odyssey.webp` poster fallback, accessible Play/Pause toggle, `IntersectionObserver` viewport pause, `prefers-reduced-motion` support, calibrated directional contrast overlays, `INNOTECH` display headline, `CHART THE CODE. CONQUER THE UNKNOWN.`, and dual beveled CTAs (`Explore the Nexus` / `Join the Crew`).
3. **About Innotech & Voyage Path (`src/components/sections/AboutSection.tsx`):** Editorial spread with brass-framed atelier artwork, Mission & Vision pillars, and an integrated 4-stage interactive expedition route (*Discover → Learn → Build → Collaborate*).
4. **Interactive Technical Domains (`src/components/sections/DomainsSection.tsx`, `src/components/ui/DomainModal.tsx`):** Rotating brass compass territory tabs, panoramic showcase stage with Prev/Next controls, and keyboard-accessible dossier modal (`Escape` close, `ArrowLeft`/`ArrowRight` cycling) for:
   - **The Code Harbor** — Web Development (`HTML`, `CSS`, `JavaScript`, `React`, `Responsive Design`)
   - **The Neural Abyss** — AI / ML (`Python`, `Data Analysis`, `Machine Learning`, `Neural Networks`)
   - **The Creative Cove** — Design (`UI/UX`, `Visual Hierarchy`, `Prototyping`, `Accessibility`)
   - **The Algorithm Fortress** — Competitive Programming (`Data Structures`, `Algorithms`, `Optimization`, `Problem-Solving`)
5. **Crew Chronicles, Shipyard Activities & Official Archive (`src/components/sections/CrewAndCommunitySection.tsx`):** Category-filtered, touch/arrow-navigable carousel pairing cleanly cropped authentic club photos (`clean-club-*.webp`) with labeled concept tracks, paired with a 4-photo lightbox gallery and engraved Shipyard Activities ledger.
6. **Navigator's FAQ & Final Horizon CTA (`src/components/sections/FinalCtaSection.tsx`):** Keyboard-accessible FAQ accordion flowing into the sunrise horizon closing CTA and clearly labeled frontend-only demo form (`src/components/ui/JoinCrewModal.tsx`).
7. **Multi-Column Footer (`src/components/layout/Footer.tsx`):** Official Innotech logo, domain shortcuts, `AVYAKT 5.0 • CSE Department` attribution, and Back-to-Top control.

## Tech Stack
- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`) + Custom CSS design tokens (`src/styles/tokens.css`)
- GSAP + ScrollTrigger (`src/hooks/useCinematicMotion.ts`, respects `prefers-reduced-motion`)
- Lucide React icons

## Run & Verification
```bash
npm install
npm run dev
npm run lint
npm run build
```

## AI Evidence
See [AI_USAGE.md](./AI_USAGE.md) for the complete record of AI tools, prompts, asset generation, visual QA passes, and limitations.

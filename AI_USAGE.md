# AI Usage Evidence — UI Pirates (AVYAKT 5.0)

## Project
**Title:** Innotech Nexus — The Digital Odyssey  
**Club:** Innotech Club | AVYAKT 5.0 | CSE Department  
**Scope:** Frontend-only React + TypeScript + Vite + Tailwind CSS + GSAP prototype  

---

## 1. AI Tools Used
- **Antigravity AI Coding & Design Agent:** Frontend architecture, component authoring, CSS design tokens, GSAP ScrollTrigger choreography, accessibility refinement, and lint/build verification.
- **Image Generation Subagent (`image-generator`):** Original AAA maritime-tech environment illustrations converted to optimized `.webp` assets in `public/assets/images/generated/`.

---

## 2. Official Repository & Reference Handling
- Inspected official kit (`Ruturaj998/ui_pirates`): `README.md`, `PRD.md`, `RULES.md`, `CLUB_INFORMATION.md`, `PROJECT_README.md`, `SUBMISSION_GUIDE.md`, `UI_Pirates_PRD.docx`, `innotech logo.zip`, and `Innotech recrument 2026.zip`.
- **Official Assets Preserved:** Used the exact official Innotech geometric emblem and serif wordmark (`innotech-logo-dark.png`, non-destructive black-background transparency only, keeping original proportions intact) and authentic club recruitment/session photographs (`public/assets/images/club/`).
- **Reference Analysis Limitation:** Live Chrome DevTools inspection of `https://www.ubisoft.com/en-us/game/skull-and-bones` could not connect (`DevToolsActivePort` unavailable in the default Chrome profile). Publicly indexed structural information via web search and the design specification in the project brief were used instead, and this limitation is explicitly recorded without fabricating live DOM measurements.

---

## 3. Design Decisions & System Tokens

### Color Palette
| Token | Hex | Purpose |
|---|---|---|
| Abyss Black | `#080B0C` | Primary page canvas & deep shadow base |
| Deep Ocean | `#101B20` / `#0D1519` | Elevated panels & editorial card surfaces |
| Midnight Teal | `#102A30` | Active territory highlights & subtle depth |
| Antique Gold | `#C8A46B` | Primary CTAs, beveled borders, navigation rules |
| Highlight Gold | `#E1C38D` | Active text accents, hover states, focus rings |
| Parchment Ivory | `#EAE3D6` | High-contrast display & body typography |
| Muted Silver | `#A6AFAD` | Supporting copy, coordinates, metadata |
| Technology Accent | `#65B9B3` | Technical domain tags & verified labels |

### Typography (3 Primary Families)
- **Display Headings:** `Cinzel` (uppercase, tracked cinematic hierarchy, `clamp()` fluid sizing)
- **Navigation, Labels & Buttons:** `Barlow Condensed` (uppercase, `0.18em–0.28em` letter-spacing)
- **Body Copy:** `Inter` (`15px–18px` readable line lengths)

---

## 4. Representative Prompts & Refinements

### Prompt 1 — Visual Asset Art Direction (Hero & 4 Technical Territories)
> *Prompt:* Generate widescreen 16:9 photorealistic AAA maritime environment art in a unified abyss-black, midnight-teal, antique-gold, and warm-ivory palette for Hero ("Chart the Unknown"), The Code Harbor (Web Dev), The Neural Abyss (AI/ML), The Creative Cove (Design), and The Algorithm Fortress (Competitive Programming). Keep left third darker for ivory headline legibility; strictly no text, letters, logos, skulls, or neon cyberpunk glow.
>
> *Refinement:* Converted generated JPEGs to compressed `.webp` assets (`1344×756`), layered directional dark CSS vignettes (`90deg` + `180deg`) in `HeroSection` and `FinalCtaSection` to guarantee WCAG text contrast over imagery.

### Prompt 2 — Authentic Club Photography Integration
> *Problem Identified:* Official recruitment and seminar photographs in `Innotech recrument 2026.zip` contained a bottom GPS Map Camera sticker overlay (~22% of frame height) and extra ceiling space that shifted faces downward in `16:10` cards.
>
> *Refinement:* Preserved the original JPEGs and generated clean, subject-centered `.webp` crops (`public/assets/images/club/clean-club-*.webp`) so every mentor, student, laptop, and projector quiz appears clearly inside `CrewAndCommunitySection`.

### Prompt 3 — Interactive Territory Explorer & Frontend Demo Transparency
> *Refinement:* Built keyboard-accessible territory tabs + a modal dossier (`DomainModal.tsx` with `Escape` close and `ArrowLeft`/`ArrowRight` cycling), a filterable + swipeable dispatch carousel, an interactive 4-stage nautical expedition path, an FAQ accordion, and a clearly labeled frontend-only `JoinCrewModal` with client-side validation (no fake backend submission claims).

### Prompt 4 — Hero Cinematic Background Video & INNOTECH Identity
> *Asset & Source:* Participant-supplied animated maritime key art WebM (`https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/5WG1pexP19mMXzIXCA2fzV/41547c2063b300a7098dee32eee4e7fd/Y3s3_Animatedkeyart_2k.webm`, 6.77 MB, 2K WebM) paired with the local `hero-odyssey.webp` poster fallback. Note: Replace with open-licensed or original footage before any public club production deployment.
>
> *Refinement:* Centered `INNOTECH` as the dominant `Cinzel` display headline (`clamp(3.15rem, 8.6vw, 7.25rem)`) above `CHART THE CODE. CONQUER THE UNKNOWN.`, added directional dark contrast overlays preserving the ship's sails and ocean waves, added an accessible Play/Pause toggle, `IntersectionObserver` viewport pause, and `prefers-reduced-motion` poster fallback.

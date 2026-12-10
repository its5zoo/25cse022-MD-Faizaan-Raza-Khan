import { ChevronDown } from 'lucide-react';
import { PirateButton } from '../ui/PirateButton';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080B0C] pt-24 pb-20"
    >
      {/* Full-bleed Cinematic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/assets/images/generated/hero-odyssey.webp"
          alt="Monumental tall sailing frigate navigating a mysterious digital ocean surrounded by antique brass rings and mist"
          className="h-full w-full object-cover object-[66%_center] md:object-center animate-ken-burns"
          fetchPriority="high"
        />

        {/* Directional AAA Editorial Vignettes for Crisp Legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,11,12,0.94) 0%, rgba(8,11,12,0.78) 44%, rgba(8,11,12,0.32) 78%, rgba(8,11,12,0.45) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,11,12,0.55) 0%, transparent 25%, transparent 68%, #080B0C 100%)',
          }}
        />
      </div>

      {/* Subtle Nautical Coordinate Framing */}
      <div className="pointer-events-none absolute right-8 bottom-12 z-10 hidden text-right lg:block">
        <p className="font-condensed text-[11px] tracking-[0.28em] uppercase text-[#C8A46B]/80">
          SECTOR 00 // DIGITAL ODYSSEY
        </p>
        <p className="mt-1 font-condensed text-xs tracking-[0.22em] text-[#A6AFAD]/75">
          19.0481° N • 83.8321° E
        </p>
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 lg:px-8">
        <div className="max-w-2xl">
          {/* Official Club Eyebrow Lockup */}
          <div className="hero-stagger mb-5 inline-flex max-w-full flex-wrap items-center gap-2.5 border border-[#C8A46B]/35 bg-[#0D1519]/85 px-3.5 py-2 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C8A46B]" aria-hidden="true" />
            <span className="font-condensed text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E1C38D] sm:text-xs sm:tracking-[0.24em]">
              INNOTECH CLUB • AVYAKT 5.0 • UI PIRATES
            </span>
          </div>

          <p className="hero-stagger mb-3 font-condensed text-sm font-semibold uppercase tracking-[0.28em] text-[#65B9B3] sm:text-lg sm:tracking-[0.34em]">
            INNOTECH NEXUS
          </p>

          <h1
            className="hero-stagger font-display font-bold uppercase leading-[1.02] tracking-[0.04em] text-[#EAE3D6]"
            style={{ fontSize: 'clamp(2.25rem, 6vw, 5.5rem)' }}
          >
            CHART THE <br />
            <span className="text-[#E1C38D]">UNKNOWN.</span>
          </h1>

          <div
            className="hero-stagger my-6 h-px w-32 bg-gradient-to-r from-[#C8A46B] via-[#C8A46B]/60 to-transparent"
            aria-hidden="true"
          />

          <p className="hero-stagger max-w-xl text-sm leading-relaxed text-[#EAE3D6]/90 sm:text-lg">
            Explore technology, create extraordinary experiences, and navigate the next frontier of
            innovation with Innotech—from modern web architecture and AI systems to interface craft
            and algorithmic mastery.
          </p>

          {/* Dual AAA CTA Cluster */}
          <div className="hero-stagger mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
            <PirateButton href="#domains" variant="primary">
              Explore the Domains
            </PirateButton>
            <PirateButton href="#community" variant="secondary">
              Discover the Crew
            </PirateButton>
          </div>
        </div>
      </div>

      {/* Scroll Down Compass Indicator */}
      <a
        href="#roadmap"
        aria-label="Scroll to Expedition Roadmap"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#A6AFAD] transition-colors hover:text-[#E1C38D]"
      >
        <span className="font-condensed text-[10px] font-semibold uppercase tracking-[0.26em] sm:text-[11px]">
          Begin Voyage
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A46B]/40 transition-transform duration-300 group-hover:translate-y-1 group-hover:border-[#E1C38D]">
          <ChevronDown className="h-4 w-4 text-[#C8A46B]" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}

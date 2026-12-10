import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { PirateButton } from '../ui/PirateButton';

export function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Cursor-responsive subtle depth parallax on desktop
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isTouch) return;

    const handleMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * -14;
      const y = (e.clientY / window.innerHeight - 0.5) * -10;
      bgRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.04)`;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Restrained ambient sea-mist & warm ember particles (paused offscreen)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (prefersReduced || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const particles = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * 1.6,
      vx: 0.15 + Math.random() * 0.25,
      vy: -0.08 - Math.random() * 0.2,
      gold: i % 3 === 0,
      alpha: 0.18 + Math.random() * 0.35,
    }));

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const draw = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.gold
            ? `rgba(225, 195, 141, ${p.alpha})`
            : `rgba(101, 185, 179, ${p.alpha * 0.7})`;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[min(100vh,920px)] w-full items-center overflow-hidden bg-[#080B0C] pt-24 pb-20"
    >
      {/* Full-bleed Cinematic Ocean & Frigate Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          ref={bgRef}
          className="h-full w-full transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: 'scale(1.04)' }}
        >
          <img
            src="/assets/images/generated/hero-odyssey.webp"
            alt="Monumental tall sailing frigate navigating a mysterious digital ocean surrounded by antique brass rings and mist"
            className="h-full w-full object-cover object-[66%_center] md:object-center animate-ken-burns"
            fetchPriority="high"
          />
        </div>

        {/* Directional AAA Vignettes for Crisp Contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,11,12,0.94) 0%, rgba(8,11,12,0.78) 42%, rgba(8,11,12,0.28) 76%, rgba(8,11,12,0.45) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,11,12,0.58) 0%, transparent 24%, transparent 66%, #080B0C 100%)',
          }}
        />

        {/* Ambient Sea-Mist & Brass Embers */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Nautical Coordinate Watermark */}
      <div className="pointer-events-none absolute right-8 bottom-12 z-10 hidden text-right lg:block">
        <p className="font-condensed text-[11px] tracking-[0.28em] uppercase text-[#C8A46B]/85">
          SECTOR 00 // DIGITAL ODYSSEY
        </p>
        <p className="mt-1 font-condensed text-xs tracking-[0.22em] text-[#A6AFAD]/80">
          19.0481° N • 83.8321° E
        </p>
      </div>

      {/* Hero Editorial Lockup (Uncluttered, Pure Typography & CTAs) */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 lg:px-8">
        <div className="max-w-2xl">
          {/* Engraved Editorial Eyebrow (No Boxy Border) */}
          <div className="hero-stagger mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C8A46B]" aria-hidden="true" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C8A46B]" aria-hidden="true" />
            <span className="font-condensed text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E1C38D] sm:text-xs sm:tracking-[0.28em]">
              INNOTECH CLUB • AVYAKT 5.0 • UI PIRATES
            </span>
          </div>

          <p className="hero-stagger mb-3 font-condensed text-sm font-semibold uppercase tracking-[0.3em] text-[#65B9B3] sm:text-lg sm:tracking-[0.36em]">
            INNOTECH NEXUS
          </p>

          <h1
            className="hero-stagger font-display font-bold uppercase leading-[1.02] tracking-[0.04em] text-[#EAE3D6]"
            style={{ fontSize: 'clamp(2.35rem, 6.1vw, 5.65rem)' }}
          >
            CHART THE <br />
            <span className="text-[#E1C38D]">UNKNOWN.</span>
          </h1>

          <div
            className="hero-stagger my-6 h-px w-36 bg-gradient-to-r from-[#C8A46B] via-[#C8A46B]/60 to-transparent"
            aria-hidden="true"
          />

          <p className="hero-stagger max-w-xl text-sm leading-relaxed text-[#EAE3D6]/90 sm:text-lg">
            Explore technology, create extraordinary experiences, and navigate the next frontier of
            innovation with Innotech—from modern web architecture and AI systems to interface craft
            and algorithmic mastery.
          </p>

          <div className="hero-stagger mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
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
        href="#about"
        aria-label="Scroll to About Innotech"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#A6AFAD] transition-colors hover:text-[#E1C38D]"
      >
        <span className="font-condensed text-[10px] font-semibold uppercase tracking-[0.28em] sm:text-[11px]">
          Begin Voyage
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A46B]/45 transition-transform duration-300 group-hover:translate-y-1 group-hover:border-[#E1C38D]">
          <ChevronDown className="h-4 w-4 text-[#C8A46B]" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}

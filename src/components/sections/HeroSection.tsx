import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Pause, Play } from 'lucide-react';
import { PirateButton } from '../ui/PirateButton';

const HERO_VIDEO_URL =
  'https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/5WG1pexP19mMXzIXCA2fzV/41547c2063b300a7098dee32eee4e7fd/Y3s3_Animatedkeyart_2k.webm';

interface HeroSectionProps {
  onOpenJoinModal: () => void;
}

export function HeroSection({ onOpenJoinModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReducedMotion(mq.matches);
      if (mq.matches && videoRef.current) {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Pause video automatically when scrolled out of viewport
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (reducedMotion || userPaused || videoFailed) return;
        if (entry.isIntersecting) {
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [reducedMotion, userPaused, videoFailed]);

  // Subtle foreground parallax on desktop pointer movement
  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || isTouch) return;

    const handleMove = (e: MouseEvent) => {
      if (!contentRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 6;
      const y = (e.clientY / window.innerHeight - 0.5) * 4;
      contentRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [reducedMotion]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    if (video.paused) {
      setUserPaused(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] max-h-[980px] w-full items-center overflow-hidden bg-[#080B0C] pt-24 pb-20"
    >
      {/* Full-Bleed Native HTML5 Cinematic Background Video + Poster Fallback */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/assets/images/generated/hero-odyssey.webp"
          alt="Sailing galleon navigating dramatic ocean swells"
          className="h-full w-full object-cover object-[64%_center] md:object-center"
          fetchPriority="high"
        />

        {!videoFailed && !reducedMotion && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover object-[64%_center] md:object-center"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/assets/images/generated/hero-odyssey.webp"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
          >
            <source src={HERO_VIDEO_URL} type="video/webm" />
          </video>
        )}

        {/* Calibrated Directional Overlays — Crisp Contrast on Mobile & Desktop */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,11,12,0.78) 0%, rgba(8,11,12,0.68) 55%, rgba(8,11,12,0.88) 100%)',
          }}
        />
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(8,11,12,0.9) 0%, rgba(8,11,12,0.74) 40%, rgba(8,11,12,0.2) 74%, rgba(8,11,12,0.32) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,11,12,0.62) 0%, transparent 22%, transparent 68%, #080B0C 100%)',
          }}
        />
      </div>

      {/* Hero Content — INNOTECH Central Identity */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[1360px] px-5 transition-transform duration-500 ease-out will-change-transform lg:px-8"
      >
        <div className="max-w-2xl">
          {/* Small Introductory Eyebrow */}
          <div className="hero-stagger mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#C8A46B]" aria-hidden="true" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C8A46B]" aria-hidden="true" />
            <span className="font-condensed text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E1C38D] sm:text-xs sm:tracking-[0.32em]">
              THE NEXT FRONTIER OF INNOVATION
            </span>
          </div>

          {/* Main Headline: INNOTECH */}
          <h1
            className="hero-stagger font-display font-bold uppercase leading-[0.95] tracking-[0.06em] text-[#EAE3D6] drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]"
            style={{ fontSize: 'clamp(3.15rem, 8.6vw, 7.25rem)' }}
          >
            INNOTECH
          </h1>

          {/* Secondary Headline */}
          <p
            className="hero-stagger mt-3 font-condensed font-bold uppercase leading-[1.1] tracking-[0.16em] text-[#E1C38D] drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] sm:tracking-[0.2em]"
            style={{ fontSize: 'clamp(1.25rem, 2.5vw, 2.1rem)' }}
          >
            CHART THE CODE. CONQUER THE UNKNOWN.
          </p>

          {/* Animated Decorative Divider */}
          <div
            className="hero-stagger my-6 h-px w-40 bg-gradient-to-r from-[#C8A46B] via-[#C8A46B]/70 to-transparent"
            aria-hidden="true"
          />

          {/* Supporting Description */}
          <p className="hero-stagger max-w-xl text-sm leading-relaxed text-[#EAE3D6]/95 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-lg">
            A crew of curious minds, fearless innovators, and passionate creators navigating the
            future of technology.
          </p>

          {/* Dual Pirate-Inspired CTAs */}
          <div className="hero-stagger mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PirateButton href="#domains" variant="primary">
              Explore the Nexus
            </PirateButton>
            <PirateButton variant="secondary" onClick={onOpenJoinModal}>
              Join the Crew
            </PirateButton>
          </div>
        </div>
      </div>

      {/* Bottom Right: Accessible Play / Pause Video Control + Coordinates */}
      <div className="absolute right-5 bottom-6 z-10 flex items-center gap-4 lg:right-8 lg:bottom-8">
        <div className="pointer-events-none hidden text-right md:block">
          <p className="font-condensed text-[10px] tracking-[0.28em] uppercase text-[#C8A46B]/85">
            AVYAKT 5.0 // CSE DEPARTMENT
          </p>
          <p className="mt-0.5 font-condensed text-[11px] tracking-[0.22em] text-[#A6AFAD]/80">
            19.0481° N • 83.8321° E
          </p>
        </div>

        {!videoFailed && !reducedMotion && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            title={isPlaying ? 'Pause video' : 'Play video'}
            className="flex h-10 w-10 items-center justify-center border border-[#C8A46B]/45 bg-[#080B0C]/75 text-[#EAE3D6] backdrop-blur-sm transition-colors duration-200 hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Scroll-Down Compass Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Innotech"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#A6AFAD] transition-colors hover:text-[#E1C38D]"
      >
        <span className="font-condensed text-[10px] font-semibold uppercase tracking-[0.28em] sm:text-[11px]">
          Begin Voyage
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A46B]/45 bg-[#080B0C]/45 transition-transform duration-300 group-hover:translate-y-1 group-hover:border-[#E1C38D]">
          <ChevronDown className="h-4 w-4 text-[#C8A46B]" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}

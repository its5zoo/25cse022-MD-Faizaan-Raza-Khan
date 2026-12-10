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
      className="relative flex min-h-[min(100svh,940px)] w-full items-center overflow-hidden bg-[#080B0C] pt-28 pb-20"
    >
      {/* Full-Bleed Native HTML5 Background Video */}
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

        {/* Light Cinematic Edge & Bottom Blending */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,8,9,0.65) 0%, transparent 24%, transparent 70%, #080B0C 100%)',
          }}
        />
      </div>

      {/* Skull & Bones Style Weathered-Ink Plaque + Stacked Gold CTAs */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 transition-transform duration-500 ease-out will-change-transform lg:px-8"
      >
        <div className="max-w-[540px]">
          {/* Torn Weathered Black Parchment Paper Plaque */}
          <div className="hero-stagger relative px-8 py-9 sm:px-11 sm:py-11">
            {/* Organic SVG Deckled Torn-Paper Backing + Paper Grain */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
              viewBox="0 0 600 360"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <filter id="torn-parchment-edge" x="-5%" y="-5%" width="110%" height="110%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.045"
                    numOctaves="4"
                    seed="7"
                    result="noise"
                  />
                  <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="14"
                    xChannelSelector="R"
                    yChannelSelector="G"
                  />
                </filter>
                <filter id="paper-fiber" x="0%" y="0%" width="100%" height="100%">
                  <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.72"
                    numOctaves="3"
                    seed="12"
                    result="grain"
                  />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0.88  0 0 0 0 0.82  0 0 0 0 0.72  0 0 0 0.085 0"
                  />
                </filter>
                <linearGradient id="dark-paper-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0E0E0D" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#070808" stopOpacity="0.93" />
                  <stop offset="100%" stopColor="#12100C" stopOpacity="0.92" />
                </linearGradient>
              </defs>

              {/* Main Torn Paper Sheet */}
              <rect
                x="10"
                y="10"
                width="580"
                height="340"
                rx="2"
                fill="url(#dark-paper-grad)"
                stroke="rgba(226,170,40,0.22)"
                strokeWidth="1.5"
                filter="url(#torn-parchment-edge)"
              />

              {/* Paper Fiber Overlay */}
              <rect
                x="14"
                y="14"
                width="572"
                height="332"
                filter="url(#paper-fiber)"
                opacity="0.9"
              />
            </svg>

            <div className="relative z-10">
              <p className="font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#E2AA28] sm:text-[13px]">
                THE NEXT FRONTIER OF INNOVATION
              </p>

              <h1
                className="mt-2 font-condensed font-bold uppercase leading-[0.94] tracking-[0.04em] text-[#FFFFFF]"
                style={{ fontSize: 'clamp(3.2rem, 6.2vw, 5.25rem)' }}
              >
                INNOTECH
              </h1>

              <p
                className="mt-2 font-condensed font-bold uppercase leading-[1.08] tracking-[0.06em] text-[#F2EDE4]"
                style={{ fontSize: 'clamp(1.2rem, 2.1vw, 1.65rem)' }}
              >
                CHART THE CODE. CONQUER THE UNKNOWN.
              </p>

              <p className="mt-4 font-body text-[15px] leading-relaxed text-[#E3DDD2] sm:text-base">
                A crew of curious minds, fearless innovators, and passionate creators navigating the
                future of technology.
              </p>
            </div>
          </div>

          {/* Stacked / Paired Vivid Gold Painted CTAs (Matching Reference Layout) */}
          <div className="hero-stagger mt-6 flex flex-col items-start gap-3.5 sm:pl-6">
            <PirateButton href="#domains" variant="primary" className="w-full sm:w-[272px]">
              Explore the Nexus
            </PirateButton>
            <PirateButton
              variant="secondary"
              onClick={onOpenJoinModal}
              className="w-full sm:w-[272px]"
            >
              Join the Crew
            </PirateButton>
          </div>
        </div>
      </div>

      {/* Bottom Right: Video Controls + Coordinates */}
      <div className="absolute right-5 bottom-6 z-10 flex items-center gap-4 lg:right-8 lg:bottom-8">
        <div className="pointer-events-none hidden text-right md:block">
          <p className="font-condensed text-[11px] tracking-[0.22em] uppercase text-[#E2AA28]">
            AVYAKT 5.0 // CSE DEPARTMENT
          </p>
          <p className="mt-0.5 font-condensed text-xs tracking-[0.18em] text-[#F2EDE4]/80">
            19.0481° N • 83.8321° E
          </p>
        </div>

        {!videoFailed && !reducedMotion && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
            title={isPlaying ? 'Pause video' : 'Play video'}
            className="flex h-10 w-10 items-center justify-center border border-[#E2AA28]/50 bg-[#050708]/85 text-[#F2EDE4] backdrop-blur-sm transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#F7F4EE] hover:text-[#080B0C] cursor-pointer"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Scroll-Down Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Innotech"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[#F2EDE4]/80 transition-colors hover:text-[#FFFFFF]"
      >
        <span className="font-condensed text-[11px] font-semibold uppercase tracking-[0.24em]">
          Begin Voyage
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2AA28]/55 bg-[#050708]/60 transition-all duration-300 group-hover:translate-y-1 group-hover:border-[#FFFFFF] group-hover:bg-[#F7F4EE] group-hover:text-[#080B0C]">
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}

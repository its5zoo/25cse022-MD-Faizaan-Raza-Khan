import { useState } from 'react';
import { Compass, Layers, Navigation, Users } from 'lucide-react';
import { ROADMAP_STAGES } from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';
import { PirateButton } from '../ui/PirateButton';

const STAGE_ICONS = [Compass, Navigation, Layers, Users];

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = ROADMAP_STAGES[activeIndex];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080B0C] py-20 lg:py-28 border-t border-[#E2AA28]/18"
    >
      {/* Subtle Nautical Chart Texture */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.14]">
        <img
          src="/assets/images/generated/roadmap-chart.webp"
          alt=""
          className="parallax-media h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B0C] via-[#080B0C]/65 to-[#080B0C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 lg:px-8">
        {/* Upper Editorial Spread */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Framed Captain's Atelier Artwork with Scroll Parallax */}
          <div className="reveal-block lg:col-span-7">
            <div className="brass-frame border border-[#E2AA28]/35 bg-[#0D1519] p-2 sm:p-3">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/assets/images/generated/about-atelier.webp"
                  alt="Captain's maritime innovation cabin with oak timber ribs, brass instruments, and twilight teal ocean horizon"
                  className="parallax-media h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 48%, rgba(8,11,12,0.92) 100%)',
                  }}
                />
                <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-condensed text-xs font-semibold tracking-[0.22em] uppercase text-[#E2AA28]">
                      CAPTAIN&apos;S ATELIER • CSE DEPARTMENT
                    </p>
                    <p className="mt-1 font-condensed text-lg font-bold tracking-[0.06em] uppercase text-[#FFFFFF]">
                      Pioneering Tomorrow&apos;s Tech Today
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="reveal-block lg:col-span-5 space-y-6">
            <p className="font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#65B9B3]">
              ABOUT INNOTECH CLUB
            </p>

            <h2
              className="font-condensed font-bold uppercase leading-[1.02] tracking-[0.03em] text-[#FFFFFF]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              BUILT BY CURIOSITY. <br />
              <span className="text-[#E2AA28]">DRIVEN BY INNOVATION.</span>
            </h2>

            <div
              className="draw-rule h-[2px] w-24 bg-gradient-to-r from-[#E2AA28] to-transparent"
              aria-hidden="true"
            />

            <p className="font-body text-base leading-relaxed text-[#F2EDE4]/90">
              Innotech Club is a student-driven technical community under the CSE Department and
              AVYAKT 5.0—built for undergraduates across all branches ready to move beyond passive
              lectures and craft real digital experiences.
            </p>

            <div className="grid grid-cols-1 gap-5 border-t border-b border-white/15 py-5 sm:grid-cols-2">
              <div>
                <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.18em] text-[#E2AA28]">
                  Our Mission
                </h3>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-[#B3BCB9]">
                  Empower curious students to explore, prototype, and ship meaningful technology
                  through peer collaboration.
                </p>
              </div>
              <div>
                <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.18em] text-[#E2AA28]">
                  Our Vision
                </h3>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-[#B3BCB9]">
                  Cultivate a fearless builder culture where design craft and engineering rigor sail
                  side by side.
                </p>
              </div>
            </div>

            <div className="pt-1">
              <PirateButton href="#domains" variant="secondary">
                Inspect Four Territories
              </PirateButton>
            </div>
          </div>
        </div>

        {/* Lower Integrated Expedition Route */}
        <div className="reveal-block mt-20 border-t border-white/15 pt-14">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <CompassDivider label="THE VOYAGE PATH" className="mb-3 max-w-[240px]" />
              <h3
                className="font-condensed font-bold uppercase tracking-[0.04em] text-[#FFFFFF]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                YOUR VOYAGE STARTS HERE.
              </h3>
            </div>
            <p className="max-w-md font-body text-sm text-[#B3BCB9]">
              Hover or select any waypoint along the expedition chart to inspect how members grow
              inside Innotech Club.
            </p>
          </div>

          {/* Interactive 4-Waypoint Nautical Cards with Smooth White Inversion Hover */}
          <div className="stagger-grid relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ROADMAP_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx];
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  data-active={isSelected}
                  className="stagger-card card-invert group relative flex flex-col items-start border border-[#E2AA28]/25 p-6 text-left cursor-pointer"
                >
                  <div className="mb-5 flex w-full items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center border transition-colors duration-300 ${
                        isSelected
                          ? 'border-[#080B0C] bg-[#080B0C] text-[#E2AA28]'
                          : 'border-[#E2AA28]/45 bg-[#080B0C] text-[#E2AA28] group-hover:border-[#080B0C] group-hover:bg-[#080B0C]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="invert-muted font-condensed text-xs font-bold tracking-[0.22em] text-[#B3BCB9]">
                      {stage.stageNumber}
                    </span>
                  </div>

                  <p className="invert-accent font-condensed text-xs font-bold tracking-[0.2em] uppercase text-[#E2AA28]">
                    {stage.nauticalCode}
                  </p>
                  <h4 className="invert-title mt-1 font-condensed text-2xl font-bold uppercase tracking-[0.04em] text-[#FFFFFF]">
                    {stage.title}
                  </h4>
                  <p className="invert-muted mt-2 font-body text-xs leading-relaxed text-[#B3BCB9]">
                    {stage.summary}
                  </p>

                  <span
                    className={`mt-5 h-[2px] transition-all duration-300 ${
                      isSelected
                        ? 'w-full bg-[#080B0C]'
                        : 'w-8 bg-[#E2AA28]/50 group-hover:w-full group-hover:bg-[#080B0C]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Waypoint Dossier */}
          <div className="panel-bevel mt-6 border border-[#E2AA28]/30 bg-[#0D1519]/95 p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-condensed text-sm font-bold uppercase tracking-[0.2em] text-[#E2AA28]">
                    WAYPOINT {activeStage.stageNumber} — {activeStage.title}
                  </span>
                  <span className="text-white/25" aria-hidden="true">
                    |
                  </span>
                  <span className="font-condensed text-xs tracking-[0.2em] uppercase text-[#B3BCB9]">
                    {activeStage.coordinates}
                  </span>
                </div>
                <p className="font-body text-sm leading-relaxed text-[#F2EDE4]/90 sm:text-base">
                  {activeStage.detail}
                </p>
              </div>

              <div className="lg:col-span-5 border-t border-white/15 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="mb-2.5 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#E2AA28]">
                  Key Voyage Outcomes
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {activeStage.outcomes.map((outcome) => (
                    <span
                      key={outcome}
                      className="inline-flex items-center gap-2 font-body text-xs text-[#F2EDE4] sm:text-sm"
                    >
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#65B9B3]" aria-hidden="true" />
                      {outcome}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

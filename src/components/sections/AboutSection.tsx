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
      className="relative overflow-hidden bg-[#080B0C] py-20 lg:py-28 border-t border-[#C8A46B]/18"
    >
      {/* Subtle Nautical Chart Texture */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.14]">
        <img
          src="/assets/images/generated/roadmap-chart.webp"
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B0C] via-[#080B0C]/65 to-[#080B0C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 lg:px-8">
        {/* Upper Editorial Spread */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Framed Captain's Atelier Artwork */}
          <div className="reveal-block lg:col-span-7">
            <div className="brass-frame border border-[#C8A46B]/30 bg-[#0D1519] p-2 sm:p-3">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/assets/images/generated/about-atelier.webp"
                  alt="Captain's maritime innovation cabin with oak timber ribs, brass instruments, and twilight teal ocean horizon"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 48%, rgba(8,11,12,0.9) 100%)',
                  }}
                />
                <div className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-condensed text-[11px] font-semibold tracking-[0.26em] uppercase text-[#C8A46B]">
                      CAPTAIN&apos;S ATELIER • CSE DEPARTMENT
                    </p>
                    <p className="mt-1 font-display text-sm tracking-[0.06em] uppercase text-[#EAE3D6] sm:text-base">
                      Pioneering Tomorrow&apos;s Tech Today
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="reveal-block lg:col-span-5 space-y-6">
            <p className="font-condensed text-xs font-semibold uppercase tracking-[0.28em] text-[#65B9B3]">
              ABOUT INNOTECH CLUB
            </p>

            <h2
              className="font-display font-bold uppercase leading-[1.07] tracking-[0.04em] text-[#EAE3D6]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.3rem)' }}
            >
              BUILT BY CURIOSITY. <br />
              <span className="text-[#E1C38D]">DRIVEN BY INNOVATION.</span>
            </h2>

            <div
              className="h-px w-24 bg-gradient-to-r from-[#C8A46B] to-transparent"
              aria-hidden="true"
            />

            <p className="text-base leading-relaxed text-[#EAE3D6]/90">
              Innotech Club is a student-driven technical community under the CSE Department and
              AVYAKT 5.0—built for undergraduates across all branches ready to move beyond passive
              lectures and craft real digital experiences.
            </p>

            <div className="grid grid-cols-1 gap-5 border-t border-b border-[#C8A46B]/20 py-5 sm:grid-cols-2">
              <div>
                <h3 className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#C8A46B]">
                  Our Mission
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A6AFAD]">
                  Empower curious students to explore, prototype, and ship meaningful technology
                  through peer collaboration.
                </p>
              </div>
              <div>
                <h3 className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#C8A46B]">
                  Our Vision
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A6AFAD]">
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

        {/* Lower Integrated Expedition Route (Discover → Learn → Build → Collaborate) */}
        <div className="reveal-block mt-20 pt-14 border-t border-[#C8A46B]/18">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <CompassDivider label="THE VOYAGE PATH" className="mb-3 max-w-[240px]" />
              <h3
                className="font-display font-bold uppercase tracking-[0.04em] text-[#EAE3D6]"
                style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
              >
                YOUR VOYAGE STARTS HERE.
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#A6AFAD]">
              Select any waypoint along the expedition chart to inspect how members grow inside
              Innotech Club.
            </p>
          </div>

          {/* Interactive 4-Waypoint Nautical Selector */}
          <div className="relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Desktop Connecting Dashed Gold Route */}
            <svg
              className="pointer-events-none absolute top-9 right-16 left-16 hidden h-2 w-[calc(100%-8rem)] lg:block"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="0"
                y1="4"
                x2="100%"
                y2="4"
                stroke="rgba(200,164,107,0.35)"
                strokeWidth="1"
                strokeDasharray="6 6"
              />
            </svg>

            {ROADMAP_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx];
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group relative flex flex-col items-start border p-5 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-[#C8A46B] bg-[#102A30]/65'
                      : 'border-[#C8A46B]/20 bg-[#0D1519]/90 hover:border-[#C8A46B]/55'
                  }`}
                >
                  <div className="mb-4 flex w-full items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${
                        isSelected
                          ? 'border-[#E1C38D] bg-[#C8A46B] text-[#080B0C]'
                          : 'border-[#C8A46B]/40 bg-[#080B0C] text-[#C8A46B]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-condensed text-xs font-semibold tracking-[0.24em] text-[#A6AFAD]">
                      {stage.stageNumber}
                    </span>
                  </div>

                  <p className="font-condensed text-[11px] font-semibold tracking-[0.22em] uppercase text-[#65B9B3]">
                    {stage.nauticalCode}
                  </p>
                  <h4 className="mt-1 font-display text-xl font-bold uppercase tracking-[0.05em] text-[#EAE3D6]">
                    {stage.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#A6AFAD]">{stage.summary}</p>

                  <span
                    className={`mt-4 h-[2px] transition-all duration-300 ${
                      isSelected
                        ? 'w-full bg-[#E1C38D]'
                        : 'w-8 bg-[#C8A46B]/35 group-hover:w-16 group-hover:bg-[#C8A46B]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Waypoint Dossier */}
          <div className="panel-bevel mt-6 border border-[#C8A46B]/30 bg-[#0D1519]/95 p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#E1C38D]">
                    WAYPOINT {activeStage.stageNumber} — {activeStage.title}
                  </span>
                  <span className="text-[#C8A46B]/40" aria-hidden="true">
                    |
                  </span>
                  <span className="font-condensed text-xs tracking-[0.2em] uppercase text-[#A6AFAD]">
                    {activeStage.coordinates}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#EAE3D6]/90 sm:text-base">
                  {activeStage.detail}
                </p>
              </div>

              <div className="lg:col-span-5 border-t border-[#C8A46B]/15 pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="mb-2.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8A46B]">
                  Key Voyage Outcomes
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {activeStage.outcomes.map((outcome) => (
                    <span
                      key={outcome}
                      className="inline-flex items-center gap-2 text-xs text-[#EAE3D6] sm:text-sm"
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

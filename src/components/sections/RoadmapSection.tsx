import { useState } from 'react';
import { Compass, Layers, Navigation, Users } from 'lucide-react';
import { ROADMAP_STAGES } from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';

const STAGE_ICONS = [Compass, Navigation, Layers, Users];

export function RoadmapSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = ROADMAP_STAGES[activeIndex];

  return (
    <section
      id="roadmap"
      className="relative overflow-hidden bg-[#0A1114] py-20 lg:py-28 border-t border-[#C8A46B]/15"
    >
      {/* Subtle Nautical Chart Texture */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-20">
        <img
          src="/assets/images/generated/roadmap-chart.webp"
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080B0C] via-[#0A1114]/75 to-[#080B0C]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="reveal-block mx-auto max-w-3xl text-center">
          <CompassDivider label="EXPEDITION ROADMAP" className="mb-5" />
          <h2
            className="font-display font-bold uppercase tracking-[0.05em] text-[#EAE3D6]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)' }}
          >
            YOUR VOYAGE STARTS HERE.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6AFAD] sm:text-lg">
            Chart your progression inside Innotech Club—from your first orientation briefing to
            leading collaborative technical builds across campus.
          </p>
        </div>

        {/* Interactive 4-Waypoint Nautical Route */}
        <div className="reveal-block mt-14">
          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Desktop Connecting Gold Route Line */}
            <div
              className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-gradient-to-r from-[#C8A46B]/25 via-[#C8A46B]/70 to-[#C8A46B]/25 lg:block"
              aria-hidden="true"
            />

            {ROADMAP_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[idx];
              const isSelected = idx === activeIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group relative flex flex-col items-start border p-6 text-left transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'border-[#C8A46B] bg-[#102A30]/60 shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
                      : 'border-[#C8A46B]/20 bg-[#0D1519]/85 hover:border-[#C8A46B]/55 hover:bg-[#101B20]'
                  }`}
                >
                  {/* Top Row: Waypoint Diamond + Stage Number */}
                  <div className="mb-5 flex w-full items-center justify-between">
                    <span
                      className={`flex h-10 w-10 items-center justify-center border transition-colors ${
                        isSelected
                          ? 'border-[#E1C38D] bg-[#C8A46B] text-[#080B0C]'
                          : 'border-[#C8A46B]/40 bg-[#080B0C] text-[#C8A46B] group-hover:border-[#E1C38D]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-condensed text-xs font-semibold tracking-[0.24em] text-[#A6AFAD]">
                      STAGE {stage.stageNumber}
                    </span>
                  </div>

                  <p className="font-condensed text-[11px] font-semibold tracking-[0.22em] uppercase text-[#65B9B3]">
                    {stage.nauticalCode}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.05em] text-[#EAE3D6]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A6AFAD]">{stage.summary}</p>

                  <span
                    className={`mt-5 h-[2px] transition-all duration-300 ${
                      isSelected
                        ? 'w-full bg-[#E1C38D]'
                        : 'w-10 bg-[#C8A46B]/40 group-hover:w-20 group-hover:bg-[#C8A46B]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Waypoint Engraved Dossier Panel */}
          <div className="panel-bevel mt-8 border border-[#C8A46B]/30 bg-[#0D1519]/95 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="border border-[#C8A46B]/40 bg-[#102A30]/70 px-3 py-1 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#E1C38D]">
                    Stage {activeStage.stageNumber} — {activeStage.title}
                  </span>
                  <span className="font-condensed text-xs tracking-[0.2em] uppercase text-[#A6AFAD]">
                    {activeStage.coordinates}
                  </span>
                </div>
                <p className="text-base leading-relaxed text-[#EAE3D6]/90 sm:text-lg">
                  {activeStage.detail}
                </p>
              </div>

              <div className="lg:col-span-5 border-t border-[#C8A46B]/15 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <p className="mb-3 font-condensed text-xs font-semibold uppercase tracking-[0.24em] text-[#C8A46B]">
                  Key Voyage Milestones
                </p>
                <ul className="space-y-2.5">
                  {activeStage.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-center gap-3 text-sm text-[#EAE3D6]">
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#65B9B3]" aria-hidden="true" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { TECHNICAL_DOMAINS, type TechnicalDomain } from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';
import { PirateButton } from '../ui/PirateButton';

interface DomainsSectionProps {
  onExploreDomain: (domain: TechnicalDomain) => void;
}

export function DomainsSection({ onExploreDomain }: DomainsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const featured = TECHNICAL_DOMAINS[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + TECHNICAL_DOMAINS.length) % TECHNICAL_DOMAINS.length);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % TECHNICAL_DOMAINS.length);

  return (
    <section
      id="domains"
      className="relative overflow-hidden bg-[#0A1114] py-20 lg:py-28 border-t border-[#E2AA28]/22 nautical-grid"
    >
      <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
        {/* Section Header */}
        <div className="reveal-block flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <CompassDivider label="TECHNICAL TERRITORIES" className="mb-4 max-w-xs" />
            <h2
              className="font-condensed font-bold uppercase tracking-[0.04em] text-[#FFFFFF]"
              style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)' }}
            >
              FOUR FRONTIERS OF CRAFT.
            </h2>
            <p className="mt-3 font-body text-base leading-relaxed text-[#B3BCB9]">
              Chart each territory across the Innotech Archipelago to explore its discipline,
              foundational skills, and flagship builder challenge.
            </p>
          </div>

          {/* Rotating Brass Compass */}
          <div className="flex items-center gap-4 self-start lg:self-auto">
            <div className="flex h-12 w-12 items-center justify-center border border-[#E2AA28]/50 bg-[#0D1519]">
              <Compass
                className="h-6 w-6 text-[#E2AA28] transition-transform duration-500 ease-out"
                style={{ transform: `rotate(${activeIndex * 90}deg)` }}
                aria-hidden="true"
              />
            </div>
            <div>
              <p className="font-condensed text-[11px] font-bold uppercase tracking-[0.22em] text-[#65B9B3]">
                ACTIVE SECTOR
              </p>
              <p className="font-condensed text-xl font-bold tracking-[0.06em] text-[#FFFFFF]">
                {featured.number} / 0{TECHNICAL_DOMAINS.length}
              </p>
            </div>
          </div>
        </div>

        {/* Territory Selector Cards with Smooth White Inversion Hover */}
        <div
          role="tablist"
          aria-label="Innotech Technical Domains"
          className="stagger-grid mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TECHNICAL_DOMAINS.map((domain, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={domain.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveIndex(idx)}
                data-active={isActive}
                className="stagger-card card-invert group relative flex flex-col justify-between border border-[#E2AA28]/25 p-5 text-left cursor-pointer"
              >
                <div className="flex w-full flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="invert-accent font-condensed text-xs font-bold tracking-[0.2em] uppercase text-[#E2AA28]">
                    SECTOR {domain.number}
                  </span>
                  <span className="invert-muted font-condensed text-[11px] font-semibold tracking-[0.14em] uppercase text-[#65B9B3]">
                    {domain.officialName}
                  </span>
                </div>
                <h3 className="invert-title mt-2 font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#FFFFFF]">
                  {domain.territoryTitle}
                </h3>
                <span
                  className={`mt-4 h-[2px] transition-all duration-300 ${
                    isActive
                      ? 'w-full bg-[#080B0C]'
                      : 'w-8 bg-[#E2AA28]/45 group-hover:w-full group-hover:bg-[#080B0C]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Panoramic AAA Territory Stage */}
        <div className="reveal-block brass-frame mt-8 border border-[#E2AA28]/35 bg-[#0D1519]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Territory Visual */}
            <div className="relative min-h-[290px] overflow-hidden sm:min-h-[410px] lg:col-span-7 lg:min-h-[500px]">
              <img
                key={featured.id}
                src={featured.image}
                alt={featured.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(8,11,12,0.12) 0%, rgba(13,21,25,0.68) 100%)',
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 58%, rgba(8,11,12,0.92) 100%)',
                }}
              />

              {/* Bottom Coordinate & Prev/Next Controls */}
              <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 border border-[#E2AA28]/50 bg-[#080B0C]/90 px-3.5 py-1.5 font-condensed text-xs font-bold uppercase tracking-[0.18em] text-[#F3C652]">
                  <Compass className="h-3.5 w-3.5 text-[#E2AA28]" aria-hidden="true" />
                  {featured.coordinates}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous technical domain"
                    className="flex h-10 w-10 items-center justify-center border border-[#E2AA28]/50 bg-[#080B0C]/90 text-[#F2EDE4] transition-colors hover:border-[#FFFFFF] hover:bg-[#F7F4EE] hover:text-[#080B0C] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next technical domain"
                    className="flex h-10 w-10 items-center justify-center border border-[#E2AA28]/50 bg-[#080B0C]/90 text-[#F2EDE4] transition-colors hover:border-[#FFFFFF] hover:bg-[#F7F4EE] hover:text-[#080B0C] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Territory Brief & Learning Topics */}
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-11">
              <div>
                <p className="font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#65B9B3]">
                  {featured.accentLabel}
                </p>

                <h3 className="mt-2 font-condensed text-4xl font-bold uppercase tracking-[0.03em] text-[#FFFFFF] sm:text-5xl">
                  {featured.territoryTitle}
                </h3>

                <p className="mt-1 font-condensed text-base font-bold uppercase tracking-[0.18em] text-[#E2AA28]">
                  {featured.officialName}
                </p>

                <div
                  className="draw-rule my-5 h-[2px] w-20 bg-gradient-to-r from-[#E2AA28] to-transparent"
                  aria-hidden="true"
                />

                <p className="font-body text-base leading-relaxed text-[#F2EDE4]/95">
                  {featured.description}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-[#B3BCB9]">
                  {featured.extendedBrief}
                </p>

                <div className="mt-7">
                  <p className="mb-3 font-condensed text-xs font-bold uppercase tracking-[0.2em] text-[#E2AA28]">
                    Core Navigation Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {featured.topics.map((topic) => (
                      <span
                        key={topic}
                        className="border border-white/20 bg-[#080B0C] px-3 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.14em] text-[#F2EDE4] transition-colors hover:border-[#FFFFFF] hover:bg-[#F7F4EE] hover:text-[#080B0C]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <PirateButton variant="primary" onClick={() => onExploreDomain(featured)}>
                  Inspect Territory Dossier
                </PirateButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

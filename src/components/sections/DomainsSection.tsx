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
      className="relative overflow-hidden bg-[#0A1114] py-20 lg:py-28 border-t border-[#C8A46B]/22 nautical-grid"
    >
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        {/* Section Header */}
        <div className="reveal-block flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <CompassDivider label="TECHNICAL TERRITORIES" className="mb-4 max-w-xs" />
            <h2
              className="font-display font-bold uppercase tracking-[0.05em] text-[#EAE3D6]"
              style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.7rem)' }}
            >
              FOUR FRONTIERS OF CRAFT.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A6AFAD]">
              Chart each territory across the Innotech Archipelago to explore its discipline,
              foundational skills, and flagship builder challenge.
            </p>
          </div>

          {/* Rotating Brass Compass + Territory Counter */}
          <div className="flex items-center gap-4 self-start lg:self-auto">
            <div className="flex h-12 w-12 items-center justify-center border border-[#C8A46B]/40 bg-[#0D1519]">
              <Compass
                className="h-6 w-6 text-[#C8A46B] transition-transform duration-500 ease-out"
                style={{ transform: `rotate(${activeIndex * 90}deg)` }}
                aria-hidden="true"
              />
            </div>
            <div>
              <p className="font-condensed text-[11px] font-semibold uppercase tracking-[0.24em] text-[#65B9B3]">
                ACTIVE SECTOR
              </p>
              <p className="font-display text-lg font-bold tracking-[0.06em] text-[#EAE3D6]">
                {featured.number} / 0{TECHNICAL_DOMAINS.length}
              </p>
            </div>
          </div>
        </div>

        {/* Territory Selector Tabs */}
        <div
          role="tablist"
          aria-label="Innotech Technical Domains"
          className="reveal-block mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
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
                className={`group relative flex flex-col justify-between border p-5 text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'border-[#C8A46B] bg-[#102A30]/75 shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
                    : 'border-[#C8A46B]/20 bg-[#0D1519]/90 hover:border-[#C8A46B]/55 hover:bg-[#101B20]'
                }`}
              >
                <div className="flex w-full flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span
                    className={`font-condensed text-xs font-bold tracking-[0.22em] uppercase ${
                      isActive ? 'text-[#E1C38D]' : 'text-[#C8A46B]/80'
                    }`}
                  >
                    SECTOR {domain.number}
                  </span>
                  <span className="font-condensed text-[10px] tracking-[0.16em] uppercase text-[#65B9B3]">
                    {domain.officialName}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-[15px] font-bold uppercase tracking-[0.04em] text-[#EAE3D6] group-hover:text-[#E1C38D] xl:text-[17px]">
                  {domain.territoryTitle}
                </h3>
                <span
                  className={`mt-4 h-[2px] transition-all duration-300 ${
                    isActive ? 'w-full bg-[#E1C38D]' : 'w-8 bg-[#C8A46B]/30 group-hover:w-16'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Panoramic AAA Territory Stage */}
        <div className="reveal-block brass-frame mt-8 border border-[#C8A46B]/35 bg-[#0D1519]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Territory Visual */}
            <div className="relative min-h-[290px] overflow-hidden sm:min-h-[410px] lg:col-span-7 lg:min-h-[500px]">
              <img
                key={featured.id}
                src={featured.image}
                alt={featured.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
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
                <span className="inline-flex items-center gap-2 border border-[#C8A46B]/45 bg-[#080B0C]/90 px-3.5 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#E1C38D]">
                  <Compass className="h-3.5 w-3.5 text-[#C8A46B]" aria-hidden="true" />
                  {featured.coordinates}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous technical domain"
                    className="flex h-10 w-10 items-center justify-center border border-[#C8A46B]/45 bg-[#080B0C]/90 text-[#EAE3D6] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next technical domain"
                    className="flex h-10 w-10 items-center justify-center border border-[#C8A46B]/45 bg-[#080B0C]/90 text-[#EAE3D6] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Territory Brief & Learning Topics */}
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-11">
              <div>
                <p className="font-condensed text-xs font-semibold uppercase tracking-[0.26em] text-[#65B9B3]">
                  {featured.accentLabel}
                </p>

                <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6] sm:text-4xl">
                  {featured.territoryTitle}
                </h3>

                <p className="mt-1 font-condensed text-base font-medium uppercase tracking-[0.18em] text-[#C8A46B]">
                  {featured.officialName}
                </p>

                <div
                  className="my-5 h-px w-20 bg-gradient-to-r from-[#C8A46B] to-transparent"
                  aria-hidden="true"
                />

                <p className="text-base leading-relaxed text-[#EAE3D6]/90">
                  {featured.description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A6AFAD]">
                  {featured.extendedBrief}
                </p>

                <div className="mt-7">
                  <p className="mb-3 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A46B]">
                    Core Navigation Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {featured.topics.map((topic) => (
                      <span
                        key={topic}
                        className="border border-[#C8A46B]/30 bg-[#080B0C] px-3 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-[#EAE3D6]"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#C8A46B]/18 pt-6">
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

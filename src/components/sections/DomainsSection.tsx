import { useState } from 'react';
import { ArrowUpRight, Compass, Sparkles } from 'lucide-react';
import { TECHNICAL_DOMAINS, type TechnicalDomain } from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';
import { PirateButton } from '../ui/PirateButton';

interface DomainsSectionProps {
  onExploreDomain: (domain: TechnicalDomain) => void;
}

export function DomainsSection({ onExploreDomain }: DomainsSectionProps) {
  const [featuredId, setFeaturedId] = useState<string>(TECHNICAL_DOMAINS[0].id);
  const featured =
    TECHNICAL_DOMAINS.find((d) => d.id === featuredId) ?? TECHNICAL_DOMAINS[0];

  return (
    <section
      id="domains"
      className="relative overflow-hidden bg-[#080B0C] py-20 lg:py-28 border-t border-[#C8A46B]/20"
    >
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        {/* Section Header */}
        <div className="reveal-block mx-auto max-w-3xl text-center">
          <CompassDivider label="TECHNICAL TERRITORIES" className="mb-5" />
          <h2
            className="font-display font-bold uppercase tracking-[0.05em] text-[#EAE3D6]"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.75rem)' }}
          >
            FOUR FRONTIERS OF CRAFT.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6AFAD] sm:text-lg">
            Select a territory across the Innotech Archipelago to inspect its discipline, core
            skills, and flagship builder challenge.
          </p>
        </div>

        {/* Interactive Territory Selector Bar */}
        <div
          role="tablist"
          aria-label="Innotech Technical Domains"
          className="reveal-block mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {TECHNICAL_DOMAINS.map((domain) => {
            const isActive = domain.id === featured.id;
            return (
              <button
                key={domain.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setFeaturedId(domain.id)}
                className={`group flex flex-col justify-between border p-5 text-left transition-all duration-250 cursor-pointer ${
                  isActive
                    ? 'border-[#C8A46B] bg-[#102A30]/75 shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
                    : 'border-[#C8A46B]/20 bg-[#0D1519] hover:border-[#C8A46B]/55 hover:bg-[#101B20]'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-condensed text-xs font-bold tracking-[0.26em] uppercase ${
                      isActive ? 'text-[#E1C38D]' : 'text-[#C8A46B]/80'
                    }`}
                  >
                    DOMAIN {domain.number}
                  </span>
                  <span className="font-condensed text-[11px] tracking-[0.18em] uppercase text-[#65B9B3]">
                    {domain.officialName}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold uppercase tracking-[0.05em] text-[#EAE3D6] group-hover:text-[#E1C38D]">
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

        {/* Featured AAA Cinematic Territory Stage */}
        <div className="reveal-block mt-8 border border-[#C8A46B]/35 bg-[#0D1519]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Panoramic Territory Artwork */}
            <div className="relative min-h-[300px] overflow-hidden sm:min-h-[400px] lg:col-span-7 lg:min-h-[480px]">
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
                    'linear-gradient(90deg, rgba(8,11,12,0.18) 0%, rgba(13,21,25,0.65) 100%)',
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 55%, rgba(8,11,12,0.92) 100%)',
                }}
              />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 border border-[#C8A46B]/45 bg-[#080B0C]/85 px-3.5 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#E1C38D]">
                  <Compass className="h-3.5 w-3.5 text-[#C8A46B]" aria-hidden="true" />
                  {featured.coordinates}
                </span>
                <span className="font-condensed text-xs tracking-[0.22em] uppercase text-[#A6AFAD]">
                  OFFICIAL DOMAIN: {featured.officialName}
                </span>
              </div>
            </div>

            {/* Territory Brief & Topics */}
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-11">
              <div>
                <p className="font-condensed text-xs font-semibold uppercase tracking-[0.26em] text-[#65B9B3]">
                  {featured.accentLabel}
                </p>

                <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6] sm:text-4xl">
                  {featured.territoryTitle}
                </h3>

                <p className="mt-1 font-condensed text-base font-medium uppercase tracking-[0.16em] text-[#C8A46B]">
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

                {/* Learning Topics */}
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

              <div className="mt-8 pt-6 border-t border-[#C8A46B]/18 flex flex-wrap items-center justify-between gap-4">
                <PirateButton variant="primary" onClick={() => onExploreDomain(featured)}>
                  Inspect Territory Dossier
                </PirateButton>
              </div>
            </div>
          </div>
        </div>

        {/* All 4 Territories Panorama Overview Strip (Quick Compare & Direct Open) */}
        <div className="reveal-block mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TECHNICAL_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              onClick={() => onExploreDomain(domain)}
              className="group relative flex flex-col overflow-hidden border border-[#C8A46B]/22 bg-[#0D1519] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#E1C38D]/65 cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={domain.image}
                  alt={domain.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1519] via-[#0D1519]/25 to-transparent" />
                <span className="absolute top-3 left-3 border border-[#C8A46B]/40 bg-[#080B0C]/85 px-2.5 py-1 font-condensed text-[11px] font-bold tracking-[0.2em] uppercase text-[#E1C38D]">
                  {domain.number}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-condensed text-[11px] font-semibold uppercase tracking-[0.22em] text-[#65B9B3]">
                    {domain.officialName}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-bold uppercase tracking-[0.04em] text-[#EAE3D6] group-hover:text-[#E1C38D]">
                    {domain.territoryTitle}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#A6AFAD] line-clamp-2">
                    {domain.tagline}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#C8A46B]/15 pt-3 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B] group-hover:text-[#E1C38D]">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Open Dossier
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

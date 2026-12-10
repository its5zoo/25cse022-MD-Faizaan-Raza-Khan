import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Compass, Flag, X } from 'lucide-react';
import { TECHNICAL_DOMAINS, type TechnicalDomain } from '../../data/innotechData';
import { PirateButton } from './PirateButton';

interface DomainModalProps {
  domain: TechnicalDomain | null;
  onClose: () => void;
  onSelectDomain: (domain: TechnicalDomain) => void;
  onJoinCrew: () => void;
}

export function DomainModal({
  domain,
  onClose,
  onSelectDomain,
  onJoinCrew,
}: DomainModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!domain) return;
    closeButtonRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = TECHNICAL_DOMAINS.findIndex((d) => d.id === domain.id);
        onSelectDomain(TECHNICAL_DOMAINS[(idx + 1) % TECHNICAL_DOMAINS.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = TECHNICAL_DOMAINS.findIndex((d) => d.id === domain.id);
        onSelectDomain(
          TECHNICAL_DOMAINS[(idx - 1 + TECHNICAL_DOMAINS.length) % TECHNICAL_DOMAINS.length],
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [domain, onClose, onSelectDomain]);

  if (!domain) return null;

  const currentIndex = TECHNICAL_DOMAINS.findIndex((d) => d.id === domain.id);
  const prevDomain =
    TECHNICAL_DOMAINS[(currentIndex - 1 + TECHNICAL_DOMAINS.length) % TECHNICAL_DOMAINS.length];
  const nextDomain = TECHNICAL_DOMAINS[(currentIndex + 1) % TECHNICAL_DOMAINS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="domain-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040607]/88 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="panel-bevel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#C8A46B]/45 bg-[#0D1519] text-[#EAE3D6] shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative aspect-[16/8] w-full overflow-hidden">
          <img
            src={domain.image}
            alt={domain.imageAlt}
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,11,12,0.45) 0%, rgba(13,21,25,0.25) 45%, #0D1519 100%)',
            }}
          />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close territory dossier"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center border border-[#C8A46B]/50 bg-[#080B0C]/85 text-[#EAE3D6] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 border border-[#C8A46B]/45 bg-[#080B0C]/85 px-3 py-1 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#E1C38D]">
              <Compass className="h-3.5 w-3.5 text-[#C8A46B]" aria-hidden="true" />
              DOMAIN {domain.number} • {domain.officialName}
            </span>
            <span className="font-condensed text-xs tracking-[0.22em] uppercase text-[#A6AFAD]">
              {domain.coordinates}
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-9 space-y-6">
          <div>
            <p className="font-condensed text-xs font-semibold uppercase tracking-[0.26em] text-[#65B9B3]">
              {domain.accentLabel}
            </p>
            <h2
              id="domain-modal-title"
              className="mt-1 font-display text-3xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6] sm:text-4xl"
            >
              {domain.territoryTitle}
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[#EAE3D6]/90">{domain.extendedBrief}</p>

          <div className="grid grid-cols-1 gap-6 border-t border-b border-[#C8A46B]/20 py-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#C8A46B]">
                Learning Topics & Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {domain.topics.map((topic) => (
                  <span
                    key={topic}
                    className="border border-[#C8A46B]/30 bg-[#080B0C] px-3 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.16em] text-[#EAE3D6]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#C8A46B]">
                <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                Flagship Territory Quest
              </h3>
              <p className="text-sm leading-relaxed text-[#A6AFAD]">{domain.flagshipChallenge}</p>
            </div>
          </div>

          {/* Actions & Territory Cycling */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectDomain(prevDomain)}
                className="inline-flex items-center gap-1.5 border border-[#C8A46B]/35 bg-[#080B0C] px-3.5 py-2 font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE3D6] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                {prevDomain.territoryTitle}
              </button>
              <button
                type="button"
                onClick={() => onSelectDomain(nextDomain)}
                className="inline-flex items-center gap-1.5 border border-[#C8A46B]/35 bg-[#080B0C] px-3.5 py-2 font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-[#EAE3D6] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] cursor-pointer"
              >
                {nextDomain.territoryTitle}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <PirateButton
              variant="primary"
              onClick={() => {
                onClose();
                onJoinCrew();
              }}
            >
              Express Interest in {domain.officialName}
            </PirateButton>
          </div>
        </div>
      </div>
    </div>
  );
}

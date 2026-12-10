import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';
import { PirateButton } from '../ui/PirateButton';

interface FinalCtaSectionProps {
  onOpenJoinModal: () => void;
}

export function FinalCtaSection({ onOpenJoinModal }: FinalCtaSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <>
      {/* Navigator's FAQ Compendium */}
      <section
        id="resources"
        className="relative bg-[#0A1114] py-20 lg:py-24 border-t border-[#C8A46B]/18"
      >
        <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
          <div className="reveal-block grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <CompassDivider label="COMPENDIUM" className="max-w-[200px]" />
              <h2
                className="font-display font-bold uppercase leading-[1.08] tracking-[0.04em] text-[#EAE3D6]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                NAVIGATOR&apos;S <br />
                <span className="text-[#E1C38D]">FAQ.</span>
              </h2>
              <p className="text-sm leading-relaxed text-[#A6AFAD] sm:text-base">
                Key answers on Innotech Club, the four technical territories, and the UI Pirates
                frontend prototype scope.
              </p>
            </div>

            <div className="lg:col-span-8 border border-[#C8A46B]/25 bg-[#0D1519]/90 p-6 sm:p-8">
              <div className="divide-y divide-[#C8A46B]/15">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                        className="flex w-full items-center justify-between gap-4 py-1.5 text-left cursor-pointer"
                      >
                        <span className="font-display text-base font-semibold tracking-[0.03em] text-[#EAE3D6] sm:text-lg">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#C8A46B] transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-[#E1C38D]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 pr-8 text-sm leading-relaxed text-[#A6AFAD] sm:text-base">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Cinematic Horizon CTA */}
      <section className="relative overflow-hidden bg-[#080B0C] py-24 lg:py-36 border-t border-[#C8A46B]/20">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/images/generated/final-cta-horizon.webp"
            alt="Lone sailing ship approaching a golden sunrise horizon over calm midnight waters"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,11,12,0.94) 0%, rgba(8,11,12,0.74) 50%, rgba(8,11,12,0.3) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #0A1114 0%, transparent 22%, transparent 72%, #050708 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-5 lg:px-8">
          <div className="reveal-block max-w-2xl">
            <p className="mb-3 font-condensed text-xs font-bold uppercase tracking-[0.28em] text-[#C8A46B]">
              SET SAIL WITH INNOTECH
            </p>

            <h2
              className="font-display font-bold uppercase leading-[1.06] tracking-[0.04em] text-[#EAE3D6]"
              style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4rem)' }}
            >
              YOUR NEXT ADVENTURE <br />
              <span className="text-[#E1C38D]">STARTS HERE.</span>
            </h2>

            <div
              className="my-6 h-px w-28 bg-gradient-to-r from-[#C8A46B] to-transparent"
              aria-hidden="true"
            />

            <p className="max-w-xl text-base leading-relaxed text-[#EAE3D6]/90 sm:text-lg">
              Discover new skills, explore bold ideas, and build the future alongside a community
              of curious creators across the CSE Department and AVYAKT 5.0.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <PirateButton variant="primary" onClick={onOpenJoinModal}>
                Join the Crew
              </PirateButton>
              <PirateButton href="#domains" variant="secondary">
                Explore Domains
              </PirateButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

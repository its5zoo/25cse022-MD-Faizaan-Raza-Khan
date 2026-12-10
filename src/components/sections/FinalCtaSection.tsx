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
        className="relative bg-[#0A1114] py-20 lg:py-24 border-t border-[#E2AA28]/18"
      >
        <div className="mx-auto max-w-[1380px] px-5 lg:px-8">
          <div className="reveal-block grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <CompassDivider label="COMPENDIUM" className="max-w-[200px]" />
              <h2
                className="font-condensed font-bold uppercase leading-[1.02] tracking-[0.04em] text-[#FFFFFF]"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)' }}
              >
                NAVIGATOR&apos;S <br />
                <span className="text-[#E2AA28]">FAQ.</span>
              </h2>
              <p className="font-body text-sm leading-relaxed text-[#B3BCB9] sm:text-base">
                Key answers on Innotech Club, the four technical territories, and the UI Pirates
                frontend prototype scope.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    data-active={isOpen}
                    className="card-invert border border-[#E2AA28]/25 p-5 sm:p-6"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="invert-title font-condensed text-lg font-bold uppercase tracking-[0.04em] text-[#FFFFFF] sm:text-xl">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`invert-accent h-5 w-5 shrink-0 text-[#E2AA28] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="invert-muted mt-3 pr-8 font-body text-sm leading-relaxed text-[#364146] sm:text-base">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final Cinematic Horizon CTA */}
      <section className="relative overflow-hidden bg-[#080B0C] py-24 lg:py-36 border-t border-[#E2AA28]/22">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/assets/images/generated/final-cta-horizon.webp"
            alt="Lone sailing ship approaching a golden sunrise horizon over calm midnight waters"
            className="parallax-media h-full w-full object-cover object-center"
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

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 lg:px-8">
          <div className="reveal-block max-w-2xl">
            <p className="mb-3 font-condensed text-xs font-bold uppercase tracking-[0.26em] text-[#E2AA28]">
              SET SAIL WITH INNOTECH
            </p>

            <h2
              className="font-condensed font-bold uppercase leading-[1.0] tracking-[0.03em] text-[#FFFFFF]"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.4rem)' }}
            >
              YOUR NEXT ADVENTURE <br />
              <span className="text-[#E2AA28]">STARTS HERE.</span>
            </h2>

            <div
              className="draw-rule my-6 h-[2px] w-28 bg-gradient-to-r from-[#E2AA28] to-transparent"
              aria-hidden="true"
            />

            <p className="max-w-xl font-body text-base leading-relaxed text-[#F2EDE4]/90 sm:text-lg">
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

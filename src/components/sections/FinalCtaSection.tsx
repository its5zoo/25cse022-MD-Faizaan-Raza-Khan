import { PirateButton } from '../ui/PirateButton';

interface FinalCtaSectionProps {
  onOpenJoinModal: () => void;
}

export function FinalCtaSection({ onOpenJoinModal }: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#080B0C] py-24 lg:py-36 border-t border-[#C8A46B]/20">
      {/* Sunrise Horizon Artwork */}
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
              'linear-gradient(90deg, rgba(8,11,12,0.92) 0%, rgba(8,11,12,0.72) 52%, rgba(8,11,12,0.35) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #080B0C 0%, transparent 25%, transparent 72%, #050708 100%)',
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
            Discover new skills, explore bold ideas, and build the future alongside a community of
            curious creators across the CSE Department and AVYAKT 5.0.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PirateButton variant="primary" onClick={onOpenJoinModal}>
              Join the Crew
            </PirateButton>
            <PirateButton href="#about" variant="secondary">
              Explore Innotech
            </PirateButton>
          </div>
        </div>
      </div>
    </section>
  );
}

import { PirateButton } from '../ui/PirateButton';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080B0C] py-20 lg:py-28 border-t border-[#C8A46B]/15"
    >
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Artwork Column */}
          <div className="reveal-block lg:col-span-7">
            <div className="relative border border-[#C8A46B]/30 bg-[#0D1519] p-2 sm:p-3">
              {/* Engraved Corner Accents */}
              <span
                className="pointer-events-none absolute -top-1.5 -left-1.5 h-4 w-4 border-t-2 border-l-2 border-[#C8A46B]"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 h-4 w-4 border-r-2 border-b-2 border-[#C8A46B]"
                aria-hidden="true"
              />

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
                      'linear-gradient(180deg, transparent 50%, rgba(8,11,12,0.88) 100%)',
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

          {/* Editorial Narrative Column */}
          <div className="reveal-block lg:col-span-5 space-y-6">
            <p className="font-condensed text-xs font-semibold uppercase tracking-[0.28em] text-[#65B9B3]">
              ABOUT INNOTECH CLUB
            </p>

            <h2
              className="font-display font-bold uppercase leading-[1.08] tracking-[0.04em] text-[#EAE3D6]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3.25rem)' }}
            >
              BUILT BY CURIOSITY. <br />
              <span className="text-[#E1C38D]">DRIVEN BY INNOVATION.</span>
            </h2>

            <div
              className="h-px w-24 bg-gradient-to-r from-[#C8A46B] to-transparent"
              aria-hidden="true"
            />

            <p className="text-base leading-relaxed text-[#EAE3D6]/85">
              Innotech Club is a student-driven technical community under the CSE Department and
              AVYAKT 5.0—built for undergraduates across all branches who want to move past passive
              lectures and create real digital craft.
            </p>

            <p className="text-sm leading-relaxed text-[#A6AFAD] sm:text-base">
              Whether you gravitate toward building resilient web experiences, exploring machine
              learning systems, shaping thoughtful user interfaces, or mastering algorithmic
              problem-solving, Innotech provides the workshop, mentorship, and crew to push your
              craft forward.
            </p>

            {/* Mission & Vision Engraving */}
            <div className="grid grid-cols-1 gap-4 border-t border-b border-[#C8A46B]/20 py-5 sm:grid-cols-2">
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
                  Cultivate a fearless builder culture where design sensibility and engineering
                  rigor sail side by side.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <PirateButton href="#domains" variant="secondary">
                Inspect Four Territories
              </PirateButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { BookOpen, ChevronDown, Compass, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/innotechData';
import { CompassDivider } from '../ui/CompassDivider';

interface ResourcesSectionProps {
  onOpenJoinModal: () => void;
}

export function ResourcesSection({ onOpenJoinModal }: ResourcesSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="resources"
      className="relative bg-[#080B0C] py-20 lg:py-28 border-t border-[#C8A46B]/18"
    >
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="reveal-block mx-auto max-w-3xl text-center">
          <CompassDivider label="RESOURCES & SUPPORT" className="mb-5" />
          <h2
            className="font-display font-bold uppercase tracking-[0.05em] text-[#EAE3D6]"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.4rem)' }}
          >
            NAVIGATOR&apos;S COMPENDIUM
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6AFAD]">
            Essential orientation details, official competition references, and answers to common
            questions about Innotech Club and this prototype.
          </p>
        </div>

        {/* 3 Support Cards (Ubisoft Support Pattern) */}
        <div className="reveal-block mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex flex-col justify-between border border-[#C8A46B]/25 bg-[#0D1519] p-7 transition-colors hover:border-[#C8A46B]/60">
            <div>
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center border border-[#C8A46B]/40 bg-[#080B0C] text-[#C8A46B]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6]">
                Explore Learning Tracks
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A6AFAD]">
                Inspect the four official technical domains—Web Development, AI/ML, Design, and
                Competitive Programming—with skill maps and starter quests.
              </p>
            </div>
            <a
              href="#domains"
              className="mt-6 inline-block font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#C8A46B] hover:text-[#E1C38D]"
            >
              Jump to Domains →
            </a>
          </div>

          <div className="flex flex-col justify-between border border-[#C8A46B]/25 bg-[#0D1519] p-7 transition-colors hover:border-[#C8A46B]/60">
            <div>
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center border border-[#C8A46B]/40 bg-[#080B0C] text-[#C8A46B]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6]">
                Discover Club Information
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A6AFAD]">
                Innotech Club operates under AVYAKT 5.0 and the CSE Department, welcoming
                undergraduate builders from all branches.
              </p>
            </div>
            <a
              href="#about"
              className="mt-6 inline-block font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#C8A46B] hover:text-[#E1C38D]"
            >
              Read Club Brief →
            </a>
          </div>

          <div className="flex flex-col justify-between border border-[#C8A46B]/25 bg-[#0D1519] p-7 transition-colors hover:border-[#C8A46B]/60">
            <div>
              <span className="mb-5 inline-flex h-11 w-11 items-center justify-center border border-[#C8A46B]/40 bg-[#080B0C] text-[#C8A46B]">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-[#EAE3D6]">
                Express Crew Interest
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A6AFAD]">
                Preview the interactive recruitment interest form—designed purely as a frontend
                prototype demonstration with client-side validation.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenJoinModal}
              className="mt-6 text-left font-condensed text-xs font-bold uppercase tracking-[0.22em] text-[#C8A46B] hover:text-[#E1C38D] cursor-pointer"
            >
              Open Demo Form →
            </button>
          </div>
        </div>

        {/* Interactive FAQ Accordion */}
        <div className="reveal-block mx-auto mt-14 max-w-4xl border border-[#C8A46B]/25 bg-[#0D1519]/90 p-6 sm:p-8">
          <p className="mb-5 font-condensed text-xs font-bold uppercase tracking-[0.26em] text-[#C8A46B]">
            FREQUENTLY ASKED QUESTIONS
          </p>

          <div className="divide-y divide-[#C8A46B]/15">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-2 text-left cursor-pointer"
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
    </section>
  );
}

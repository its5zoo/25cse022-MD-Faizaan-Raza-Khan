import { ArrowUp, Compass } from 'lucide-react';
import { NAV_LINKS, TECHNICAL_DOMAINS } from '../../data/innotechData';

interface FooterProps {
  onSelectDomain: (domainId: string) => void;
  onOpenJoinModal: () => void;
}

export function Footer({ onSelectDomain, onOpenJoinModal }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050708] border-t border-[#C8A46B]/25 text-[#EAE3D6]">
      <div className="mx-auto max-w-[1360px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <img
              src="/assets/brand/innotech-logo-dark.png"
              alt="Innotech Club Official Logo"
              className="h-24 w-auto object-contain"
            />
            <p className="max-w-sm text-sm leading-relaxed text-[#A6AFAD]">
              Innotech Club brings together curious undergraduate builders under AVYAKT 5.0 and the
              CSE Department to explore modern web engineering, AI/ML, design, and competitive
              programming.
            </p>
            <div className="inline-flex items-center gap-2 border border-[#C8A46B]/25 bg-[#0D1519] px-3.5 py-2 font-condensed text-xs tracking-[0.2em] uppercase text-[#C8A46B]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              UI Pirates • AVYAKT 5.0
            </div>
          </div>

          {/* Explore Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#C8A46B]">
              Explore
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#A6AFAD] transition-colors duration-200 hover:text-[#E1C38D]"
                  >
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Domains Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#C8A46B]">
              Technical Domains
            </h3>
            <ul className="space-y-3">
              {TECHNICAL_DOMAINS.map((domain) => (
                <li key={domain.id}>
                  <button
                    type="button"
                    onClick={() => onSelectDomain(domain.id)}
                    className="group text-left text-sm text-[#A6AFAD] transition-colors duration-200 hover:text-[#E1C38D] cursor-pointer"
                  >
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                      {domain.officialName}{' '}
                      <span className="text-xs text-[#65B9B3]/80">— {domain.territoryTitle}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Community & Prototype Info Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-condensed text-xs font-bold uppercase tracking-[0.24em] text-[#C8A46B]">
              Community &amp; Brief
            </h3>
            <ul className="space-y-3 text-sm text-[#A6AFAD]">
              <li>
                <button
                  type="button"
                  onClick={onOpenJoinModal}
                  className="transition-colors duration-200 hover:text-[#E1C38D] cursor-pointer"
                >
                  Crew Interest Demo Form
                </button>
              </li>
              <li>
                <a
                  href="#resources"
                  className="transition-colors duration-200 hover:text-[#E1C38D]"
                >
                  Navigator&apos;s FAQ
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Ruturaj998/ui_pirates"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors duration-200 hover:text-[#E1C38D]"
                >
                  Official UI Pirates Kit ↗
                </a>
              </li>
              <li className="pt-1 text-xs leading-relaxed text-[#A6AFAD]/75">
                Official social handles pending organizer release in CLUB_INFORMATION.md.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Engraved Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#C8A46B]/18 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-condensed text-xs tracking-[0.2em] uppercase text-[#A6AFAD]">
            <span className="text-[#EAE3D6]">Innotech Club</span>
            <span aria-hidden="true">•</span>
            <span>AVYAKT 5.0</span>
            <span aria-hidden="true">•</span>
            <span>CSE Department</span>
            <span aria-hidden="true">•</span>
            <span className="text-[#65B9B3]">Frontend Prototype (UI Pirates)</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 self-start border border-[#C8A46B]/35 bg-[#0D1519] px-4 py-2 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A46B] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] sm:self-auto cursor-pointer"
          >
            Back to Top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/innotechData';

interface HeaderProps {
  onOpenJoinModal: () => void;
}

export function Header({ onOpenJoinModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Infinity };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      const closest = offsets.reduce((prev, curr) => (curr.top < prev.top ? curr : prev));
      setActiveSection(closest.id);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080B0C]/95 backdrop-blur-md border-b border-[#C8A46B]/25 shadow-[0_12px_36px_rgba(0,0,0,0.6)]'
          : 'bg-gradient-to-b from-[#080B0C]/90 via-[#080B0C]/55 to-transparent border-b border-transparent'
      }`}
    >
      {/* Subtle Top Utility Strip */}
      <div
        className={`hidden md:block border-b border-[#C8A46B]/12 transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-9 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-1.5 text-[11px] font-condensed tracking-[0.22em] uppercase text-[#A6AFAD]">
          <span className="flex items-center gap-2">
            <Compass className="h-3 w-3 text-[#C8A46B]" aria-hidden="true" />
            AVYAKT 5.0 • CSE DEPARTMENT
          </span>
          <span>UI PIRATES PROTOTYPE // INNOTECH NEXUS</span>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-[74px] w-full max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Innotech Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-[#E1C38D]"
          aria-label="Innotech Club Home"
        >
          <img
            src="/assets/brand/innotech-logo-dark.png"
            alt="Innotech Club Official Logo — Pioneering Tomorrow's Tech Today"
            className="h-12 w-auto object-contain sm:h-13"
          />
        </a>

        {/* Center Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`group relative py-2 font-condensed text-[15px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 ${
                  isActive ? 'text-[#E1C38D]' : 'text-[#EAE3D6]/85 hover:text-[#E1C38D]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#C8A46B] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenJoinModal}
            className="hidden sm:inline-flex btn-bevel items-center gap-2 bg-[#C8A46B] px-5 py-2.5 font-condensed text-xs md:text-[13px] font-bold uppercase tracking-[0.2em] text-[#080B0C] transition-all duration-200 hover:bg-[#E1C38D] cursor-pointer"
          >
            Join the Crew
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#C8A46B]/40 bg-[#0D1519]/80 text-[#EAE3D6] transition-colors hover:border-[#E1C38D] hover:text-[#E1C38D] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-[74px] z-40 flex flex-col justify-between bg-[#080B0C]/98 px-6 py-10 backdrop-blur-lg lg:hidden"
        >
          <div className="flex flex-col gap-2">
            <p className="mb-3 font-condensed text-xs tracking-[0.24em] uppercase text-[#C8A46B]">
              Navigation Chart
            </p>
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`flex items-center justify-between border-b border-[#C8A46B]/15 py-4 font-display text-2xl tracking-[0.08em] uppercase transition-colors ${
                    isActive ? 'text-[#E1C38D]' : 'text-[#EAE3D6]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-condensed text-xs tracking-[0.2em] text-[#A6AFAD]">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </div>

          <div className="space-y-4 pt-6 border-t border-[#C8A46B]/20">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenJoinModal();
              }}
              className="w-full btn-bevel bg-[#C8A46B] py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.22em] text-[#080B0C] hover:bg-[#E1C38D] cursor-pointer"
            >
              Join the Crew
            </button>
            <p className="text-center font-condensed text-xs tracking-[0.2em] uppercase text-[#A6AFAD]">
              Innotech Club • AVYAKT 5.0 • CSE Department
            </p>
          </div>
        </div>
      )}
    </header>
  );
}

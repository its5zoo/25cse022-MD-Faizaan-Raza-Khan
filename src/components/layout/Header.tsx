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
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 130) };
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
          ? 'bg-[#060809]/96 backdrop-blur-md border-b border-[#E2AA28]/30 shadow-[0_14px_40px_rgba(0,0,0,0.75)]'
          : 'bg-gradient-to-b from-[#060809]/95 via-[#060809]/75 to-transparent border-b border-transparent'
      }`}
    >
      {/* Top Club Bar */}
      <div
        className={`hidden md:block border-b border-white/10 bg-[#050708]/90 transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-9 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-1.5 text-[11px] font-condensed tracking-[0.2em] uppercase text-[#B3BCB9] lg:px-8">
          <span className="flex items-center gap-2 text-[#F2EDE4]">
            <Compass className="h-3.5 w-3.5 text-[#E2AA28]" aria-hidden="true" />
            INNOTECH CLUB • AVYAKT 5.0 • CSE DEPARTMENT
          </span>
          <span>UI PIRATES PROTOTYPE</span>
        </div>
      </div>

      {/* Main Navigation Row — Logo + Left-Grouped Condensed Links + Right Gold CTA */}
      <div className="mx-auto flex h-[74px] w-full max-w-[1380px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-[#F3C652]"
            aria-label="Innotech Club Home"
          >
            <img
              src="/assets/brand/innotech-logo-dark.png"
              alt="Innotech Club Official Logo — Pioneering Tomorrow's Tech Today"
              className="h-12 w-auto object-contain sm:h-13"
            />
          </a>

          {/* Left-Aligned Condensed Navigation Links (Skull & Bones Style) */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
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
                  className={`group relative py-2 font-condensed text-[15px] font-bold uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive ? 'text-[#F3C652]' : 'text-[#F2EDE4]/90 hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5">
                    {link.label}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#E2AA28] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full group-hover:bg-[#FFFFFF]'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right Gold Action + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenJoinModal}
            className="hidden sm:inline-flex btn-bevel btn-metallic-sweep relative overflow-hidden bg-gradient-to-b from-[#F0BA34] to-[#D4971B] px-6 py-2.5 font-condensed text-xs md:text-[14px] font-bold uppercase tracking-[0.16em] text-[#080B0C] transition-all duration-200 hover:from-[#FFFFFF] hover:to-[#F3EFE6] active:scale-[0.97] cursor-pointer"
          >
            Join the Crew
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#E2AA28]/45 bg-[#0D1519]/90 text-[#F2EDE4] transition-colors hover:border-[#FFFFFF] hover:bg-[#F7F4EE] hover:text-[#080B0C] lg:hidden cursor-pointer"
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
          className="fixed inset-0 top-[74px] z-40 flex flex-col justify-between bg-[#060809]/98 px-6 py-8 backdrop-blur-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <p className="mb-3 flex items-center gap-2 font-condensed text-xs tracking-[0.22em] uppercase text-[#E2AA28]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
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
                  className={`flex items-center justify-between border-b border-white/10 py-4 font-condensed text-2xl font-bold tracking-[0.12em] uppercase transition-colors ${
                    isActive ? 'text-[#F3C652]' : 'text-[#F2EDE4]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-condensed text-xs tracking-[0.2em] text-[#E2AA28]/80">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </div>

          <div className="space-y-4 border-t border-white/15 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenJoinModal();
              }}
              className="w-full btn-bevel bg-[#E2AA28] py-3.5 font-condensed text-sm font-bold uppercase tracking-[0.18em] text-[#080B0C] hover:bg-[#FFFFFF] cursor-pointer"
            >
              Join the Crew
            </button>
            <p className="text-center font-condensed text-xs tracking-[0.2em] uppercase text-[#B3BCB9]">
              Innotech Club • AVYAKT 5.0 • CSE Department
            </p>
          </div>
        </div>
      )}
    </header>
  );
}

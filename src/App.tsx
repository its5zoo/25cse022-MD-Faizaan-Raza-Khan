import { useEffect, useRef, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AboutSection } from './components/sections/AboutSection';
import { CrewAndCommunitySection } from './components/sections/CrewAndCommunitySection';
import { DomainsSection } from './components/sections/DomainsSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { HeroSection } from './components/sections/HeroSection';
import { DomainModal } from './components/ui/DomainModal';
import { JoinCrewModal } from './components/ui/JoinCrewModal';
import { TECHNICAL_DOMAINS, type TechnicalDomain } from './data/innotechData';
import { useCinematicMotion } from './hooks/useCinematicMotion';

function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedDomain, setSelectedDomain] = useState<TechnicalDomain | null>(null);
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  useCinematicMotion(rootRef);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  const handleSelectDomainById = (domainId: string) => {
    const found = TECHNICAL_DOMAINS.find((d) => d.id === domainId);
    if (found) {
      setSelectedDomain(found);
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#080B0C] text-[#EAE3D6]">
      <Header onOpenJoinModal={() => setJoinModalOpen(true)} />

      <main>
        <HeroSection onOpenJoinModal={() => setJoinModalOpen(true)} />
        <AboutSection />
        <DomainsSection onExploreDomain={(domain) => setSelectedDomain(domain)} />
        <CrewAndCommunitySection onOpenJoinModal={() => setJoinModalOpen(true)} />
        <FinalCtaSection onOpenJoinModal={() => setJoinModalOpen(true)} />
      </main>

      <Footer
        onSelectDomain={handleSelectDomainById}
        onOpenJoinModal={() => setJoinModalOpen(true)}
      />

      <DomainModal
        domain={selectedDomain}
        onClose={() => setSelectedDomain(null)}
        onSelectDomain={(domain) => setSelectedDomain(domain)}
        onJoinCrew={() => setJoinModalOpen(true)}
      />

      <JoinCrewModal isOpen={joinModalOpen} onClose={() => setJoinModalOpen(false)} />
    </div>
  );
}

export default App;

import { useRef, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AboutSection } from './components/sections/AboutSection';
import { ActivitiesSection } from './components/sections/ActivitiesSection';
import { CommunitySection } from './components/sections/CommunitySection';
import { CrewFeedSection } from './components/sections/CrewFeedSection';
import { DomainsSection } from './components/sections/DomainsSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { HeroSection } from './components/sections/HeroSection';
import { ResourcesSection } from './components/sections/ResourcesSection';
import { RoadmapSection } from './components/sections/RoadmapSection';
import { DomainModal } from './components/ui/DomainModal';
import { JoinCrewModal } from './components/ui/JoinCrewModal';
import { TECHNICAL_DOMAINS, type TechnicalDomain } from './data/innotechData';
import { useCinematicMotion } from './hooks/useCinematicMotion';

function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedDomain, setSelectedDomain] = useState<TechnicalDomain | null>(null);
  const [joinModalOpen, setJoinModalOpen] = useState(false);

  useCinematicMotion(rootRef);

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
        <HeroSection />
        <RoadmapSection />
        <AboutSection />
        <CrewFeedSection />
        <DomainsSection onExploreDomain={(domain) => setSelectedDomain(domain)} />
        <CommunitySection onOpenJoinModal={() => setJoinModalOpen(true)} />
        <ActivitiesSection />
        <ResourcesSection onOpenJoinModal={() => setJoinModalOpen(true)} />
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

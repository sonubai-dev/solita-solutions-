import React, { useState } from 'react';
import { AgencyNavbar } from './components/AgencyNavbar';
import { AgencyHero } from './components/AgencyHero';
import { FlagshipProducts } from './components/FlagshipProducts';
import { MissedCallDrawer } from './components/MissedCallDrawer';
import { ServicesGrid } from './components/ServicesGrid';
import { ProcessSection } from './components/ProcessSection';
import { ScopeCalculator } from './components/ScopeCalculator';
import { AgencyFooter } from './components/AgencyFooter';
import { LegalDrawer } from './components/LegalDrawer';
import { LegalDrawerType } from './data/agencyData';

export default function App() {
  const [selectedOfferings, setSelectedOfferings] = useState<string[]>([
    'whatsapp-automation',
  ]);
  const [isMissedCallDrawerOpen, setIsMissedCallDrawerOpen] = useState(false);
  const [activeLegalDrawer, setActiveLegalDrawer] =
    useState<LegalDrawerType | null>(null);

  const handleToggleOffering = (id: string) => {
    setSelectedOfferings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToScopeAndScroll = (id: string) => {
    setSelectedOfferings((prev) => (prev.includes(id) ? prev : [...prev, id]));
    const scopeEl = document.getElementById('scope');
    if (scopeEl) {
      scopeEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#041812] text-[#F4F9F6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#00E676] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#041812]"
      >
        Skip to content
      </a>

      <AgencyNavbar />

      <main id="main-content">
        <AgencyHero />

        <FlagshipProducts
          onOpenMissedCallDrawer={() => setIsMissedCallDrawerOpen(true)}
          onAddToScope={handleAddToScopeAndScroll}
        />

        <ServicesGrid
          selectedOfferings={selectedOfferings}
          onAddToScope={handleAddToScopeAndScroll}
        />

        <ProcessSection />

        <ScopeCalculator
          selectedOfferings={selectedOfferings}
          onToggleOffering={handleToggleOffering}
          onResetOfferings={() => setSelectedOfferings([])}
        />
      </main>

      <AgencyFooter onOpenLegal={setActiveLegalDrawer} />

      <MissedCallDrawer
        isOpen={isMissedCallDrawerOpen}
        onClose={() => setIsMissedCallDrawerOpen(false)}
        onAddToScope={() => handleAddToScopeAndScroll('misscall')}
      />

      <LegalDrawer
        type={activeLegalDrawer}
        onClose={() => setActiveLegalDrawer(null)}
      />
    </div>
  );
}

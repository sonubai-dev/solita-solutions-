import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CompanyPositioning } from './components/CompanyPositioning';
import { ProductSection } from './components/ProductSection';
import { ServiceSection } from './components/ServiceSection';
import { WhySolita } from './components/WhySolita';
import { FAQSection } from './components/FAQSection';
import { AboutSection } from './components/AboutSection';
import { LeadershipSection } from './components/LeadershipSection';
import { FutureVision } from './components/FutureVision';
import { HiringSection } from './components/HiringSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { AdminPage } from './components/admin/AdminPage';
import { ConsultationModal } from './components/ConsultationModal';
import { Calendar } from 'lucide-react';

export default function App() {
  // Default to dark premium technology theme as mandated in Section 20
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [consultationTopic, setConsultationTopic] = useState<string | undefined>(undefined);
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    return window.location.hash === '#admin';
  });

  const handleOpenConsultation = (topic?: string) => {
    setConsultationTopic(topic);
    setIsConsultationOpen(true);
  };

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminRoute(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenAdmin = () => {
    window.location.hash = '#admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitAdmin = () => {
    window.location.hash = '#home';
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  // Render Admin Backend Page if URL hash is #admin
  if (isAdminRoute) {
    return (
      <div
        id="solita-admin-root"
        className={`min-h-screen transition-colors duration-200 selection:bg-indigo-500/30 selection:text-indigo-200 ${
          darkMode ? 'bg-[#080808] text-zinc-100' : 'bg-[#FAFAFA] text-zinc-900'
        }`}
      >
        <AdminPage
          onExit={handleExitAdmin}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </div>
    );
  }

  return (
    <div
      id="solita-app-root"
      className={`min-h-screen transition-colors duration-200 selection:bg-indigo-500/30 selection:text-indigo-200 ${
        darkMode ? 'bg-[#080808] text-zinc-100' : 'bg-[#FAFAFA] text-zinc-900'
      }`}
    >
      {/* 1. Navbar */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAdmin={handleOpenAdmin}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <main id="main-content">
        {/* 2. Hero */}
        <Hero
          darkMode={darkMode}
          onOpenConsultation={() => handleOpenConsultation()}
        />

        {/* 3. Company positioning */}
        <CompanyPositioning darkMode={darkMode} />

        {/* 4. Products */}
        <ProductSection darkMode={darkMode} />

        {/* 5. Services */}
        <ServiceSection
          darkMode={darkMode}
          onOpenConsultation={handleOpenConsultation}
        />

        {/* 6. Why Solita */}
        <WhySolita darkMode={darkMode} />

        {/* 6.5 Frequently Asked Questions */}
        <FAQSection darkMode={darkMode} />

        {/* 7. About */}
        <AboutSection darkMode={darkMode} />

        {/* 8. Leadership */}
        <LeadershipSection darkMode={darkMode} />

        {/* 9. Technology / Areas We're Exploring */}
        <FutureVision darkMode={darkMode} />

        {/* 10. Hiring */}
        <HiringSection darkMode={darkMode} />

        {/* 11. Contact CTA & Form */}
        <ContactSection darkMode={darkMode} />
      </main>

      {/* 12. Footer */}
      <Footer
        darkMode={darkMode}
        onOpenLegal={(type) => setLegalModalType(type)}
        onOpenAdmin={handleOpenAdmin}
      />

      {/* Project & Solution Consultation Popup Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        darkMode={darkMode}
        initialTopic={consultationTopic}
      />

      {/* Floating Quick Action: Project & Solution Consultation Trigger */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
        <button
          id="floating-consultation-btn"
          type="button"
          onClick={() => handleOpenConsultation()}
          className="group relative flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider shadow-2xl shadow-indigo-600/40 border border-indigo-400/30 transition-all duration-300 hover:scale-105 cursor-pointer"
          title="Schedule Project & Solution Consultation"
        >
          <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-indigo-200 group-hover:rotate-12 transition-transform" />
          <span className="hidden sm:inline">Book Consultation</span>
          <span className="sm:hidden">Consult</span>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
        </button>
      </div>

      {/* Legal Compliance Modal */}
      <LegalModal
        isOpen={legalModalType !== null}
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        darkMode={darkMode}
      />
    </div>
  );
}

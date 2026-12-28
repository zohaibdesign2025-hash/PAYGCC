/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientsAndNumbers } from './components/ClientsAndNumbers';
import { FeatureShowcase } from './components/FeatureShowcase';
import { Testimonials } from './components/Testimonials';
import { ExploreCarousel } from './components/ExploreCarousel';
import { FaqAndReadyCta } from './components/FaqAndReadyCta';
import { Footer } from './components/Footer';
import { Option2 } from './components/Option2';
import { Option3 } from './components/Option3';
import { ContactModal, LegalModal } from './components/Modals';

export default function App() {
  const [designOption, setDesignOption] = useState<'option1' | 'option2' | 'option3'>('option3');
  const [contactOpen, setContactOpen] = useState(false);
  const [contactMode, setContactMode] = useState<'contact' | 'trial'>('contact');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | 'refund' | null>(null);

  const openContact = (mode: 'contact' | 'trial' = 'contact') => {
    setContactMode(mode);
    setContactOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
        setLegalDoc(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const switchOption = (next: 'option1' | 'option2' | 'option3') => {
    setDesignOption(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      {designOption === 'option3' ? (
        <Option3 onOpenContact={openContact} onOpenLegal={setLegalDoc} />
      ) : designOption === 'option2' ? (
        <>
          <Option2 onOpenContact={openContact} />
          <Footer onOpenContact={openContact} onOpenLegal={setLegalDoc} />
        </>
      ) : (
        <>
          <Navbar onOpenContact={openContact} />

          <main>
            <Hero onOpenContact={openContact} />
            <ClientsAndNumbers />
            <FeatureShowcase onOpenContact={openContact} />
            <Testimonials />
            <ExploreCarousel onOpenContact={openContact} />
            <FaqAndReadyCta onOpenContact={openContact} />
          </main>

          <Footer onOpenContact={openContact} onOpenLegal={setLegalDoc} />
        </>
      )}

      {/* Subtle floating Option 1 / Option 2 / Option 3 switcher */}
      <div
        role="group"
        aria-label="Design option switcher"
        className="fixed bottom-4 left-3 z-40 inline-flex items-center rounded-full border border-slate-200/80 bg-white/95 p-0.5 shadow-[0_10px_28px_rgba(15,23,42,0.16)] backdrop-blur-md sm:bottom-5 sm:left-5 sm:p-1"
      >
        <button
          type="button"
          onClick={() => switchOption('option1')}
          className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer sm:px-3.5 sm:text-[12px] ${
            designOption === 'option1'
              ? 'bg-[#314655] text-white'
              : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          Option 1
        </button>
        <button
          type="button"
          onClick={() => switchOption('option2')}
          className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer sm:px-3.5 sm:text-[12px] ${
            designOption === 'option2'
              ? 'bg-[#0a0b0f] text-[#54EFB7]'
              : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          Option 2
        </button>
        <button
          type="button"
          onClick={() => switchOption('option3')}
          className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer sm:px-3.5 sm:text-[12px] ${
            designOption === 'option3'
              ? 'bg-[#54EFB7] text-[#0d2f24]'
              : 'text-slate-600 hover:text-slate-950'
          }`}
        >
          Option 3
        </button>
      </div>

      <ContactModal
        open={contactOpen}
        mode={contactMode}
        onClose={() => setContactOpen(false)}
      />

      <LegalModal
        docKey={legalDoc}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}

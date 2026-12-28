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
import { ContactModal, LegalModal } from './components/Modals';

export default function App() {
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

  return (
    <div className="min-h-screen bg-white text-[#222222]">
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

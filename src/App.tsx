import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ClientWork from './components/ClientWork';
import Services from './components/Services';
import ContactSection from './components/ContactSection';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';
import AboutModal from './components/AboutModal';
import WhyMe from './components/WhyMe';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProjectType, setSelectedProjectType] = useState<string>('Business Website');
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const openContact = (projectType?: string) => {
    if (projectType) {
      setSelectedProjectType(projectType);
    }
    setIsContactOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#121212]">
      <Header
        onContactClick={openContact}
        onAboutMeClick={() => setIsAboutOpen(true)}
      />
      <Hero
        onContactClick={openContact}
        onAboutMeClick={() => setIsAboutOpen(true)}
      />
      <ClientWork onContactClick={openContact} />
      <WhyMe />
      <Services onContactClick={openContact} />
      <ContactSection onContactClick={openContact} />
      <Footer />

      <button
        onClick={() => openContact()}
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 w-14 h-14 bg-[#121212] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 hover:bg-black transition-all duration-300 z-40"
        aria-label="Contact Now"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      </button>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        defaultProjectType={selectedProjectType}
      />
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        onContactClick={openContact}
      />
    </div>
  );
}

export default App;

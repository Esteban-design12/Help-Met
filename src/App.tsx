import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SubstancesSection } from './components/SubstancesSection';
import { TunnelExperience } from './components/TunnelExperience';
import { HelpSection } from './components/HelpSection';
import { GameSection } from './components/GameSection';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedSubstance, setSelectedSubstance] = useState<string | null>(null);

  // Refs for scroll navigation
  const homeRef = useRef<HTMLDivElement>(null);
  const sustanciasRef = useRef<HTMLDivElement>(null);
  const ayudaRef = useRef<HTMLDivElement>(null);
  const entretenimientoRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (section: string) => {
    setActiveSection(section);
    
    // Scroll to section
    const refs = {
      home: homeRef,
      sustancias: sustanciasRef,
      ayuda: ayudaRef,
      entretenimiento: entretenimientoRef,
    };

    const targetRef = refs[section as keyof typeof refs];
    if (targetRef?.current) {
      const headerOffset = 80;
      const elementPosition = targetRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Intersection Observer to update active section based on scroll
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '-100px 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('data-section');
          if (sectionId) {
            setActiveSection(sectionId);
          }
        }
      });
    }, options);

    const sections = [homeRef, sustanciasRef, ayudaRef, entretenimientoRef];
    sections.forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      sections.forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#03020F] overflow-x-hidden">
      {/* Header */}
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <div ref={homeRef} data-section="home">
          <Hero onNavigate={handleNavigate} />
        </div>

        {/* Substances Section */}
        <div ref={sustanciasRef} data-section="sustancias">
          <SubstancesSection onSelectSubstance={setSelectedSubstance} />
        </div>

        {/* Help Section */}
        <div ref={ayudaRef} data-section="ayuda">
          <HelpSection />
        </div>

        {/* Entertainment/Game Section */}
        <div ref={entretenimientoRef} data-section="entretenimiento">
          <GameSection />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-[#00FF9D]/20">
        <div className="absolute inset-0 space-bg opacity-30"></div>
        <div className="relative z-10 container mx-auto text-center">
          <div className="mb-6">
            <h3 className="neon-text-green text-3xl mb-2">HELP-MET</h3>
            <p className="text-white/70">
              Un Viaje Educativo a Través de los Universos Psicoactivos
            </p>
          </div>
          
          <div className="mb-6 flex flex-wrap gap-6 justify-center text-sm text-white/60">
            <button onClick={() => handleNavigate('home')} className="hover:text-[#00FF9D] transition-colors">
              Home
            </button>
            <button onClick={() => handleNavigate('sustancias')} className="hover:text-[#00FF9D] transition-colors">
              Sustancias
            </button>
            <button onClick={() => handleNavigate('ayuda')} className="hover:text-[#00FF9D] transition-colors">
              Ayuda
            </button>
            <button onClick={() => handleNavigate('entretenimiento')} className="hover:text-[#00FF9D] transition-colors">
              Entretenimiento
            </button>
          </div>

          <div className="mb-6 text-sm text-white/50">
            <p className="mb-2">
              Esta plataforma tiene fines educativos y de prevención.
            </p>
            <p>
              No promociona ni incentiva el consumo de sustancias psicoactivas.
            </p>
          </div>

          <div className="text-sm text-white/40">
            <p>&copy; 2025 HELP-MET. Educación, Prevención, Concientización.</p>
          </div>
        </div>
      </footer>

      {/* Tunnel Experience Modal */}
      {selectedSubstance && (
        <TunnelExperience
          substanceId={selectedSubstance}
          onClose={() => setSelectedSubstance(null)}
        />
      )}

      {/* Particles overlay */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse-glow"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDuration: Math.random() * 3 + 2 + 's',
              animationDelay: Math.random() * 2 + 's',
              opacity: Math.random() * 0.5 + 0.1,
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}

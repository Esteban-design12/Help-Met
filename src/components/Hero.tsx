import React from 'react';
import { Sparkles, Shield, Brain } from 'lucide-react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 space-bg">
        <div className="absolute inset-0 opacity-30">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 3 + 1 + 'px',
                height: Math.random() * 3 + 1 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animation: `pulse-glow ${Math.random() * 3 + 2}s ease-in-out infinite`,
                animationDelay: Math.random() * 2 + 's',
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#00FF9D] rounded-full blur-[100px] opacity-20 animate-pulse-glow"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#A84EFF] rounded-full blur-[120px] opacity-20 animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#3AC8FF] rounded-full blur-[150px] opacity-10 animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="animate-slide-in">
          {/* Main title */}
          <div className="mb-6">
            <h1 className="neon-text-green text-6xl md:text-8xl tracking-widest mb-4">
              HELP-MET
            </h1>
            <div className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-[#00FF9D] to-transparent neon-glow-green"></div>
          </div>

       

          {/* Action buttons */}
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mb-16">
            <button
              onClick={() => onNavigate('sustancias')}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#00FF9D] to-[#00C853] rounded-lg overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <div className="relative flex items-center gap-3">
                <Brain className="w-6 h-6" />
                <span className="text-black">Educación</span>
              </div>
              <div className="absolute inset-0 neon-glow-green opacity-50"></div>
            </button>

            <button
              onClick={() => onNavigate('ayuda')}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#3AC8FF] to-[#A84EFF] rounded-lg overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <div className="relative flex items-center gap-3">
                <Shield className="w-6 h-6" />
                <span>Prevención</span>
              </div>
              <div className="absolute inset-0 neon-glow-cyan opacity-50"></div>
            </button>

            <button
              onClick={() => onNavigate('entretenimiento')}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#A84EFF] to-[#00FF9D] rounded-lg overflow-hidden transition-all duration-300 hover:scale-105"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <div className="relative flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                <span>Entretenimiento</span>
              </div>
              <div className="absolute inset-0 neon-glow-magenta opacity-50"></div>
            </button>
          </div>

          {/* Scroll indicator */}
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-[#00FF9D] rounded-full mx-auto flex items-start justify-center p-2">
              <div className="w-1 h-2 bg-[#00FF9D] rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative grid */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 157, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 157, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}></div>
      </div>
    </section>
  );
}

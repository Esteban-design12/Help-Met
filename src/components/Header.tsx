import React from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'sustancias', label: 'Sustancias' },
    { id: 'ayuda', label: 'Ayuda' },
    { id: 'entretenimiento', label: 'Entretenimiento' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card border-b-2 border-[#00FF9D]/30">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#00FF9D] blur-xl opacity-50"></div>
              <div className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-[#00FF9D] to-[#3AC8FF] flex items-center justify-center">
                <span className="text-2xl">🧠</span>
              </div>
            </div>
            <h1 className="neon-text-green text-2xl tracking-wider">HELP-MET</h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative px-4 py-2 transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-[#00FF9D]'
                    : 'text-white/70 hover:text-[#3AC8FF]'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00FF9D] to-[#3AC8FF] neon-glow-green"></div>
                )}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#00FF9D]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-[#00FF9D] bg-[#00FF9D]/10 neon-border-green'
                    : 'text-white/70 hover:text-[#3AC8FF] hover:bg-[#3AC8FF]/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      {/* Decorative HUD lines */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#00FF9D] to-transparent opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#3AC8FF] to-transparent opacity-30"></div>
    </header>
  );
}

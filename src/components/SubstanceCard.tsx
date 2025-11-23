import React from 'react';
import { SubstanceIcon } from './SubstanceIcon';
import { ChevronRight } from 'lucide-react';

interface SubstanceCardProps {
  id: string;
  name: string;
  icon: 'cannabis' | 'alcohol' | 'cocaina' | 'lsd' | 'hongos' | 'tusi' | 'tabaco' | 'popper';
  color: string;
  description: string;
  onClick: () => void;
}

export function SubstanceCard({ id, name, icon, color, description, onClick }: SubstanceCardProps) {
  return (
    <div
      onClick={onClick}
      className="group relative glass-card rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-slide-in"
      style={{
        borderColor: `${color}40`,
        boxShadow: `0 0 20px ${color}20`,
      }}
    >
      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"
        style={{ backgroundColor: color }}
      ></div>

      {/* Content */}
      <div className="relative z-10">
        {/* Icon */}
        <div className="mb-4 flex justify-center">
          <div className="w-24 h-24 transition-transform duration-300 group-hover:scale-110 animate-float">
            <SubstanceIcon type={icon} className="w-full h-full" />
          </div>
        </div>

        {/* Name */}
        <h3
          className="text-center mb-3 transition-colors duration-300"
          style={{ color: color }}
        >
          {name}
        </h3>

        {/* Description */}
        <p className="text-sm text-white/70 text-center mb-4 line-clamp-2">
          {description}
        </p>

        {/* CTA */}
        <div className="flex items-center justify-center gap-2 text-sm group-hover:gap-4 transition-all duration-300">
          <span style={{ color: color }}>Explorar túnel</span>
          <ChevronRight size={18} style={{ color: color }} />
        </div>
      </div>

      {/* Decorative corner */}
      <div
        className="absolute top-0 right-0 w-20 h-20 opacity-20 rounded-bl-full"
        style={{
          background: `radial-gradient(circle at top right, ${color}, transparent)`,
        }}
      ></div>
    </div>
  );
}

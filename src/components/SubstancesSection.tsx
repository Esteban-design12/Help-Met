import React from 'react';
import { SubstanceCard } from './SubstanceCard';
import { substancesData } from '../data/substanceData';

interface SubstancesSectionProps {
  onSelectSubstance: (substanceId: string) => void;
}

export function SubstancesSection({ onSelectSubstance }: SubstancesSectionProps) {
  return (
    <section className="relative min-h-screen py-20 px-4">
      {/* Background effects */}
      <div className="absolute inset-0 space-bg opacity-50"></div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-[#00FF9D] rounded-full blur-[150px] opacity-10"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#A84EFF] rounded-full blur-[150px] opacity-10"></div>

      <div className="relative z-10 container mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="neon-text-cyan mb-4">Sustancias Psicoactivas</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Selecciona una sustancia para iniciar tu viaje educativo a través del túnel de experiencia
          </p>
          <div className="h-1 w-48 mx-auto mt-6 bg-gradient-to-r from-transparent via-[#3AC8FF] to-transparent"></div>
        </div>

        {/* Substances grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {substancesData.map((substance, index) => (
            <div
              key={substance.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <SubstanceCard
                id={substance.id}
                name={substance.name}
                icon={substance.icon}
                color={substance.color}
                description={substance.description}
                onClick={() => onSelectSubstance(substance.id)}
              />
            </div>
          ))}
        </div>

        {/* Info message */}
        <div className="mt-16 text-center">
          <div className="inline-block glass-card rounded-lg px-8 py-4 neon-border-green">
            <p className="text-[#00FF9D]">
              💡 Información basada en evidencia científica para educación y prevención
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

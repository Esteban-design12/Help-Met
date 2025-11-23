import React, { useState } from 'react';
import { ArrowLeft, Check, X, AlertTriangle } from 'lucide-react';
import { decisionScenarios } from '../../data/gameData';

interface DecisionGameProps {
  onBack: () => void;
  onPointsEarned: (points: number) => void;
  onAchievement: (achievement: string) => void;
}

export function DecisionGame({ onBack, onPointsEarned, onAchievement }: DecisionGameProps) {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showConsequence, setShowConsequence] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [responsibleDecisions, setResponsibleDecisions] = useState(0);

  const currentScenario = decisionScenarios[currentScenarioIndex];
  const totalScenarios = decisionScenarios.length;

  const handleDecision = (optionIndex: number) => {
    if (selectedOption !== null) return;

    setSelectedOption(optionIndex);
    setShowConsequence(true);

    const option = currentScenario.options[optionIndex];
    
    if (option.isResponsible) {
      onPointsEarned(option.points);
      setTotalScore(prev => prev + option.points);
      setResponsibleDecisions(prev => {
        const newCount = prev + 1;
        if (newCount === 3) {
          onAchievement('Guardián Responsable');
        }
        if (newCount === totalScenarios) {
          onAchievement('Decisiones Perfectas');
        }
        return newCount;
      });
    }
  };

  const handleNext = () => {
    if (currentScenarioIndex < totalScenarios - 1) {
      setCurrentScenarioIndex(prev => prev + 1);
      setSelectedOption(null);
      setShowConsequence(false);
    }
  };

  const handleRestart = () => {
    setCurrentScenarioIndex(0);
    setSelectedOption(null);
    setShowConsequence(false);
    setTotalScore(0);
    setResponsibleDecisions(0);
  };

  const isGameFinished = currentScenarioIndex === totalScenarios - 1 && showConsequence;
  const selectedDecision = selectedOption !== null ? currentScenario.options[selectedOption] : null;

  return (
    <div className="container mx-auto max-w-4xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 glass-card rounded-lg neon-border-cyan hover:scale-105 transition-all"
        >
          <ArrowLeft className="text-[#3AC8FF]" />
          <span className="text-[#3AC8FF]">Volver</span>
        </button>
        <div className="glass-card rounded-lg px-6 py-2 neon-border-green">
          <span className="text-[#00FF9D]">Decisiones Responsables: {responsibleDecisions}/{totalScenarios}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-white/70 mb-2">
          <span>Escenario {currentScenarioIndex + 1} de {totalScenarios}</span>
        </div>
        <div className="h-3 bg-[#121B7E] rounded-full overflow-hidden border border-[#3AC8FF]/30">
          <div
            className="h-full bg-gradient-to-r from-[#3AC8FF] to-[#A84EFF] transition-all duration-500 neon-glow-cyan"
            style={{ width: `${(currentScenarioIndex + 1) / totalScenarios * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Scenario card */}
      <div className="glass-card rounded-2xl p-8 mb-8 neon-border-magenta animate-slide-in">
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-[#3AC8FF] to-[#A84EFF] rounded-full flex items-center justify-center neon-glow-cyan">
            <AlertTriangle size={32} />
          </div>
        </div>

        {/* Situation */}
        <h3 className="text-white mb-8 text-center">{currentScenario.situation}</h3>

        {/* Options */}
        <div className="space-y-4">
          {currentScenario.options.map((option, index) => {
            const isSelected = selectedOption === index;
            let borderColor = '#A84EFF40';
            let bgColor = 'transparent';

            if (showConsequence && isSelected) {
              if (option.isResponsible) {
                borderColor = '#00FF9D';
                bgColor = '#00FF9D20';
              } else {
                borderColor = '#FF6B6B';
                bgColor = '#FF6B6B20';
              }
            } else if (isSelected) {
              borderColor = '#A84EFF';
              bgColor = '#A84EFF20';
            }

            return (
              <button
                key={index}
                onClick={() => handleDecision(index)}
                disabled={selectedOption !== null}
                className="w-full p-6 rounded-lg transition-all duration-300 hover:scale-102 text-left group"
                style={{
                  border: `2px solid ${borderColor}`,
                  backgroundColor: bgColor,
                }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                    showConsequence && isSelected
                      ? option.isResponsible 
                        ? 'bg-[#00FF9D]/30' 
                        : 'bg-[#FF6B6B]/30'
                      : 'bg-[#A84EFF]/20 group-hover:bg-[#A84EFF]/40'
                  }`}>
                    <span className="text-white">{String.fromCharCode(65 + index)}</span>
                  </div>
                  <p className="text-white flex-1">{option.text}</p>
                  {showConsequence && isSelected && (
                    <div>
                      {option.isResponsible ? (
                        <Check size={24} className="text-[#00FF9D]" />
                      ) : (
                        <X size={24} className="text-[#FF6B6B]" />
                      )}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Consequence */}
      {showConsequence && selectedDecision && (
        <div className="glass-card rounded-2xl p-8 mb-8 animate-slide-in"
          style={{
            borderColor: selectedDecision.isResponsible ? '#00FF9D' : '#FF6B6B',
            borderWidth: '2px',
            boxShadow: selectedDecision.isResponsible 
              ? '0 0 30px rgba(0, 255, 157, 0.3)' 
              : '0 0 30px rgba(255, 107, 107, 0.3)'
          }}
        >
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-full ${selectedDecision.isResponsible ? 'bg-[#00FF9D]/20' : 'bg-[#FF6B6B]/20'}`}>
              {selectedDecision.isResponsible ? (
                <Check size={28} className="text-[#00FF9D]" />
              ) : (
                <X size={28} className="text-[#FF6B6B]" />
              )}
            </div>
            <div className="flex-1">
              <h4 className={selectedDecision.isResponsible ? 'text-[#00FF9D] mb-3' : 'text-[#FF6B6B] mb-3'}>
                {selectedDecision.isResponsible ? '¡Decisión Responsable!' : 'Decisión Riesgosa'}
              </h4>
              <p className="text-white/90 mb-3">{selectedDecision.consequence}</p>
              {selectedDecision.isResponsible && (
                <div className="flex items-center gap-2 text-[#00FF9D]">
                  <span>+{selectedDecision.points} puntos de conciencia</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Action buttons */}
      {showConsequence && (
        <div className="text-center">
          {isGameFinished ? (
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-8 neon-border-green">
                <h3 className="text-[#00FF9D] mb-4">🌟 Recorrido Completado</h3>
                <p className="text-3xl text-white mb-2">{responsibleDecisions}/{totalScenarios}</p>
                <p className="text-white/70 mb-4">Decisiones Responsables</p>
                <p className="text-[#00FF9D]">Total: {totalScore} puntos</p>
                {responsibleDecisions === totalScenarios && (
                  <p className="text-[#4EFFA1] mt-4">
                    ✨ ¡Perfecto! Demostraste excelente criterio
                  </p>
                )}
              </div>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleRestart}
                  className="px-8 py-3 rounded-lg neon-border-cyan hover:bg-[#3AC8FF]/10 transition-all"
                >
                  <span className="text-[#3AC8FF]">Jugar de Nuevo</span>
                </button>
                <button
                  onClick={onBack}
                  className="px-8 py-3 rounded-lg neon-border-green hover:bg-[#00FF9D]/10 transition-all"
                >
                  <span className="text-[#00FF9D]">Menú Principal</span>
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={handleNext}
              className="px-12 py-4 rounded-lg bg-gradient-to-r from-[#3AC8FF] to-[#A84EFF] hover:scale-105 transition-all neon-glow-cyan"
            >
              <span>Siguiente Escenario</span>
            </button>
          )}
        </div>
      )}

      {/* Educational message */}
      {!showConsequence && (
        <div className="text-center">
          <p className="text-white/50 text-sm">
            🎭 Tus decisiones importan
          </p>
        </div>
      )}
    </div>
  );
}

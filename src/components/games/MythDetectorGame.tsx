import React, { useState, useEffect } from 'react';
import { ArrowLeft, ThumbsUp, ThumbsDown, Sparkles } from 'lucide-react';
import { mythStatements, MythStatement } from '../../data/gameData';

interface MythDetectorGameProps {
  onBack: () => void;
  onPointsEarned: (points: number) => void;
  onAchievement: (achievement: string) => void;
}

export function MythDetectorGame({ onBack, onPointsEarned, onAchievement }: MythDetectorGameProps) {
  const [shuffledStatements, setShuffledStatements] = useState<MythStatement[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  useEffect(() => {
    // Shuffle statements on mount
    const shuffled = [...mythStatements].sort(() => Math.random() - 0.5);
    setShuffledStatements(shuffled);
  }, []);

  if (shuffledStatements.length === 0) {
    return null;
  }

  const currentStatement = shuffledStatements[currentIndex];
  const totalStatements = shuffledStatements.length;

  const handleAnswer = (answer: boolean) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answer);
    setShowExplanation(true);

    // answer === true means user thinks it's a MYTH
    // statement.isMyth === true means it IS a myth
    const isCorrect = answer === currentStatement.isMyth;

    if (isCorrect) {
      const points = 5;
      setScore(prev => prev + points);
      onPointsEarned(points);
      setCorrectAnswers(prev => {
        const newCount = prev + 1;
        if (newCount === 5) {
          onAchievement('Cazador de Mitos');
        }
        if (newCount === totalStatements) {
          onAchievement('Experto en Realidades');
        }
        return newCount;
      });
    }
  };

  const handleNext = () => {
    if (currentIndex < totalStatements - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handleRestart = () => {
    const shuffled = [...mythStatements].sort(() => Math.random() - 0.5);
    setShuffledStatements(shuffled);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setCorrectAnswers(0);
  };

  const isGameFinished = currentIndex === totalStatements - 1 && showExplanation;
  const isCorrect = selectedAnswer === currentStatement.isMyth;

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
        <div className="glass-card rounded-lg px-6 py-2 neon-border-magenta">
          <span className="text-[#A84EFF]">Aciertos: {correctAnswers}/{totalStatements}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-white/70 mb-2">
          <span>Afirmación {currentIndex + 1} de {totalStatements}</span>
          <span>Puntos: {score}</span>
        </div>
        <div className="h-3 bg-[#121B7E] rounded-full overflow-hidden border border-[#A84EFF]/30">
          <div
            className="h-full bg-gradient-to-r from-[#A84EFF] to-[#00FF9D] transition-all duration-500 neon-glow-magenta"
            style={{ width: `${(currentIndex + 1) / totalStatements * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Statement card */}
      <div className="glass-card rounded-2xl p-10 mb-8 neon-border-magenta animate-slide-in relative overflow-hidden">
        {/* Floating sparkles */}
        <div className="absolute top-4 right-4">
          <Sparkles className="text-[#A84EFF] animate-pulse-glow" size={28} />
        </div>

        {/* Statement */}
        <div className="text-center mb-10">
          <p className="text-2xl text-white leading-relaxed">
            "{currentStatement.statement}"
          </p>
        </div>

        {/* Answer buttons */}
        {!showExplanation && (
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button
              onClick={() => handleAnswer(true)}
              className="group relative px-12 py-6 rounded-xl transition-all duration-300 hover:scale-105"
              style={{
                border: '2px solid #FF6B6B',
                backgroundColor: 'rgba(255, 107, 107, 0.1)',
              }}
            >
              <div className="absolute inset-0 bg-[#FF6B6B] opacity-0 group-hover:opacity-20 transition-opacity rounded-xl"></div>
              <div className="relative flex flex-col items-center gap-3">
                <ThumbsDown size={32} className="text-[#FF6B6B]" />
                <span className="text-xl text-[#FF6B6B]">Es un MITO</span>
              </div>
            </button>

            <button
              onClick={() => handleAnswer(false)}
              className="group relative px-12 py-6 rounded-xl transition-all duration-300 hover:scale-105"
              style={{
                border: '2px solid #00FF9D',
                backgroundColor: 'rgba(0, 255, 157, 0.1)',
              }}
            >
              <div className="absolute inset-0 bg-[#00FF9D] opacity-0 group-hover:opacity-20 transition-opacity rounded-xl"></div>
              <div className="relative flex flex-col items-center gap-3">
                <ThumbsUp size={32} className="text-[#00FF9D]" />
                <span className="text-xl text-[#00FF9D]">Es REALIDAD</span>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div 
          className="glass-card rounded-2xl p-8 mb-8 animate-slide-in"
          style={{
            borderColor: isCorrect ? '#00FF9D' : '#FF6B6B',
            borderWidth: '2px',
            boxShadow: isCorrect 
              ? '0 0 30px rgba(0, 255, 157, 0.3)' 
              : '0 0 30px rgba(255, 107, 107, 0.3)'
          }}
        >
          <div className="text-center mb-6">
            <h4 className={`text-3xl mb-2 ${isCorrect ? 'text-[#00FF9D]' : 'text-[#FF6B6B]'}`}>
              {isCorrect ? '✓ ¡Correcto!' : '✗ Incorrecto'}
            </h4>
            {isCorrect && (
              <p className="text-[#00FF9D]">+5 puntos de conciencia</p>
            )}
          </div>
          
          <div className="glass-card rounded-lg p-6 bg-[#A84EFF]/10">
            <p className="text-white/90 text-lg leading-relaxed">
              {currentStatement.explanation}
            </p>
          </div>
        </div>
      )}

      {/* Action buttons */}
      {showExplanation && (
        <div className="text-center">
          {isGameFinished ? (
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-8 neon-border-magenta">
                <h3 className="text-[#A84EFF] mb-4">🔮 Detección Completada</h3>
                <p className="text-4xl text-white mb-2">{correctAnswers}/{totalStatements}</p>
                <p className="text-white/70 mb-4">Respuestas Correctas</p>
                <p className="text-[#00FF9D] text-xl">Total: {score} puntos</p>
                {correctAnswers >= totalStatements * 0.8 && (
                  <p className="text-[#4EFFA1] mt-4">
                    ⭐ ¡Excelente! Distingues muy bien entre mitos y realidades
                  </p>
                )}
              </div>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleRestart}
                  className="px-8 py-3 rounded-lg neon-border-magenta hover:bg-[#A84EFF]/10 transition-all"
                >
                  <span className="text-[#A84EFF]">Jugar de Nuevo</span>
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
              className="px-12 py-4 rounded-lg bg-gradient-to-r from-[#A84EFF] to-[#00FF9D] hover:scale-105 transition-all neon-glow-magenta"
            >
              <span>Siguiente Afirmación</span>
            </button>
          )}
        </div>
      )}

      {/* Instructions */}
      {!showExplanation && (
        <div className="text-center">
          <p className="text-white/50 text-sm">
            🔍 Infórmate antes de exponerte
          </p>
        </div>
      )}
    </div>
  );
}

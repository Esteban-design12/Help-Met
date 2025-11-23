import React, { useState } from 'react';
import { ArrowLeft, Check, X } from 'lucide-react';
import { triviaQuestions } from '../../data/gameData';

interface TriviaGameProps {
  onBack: () => void;
  onPointsEarned: (points: number) => void;
  onAchievement: (achievement: string) => void;
}

export function TriviaGame({ onBack, onPointsEarned, onAchievement }: TriviaGameProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState(0);
  const [progress, setProgress] = useState(0);

  const currentQuestion = triviaQuestions[currentQuestionIndex];
  const totalQuestions = triviaQuestions.length;

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    if (isCorrect) {
      const points = 5;
      setScore(prev => prev + points);
      onPointsEarned(points);
      setProgress(prev => prev + 10);
    }

    setAnsweredQuestions(prev => {
      const newCount = prev + 1;
      if (newCount === 5 && score >= 20) {
        onAchievement('Explorador del Conocimiento');
      }
      if (newCount === totalQuestions && score >= 40) {
        onAchievement('Maestro de la Prevención');
      }
      return newCount;
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      // Game finished
      if (score >= 40) {
        onAchievement('Campeón de Trivia');
      }
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnsweredQuestions(0);
    setProgress(0);
  };

  const isGameFinished = currentQuestionIndex === totalQuestions - 1 && showExplanation;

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
          <span className="text-[#00FF9D]">Puntos: {score}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-white/70 mb-2">
          <span>Pregunta {currentQuestionIndex + 1} de {totalQuestions}</span>
          <span>{Math.round((progress / 100) * 100)}% del túnel</span>
        </div>
        <div className="h-3 bg-[#121B7E] rounded-full overflow-hidden border border-[#00FF9D]/30">
          <div
            className="h-full bg-gradient-to-r from-[#00FF9D] to-[#3AC8FF] transition-all duration-500 neon-glow-green"
            style={{ width: `${(currentQuestionIndex + 1) / totalQuestions * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question card */}
      <div className="glass-card rounded-2xl p-8 mb-8 neon-border-cyan animate-slide-in">
        {/* Category badge */}
        <div className="inline-block px-4 py-1 rounded-full bg-[#3AC8FF]/20 border border-[#3AC8FF]/40 mb-6">
          <span className="text-[#3AC8FF] text-sm">{currentQuestion.category}</span>
        </div>

        {/* Question */}
        <h3 className="text-white mb-8">{currentQuestion.question}</h3>

        {/* Options */}
        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === currentQuestion.correctAnswer;
            const showResult = showExplanation;

            let borderColor = '#3AC8FF40';
            let bgColor = 'transparent';
            let icon = null;

            if (showResult) {
              if (isCorrect) {
                borderColor = '#00FF9D';
                bgColor = '#00FF9D20';
                icon = <Check size={20} />;
              } else if (isSelected) {
                borderColor = '#FF6B6B';
                bgColor = '#FF6B6B20';
                icon = <X size={20} />;
              }
            } else if (isSelected) {
              borderColor = '#3AC8FF';
              bgColor = '#3AC8FF20';
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className="w-full p-4 rounded-lg transition-all duration-300 hover:scale-102 text-left flex items-center justify-between"
                style={{
                  border: `2px solid ${borderColor}`,
                  backgroundColor: bgColor,
                }}
              >
                <span className="text-white">{option}</span>
                {showResult && icon && (
                  <span style={{ color: isCorrect ? '#00FF9D' : '#FF6B6B' }}>
                    {icon}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className="glass-card rounded-2xl p-8 mb-8 neon-border-green animate-slide-in">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-full ${selectedAnswer === currentQuestion.correctAnswer ? 'bg-[#00FF9D]/20' : 'bg-[#FF6B6B]/20'}`}>
              {selectedAnswer === currentQuestion.correctAnswer ? (
                <Check size={24} className="text-[#00FF9D]" />
              ) : (
                <X size={24} className="text-[#FF6B6B]" />
              )}
            </div>
            <div className="flex-1">
              <h4 className={selectedAnswer === currentQuestion.correctAnswer ? 'text-[#00FF9D]' : 'text-[#FF6B6B]'}>
                {selectedAnswer === currentQuestion.correctAnswer ? '¡Correcto!' : 'Incorrecto'}
              </h4>
              <p className="text-white/80 mt-2">{currentQuestion.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Next/Finish button */}
      {showExplanation && (
        <div className="text-center">
          {isGameFinished ? (
            <div className="space-y-4">
              <div className="glass-card rounded-2xl p-8 neon-border-magenta">
                <h3 className="text-[#A84EFF] mb-4">🎉 ¡Juego Completado!</h3>
                <p className="text-2xl text-white mb-2">Puntuación Final: {score}</p>
                <p className="text-white/70">
                  Respondiste {answeredQuestions} preguntas correctamente
                </p>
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
              className="px-12 py-4 rounded-lg bg-gradient-to-r from-[#00FF9D] to-[#3AC8FF] hover:scale-105 transition-all neon-glow-green"
            >
              <span className="text-black">Siguiente Pregunta</span>
            </button>
          )}
        </div>
      )}

      {/* Educational message */}
      {!showExplanation && (
        <div className="text-center">
          <p className="text-white/50 text-sm">
            💡 Saber más reduce riesgos
          </p>
        </div>
      )}
    </div>
  );
}

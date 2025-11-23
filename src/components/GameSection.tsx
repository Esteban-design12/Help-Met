import React, { useState } from 'react';
import { Gamepad2, Trophy, Star } from 'lucide-react';
import { TriviaGame } from './games/TriviaGame';
import { DecisionGame } from './games/DecisionGame';
import { MythDetectorGame } from './games/MythDetectorGame';

export function GameSection() {
  const [activeGame, setActiveGame] = useState<'menu' | 'trivia' | 'decisions' | 'myths'>('menu');
  const [totalPoints, setTotalPoints] = useState(0);
  const [achievements, setAchievements] = useState<string[]>([]);

  const addPoints = (points: number) => {
    setTotalPoints(prev => prev + points);
  };

  const addAchievement = (achievement: string) => {
    if (!achievements.includes(achievement)) {
      setAchievements(prev => [...prev, achievement]);
    }
  };

  const games = [
    {
      id: 'trivia' as const,
      title: 'Trivia',
      description: 'Responde preguntas sobre sustancias y avanza por el túnel galáctico',
      icon: '🌌',
      color: '#00FF9D'
    },
    {
      id: 'decisions' as const,
      title: 'Decisiones',
      description: 'Toma decisiones responsables en situaciones reales',
      icon: '🎭',
      color: '#3AC8FF'
    },
    {
      id: 'myths' as const,
      title: 'Detector de Mitos',
      description: 'Identifica mitos y realidades sobre sustancias',
      icon: '🔮',
      color: '#A84EFF'
    }
  ];

  if (activeGame !== 'menu') {
    return (
      <section className="relative min-h-screen py-20 px-4">
        <div className="absolute inset-0 space-bg opacity-50"></div>
        
        <div className="relative z-10">
          {activeGame === 'trivia' && (
            <TriviaGame
              onBack={() => setActiveGame('menu')}
              onPointsEarned={addPoints}
              onAchievement={addAchievement}
            />
          )}
          {activeGame === 'decisions' && (
            <DecisionGame
              onBack={() => setActiveGame('menu')}
              onPointsEarned={addPoints}
              onAchievement={addAchievement}
            />
          )}
          {activeGame === 'myths' && (
            <MythDetectorGame
              onBack={() => setActiveGame('menu')}
              onPointsEarned={addPoints}
              onAchievement={addAchievement}
            />
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen py-20 px-4">
      {/* Background */}
      <div className="absolute inset-0 space-bg opacity-50"></div>
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#00FF9D] rounded-full blur-[150px] opacity-10"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-[#A84EFF] rounded-full blur-[150px] opacity-10"></div>

      <div className="relative z-10 container mx-auto max-w-6xl">
        {/* Title */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#A84EFF] to-[#00FF9D] rounded-full flex items-center justify-center neon-glow-magenta animate-pulse-glow">
              <Gamepad2 size={40} />
            </div>
          </div>
          <h2 className="neon-text-magenta mb-4">Centro de Entretenimiento</h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Aprende jugando en el universo digital de HELP-MET
          </p>
        </div>

        {/* Stats bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
          <div className="glass-card rounded-xl px-6 py-4 neon-border-green flex items-center gap-3">
            <Star className="text-[#00FF9D]" size={24} />
            <div>
              <p className="text-sm text-white/70">Puntos de Conciencia</p>
              <p className="text-2xl text-[#00FF9D]">{totalPoints}</p>
            </div>
          </div>
          <div className="glass-card rounded-xl px-6 py-4 neon-border-cyan flex items-center gap-3">
            <Trophy className="text-[#3AC8FF]" size={24} />
            <div>
              <p className="text-sm text-white/70">Logros Desbloqueados</p>
              <p className="text-2xl text-[#3AC8FF]">{achievements.length}</p>
            </div>
          </div>
        </div>

        {/* Games grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {games.map((game, index) => (
            <div
              key={game.id}
              onClick={() => setActiveGame(game.id)}
              className="group relative glass-card rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-105 animate-slide-in"
              style={{
                borderColor: `${game.color}60`,
                boxShadow: `0 0 20px ${game.color}20`,
                animationDelay: `${index * 0.15}s`
              }}
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"
                style={{ backgroundColor: game.color }}
              ></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="text-6xl mb-4 text-center animate-float">{game.icon}</div>
                <h3 className="text-center mb-3" style={{ color: game.color }}>
                  {game.title}
                </h3>
                <p className="text-center text-white/70 text-sm mb-6">
                  {game.description}
                </p>
                <button
                  className="w-full py-3 rounded-lg transition-all duration-300"
                  style={{
                    border: `2px solid ${game.color}`,
                    color: game.color,
                    boxShadow: `0 0 10px ${game.color}60`
                  }}
                >
                  Jugar Ahora
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements display */}
        {achievements.length > 0 && (
          <div className="glass-card rounded-2xl p-8 neon-border-magenta">
            <h3 className="text-[#A84EFF] mb-6 text-center">🏆 Tus Logros</h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="glass-card rounded-lg px-4 py-2 border border-[#00FF9D]/40 animate-slide-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <p className="text-sm text-[#00FF9D]">✨ {achievement}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Educational message */}
        <div className="mt-12 text-center">
          <div className="inline-block glass-card rounded-xl p-6 neon-border-cyan">
            <p className="text-[#3AC8FF] mb-2">💡 Aprendiendo mientras juegas</p>
            <p className="text-sm text-white/70">
              Cada juego refuerza el conocimiento sobre prevención y decisiones responsables
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

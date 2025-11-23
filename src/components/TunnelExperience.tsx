import React, { useState, useEffect } from 'react';
import { X, Info, AlertTriangle, Shield, HelpCircle, Eye, Heart } from 'lucide-react';
import { SubstanceInfo, TunnelQuestion } from '../data/substanceData';
import { substancesData } from '../data/substanceData';
import { SubstanceIcon } from './SubstanceIcon';

interface TunnelExperienceProps {
  substanceId: string;
  onClose: () => void;
}

export function TunnelExperience({ substanceId, onClose }: TunnelExperienceProps) {
  const [selectedQuestion, setSelectedQuestion] = useState<TunnelQuestion | null>(null);
  const [animateIn, setAnimateIn] = useState(false);


  const substance = substancesData.find(s => s.id === substanceId);

  useEffect(() => {
    setAnimateIn(true);
  }, []);

  if (!substance) return null;

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'info': return <Info size={18} />;
      case 'effects': return <Eye size={18} />;
      case 'risks': return <AlertTriangle size={18} />;
      case 'myths': return <HelpCircle size={18} />;
      case 'signals': return <Heart size={18} />;
      case 'reduction': return <Shield size={18} />;
      default: return <Info size={18} />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'info': return '#3AC8FF';
      case 'effects': return '#00FF9D';
      case 'risks': return '#FF6B6B';
      case 'myths': return '#A84EFF';
      case 'signals': return '#FFD93D';
      case 'reduction': return '#4EFFA1';
      default: return '#3AC8FF';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'info': return 'Información';
      case 'effects': return 'Efectos';
      case 'risks': return 'Riesgos';
      case 'myths': return 'Mitos';
      case 'signals': return 'Señales';
      case 'reduction': return 'Reducción de Daños';
      default: return 'Información';
    }
  };

  // Crear coordenadas para el túnel tipo montaña rusa
  const createTunnelPath = () => {
    const points: Array<{ x: number; y: number; question: TunnelQuestion }> = [];
    const questions = substance.tunnelQuestions;
    
    questions.forEach((q, index) => {
      const progress = (index + 1) / (questions.length + 1);
      let x = 10 + progress * 80; // Más margen a los lados
      let y: number;

      // Distribuir según position (high = arriba, mid = medio, low = abajo)
      if (q.position === 'high') {
        y = 20 + Math.sin(progress * Math.PI * 2) * 5;
      } else if (q.position === 'mid') {
        y = 50 + Math.cos(progress * Math.PI * 3) * 8;
      } else {
        y = 80 + Math.sin(progress * Math.PI * 2) * 5;
      }

      points.push({ x, y, question: q });
    });

    return points;
  };

  const tunnelPoints = createTunnelPath();

  return (
    <div className={`fixed inset-0 z-50 bg-[#03020F]/95 backdrop-blur-sm transition-opacity duration-500 ${animateIn ? 'opacity-100' : 'opacity-0'}`}>
      <div className="container mx-auto h-full flex flex-col p-4 md:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16">
              <SubstanceIcon type={substance.icon} className="w-full h-full" />
            </div>
            <div>
              <h2 style={{ color: substance.color }}>{substance.name}</h2>
              <p className="text-white/70">Túnel de Experiencia Educativa</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-lg glass-card neon-border-green flex items-center justify-center hover:scale-110 transition-transform"
          >
            <X className="text-[#00FF9D]" />
          </button>
        </div>

        {/* Tunnel visualization - Using HTML elements instead of pure SVG */}
        <div className="flex-1 relative glass-card rounded-2xl p-4 md:p-8 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{
              background: `radial-gradient(ellipse at center, ${substance.color}40, transparent 70%)`
            }}></div>
          </div>

          {/* Grid background */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 157, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 157, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}></div>

          {/* Zone labels */}
          <div className="absolute top-8 left-4 text-sm space-y-4 z-10">
            <div className="glass-card rounded-lg px-3 py-1 border border-[#00FF9D]/30">
              <span className="text-[#00FF9D]">↑ MENOR RIESGO</span>
            </div>
            <div className="glass-card rounded-lg px-3 py-1 border border-[#3AC8FF]/30">
              <span className="text-[#3AC8FF]">~ INFORMACIÓN</span>
            </div>
            <div className="glass-card rounded-lg px-3 py-1 border border-[#FF6B6B]/30">
              <span className="text-[#FF6B6B]">↓ MAYOR RIESGO</span>
            </div>
          </div>

          {/* Interactive points container */}
          <div className="relative w-full h-full min-h-[400px] md:min-h-[500px]">
            {/* SVG for the path */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id={`pathGradient-${substanceId}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: substance.color, stopOpacity: 0.3 }} />
                  <stop offset="50%" style={{ stopColor: '#3AC8FF', stopOpacity: 0.5 }} />
                  <stop offset="100%" style={{ stopColor: '#A84EFF', stopOpacity: 0.3 }} />
                </linearGradient>
              </defs>
              
              {/* Draw path connecting points */}
              <path
                d={`M 5 50 ${tunnelPoints.map((p, i) => {
                  if (i === 0) return `L ${p.x} ${p.y}`;
                  const prev = tunnelPoints[i - 1];
                  const cpX = (prev.x + p.x) / 2;
                  return `Q ${cpX} ${prev.y} ${p.x} ${p.y}`;
                }).join(' ')} L 95 50`}
                fill="none"
                stroke={`url(#pathGradient-${substanceId})`}
                strokeWidth="0.5"
                opacity="0.6"
              />
            </svg>

            {/* Question points as HTML buttons */}
            {tunnelPoints.map((point, index) => (
              <button
                key={point.question.id}
                onClick={() => setSelectedQuestion(point.question)}
                
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20 transition-all duration-300 hover:scale-150"
                style={{
                  left: `${point.x}%`,
                  top: `${point.y}%`,
                }}
              >
                {/* Outer glow */}
                <div 
                  className="absolute inset-0 rounded-full blur-md animate-pulse-glow"
                  style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: getCategoryColor(point.question.category),
                    
                    transform: 'translate(-50%, -50%)',
                    left: '50%',
                    top: '50%',
                  }}
                ></div>
                
                {/* Inner point */}
                <div 
                  className="relative rounded-full transition-all duration-300"
                  style={{
                    width: '20px',
                    height: '20px',
                    backgroundColor: getCategoryColor(point.question.category),
                    boxShadow: `0 0 15px ${getCategoryColor(point.question.category)}`,
                    border: `2px solid ${getCategoryColor(point.question.category)}`,
                  }}
                >
                  {/* Number label */}
                  <span 
                    className="absolute text-xs font-bold"
                    style={{
                      top: '-24px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      color: getCategoryColor(point.question.category),
                      textShadow: `0 0 10px ${getCategoryColor(point.question.category)}`,
                    }}
                  >
                    {index + 1}
                  </span>
                </div>

                {/* Tooltip on hover */}
                
                  <div 
                    className="absolute glass-card rounded-lg px-3 py-2 text-xs whitespace-nowrap animate-slide-in pointer-events-none"
                    style={{
                      bottom: '100%',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      marginBottom: '8px',
                      borderColor: `${getCategoryColor(point.question.category)}60`,
                      minWidth: '150px',
                      maxWidth: '200px',
                      whiteSpace: 'normal',
                    }}
                  >
                    <p className="text-white/90 text-center">{point.question.question}</p>
                    <div 
                      className="absolute w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent"
                      style={{
                        borderTopColor: getCategoryColor(point.question.category),
                        bottom: '-4px',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        opacity: 0.6,
                      }}
                    ></div>
                  </div>
                
              </button>
            ))}
          </div>

          {/* Question modal */}
          {selectedQuestion && (
            <div className="absolute inset-0 flex items-center justify-center p-4 bg-[#03020F]/90 backdrop-blur-md animate-slide-in z-30">
              <div
                className="glass-card rounded-2xl p-6 md:p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                style={{
                  borderColor: `${getCategoryColor(selectedQuestion.category)}60`,
                  boxShadow: `0 0 40px ${getCategoryColor(selectedQuestion.category)}40`
                }}
              >
                {/* Category badge */}
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${getCategoryColor(selectedQuestion.category)}20` }}
                  >
                    <div style={{ color: getCategoryColor(selectedQuestion.category) }}>
                      {getCategoryIcon(selectedQuestion.category)}
                    </div>
                  </div>
                  <span
                    className="text-sm uppercase tracking-wider"
                    style={{ color: getCategoryColor(selectedQuestion.category) }}
                  >
                    {getCategoryLabel(selectedQuestion.category)}
                  </span>
                </div>

                {/* Question */}
                <h3
                  className="mb-4"
                  style={{ color: getCategoryColor(selectedQuestion.category) }}
                >
                  {selectedQuestion.question}
                </h3>

                {/* Answer */}
                <p className="text-white/90 mb-6 leading-relaxed">
                  {selectedQuestion.answer}
                </p>

                {/* Close button */}
                <button
                  onClick={() => setSelectedQuestion(null)}
                  className="w-full py-3 rounded-lg neon-border-green hover:bg-[#00FF9D]/10 transition-all"
                >
                  <span className="text-[#00FF9D]">Continuar explorando</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-4 justify-center">
          {[
            { cat: 'info', label: 'Información' },
            { cat: 'effects', label: 'Efectos' },
            { cat: 'risks', label: 'Riesgos' },
            { cat: 'myths', label: 'Mitos' },
            { cat: 'signals', label: 'Señales' },
            { cat: 'reduction', label: 'Reducción' },
          ].map(({ cat, label }) => (
            <div key={cat} className="flex items-center gap-2 glass-card rounded-lg px-4 py-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: getCategoryColor(cat), boxShadow: `0 0 8px ${getCategoryColor(cat)}` }}
              ></div>
              <span className="text-sm text-white/70">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
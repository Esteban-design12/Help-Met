import React from 'react';

interface SubstanceIconProps {
  type: 'cannabis' | 'alcohol' | 'cocaina' | 'lsd' | 'hongos' | 'tusi' | 'tabaco' | 'popper';
  className?: string;
}

export function SubstanceIcon({ type, className = '' }: SubstanceIconProps) {
  const icons = {
    cannabis: (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-green">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow-green)">
          {/* Cannabis leaf stylized */}
          <path d="M50 20 L55 35 L60 30 L58 45 L65 40 L60 55 L50 50 L40 55 L35 40 L42 45 L40 30 L45 35 Z" 
                fill="none" stroke="#00FF9D" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M50 50 L50 80" stroke="#00FF9D" strokeWidth="2"/>
          <line x1="45" y1="55" x2="40" y2="65" stroke="#00FF9D" strokeWidth="1.5"/>
          <line x1="55" y1="55" x2="60" y2="65" stroke="#00FF9D" strokeWidth="1.5"/>
        </g>
      </svg>
    ),
    alcohol: (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-cyan">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id="bottle-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#3AC8FF', stopOpacity: 0.3 }} />
            <stop offset="100%" style={{ stopColor: '#3AC8FF', stopOpacity: 0.8 }} />
          </linearGradient>
        </defs>
        <g filter="url(#glow-cyan)">
          {/* Bottle */}
          <rect x="35" y="25" width="10" height="8" fill="none" stroke="#3AC8FF" strokeWidth="2"/>
          <rect x="30" y="33" width="20" height="45" rx="2" fill="url(#bottle-grad)" stroke="#3AC8FF" strokeWidth="2"/>
          <line x1="30" y1="50" x2="50" y2="50" stroke="#3AC8FF" strokeWidth="1" opacity="0.5"/>
          {/* Glass */}
          <path d="M55 50 L60 75 L70 75 L75 50 Z" fill="none" stroke="#3AC8FF" strokeWidth="2"/>
          <ellipse cx="65" cy="50" rx="10" ry="3" fill="none" stroke="#3AC8FF" strokeWidth="2"/>
        </g>
      </svg>
    ),
    cocaina: (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-white">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow-white)">
          {/* Abstract diamond/crystal */}
          <path d="M50 20 L70 40 L60 70 L40 70 L30 40 Z" fill="none" stroke="#FFFFFF" strokeWidth="2"/>
          <line x1="30" y1="40" x2="70" y2="40" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6"/>
          <line x1="50" y1="20" x2="50" y2="70" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6"/>
          <line x1="50" y1="20" x2="30" y2="40" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.4"/>
          <line x1="50" y1="20" x2="70" y2="40" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.4"/>
        </g>
      </svg>
    ),
    lsd: (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-magenta">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow-magenta)">
          {/* Psychedelic eye */}
          <ellipse cx="50" cy="50" rx="25" ry="20" fill="none" stroke="#A84EFF" strokeWidth="2"/>
          <circle cx="50" cy="50" r="12" fill="none" stroke="#A84EFF" strokeWidth="2"/>
          <circle cx="50" cy="50" r="6" fill="#A84EFF"/>
          {/* Geometric patterns */}
          <path d="M25 50 L35 45 L35 55 Z" fill="none" stroke="#A84EFF" strokeWidth="1" opacity="0.6"/>
          <path d="M75 50 L65 45 L65 55 Z" fill="none" stroke="#A84EFF" strokeWidth="1" opacity="0.6"/>
          <circle cx="50" cy="30" r="3" fill="none" stroke="#A84EFF" strokeWidth="1"/>
          <circle cx="50" cy="70" r="3" fill="none" stroke="#A84EFF" strokeWidth="1"/>
        </g>
      </svg>
    ),
    hongos: (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-mint">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow-mint)">
          {/* Mushroom */}
          <path d="M30 50 Q30 30 50 25 Q70 30 70 50 Z" fill="none" stroke="#4EFFA1" strokeWidth="2"/>
          <rect x="45" y="50" width="10" height="25" rx="2" fill="none" stroke="#4EFFA1" strokeWidth="2"/>
          <ellipse cx="50" cy="75" rx="8" ry="3" fill="none" stroke="#4EFFA1" strokeWidth="1.5"/>
          {/* Spots */}
          <circle cx="40" cy="42" r="3" fill="#4EFFA1" opacity="0.6"/>
          <circle cx="55" cy="38" r="2.5" fill="#4EFFA1" opacity="0.6"/>
          <circle cx="60" cy="45" r="2" fill="#4EFFA1" opacity="0.6"/>
        </g>
      </svg>
    ),
    tusi: (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-pink">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id="crystal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#A84EFF', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#FF00FF', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <g filter="url(#glow-pink)">
          {/* Crystal prism */}
          <path d="M50 20 L70 45 L65 75 L35 75 L30 45 Z" fill="none" stroke="url(#crystal-grad)" strokeWidth="2"/>
          <line x1="50" y1="20" x2="50" y2="75" stroke="#A84EFF" strokeWidth="1" opacity="0.5"/>
          <line x1="30" y1="45" x2="70" y2="45" stroke="#A84EFF" strokeWidth="1" opacity="0.5"/>
          <line x1="35" y1="75" x2="50" y2="20" stroke="#A84EFF" strokeWidth="1" opacity="0.3"/>
          <line x1="65" y1="75" x2="50" y2="20" stroke="#A84EFF" strokeWidth="1" opacity="0.3"/>
        </g>
      </svg>
    ),
    tabaco: (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-orange">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow-orange)">
          {/* Stylized smoke waves */}
          <path d="M30 70 Q35 60 40 65 T50 60 T60 65 T70 60" fill="none" stroke="#00C853" strokeWidth="2" opacity="0.8"/>
          <path d="M35 55 Q40 45 45 50 T55 45 T65 50" fill="none" stroke="#00C853" strokeWidth="1.5" opacity="0.6"/>
          <path d="M40 40 Q45 30 50 35 T60 30" fill="none" stroke="#00C853" strokeWidth="1.5" opacity="0.4"/>
          {/* Leaf shape */}
          <path d="M45 80 Q50 70 55 80 Q52 75 50 70 Q48 75 45 80" fill="none" stroke="#00C853" strokeWidth="2"/>
        </g>
      </svg>
    ),
    popper: (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-yellow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow-yellow)">
          {/* Small bottle */}
          <rect x="40" y="25" width="8" height="6" rx="1" fill="none" stroke="#3AC8FF" strokeWidth="2"/>
          <rect x="38" y="31" width="12" height="25" rx="2" fill="none" stroke="#3AC8FF" strokeWidth="2"/>
          <line x1="38" y1="40" x2="50" y2="40" stroke="#3AC8FF" strokeWidth="1" opacity="0.5"/>
          <line x1="38" y1="48" x2="50" y2="48" stroke="#3AC8FF" strokeWidth="1" opacity="0.5"/>
          {/* Vapor lines */}
          <path d="M44 20 L44 10" stroke="#3AC8FF" strokeWidth="1.5" opacity="0.6" strokeDasharray="2,2"/>
          <path d="M48 22 L50 12" stroke="#3AC8FF" strokeWidth="1.5" opacity="0.4" strokeDasharray="2,2"/>
          <path d="M40 22 L38 12" stroke="#3AC8FF" strokeWidth="1.5" opacity="0.4" strokeDasharray="2,2"/>
        </g>
      </svg>
    ),
  };

  return icons[type] || null;
}

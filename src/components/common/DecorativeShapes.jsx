import React from 'react';

export function FloatingDot({ color = 'bg-pink-500', size = 'w-3 h-3', className = '' }) {
  return <div className={`rounded-full ${color} ${size} absolute opacity-70 pointer-events-none ${className}`} />;
}

export function CrossIcon({ color = 'text-purple-400', size = 'w-4 h-4', className = '' }) {
  return (
    <svg className={`absolute pointer-events-none ${color} ${size} ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

export function CurvedLineDotted({ className = '' }) {
  return (
    <svg className={`w-full max-w-2xl mx-auto h-16 pointer-events-none ${className}`} viewBox="0 0 600 60" fill="none">
      <path d="M10,20 C150,55 450,55 590,20" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="6 6" />
      <circle cx="10" cy="20" r="4" fill="#C026D3" />
      <circle cx="300" cy="46" r="5" fill="#EC4899" />
      <circle cx="590" cy="20" r="4" fill="#7C3AED" />
    </svg>
  );
}

export function GlowOrb({ color = 'from-purple-200/40 to-pink-200/30', size = 'w-72 h-72', className = '' }) {
  return (
    <div className={`absolute rounded-full bg-gradient-to-tr ${color} blur-3xl pointer-events-none -z-10 ${size} ${className}`} />
  );
}

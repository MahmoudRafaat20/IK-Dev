import React from 'react';

export default function SectionHeader({
  badge,
  title,
  highlightWord,
  subtitle,
  centered = true,
  className = '',
  light = false,
}) {
  return (
    <div className={`${centered ? 'text-center mx-auto' : ''} max-w-3xl mb-12 lg:mb-16 ${className}`}>
      {/* Top pink/purple dash */}
      <div className={`w-12 h-1.5 bg-gradient-to-r from-fuchsia-500 via-pink-500 to-purple-600 rounded-full mb-4 ${centered ? 'mx-auto' : ''}`} />
      
      {badge && (
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-pink-600 mb-2">
          {badge}
        </span>
      )}

      <h2 className={`text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight leading-[1.2] ${
        light ? 'text-white' : 'text-slate-900'
      }`}>
        {title}{' '}
        {highlightWord && (
          <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-fuchsia-600 bg-clip-text text-transparent">
            {highlightWord}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${
          light ? 'text-slate-300' : 'text-slate-600'
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

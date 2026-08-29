import React, { useState } from 'react';
import SectionHeader from './common/SectionHeader';
import { techStackData } from '../data/contentData';
import { FloatingDot, CrossIcon } from './common/DecorativeShapes';

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('Backend');

  const currentTechs = techStackData.technologies[activeCategory] || [];

  return (
    <section className="py-20 lg:py-28 bg-[#FAFAFC] relative overflow-hidden">
      <FloatingDot color="bg-purple-600" size="w-3.5 h-3.5" className="top-12 left-[10%] animate-float-slow" />
      <CrossIcon color="text-fuchsia-400" size="w-5 h-5" className="bottom-10 right-[12%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          title="Our Modern"
          highlightWord="Tech Stack"
          subtitle="We leverage state-of-the-art frameworks, languages, and cloud native tools to build fast, resilient digital products."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {techStackData.categories.map((category) => {
            const isActive = category === activeCategory;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 focus:outline-none ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md shadow-purple-500/25 scale-105'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
          {currentTechs.map((tech) => (
            <div
              key={tech.name}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 text-center flex flex-col items-center justify-center space-y-3 group hover:-translate-y-1.5"
            >
              {/* Tech Icon Container with Initial/Color */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-extrabold text-lg shadow-sm group-hover:scale-110 transition-transform"
                style={{ backgroundColor: tech.color }}
              >
                {tech.name.substring(0, 2).toUpperCase()}
              </div>

              {/* Tech Name */}
              <div className="font-bold text-slate-900 text-sm group-hover:text-purple-600 transition-colors">
                {tech.name}
              </div>

              {/* Version/Role Chip */}
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                {tech.badge}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import SectionHeader from './common/SectionHeader';
import { wayOfWorkingData } from '../data/contentData';
import { FloatingDot, CrossIcon } from './common/DecorativeShapes';

export default function WayOfWorking() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAFAFC] relative overflow-hidden">
      <FloatingDot color="bg-purple-600" size="w-3 h-3" className="top-12 left-[10%] animate-float-slow" />
      <CrossIcon color="text-fuchsia-400" size="w-5 h-5" className="top-1/2 right-[8%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          title="Way of Building"
          highlightWord="Great Products"
          subtitle="Our engineering philosophy centers around true partnership, extreme technical rigor, and transparent agile delivery."
        />

        {/* 3 Alternating Feature Blocks */}
        <div className="space-y-20 lg:space-y-28">
          {wayOfWorkingData.map((block, index) => {
            const isImageRight = block.imagePosition === 'right';

            return (
              <div
                key={block.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                {/* Text Content */}
                <div className={`lg:col-span-6 space-y-6 ${
                  isImageRight ? 'order-1 lg:order-1' : 'order-1 lg:order-2'
                }`}>
                  
                  {/* Category Pill */}
                  <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-fuchsia-600 bg-fuchsia-50 px-3 py-1 rounded-full border border-fuchsia-100">
                    {block.tag}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    {block.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                    {block.description}
                  </p>

                  {/* Quote Callout in Pink Font */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-pink-50/80 to-purple-50/80 border-l-4 border-fuchsia-500">
                    <p className="text-sm sm:text-base font-semibold italic text-fuchsia-800 leading-relaxed">
                      {block.quote}
                    </p>
                    
                    {/* Author with Avatar */}
                    <div className="mt-4 flex items-center gap-3">
                      <img
                        src={block.avatar}
                        alt={block.author}
                        className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-2xs"
                      />
                      <div>
                        <div className="text-sm font-bold text-slate-900">{block.author}</div>
                        <div className="text-xs font-semibold text-purple-600">{block.role}</div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Photo with Rounded Corners and Soft Shadow */}
                <div className={`lg:col-span-6 relative ${
                  isImageRight ? 'order-2 lg:order-2' : 'order-2 lg:order-1'
                }`}>
                  
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                    <img
                      src={block.image}
                      alt={block.title}
                      className="w-full h-80 sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
                  </div>

                  {/* Decorative corner accent */}
                  <div className={`absolute -bottom-4 -z-10 w-24 h-24 bg-gradient-to-tr from-purple-200 to-pink-200 rounded-3xl blur-lg ${
                    isImageRight ? '-right-4' : '-left-4'
                  }`} />

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

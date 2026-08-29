import React, { useState } from 'react';
import { Star, Quote } from 'lucide-react';
import SectionHeader from './common/SectionHeader';
import { testimonialsData } from '../data/contentData';
import { CurvedLineDotted, FloatingDot } from './common/DecorativeShapes';

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(1); // Imran Khan active by default

  const current = testimonialsData[activeTestimonial];

  return (
    <section className="py-20 lg:py-28 bg-[#FAFAFC] relative overflow-hidden">
      <FloatingDot color="bg-fuchsia-500" size="w-3.5 h-3.5" className="top-12 left-[12%] animate-float-slow" />
      <FloatingDot color="bg-purple-600" size="w-4 h-4" className="bottom-10 right-[15%] animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          title="Why customers love"
          highlightWord="working with us"
          subtitle="Hear directly from founders, CTOs, and engineering leaders who have built and scaled with our squads."
        />

        {/* Featured Testimonial Quote Bubble */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-card border border-slate-100 text-center relative mb-12">
          
          {/* Quote Icon */}
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 text-white flex items-center justify-center mx-auto mb-6 shadow-md shadow-purple-500/20">
            <Quote className="w-6 h-6 fill-white" />
          </div>

          {/* Star Rating */}
          <div className="flex justify-center gap-1.5 mb-6">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
            ))}
          </div>

          {/* Quote Text */}
          <p className="text-lg sm:text-xl text-slate-700 italic leading-relaxed mb-6 font-medium">
            "{current.feedback}"
          </p>

          {/* Author info */}
          <div className="font-extrabold text-slate-900 text-lg">
            {current.name}
          </div>
          <div className="text-sm font-semibold text-purple-600">
            {current.role}
          </div>
        </div>

        {/* 5 Avatars Row with curved dotted connector */}
        <div className="relative max-w-2xl mx-auto pt-6">
          
          {/* Curved Dotted Line SVG */}
          <div className="absolute top-12 left-0 right-0 -z-0 hidden sm:block">
            <CurvedLineDotted />
          </div>

          {/* Avatar buttons */}
          <div className="flex justify-between items-center relative z-10">
            {testimonialsData.map((item, index) => {
              const isActive = index === activeTestimonial;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTestimonial(index)}
                  className="group flex flex-col items-center focus:outline-none transition-all duration-300"
                >
                  <div className={`rounded-full p-1 transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-tr from-purple-600 to-pink-500 shadow-lg shadow-purple-500/30 scale-125'
                      : 'bg-transparent hover:scale-110 opacity-70 hover:opacity-100'
                  }`}>
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-white"
                    />
                  </div>
                  
                  {/* Name label */}
                  <span className={`text-xs font-bold mt-3 text-center transition-colors max-w-[80px] truncate ${
                    isActive ? 'text-purple-900 font-extrabold' : 'text-slate-500 group-hover:text-slate-800'
                  }`}>
                    {item.name.split(' ')[0]}
                  </span>
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-[9px] text-amber-400">★</span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { Code2, Smartphone, ShieldCheck, Cloud, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import SectionHeader from './common/SectionHeader';
import { servicesData } from '../data/contentData';
import { FloatingDot } from './common/DecorativeShapes';

const iconMap = {
  Code2: Code2,
  Smartphone: Smartphone,
  ShieldCheck: ShieldCheck,
  Cloud: Cloud,
};

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(1); // Mobile App Development active by default

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? servicesData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === servicesData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <FloatingDot color="bg-purple-600" size="w-3 h-3" className="top-12 right-12 animate-float-slow" />
      <FloatingDot color="bg-pink-500" size="w-4 h-4" className="bottom-12 left-10 animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          title="Services we"
          highlightWord="offer"
          subtitle="We offer end-to-end custom engineering solutions tailored to accelerate your business velocity."
        />

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch pt-4">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Code2;
            const isFeatured = index === activeIndex;

            return (
              <div
                key={service.id}
                onClick={() => setActiveIndex(index)}
                className={`relative cursor-pointer transition-all duration-300 rounded-3xl p-7 flex flex-col justify-between ${
                  isFeatured
                    ? 'bg-white border-2 border-fuchsia-500 shadow-active-card -translate-y-2'
                    : 'bg-white border border-slate-100 hover:border-purple-200 shadow-card hover:shadow-card-hover'
                }`}
              >
                {/* Active Indicator Top Pill */}
                {isFeatured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                    Most Popular
                  </div>
                )}

                <div>
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                    isFeatured
                      ? 'bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-md shadow-pink-500/20'
                      : service.iconBg
                  }`}>
                    <IconComponent className="w-7 h-7" />
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-bold mb-3 ${
                    isFeatured ? 'text-purple-900' : 'text-slate-900'
                  }`}>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-slate-500 leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Bottom CTA Link */}
                <div className="mt-8 pt-4 border-t border-slate-50 flex items-center justify-between">
                  <span className={`text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    isFeatured ? 'text-fuchsia-600' : 'text-slate-400 group-hover:text-purple-600'
                  }`}>
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <div className={`w-2 h-2 rounded-full ${isFeatured ? 'bg-fuchsia-500' : 'bg-slate-200'}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Indicator & Controls */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 flex items-center justify-center shadow-xs transition-colors"
            aria-label="Previous service"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex gap-2">
            {servicesData.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex ? 'w-8 bg-gradient-to-r from-purple-600 to-pink-600' : 'w-2 bg-slate-200'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center shadow-md shadow-purple-500/20 hover:scale-105 transition-all"
            aria-label="Next service"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}

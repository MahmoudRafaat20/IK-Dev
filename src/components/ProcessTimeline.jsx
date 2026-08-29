import React from 'react';
import SectionHeader from './common/SectionHeader';
import { processSteps } from '../data/contentData';
import { FloatingDot } from './common/DecorativeShapes';

export default function ProcessTimeline() {
  const topSteps = processSteps.filter(s => s.position === 'top');
  const bottomSteps = processSteps.filter(s => s.position === 'bottom');

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <FloatingDot color="bg-fuchsia-500" size="w-3.5 h-3.5" className="top-10 left-[8%] animate-float-slow" />
      <FloatingDot color="bg-blue-500" size="w-4 h-4" className="bottom-10 right-[10%] animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          title="How development through"
          highlightWord="our team works"
          subtitle="From initial discovery to zero-downtime deployment, our battle-tested pipeline guarantees predictability and speed."
        />

        {/* Timeline Visualization for Desktop */}
        <div className="hidden lg:block relative py-12">
          
          {/* Top Row of Step Cards (01, 03, 05) */}
          <div className="grid grid-cols-6 gap-6 mb-12">
            {processSteps.map((step, idx) => (
              <div key={step.step} className="col-span-2">
                {step.position === 'top' ? (
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 relative group hover:-translate-y-1">
                    <div className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                      #{step.step}
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-purple-600 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Bottom connector pointer */}
                    <div className="absolute -bottom-3 left-8 w-6 h-6 bg-white border-r border-b border-slate-100 transform rotate-45" />
                  </div>
                ) : (
                  <div className="h-40" /> // Spacer for bottom steps
                )}
              </div>
            ))}
          </div>

          {/* Continuous Gradient Timeline Bar */}
          <div className="relative my-4">
            <div className="h-1.5 w-full bg-gradient-to-r from-purple-600 via-pink-500 to-amber-500 rounded-full" />
            
            {/* Step Marker Nodes */}
            <div className="absolute inset-0 flex justify-between items-center -top-2">
              {processSteps.map((step) => (
                <div
                  key={step.step}
                  className="w-6 h-6 rounded-full bg-white border-4 border-fuchsia-500 shadow-md flex items-center justify-center -translate-y-0.5"
                />
              ))}
            </div>
          </div>

          {/* Bottom Row of Step Cards (02, 04, 06) */}
          <div className="grid grid-cols-6 gap-6 mt-12">
            {processSteps.map((step, idx) => (
              <div key={step.step} className="col-span-2">
                {step.position === 'bottom' ? (
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 relative group hover:translate-y-1">
                    {/* Top connector pointer */}
                    <div className="absolute -top-3 left-8 w-6 h-6 bg-white border-l border-t border-slate-100 transform rotate-45" />
                    
                    <div className="text-2xl font-black bg-gradient-to-r from-pink-600 to-amber-500 bg-clip-text text-transparent mb-2">
                      #{step.step}
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-pink-600 transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ) : (
                  <div className="h-40" /> // Spacer for top steps
                )}
              </div>
            ))}
          </div>

        </div>

        {/* Mobile / Tablet Responsive Stack */}
        <div className="lg:hidden space-y-6">
          {processSteps.map((step) => (
            <div
              key={step.step}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-card flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 text-white font-extrabold flex items-center justify-center shrink-0 text-base shadow-md shadow-pink-500/20">
                {step.step}
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-slate-900">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { FloatingDot, GlowOrb } from './common/DecorativeShapes';

export default function FinalCTA() {
  return (
    <section id="hire" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <GlowOrb color="from-amber-200/30 via-pink-200/20 to-transparent" size="w-96 h-96" className="top-10 left-1/4" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Large Rounded Container Matching Screenshot */}
        <div className="relative rounded-3xl sm:rounded-[40px] bg-gradient-to-r from-blue-50 via-purple-50/80 to-pink-50 p-8 sm:p-14 lg:p-20 border border-purple-100 shadow-xl overflow-hidden">
          
          {/* Decorative floating shapes */}
          <FloatingDot color="bg-amber-400" size="w-4 h-4" className="top-8 right-12 animate-float-slow" />
          <FloatingDot color="bg-fuchsia-500" size="w-3 h-3" className="bottom-8 left-16 animate-float-reverse" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 text-center lg:text-left">
            
            {/* Headline and Copy */}
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Hire the best developers and{' '}
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 bg-clip-text text-transparent">
                  designers around!
                </span>
              </h2>
              <p className="text-base sm:text-lg text-slate-600 font-normal">
                Tell us about your product goals. We'll assemble a dedicated engineering squad tailored to your exact tech requirements in under 48 hours.
              </p>
            </div>

            {/* Vibrant Orange CTA Button with Sparkle Accents */}
            <div className="relative group shrink-0">
              
              {/* Sparkle Sunburst Lines */}
              <div className="absolute -top-6 -right-6 text-amber-500 animate-pulse hidden sm:block">
                <Sparkles className="w-8 h-8" />
              </div>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl text-lg font-extrabold text-white bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 shadow-cta hover:shadow-2xl hover:scale-105 transition-all"
              >
                <span>Hire Top Developers</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

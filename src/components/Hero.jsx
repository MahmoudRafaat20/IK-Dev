import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { FloatingDot, CrossIcon, GlowOrb } from './common/DecorativeShapes';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-hero-gradient">
      {/* Decorative floating background elements */}
      <FloatingDot color="bg-pink-500" size="w-3.5 h-3.5" className="top-24 left-[10%] animate-float-slow" />
      <FloatingDot color="bg-purple-600" size="w-4 h-4" className="top-40 right-[15%] animate-float-reverse" />
      <FloatingDot color="bg-amber-400" size="w-2.5 h-2.5" className="bottom-20 left-[18%] animate-float-slow" />
      <CrossIcon color="text-fuchsia-400" size="w-5 h-5" className="top-1/3 left-[5%] opacity-60" />
      <CrossIcon color="text-indigo-400" size="w-6 h-6" className="top-2/3 right-[8%] opacity-50" />
      <GlowOrb color="from-purple-300/30 via-pink-200/20 to-transparent" size="w-96 h-96" className="top-10 right-10" />
      <GlowOrb color="from-blue-200/20 to-transparent" size="w-80 h-80" className="bottom-10 left-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Call to Action */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Pink Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-xs sm:text-sm font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
              Great Software is
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              built by great{' '}
              <span className="bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent">
                teams
              </span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              We help build and manage a team of world-class developers to bring your vision to life. From custom web portals to high-performance mobile applications and cloud scalability.
            </p>

            {/* Primary Action Button & Social Proof */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all group"
              >
                <span>Let's Talk</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 px-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Zero Risk • Agile Cadence • 24/7 SLA</span>
              </div>
            </div>

            {/* Metric counters */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">120+</div>
                <div className="text-xs text-slate-500 font-medium">Projects Shipped</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-purple-600">99.4%</div>
                <div className="text-xs text-slate-500 font-medium">Client Retention</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">50+</div>
                <div className="text-xs text-slate-500 font-medium">Tech Experts</div>
              </div>
            </div>
          </div>

          {/* Right Column: High-fidelity Vector Team & UI Illustration */}
          <div className="lg:col-span-6 relative flex justify-center">
            
            {/* Background Decorative Rings & Gradient Blob */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-100/50 via-pink-100/40 to-blue-100/50 rounded-3xl -rotate-2 transform scale-95 -z-10" />
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-pink-200/40 rounded-full blur-xl -z-10" />

            {/* Rich Vector Graphic Container */}
            <div className="relative w-full max-w-lg bg-white/90 backdrop-blur-xs p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-2xl space-y-6">
              
              {/* Top Dashboard Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                </div>
                <div className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-full flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                  Sprint in Progress
                </div>
              </div>

              {/* Central Collaboration Scene Visual */}
              <div className="grid grid-cols-12 gap-3 items-center">
                
                {/* Kanban Column 1 */}
                <div className="col-span-4 bg-slate-50 p-2.5 rounded-xl space-y-2 border border-slate-100">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex justify-between items-center">
                    <span>In Review</span>
                    <span className="w-4 h-4 bg-purple-200 text-purple-800 rounded-full flex items-center justify-center text-[9px]">3</span>
                  </div>
                  <div className="bg-white p-2 rounded-lg shadow-2xs border border-slate-100 text-[10px] space-y-1">
                    <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 font-bold rounded text-[8px]">Auth API</span>
                    <div className="font-semibold text-slate-800">OAuth 2.0 Flow</div>
                  </div>
                  <div className="bg-white p-2 rounded-lg shadow-2xs border border-slate-100 text-[10px] space-y-1">
                    <span className="px-1.5 py-0.5 bg-pink-50 text-pink-600 font-bold rounded text-[8px]">UI Design</span>
                    <div className="font-semibold text-slate-800">Dashboard Theme</div>
                  </div>
                </div>

                {/* Team Avatar & Activity Center */}
                <div className="col-span-8 bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 text-white p-4 rounded-2xl shadow-lg relative overflow-hidden space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-purple-200">Engineering Squad</div>
                    <div className="flex -space-x-1.5">
                      <img className="w-6 h-6 rounded-full border border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50" alt="team" />
                      <img className="w-6 h-6 rounded-full border border-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50" alt="team" />
                      <img className="w-6 h-6 rounded-full border border-white" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=50" alt="team" />
                    </div>
                  </div>

                  {/* Code / Performance Graph */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-300">
                      <span>Velocity</span>
                      <span className="text-emerald-400 font-bold">98.8% Coverage</span>
                    </div>
                    <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-emerald-400 h-full w-4/5 rounded-full" />
                    </div>
                  </div>

                  {/* Telemetry pill */}
                  <div className="flex items-center justify-between text-[9px] bg-white/10 p-2 rounded-lg backdrop-blur-xs">
                    <span className="text-purple-200">🚀 Build #842</span>
                    <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-bold">SUCCESS</span>
                  </div>
                </div>
              </div>

              {/* Floating interactive notification badge */}
              <div className="flex items-center gap-3 bg-gradient-to-r from-pink-50 to-purple-50 p-3 rounded-2xl border border-pink-100">
                <div className="w-10 h-10 bg-gradient-to-tr from-fuchsia-600 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-pink-500/20">
                  ⚡
                </div>
                <div className="flex-1">
                  <div className="text-xs font-bold text-slate-900">Sprint On Track</div>
                  <div className="text-[11px] text-slate-500">Dedicated Full-Stack Team Active</div>
                </div>
              </div>

            </div>

            {/* Floating Decorative Badges */}
            <div className="absolute -bottom-5 -left-5 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 animate-float-slow">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm">
                ✓
              </div>
              <div>
                <div className="text-xs font-bold text-slate-800">100% On-Time</div>
                <div className="text-[10px] text-slate-400">Milestone Delivery</div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-2 animate-float-reverse">
              <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                ★
              </div>
              <div className="text-xs font-bold text-slate-800">Top Rated 5.0</div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

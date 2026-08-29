import React from 'react';
import { ArrowRight, CheckCircle, Award } from 'lucide-react';
import { FloatingDot, CrossIcon } from './common/DecorativeShapes';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAFAFC] relative overflow-hidden">
      <FloatingDot color="bg-fuchsia-500" size="w-3.5 h-3.5" className="top-10 left-[8%] animate-float-slow" />
      <CrossIcon color="text-purple-400" size="w-5 h-5" className="bottom-16 right-[10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading, Copy & Action */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Magenta Dash */}
            <div className="w-12 h-1.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full" />
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.2]">
              Leading companies trust us to{' '}
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-fuchsia-600 bg-clip-text text-transparent">
                develop software
              </span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We provide dedicated agile engineering teams that integrate directly into your workflow. Whether you're building a groundbreaking fintech platform, modernizing legacy enterprise systems, or scaling your mobile app to millions of users, we deliver high-velocity, clean, scalable software.
            </p>

            {/* Checklist */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-purple-600" />
                </div>
                <span className="text-sm font-bold text-slate-800">Top 1% vetted full-stack engineers and tech leads</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-pink-600" />
                </div>
                <span className="text-sm font-bold text-slate-800">Direct communication via Slack, daily async standups</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-bold text-slate-800">Strict IP protection & enterprise-grade SOC2 compliance</span>
              </div>
            </div>

            {/* See more link */}
            <div className="pt-4">
              <a
                href="#case-studies"
                className="inline-flex items-center gap-2 text-base font-bold text-purple-600 hover:text-pink-600 transition-colors group"
              >
                <span>See more about us</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Large Rounded Team Image with Floating Accents */}
          <div className="lg:col-span-6 relative">
            
            {/* Decorative background border frame */}
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-purple-200/50 via-pink-200/40 to-blue-200/50 -rotate-1 transform -z-10" />

            {/* Main Rounded Image */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=80"
                alt="Engineering team collaboration"
                className="w-full h-80 sm:h-96 object-cover hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="text-xs font-bold tracking-wider uppercase text-pink-300">Collaboration & Innovation</div>
                <div className="text-sm sm:text-base font-bold">Assembling high-performance squads globally</div>
              </div>
            </div>

            {/* Floating Purple Badge */}
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-tr from-purple-700 to-fuchsia-600 text-white p-4 sm:p-5 rounded-2xl shadow-xl flex items-center gap-3">
              <Award className="w-8 h-8 text-yellow-300" />
              <div>
                <div className="text-lg sm:text-xl font-extrabold leading-none">10+ Years</div>
                <div className="text-xs text-purple-100 font-medium">Excellence in Tech</div>
              </div>
            </div>

            {/* Floating Top Right Tag */}
            <div className="absolute -top-4 -right-4 bg-white py-2 px-4 rounded-xl shadow-lg border border-slate-100 flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-slate-800">50+ Active Squads</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

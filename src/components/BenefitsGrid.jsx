import React from 'react';
import { Users, Code, GitBranch, Zap, Shield, Headphones } from 'lucide-react';
import SectionHeader from './common/SectionHeader';
import { benefitsData } from '../data/contentData';
import { FloatingDot } from './common/DecorativeShapes';

const iconMap = {
  Users: Users,
  Code: Code,
  GitBranch: GitBranch,
  Zap: Zap,
  Shield: Shield,
  Headphones: Headphones,
};

export default function BenefitsGrid() {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <FloatingDot color="bg-pink-500" size="w-3.5 h-3.5" className="top-10 right-[12%] animate-float-slow" />
      <FloatingDot color="bg-purple-600" size="w-4 h-4" className="bottom-12 left-[8%] animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          title="Specialized in developing your"
          highlightWord="MVP & scale"
          subtitle="We combine engineering excellence with battle-tested workflows to eliminate risks and deliver high-impact software."
        />

        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {benefitsData.map((benefit) => {
            const IconComponent = iconMap[benefit.icon] || Code;

            return (
              <div
                key={benefit.id}
                className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex items-start gap-5 group hover:-translate-y-1"
              >
                {/* Colored Icon Container */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${benefit.iconColor}`}>
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Text */}
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                    {benefit.title}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-normal">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

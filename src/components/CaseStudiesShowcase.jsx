import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import SectionHeader from './common/SectionHeader';
import PhoneMockupSet from './common/PhoneMockup';
import { showcaseData } from '../data/contentData';
import { FloatingDot } from './common/DecorativeShapes';

export default function CaseStudiesShowcase() {
  return (
    <section id="case-studies" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <FloatingDot color="bg-blue-500" size="w-3.5 h-3.5" className="top-16 left-[6%] animate-float-slow" />
      <FloatingDot color="bg-pink-500" size="w-4 h-4" className="top-1/2 right-[5%] animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          title="Our Recent"
          highlightWord="Case Studies"
          subtitle="Explore some of our recent flagship engineering partnerships spanning web platforms and mobile ecosystems."
        />

        {/* 3 Large Showcase Cards */}
        <div className="space-y-12 lg:space-y-16">
          {showcaseData.map((item, index) => (
            <div
              key={item.id}
              className={`${item.bgColor} rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-14 border border-slate-100 shadow-sm transition-all duration-300 hover:shadow-xl`}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Left: 3 Mobile Device Mockups */}
                <div className="lg:col-span-6 flex justify-center order-2 lg:order-1">
                  <PhoneMockupSet type={item.previewType} />
                </div>

                {/* Right: Project Details & Information */}
                <div className="lg:col-span-6 space-y-6 order-1 lg:order-2 text-center lg:text-left">
                  
                  {/* Category Pill */}
                  <span className={`inline-block text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-white shadow-2xs ${item.textColor}`}>
                    {item.badgeText}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                    {item.description}
                  </p>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    {item.techs.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-semibold px-3 py-1 bg-white rounded-lg text-slate-700 border border-slate-200/60 shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* CTA Link */}
                  <div className="pt-2">
                    <a
                      href="#contact"
                      className={`inline-flex items-center gap-2 font-bold text-base ${item.textColor} hover:opacity-80 transition-opacity group`}
                    >
                      <span>Read case study</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Read More Case Studies Bottom Link */}
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-colors group"
          >
            <span>Read more case studies</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
}

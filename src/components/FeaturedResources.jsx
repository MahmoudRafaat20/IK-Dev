import React from 'react';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import SectionHeader from './common/SectionHeader';
import { resourcesData } from '../data/contentData';
import { FloatingDot } from './common/DecorativeShapes';

export default function FeaturedResources() {
  return (
    <section id="blog" className="py-20 lg:py-28 bg-[#FAFAFC] relative overflow-hidden">
      <FloatingDot color="bg-pink-500" size="w-3.5 h-3.5" className="top-12 right-[8%] animate-float-slow" />
      <FloatingDot color="bg-purple-600" size="w-4 h-4" className="bottom-12 left-[10%] animate-float-reverse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          title="Featured"
          highlightWord="Resources"
          subtitle="Insights, engineering breakthroughs, and architectural best practices written by our senior tech leads."
        />

        {/* 5-Column Responsive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {resourcesData.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                {/* Thumbnail Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-purple-700 shadow-2xs">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Article Body */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-purple-600 transition-colors line-clamp-2 leading-snug">
                    {article.title}
                  </h4>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {article.description}
                  </p>
                </div>
              </div>

              {/* Read More link */}
              <div className="px-5 pb-5 pt-2 border-t border-slate-50">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-bold text-fuchsia-600 hover:text-purple-700 transition-colors group-hover:underline"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

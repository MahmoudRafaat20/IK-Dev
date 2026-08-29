import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { clientLogos } from '../data/contentData';

export default function ClientLogos() {
  return (
    <section className="py-16 bg-white border-y border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Title & Arrow Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4 text-center sm:text-left">
          <div>
            <div className="w-10 h-1 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full mb-2 mx-auto sm:mx-0" />
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Meet the People{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                We are Working With
              </span>
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors"
              aria-label="Previous partners"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center shadow-xs transition-transform hover:scale-105"
              aria-label="Next partners"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Logos Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 sm:gap-8 items-center justify-items-center">
          {clientLogos.map((client) => (
            <div
              key={client.name}
              className="group p-3 rounded-xl hover:bg-slate-50 transition-all duration-300 flex items-center justify-center w-full"
            >
              <div className="text-center">
                <span className="text-base sm:text-lg font-black tracking-tighter text-slate-400 group-hover:text-slate-900 transition-colors uppercase">
                  {client.name}
                </span>
                <div className="w-0 group-hover:w-full h-0.5 bg-purple-600 transition-all duration-300 mx-auto mt-0.5" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

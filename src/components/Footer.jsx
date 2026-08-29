import React from 'react';
import { Mail, Phone, MapPin, Github, Twitter, Linkedin, Dribbble, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-white border-t border-slate-200/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-12 border-b border-slate-100">
          
          {/* Column 1: Brand & About (Spans 2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-700 via-fuchsia-600 to-pink-500 flex items-center justify-center text-white font-extrabold text-base shadow-sm">
                IK
              </div>
              <span className="font-extrabold text-xl text-slate-900 tracking-tight">
                IK <span className="text-purple-600">DEVS</span>
              </span>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
              IK Developers is an elite software agency and tech consultancy. We build scalable web platforms, high-performance mobile apps, and dedicated agile squads for venture-backed startups and global enterprises.
            </p>

            {/* Certified Badges */}
            <div className="flex items-center gap-3 pt-2 text-xs font-semibold text-slate-400">
              <span className="px-2.5 py-1 bg-slate-100 rounded-md">ISO 27001 Certified</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-md">AWS Partner</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-md">SOC 2 Type II</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Company
            </h5>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#about" className="hover:text-purple-600 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-purple-600 transition-colors">Services</a></li>
              <li><a href="#case-studies" className="hover:text-purple-600 transition-colors">Case Studies</a></li>
              <li><a href="#blog" className="hover:text-purple-600 transition-colors">Blog & News</a></li>
              <li><a href="#how-it-works" className="hover:text-purple-600 transition-colors">How it Works</a></li>
              <li><a href="#hire" className="hover:text-purple-600 transition-colors">Careers & Hire</a></li>
            </ul>
          </div>

          {/* Column 3: Services Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Services
            </h5>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#services" className="hover:text-purple-600 transition-colors">Web Development</a></li>
              <li><a href="#services" className="hover:text-purple-600 transition-colors">Mobile App Development</a></li>
              <li><a href="#services" className="hover:text-purple-600 transition-colors">Software QA & Testing</a></li>
              <li><a href="#services" className="hover:text-purple-600 transition-colors">Cloud & DevOps</a></li>
              <li><a href="#services" className="hover:text-purple-600 transition-colors">UI/UX Design Systems</a></li>
              <li><a href="#services" className="hover:text-purple-600 transition-colors">Dedicated Squads</a></li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Contact Us
            </h5>
            <div className="space-y-2.5 text-sm text-slate-500">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <span>548 Market St, Suite 48291, San Francisco, CA</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-600 shrink-0" />
                <a href="mailto:hello@ikdevelopers.com" className="hover:text-purple-600 transition-colors">
                  hello@ikdevelopers.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-purple-600 shrink-0" />
                <span>+1 (555) 382-9014</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-3">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-600 flex items-center justify-center transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-600 flex items-center justify-center transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-600 flex items-center justify-center transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-600 flex items-center justify-center transition-colors" aria-label="Dribbble">
                <Dribbble className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <div>
            © 2026 IK Developers. All rights reserved. Built with precision and care.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Security</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

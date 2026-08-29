import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AboutSection from './components/AboutSection';
import ClientLogos from './components/ClientLogos';
import Testimonials from './components/Testimonials';
import CaseStudiesShowcase from './components/CaseStudiesShowcase';
import WayOfWorking from './components/WayOfWorking';
import BenefitsGrid from './components/BenefitsGrid';
import TechStack from './components/TechStack';
import ProcessTimeline from './components/ProcessTimeline';
import FeaturedResources from './components/FeaturedResources';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAFAFC] text-slate-800 font-sans selection:bg-purple-600 selection:text-white">
      {/* 1. Header / Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Services Section */}
      <Services />

      {/* 4. About / Leadership Section */}
      <AboutSection />

      {/* 5. Clients / Partners Section */}
      <ClientLogos />

      {/* 6. Testimonials / Community Section */}
      <Testimonials />

      {/* 7. Website & App Design Showcase (3 Pastel Cards) */}
      <CaseStudiesShowcase />

      {/* 8. Case Studies / Way of Working (3 Alternating Blocks) */}
      <WayOfWorking />

      {/* 9. Benefits / Why Choose Us Grid */}
      <BenefitsGrid />

      {/* 10. Tech Stack Section */}
      <TechStack />

      {/* 11. Development Process Section */}
      <ProcessTimeline />

      {/* 12. Featured Resources / Blog Section */}
      <FeaturedResources />

      {/* 13. Final Standout CTA Section */}
      <FinalCTA />

      {/* 14. Footer */}
      <Footer />
    </div>
  );
}

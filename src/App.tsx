import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // Budget pre-filling states (Shared between Services/Pricing and Contact)
  const [selectedBudget, setSelectedBudget] = useState('');
  const [selectedProjectType, setSelectedProjectType] = useState('');

  const handleSelectBudget = (budget: string, projectType: string) => {
    setSelectedBudget(budget);
    setSelectedProjectType(projectType);
  };

  const handleResetPreFill = () => {
    setSelectedBudget('');
    setSelectedProjectType('');
  };

  const handleNavigateToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateToPortfolio = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="root-container" className="min-h-screen bg-[#070707] text-white selection:bg-brand-orange selection:text-white">
      {/* Sticky Premium Navigation Bar */}
      <Navbar onOpenBookCall={handleNavigateToContact} />

      {/* Cinematic Hero Header */}
      <Hero 
        onGetStarted={handleNavigateToContact}
        onViewPortfolio={handleNavigateToPortfolio}
      />

      {/* Client Logos Banner Marquee */}
      <ClientLogos />

      {/* About Section */}
      <About />

      {/* Interactive Video Showcase & RAW vs EDITED Visual Split-screen Slider */}
      <Portfolio />

      {/* Procedural Process Timeline Pipeline */}
      <Process />

      {/* Auto-sliding Testimonials Quote Carousel */}
      <Testimonials />

      {/* Software Engine & Specs Workstation details */}
      <Skills />

      {/* Strategic Boarding contact lead form */}
      <Contact 
        selectedBudget={selectedBudget}
        selectedProjectType={selectedProjectType}
        onResetPreFill={handleResetPreFill}
      />

      {/* Sleek Minimalist Footer */}
      <Footer />
    </div>
  );
}

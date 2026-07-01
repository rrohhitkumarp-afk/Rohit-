import React from 'react';
import { ArrowUp, Youtube, Instagram, Twitter, Compass, Globe } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="relative bg-[#050505] border-t border-brand-orange/10 pt-16 pb-8 overflow-hidden">
      {/* Background soft glowing accent */}
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[50%] h-[30%] bg-brand-orange/[0.03] blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/5 text-left">
          
          {/* Logo Column */}
          <div className="md:col-span-5 space-y-4">
            
            {/* Brand Logo */}
            <div 
              onClick={handleBackToTop}
              className="flex items-center gap-2.5 cursor-pointer group w-fit"
            >
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-[#FF6B00]/10 border border-white/20 p-[1px]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  className="w-4.5 h-4.5 text-brand-orange group-hover:rotate-45 transition-transform duration-500"
                  strokeWidth="2.5"
                >
                  <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" />
                  <polygon points="12 6.5 17 9.5 17 14.5 12 17.5 7 14.5 7 9.5" />
                </svg>
              </div>
              <span className="font-sora font-extrabold text-lg tracking-tight text-white select-none">
                Rohit<span className="text-brand-orange">Edits</span>
              </span>
            </div>

            <p className="text-white/50 text-xs leading-relaxed max-w-sm">
              Premium cinematic video post-production tailored to command attention, maximize viewer watch retention, and convert traffic into paying client relationships.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Youtube, url: 'https://youtube.com', label: 'YouTube' },
                { icon: Instagram, url: 'https://instagram.com', label: 'Instagram' },
                { icon: Twitter, url: 'https://twitter.com', label: 'X/Twitter' },
                { icon: Compass, url: 'https://behance.net', label: 'Behance' },
              ].map((soc, idx) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={idx}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={soc.label}
                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#FF6B00] text-white/50 hover:text-black border border-white/10 hover:border-[#FF6B00] flex items-center justify-center transition-all cursor-pointer hover:-translate-y-0.5 backdrop-blur-md"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

          </div>

          {/* Quick links columns */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sora font-extrabold text-xs uppercase tracking-widest text-white">
              Creative Showroom
            </h4>
            
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Featured Portfolio', target: 'projects' },
                { label: 'Workstation Specs', target: 'skills' },
                { label: 'Process Pipeline', target: 'process' },
              ].map((lnk, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleScrollToSection(lnk.target)}
                    className="text-neutral-400 hover:text-brand-orange transition-colors cursor-pointer"
                  >
                    {lnk.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Agency links column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sora font-extrabold text-xs uppercase tracking-widest text-white">
              Partner Lounge
            </h4>
            
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Client Feedback Records', target: 'testimonials' },
                { label: 'Onboard Project brief', target: 'contact' },
              ].map((lnk, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleScrollToSection(lnk.target)}
                    className="text-neutral-400 hover:text-brand-orange transition-colors cursor-pointer"
                  >
                    {lnk.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="p-3.5 rounded bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[10px] text-white/70 leading-normal">
              <span className="text-white font-bold block mb-0.5">🚀 READY FOR TAKEOFF?</span>
              Sync your creative brief and book a 20m strategic consultation.
            </div>
          </div>

        </div>

        {/* Footer Bottom copyright and Back to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 font-mono">
          
          <p>© {currentYear} Rohit Edits. Built with Google Gemini Studio & Vibe Coding. All rights reserved.</p>

          <button
            onClick={handleBackToTop}
            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-[#FF6B00] transition-all flex items-center gap-1.5 cursor-pointer group backdrop-blur-md"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>

      </div>
    </footer>
  );
}

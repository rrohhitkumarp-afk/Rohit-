import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data/portfolioData';
import { ChevronLeft, ChevronRight, Star, Quote, TrendingUp } from 'lucide-react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto scroll testimonials loop
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Background ambient light streaks */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-brand-orange/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange font-mono mb-2">
            // Client Testimonials
          </p>
          <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white">
            What Content Creators Say
          </h2>
          <div className="w-16 h-1 bg-brand-orange mt-4 rounded-full mx-auto"></div>
        </div>

        {/* CAROUSEL CARD BLOCK */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-8">
          
          <div className="relative min-h-[340px] sm:min-h-[280px] bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-10 flex flex-col justify-between shadow-[0_15px_45px_rgba(0,0,0,0.5)] backdrop-blur-xl overflow-hidden">
            
            {/* Background absolute quotation mark */}
            <Quote className="absolute right-6 top-6 w-32 h-32 text-brand-orange/[0.04] select-none pointer-events-none" />

            {/* Testimonial Active content transitions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 text-left"
              >
                {/* Header: Rating & ROI views metric badge */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    {[...Array(current.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {current.viewsGenerated && (
                    <div className="px-3 py-1 rounded bg-[#FF6B00]/10 border border-[#FF6B00]/25 flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-brand-orange" />
                      <span className="font-mono text-[10px] text-brand-orange font-bold uppercase">
                        {current.viewsGenerated}
                      </span>
                    </div>
                  )}
                </div>

                {/* Review quotation body */}
                <p className="text-white/80 text-sm sm:text-lg italic font-medium leading-relaxed">
                  "{current.text}"
                </p>

                {/* Footer details: Client Profile bio */}
                <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border border-white/20 shadow-md"
                  />
                  <div>
                    <h4 className="font-sora font-extrabold text-sm sm:text-base text-white">
                      {current.name}
                    </h4>
                    <p className="text-xs text-white/50">
                      {current.role}, <span className="text-[#FF6B00] font-semibold">{current.company}</span>
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Carousel arrow navigations */}
          <div className="flex items-center justify-end gap-3 mt-6">
            <button
              onClick={handlePrev}
              className="p-3 bg-white/5 hover:bg-[#FF6B00] border border-white/10 hover:border-[#FF6B00] rounded-full text-white/70 hover:text-black transition-all cursor-pointer shadow-[0_4px_15px_rgba(0,0,0,0.2)]"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-white/5 hover:bg-[#FF6B00] border border-white/10 hover:border-[#FF6B00] rounded-full text-white/70 hover:text-black transition-all cursor-pointer shadow-[0_4px_15px_rgba(0,0,0,0.2)]"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Indicator dots navigation */}
          <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 flex gap-1.5 pointer-events-none">
            {TESTIMONIALS.map((_, dotIdx) => (
              <div
                key={dotIdx}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  dotIdx === activeIndex ? 'bg-brand-orange w-4' : 'bg-neutral-800'
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

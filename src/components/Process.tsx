import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { ArrowRight, HelpCircle, CheckCircle2, MessageSquare, ShieldCheck, Cpu, RefreshCw, Send } from 'lucide-react';

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(3); // Default highlighted at active editing

  const getStepIcon = (step: number) => {
    switch (step) {
      case 1: return <MessageSquare className="w-5 h-5" />;
      case 2: return <ShieldCheck className="w-5 h-5" />;
      case 3: return <Cpu className="w-5 h-5 animate-spin-slow" />;
      case 4: return <RefreshCw className="w-5 h-5" />;
      case 5: return <Send className="w-5 h-5 text-brand-orange" />;
      default: return <HelpCircle className="w-5 h-5" />;
    }
  };

  return (
    <section id="process" className="relative py-24 bg-brand-black overflow-hidden">
      {/* Background orange particle light streams */}
      <div className="absolute top-[-20%] left-[40%] w-[35%] h-[35%] rounded-full bg-brand-orange/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange font-mono mb-2">
            // post production workflow
          </p>
          <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white">
            The Editing Pipeline
          </h2>
          <div className="w-16 h-1 bg-brand-orange mt-4 rounded-full mx-auto"></div>
          <p className="text-neutral-400 text-sm mt-6">
            A precise, structured delivery engine engineered to protect your vision while enforcing aggressive turnaround speed.
          </p>
        </div>

        {/* TIMELINE RULER DESIGN */}
        <div className="relative">
          
          {/* Horizontal connection line for desktop */}
          <div className="absolute top-1/2 left-[5%] right-[5%] h-0.5 bg-neutral-800 -translate-y-1/2 hidden lg:block z-0"></div>
          {/* Glowing active line segment */}
          <div 
            className="absolute top-1/2 left-[5%] h-0.5 bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] -translate-y-1/2 hidden lg:block z-0 transition-all duration-700"
            style={{ width: `${((activeStep - 1) / 4) * 90}%` }}
          ></div>

          {/* Vertical line for mobile */}
          <div className="absolute left-[34px] top-4 bottom-4 w-0.5 bg-neutral-800 lg:hidden z-0"></div>
          <div 
            className="absolute left-[34px] top-4 w-0.5 bg-[#FF6B00] lg:hidden z-0 transition-all duration-700"
            style={{ height: `${((activeStep - 1) / 4) * 95}%` }}
          ></div>

          {/* Timeline steps container */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
            {PROCESS_STEPS.map((stepItem) => {
              const isActive = activeStep === stepItem.step;
              const isPassed = stepItem.step < activeStep;
              
              return (
                <div
                  key={stepItem.step}
                  onClick={() => setActiveStep(stepItem.step)}
                  className="flex lg:flex-col items-start lg:items-center gap-6 lg:gap-4 cursor-pointer group"
                >
                  
                  {/* Step Bubble Node */}
                  <div className="relative">
                    <div
                      className={`w-[70px] h-[70px] rounded-full flex items-center justify-center transition-all duration-500 border backdrop-blur-md ${
                        isActive
                          ? 'bg-[#FF6B00] border-[#FF6B00] text-black font-extrabold shadow-[0_0_25px_rgba(255,107,0,0.3)] scale-110'
                          : isPassed
                          ? 'bg-black border-[#FF6B00]/40 text-brand-orange'
                          : 'bg-white/5 border-white/10 text-white/50 group-hover:border-white/30 group-hover:text-white'
                      }`}
                    >
                      {getStepIcon(stepItem.step)}
                    </div>
                    
                    {/* Tiny step text labels */}
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-black border border-white/20 flex items-center justify-center text-[10px] font-mono font-bold text-white/50">
                      0{stepItem.step}
                    </span>
                  </div>

                  {/* Step Description texts */}
                  <div className="text-left lg:text-center flex-1">
                    <span className="text-[10px] font-mono text-brand-orange font-bold uppercase tracking-wider block mb-1">
                      {stepItem.duration}
                    </span>
                    <h3 className={`font-sora font-extrabold text-sm sm:text-base transition-colors ${
                      isActive ? 'text-[#FF6B00]' : 'text-white'
                    }`}>
                      {stepItem.title}
                    </h3>
                    <p className="text-white/40 text-xs mt-1.5 leading-relaxed hidden md:block max-w-[210px] lg:mx-auto">
                      {stepItem.title === 'Cinematic Editing' ? 'The core narrative composition phase...' : stepItem.description.slice(0, 52) + '...'}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* DETAILED WORKFLOW HIGHLIGHT DETAIL PANEL */}
        <div className="mt-16 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 text-left relative overflow-hidden max-w-4xl mx-auto backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          {/* Subtle inside aura */}
          <div className="absolute inset-0 bg-brand-orange/5 opacity-50 blur-3xl rounded-2xl pointer-events-none"></div>

          {PROCESS_STEPS.map((item) => {
            if (item.step !== activeStep) return null;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10"
              >
                
                {/* Text summary description */}
                <div className="md:col-span-7 space-y-4">
                  <span className="text-[10px] font-mono text-[#FF6B00] font-bold uppercase tracking-widest block">// Current Selected stage details</span>
                  <h3 className="font-sora font-black text-xl sm:text-2xl text-white">
                    Step {item.step}: {item.title}
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                  
                  {/* Pacing timeline indicator bar */}
                  <div className="pt-2 flex items-center gap-3">
                    <span className="text-xs text-white/45">Pacing Speed:</span>
                    <span className="px-2.5 py-1 bg-[#FF6B00]/10 text-brand-orange border border-[#FF6B00]/25 text-[10px] font-mono rounded-md font-bold uppercase">
                      {item.duration} Delivery Focus
                    </span>
                  </div>
                </div>

                {/* Checklist column */}
                <div className="md:col-span-5 space-y-3.5 bg-black/40 p-5 rounded-xl border border-white/10 backdrop-blur-md">
                  <span className="text-[10px] font-mono text-white/40 uppercase font-bold block">
                    Expected deliverables:
                  </span>
                  
                  <div className="space-y-2.5">
                    {item.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-white/80">
                        <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[10px] text-white/30 leading-normal pt-3 border-t border-white/10 italic">
                    All drafts sync flawlessly via frame comments to protect iteration boundaries.
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

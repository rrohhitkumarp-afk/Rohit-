import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Camera, Calendar, Award, CheckCircle, Flame, ShieldCheck, HeartHandshake } from 'lucide-react';

export default function About() {
  // Counters states
  const [projectsCount, setProjectsCount] = useState(0);
  const [experienceCount, setExperienceCount] = useState(0);
  const [clientsCount, setClientsCount] = useState(0);
  const [viewsCount, setViewsCount] = useState(0);

  // Trigger counters on load/scroll
  useEffect(() => {
    const duration = 1500; // ms
    const steps = 60;
    const intervalTime = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setProjectsCount(100);
        setExperienceCount(5);
        setClientsCount(50);
        setViewsCount(10);
        clearInterval(timer);
      } else {
        const progress = currentStep / steps;
        setProjectsCount(Math.round(progress * 100));
        setExperienceCount(Math.round(progress * 5));
        setClientsCount(Math.round(progress * 50));
        setViewsCount(Math.round(progress * 10));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Before/After color grade simulator for the bio photo
  const [isGraded, setIsGraded] = useState(true);

  const stats = [
    { value: `${projectsCount}+`, label: 'Projects Completed', icon: ShieldCheck },
    { value: `${experienceCount}+`, label: 'Years Experience', icon: Calendar },
    { value: `${clientsCount}+`, label: 'Happy Clients', icon: HeartHandshake },
    { value: `${viewsCount}M+`, label: 'Views Generated', icon: Flame },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Top and Bottom reference glowing orange light streaks */}
      <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] rounded-full bg-brand-orange/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange font-mono mb-2">
            // Who is Rohit Edits?
          </p>
          <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white">
            Meet the Storyteller <br />Behind the Timeline
          </h2>
          <div className="w-16 h-1 bg-brand-orange mt-4 rounded-full"></div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Viewport Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-brand-orange/30 to-white/5 shadow-2xl overflow-hidden group">
              
              {/* Camera HUD Indicator Overlay */}
              <div className="absolute inset-0 p-4 flex flex-col justify-between pointer-events-none z-20 font-mono text-[9px] text-white/70">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
                    <span className="font-bold">REC ●</span>
                  </div>
                  <span>4K RAW 60FPS</span>
                </div>
                
                {/* Center crosshairs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 text-white" strokeWidth="1">
                    <line x1="12" y1="4" x2="12" y2="20" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                  </svg>
                </div>

                <div className="flex justify-between items-center">
                  <span>ISO 400</span>
                  <span>LUT: {isGraded ? 'GRADED_VIBE' : 'LOG_FLAT'}</span>
                  <span>100% [🔋]</span>
                </div>
              </div>

              {/* Before/After Toggle Overlay Slider button */}
              <div className="absolute top-4 right-4 z-30">
                <button
                  onClick={() => setIsGraded(!isGraded)}
                  className="px-2.5 py-1 rounded bg-brand-black/90 hover:bg-brand-orange text-[9px] font-mono font-bold text-white uppercase tracking-wider border border-white/10 transition-colors cursor-pointer"
                >
                  {isGraded ? 'Show Raw Flat' : 'Show Color Graded'}
                </button>
              </div>

              {/* Picture view */}
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-black relative">
                <img
                  src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=1200"
                  alt="Professional video editor in workflow suite"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-all duration-700 select-none group-hover:scale-105 ${
                    isGraded 
                      ? 'contrast-[1.15] saturate-[1.2] hue-rotate-[2deg] brightness-[0.95]' 
                      : 'brightness-[1.15] contrast-[0.75] saturate-[0.6]'
                  }`}
                />
                
                {/* Ambient vignette shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/40 pointer-events-none z-10"></div>
              </div>

              {/* Overlay subtitle */}
              <div className="absolute bottom-5 left-5 right-5 z-20 text-left">
                <span className="text-[10px] font-mono tracking-widest text-brand-orange uppercase font-bold">// LEAD CREATIVE EDITOR</span>
                <p className="font-sora font-extrabold text-lg text-white mt-0.5 leading-tight shadow-md">
                  Vibe-Coding is Video Editing.
                </p>
              </div>

            </div>

            {/* Behind Background light circle */}
            <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-brand-orange/10 blur-3xl -z-10 pointer-events-none"></div>
          </div>

          {/* Right Column: Bio Details, Achievements & Counters */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <h3 className="font-sora font-extrabold text-2xl sm:text-3xl text-white leading-tight">
              I Transform Raw Footage into High-Converting Visual Assets.
            </h3>

            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              Every video is a chance to hijack attention and inspire action. I do not just cut clips together; I design dynamic, high-pacing storylines that hook viewers from the very first frame.
            </p>

            <p className="text-neutral-400 text-sm leading-relaxed">
              With a background in cinematic direction and data-driven audience retention models, I combine visual styling with conversion strategy. Whether you are scaling a personal brand on YouTube, releasing a premium tech product, or producing a raw mini-documentary, my timeline editing suite is custom engineered to deliver high-converting elite assets.
            </p>

            {/* Grid of statistics counters */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              {stats.map((st, idx) => {
                const IconComp = st.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex gap-3.5 items-center hover:border-[#FF6B00]/40 hover:bg-white/8 transition-all duration-300 group shadow-[0_4px_20px_rgba(0,0,0,0.2)] backdrop-blur-md"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#FF6B00]/10 border border-[#FF6B00]/25 flex items-center justify-center text-[#FF6B00] group-hover:scale-110 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="font-sora font-black text-2xl text-white glow-orange-sm leading-none">
                        {st.value}
                      </span>
                      <span className="text-[10px] text-white/40 uppercase tracking-widest mt-1.5 font-bold">
                        {st.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Core commitments list */}
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                'Industry standard color suites (ACES/LOG)',
                'Frame-accurate auditory foley soundscape',
                'Advanced custom graphics & 3D title tags',
                'Frame.io workflow system integration',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2.5 text-xs text-neutral-300">
                  <CheckCircle className="w-4 h-4 text-brand-orange shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

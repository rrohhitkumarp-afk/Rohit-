import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Layers, Sparkles, Award, Cpu, Flame, CheckCircle, Laptop, HardDrive } from 'lucide-react';

interface SoftwareSkill {
  name: string;
  category: string;
  level: number; // 0-100
  details: string;
  color: string; // Tailwind-like color styles for borders/texts
  accentText: string;
}

export default function Skills() {
  const [startAnimate, setStartAnimate] = useState(false);

  useEffect(() => {
    // Delay triggers animation smoothly after mounting
    const timer = setTimeout(() => setStartAnimate(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const softwareSkills: SoftwareSkill[] = [
    {
      name: 'Adobe Premiere Pro',
      category: 'Primary NLE Editor',
      level: 96,
      details: 'High-pacing, timeline multi-cam assembly, complex audio track layering, proxy-workflows.',
      color: 'border-[#1A237E] text-[#40C4FF] hover:shadow-[0_0_20px_rgba(64,196,255,0.15)]',
      accentText: 'PR'
    },
    {
      name: 'Adobe After Effects',
      category: 'Motion Design Suite',
      level: 90,
      details: '3D tracking, kinetic typography titles, advanced procedural glitching, expressions.',
      color: 'border-[#4A148C] text-[#E040FB] hover:shadow-[0_0_20px_rgba(224,64,251,0.15)]',
      accentText: 'AE'
    },
    {
      name: 'DaVinci Resolve Studio',
      category: 'Color grading & Match',
      level: 88,
      details: 'Pro shot matching, skin tone preservation, custom LUT building, nodes structure workflows.',
      color: 'border-[#E65100] text-[#FF9100] hover:shadow-[0_0_20px_rgba(255,145,0,0.15)]',
      accentText: 'DR'
    },
    {
      name: 'Adobe Photoshop',
      category: 'Thumbnail & Frame Design',
      level: 84,
      details: 'High-CTR thumbnail composites, text layouts, alpha overlays, background removals.',
      color: 'border-[#0D47A1] text-[#2979FF] hover:shadow-[0_0_20px_rgba(41,121,255,0.15)]',
      accentText: 'PS'
    },
    {
      name: 'CapCut Pro Desktop',
      category: 'Short Form Captions',
      level: 95,
      details: 'Viral Shorts captions, trend-trigger stickers, sound triggers synchronization.',
      color: 'border-[#006064] text-[#00E5FF] hover:shadow-[0_0_20px_rgba(0,229,255,0.15)]',
      accentText: 'CC'
    },
    {
      name: 'Adobe Audition',
      category: 'Audio engineering & Match',
      level: 82,
      details: 'Speech booster, noise reduction filters, master mixing compression, ambient foley sync.',
      color: 'border-[#004D40] text-[#1DE9B6] hover:shadow-[0_0_20px_rgba(29,233,182,0.15)]',
      accentText: 'AU'
    }
  ];

  return (
    <section id="skills" className="relative py-24 bg-brand-black overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[30%] right-[-10%] w-[45%] h-[45%] bg-brand-orange/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange font-mono mb-2">
            // post production toolkit
          </p>
          <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white">
            Software Engine & Tech
          </h2>
          <div className="w-16 h-1 bg-brand-orange mt-4 rounded-full mx-auto"></div>
          <p className="text-neutral-400 text-sm mt-6">
            Engineered with industry-standard professional post-production software and hardware accelerators to guarantee maximum rendering fidelity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Animated Software Proficiency Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {softwareSkills.map((sw, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-xl bg-white/5 border border-white/10 ${sw.color} transition-all duration-300 text-left space-y-3 backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.2)]`}
              >
                {/* Header title */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-sora font-black text-sm text-white">
                      {sw.name}
                    </h3>
                    <span className="text-[10px] text-white/40 font-mono tracking-wider block">
                      {sw.category}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-md bg-white/5 border border-white/10 flex items-center justify-center font-sora font-black text-xs text-white/80">
                    {sw.accentText}
                  </div>
                </div>

                {/* Animated loading progress bars */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-mono text-white/50">
                    <span>Proficiency:</span>
                    <span className="font-bold text-white">{sw.level}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-orange rounded-full transition-all duration-[1.5s] ease-out"
                      style={{ width: startAnimate ? `${sw.level}%` : '0%' }}
                    />
                  </div>
                </div>

                {/* Description details */}
                <p className="text-white/50 text-[11px] leading-relaxed">
                  {sw.details}
                </p>

              </div>
            ))}
          </div>

          {/* Right Side: Render Hardware Benchmarks specs */}
          <div className="lg:col-span-4 space-y-4">
            
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left relative overflow-hidden backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 right-0 w-16 h-16 bg-brand-orange/10 blur-xl rounded-full"></div>
              
              <div className="flex items-center gap-2.5 text-brand-orange font-bold text-xs font-mono uppercase mb-4">
                <Cpu className="w-4 h-4 animate-spin-slow" />
                <span>HARDWARE ACCELERATION SPEC</span>
              </div>

              <h3 className="font-sora font-extrabold text-base text-white leading-tight mb-2">
                Ultra-Fast 4K Render Pipeline
              </h3>
              
              <p className="text-white/50 text-xs leading-normal mb-5">
                We edit on customized high-performance workstations optimized for encoding, color processing, and parallel GPU rendering.
              </p>

              {/* Hardware items */}
              <div className="space-y-3 font-mono text-[10px]">
                
                <div className="p-3 rounded-lg bg-black/40 border border-white/10 flex items-center gap-3 backdrop-blur-sm">
                  <Laptop className="w-4 h-4 text-white/30 shrink-0" />
                  <div>
                    <p className="text-white font-bold">Mac Studio M3 Max</p>
                    <p className="text-[9px] text-white/40">128GB Unified RAM • 16-Core CPU</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-black/40 border border-white/10 flex items-center gap-3 backdrop-blur-sm">
                  <Cpu className="w-4 h-4 text-white/30 shrink-0" />
                  <div>
                    <p className="text-white font-bold">Workstation NVIDIA RTX 4090</p>
                    <p className="text-[9px] text-white/40">24GB VRAM • Dual NVMe High-Speed Scratch</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-black/40 border border-white/10 flex items-center gap-3 backdrop-blur-sm">
                  <HardDrive className="w-4 h-4 text-white/30 shrink-0" />
                  <div>
                    <p className="text-white font-bold">High-Speed Cloud Storage</p>
                    <p className="text-[9px] text-white/40">2.5 Gbps upload link • Frame.io synchronized</p>
                  </div>
                </div>

              </div>

              {/* Delivery trust badge */}
              <div className="mt-5 p-3 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-[10px] text-white/80 leading-relaxed flex gap-2">
                <CheckCircle className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>Zero render bottleneck guarantees you receive quick revisions and instant turnaround speeds.</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { motion } from 'motion/react';
import { Tv, Play, Radio, Film, Compass, Globe } from 'lucide-react';

export default function ClientLogos() {
  const logos = [
    { name: 'Acticraft', icon: Globe },
    { name: 'The Arrows', icon: Film },
    { name: 'Nutrivix', icon: Compass },
    { name: 'Firmum', icon: Radio },
    { name: 'Twewin', icon: Tv },
    { name: 'HouseFrame', icon: Play },
  ];

  // Double the array to make a seamless loop
  const marqueeLogos = [...logos, ...logos, ...logos];

  return (
    <div className="relative bg-[#050505] py-10 overflow-hidden">
      {/* Top and Bottom reference glowing orange line dividers */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-orange/40 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-4">
        <p className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono text-center font-bold">
          Trusted by Top-Tier Creators, Brands, & Production Studios
        </p>
      </div>

      <div className="relative flex overflow-x-hidden w-full select-none">
        {/* Left and Right gradient fades for cinematic smoothness */}
        <div className="absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-brand-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-brand-black to-transparent z-10 pointer-events-none"></div>

        {/* Sliding Marquee Animation Block */}
        <motion.div
          animate={{ x: [0, -1440] }}
          transition={{
            ease: 'linear',
            duration: 35,
            repeat: Infinity,
          }}
          className="flex gap-16 md:gap-24 items-center whitespace-nowrap py-2"
        >
          {marqueeLogos.map((logo, index) => {
            const Icon = logo.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3.5 grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-300"
              >
                <Icon className="w-5 h-5 text-brand-orange" />
                <span className="font-sora font-extrabold text-sm md:text-base tracking-widest text-white uppercase">
                  {logo.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Video, Volume2, VolumeX, Sparkles, Sliders, PlayCircle, Eye, CheckCircle2, ChevronRight, Activity, Cpu } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
  onViewPortfolio: () => void;
}

export default function Hero({ onGetStarted, onViewPortfolio }: HeroProps) {
  // Simulator State
  const [isPlaying, setIsPlaying] = useState(true);
  const [lutMode, setLutMode] = useState<'cinematic' | 'cyberpunk' | 'retro' | 'raw'>('cinematic');
  const [speedRamp, setSpeedRamp] = useState<1 | 2 | 0.5>(1);
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [showCaptions, setShowCaptions] = useState(true);
  const [currentTime, setCurrentTime] = useState(4.2); // seconds
  const [videoDuration, setVideoDuration] = useState(12.0);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Sync state with HTML video if playing
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {
          // Auto-play blocked fallback
          setIsPlaying(false);
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Handle video speed change
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speedRamp;
    }
  }, [speedRamp]);

  // Sync scroll/time indicator loop
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        if (videoRef.current) {
          const t = videoRef.current.currentTime;
          setCurrentTime(t);
          if (videoRef.current.ended) {
            setIsPlaying(false);
            setCurrentTime(0);
          }
        } else {
          // Mock timer fallback if video fails to load
          setCurrentTime((prev) => (prev >= videoDuration ? 0 : prev + 0.1 * speedRamp));
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, speedRamp, videoDuration]);

  // LUT Style filters
  const getLutClass = () => {
    switch (lutMode) {
      case 'cinematic':
        return 'contrast-[1.15] saturate-[1.25] hue-rotate-[5deg] brightness-[1.02] shadow-[inset_0_0_80px_rgba(255,107,0,0.15)]';
      case 'cyberpunk':
        return 'contrast-[1.3] saturate-[1.65] sepia-[0.1] hue-rotate-[140deg]';
      case 'retro':
        return 'sepia-[0.45] contrast-[0.9] saturate-[1.1] brightness-[1.05]';
      case 'raw':
        return 'brightness-[1.1] contrast-[0.8] saturate-[0.7]'; // Flat log profiles look desaturated
      default:
        return '';
    }
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * videoDuration;
    setCurrentTime(newTime);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
    }
  };

  // Sample creators list avatars
  const avatars = [
    { name: 'Sarah', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { name: 'John', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
    { name: 'Maria', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100' },
    { name: 'Marcus', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100' },
  ];

  return (
    <section id="home" className="relative min-h-screen pt-32 pb-20 flex flex-col items-center justify-center overflow-hidden bg-brand-black">
      {/* Cinematic Glowing Background Aura */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-brand-orange/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-neon/5 blur-[130px] pointer-events-none"></div>
      
      {/* Reference Orange Curved Halo Rings */}
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[140%] max-w-[1400px] aspect-[2/1] border-t-2 border-brand-orange/20 rounded-[50%] pointer-events-none"></div>
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[120%] max-w-[1200px] aspect-[2/1] border-t border-brand-orange/10 rounded-[50%] pointer-events-none"></div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.015)_1px,_transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
        
        {/* Social Proof Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 px-3 py-1.5 rounded-full bg-brand-charcoal/60 border border-brand-orange/20 backdrop-blur-md mb-8 hover:border-brand-orange/40 transition-colors"
        >
          <div className="flex -space-x-2">
            {avatars.map((av, idx) => (
              <img
                key={idx}
                src={av.img}
                alt={av.name}
                referrerPolicy="no-referrer"
                className="w-6 h-6 rounded-full border border-brand-black object-cover"
              />
            ))}
            <div className="w-6 h-6 rounded-full bg-brand-orange border border-brand-black flex items-center justify-center text-[10px] font-extrabold text-white">
              2k
            </div>
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 text-xs">★★★★★</span>
              <span className="text-[10px] text-neutral-400 font-medium">(4.9/5)</span>
            </div>
            <span className="text-[10px] font-semibold text-neutral-300 tracking-wide uppercase">
              Trusted by 100+ creators & brands
            </span>
          </div>
        </motion.div>

        {/* Big Heading */}
        <div className="text-center max-w-4xl">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-[#FF6B00]"></span>
            <span className="text-xs font-bold text-[#FF6B00] uppercase tracking-[0.3em]">Premium Post-Production</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-sora font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-white uppercase"
          >
            Editing Stories That <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#FF8A00] glow-orange-sm">
              Inspire Audiences
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-white/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            I transform raw footage into premium, cinematic visual experiences that command attention, maximize audience retention, and help creators, brands, and businesses stand out.
          </motion.p>

          {/* CTA Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4 items-center justify-center"
          >
            <button
              onClick={onGetStarted}
              className="px-8 py-4 bg-white text-black font-bold uppercase tracking-wider rounded-sm border-r-4 border-[#FF6B00] hover:bg-white/90 active:scale-95 transition-all cursor-pointer shadow-[0_4px_30px_rgba(255,107,0,0.15)]"
            >
              Get Started
            </button>
            <button
              onClick={onViewPortfolio}
              className="px-8 py-4 border border-white/20 font-bold uppercase tracking-wider rounded-sm hover:bg-white/5 active:scale-95 transition-all text-white backdrop-blur-sm cursor-pointer flex items-center gap-1.5"
            >
              <span>View Portfolio</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>

        {/* INTERACTIVE VIDEO EDITOR SIMULATION WIDGET (Main Hero Graphic) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-16 w-full max-w-5xl rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5 relative shadow-[0_10px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl"
        >
          {/* Subtle Outer Glow Container */}
          <div className="absolute inset-0 bg-[#FF6B00]/5 blur-3xl rounded-2xl pointer-events-none"></div>

          {/* Editor Header Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 text-neutral-400 text-[10px] font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
              <span className="ml-2 text-white/50 font-medium">TimelineMaster_v4.2.prproj *</span>
            </div>
            
            <div className="flex items-center gap-4 bg-white/5 px-3 py-1 rounded border border-white/10">
              <span className="text-brand-orange font-bold uppercase tracking-widest animate-pulse">● LIVE EDITOR SIMULATOR</span>
              <span className="text-white/40">|</span>
              <span>4K UHD (3840x2160)</span>
            </div>
            
            <div className="flex items-center gap-2 text-white/60">
              <Activity className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>FPS: {speedRamp === 1 ? '60.00' : speedRamp === 2 ? '120.00' : '30.00'}</span>
            </div>
          </div>

          {/* Interactive Workspace Area */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 pt-4">
            
            {/* Left Control Panel */}
            <div className="lg:col-span-1 space-y-3.5 flex flex-col justify-between">
              
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-neutral-500 block uppercase font-bold">
                  FX Controllers
                </span>

                {/* LUT Selector */}
                <div className="p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center gap-1.5 text-white/90 text-xs font-semibold">
                    <Sliders className="w-3.5 h-3.5 text-brand-orange" />
                    <span>Color LUT Profile</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px] font-medium pt-1">
                    {[
                      { id: 'cinematic', label: 'Teal & Orange' },
                      { id: 'cyberpunk', label: 'Cyberpunk' },
                      { id: 'retro', label: 'Warm Retro' },
                      { id: 'raw', label: 'Raw Log' },
                    ].map((lut) => (
                      <button
                        key={lut.id}
                        onClick={() => setLutMode(lut.id as any)}
                        className={`py-1.5 px-2 rounded-md border text-center transition-all cursor-pointer ${
                          lutMode === lut.id
                            ? 'bg-brand-orange/20 border-brand-orange text-white glow-orange-sm'
                            : 'bg-white/5 border-white/5 text-white/60 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {lut.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Speed Ramp selector */}
                <div className="p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-2">
                  <div className="flex items-center gap-1.5 text-white/90 text-xs font-semibold">
                    <Cpu className="w-3.5 h-3.5 text-brand-orange animate-spin-slow" />
                    <span>Speed Ramping</span>
                  </div>
                  <div className="flex gap-1.5 text-[10px] font-mono pt-1">
                    {[
                      { val: 0.5, label: '0.5x Slow' },
                      { val: 1, label: '1.0x Normal' },
                      { val: 2, label: '2.0x Fast' },
                    ].map((s) => (
                      <button
                        key={s.val}
                        onClick={() => setSpeedRamp(s.val as any)}
                        className={`flex-1 py-1 px-1.5 rounded border text-center transition-all cursor-pointer ${
                          speedRamp === s.val
                            ? 'bg-brand-orange/20 border-brand-orange text-white font-bold'
                            : 'bg-white/5 border-white/5 text-white/60 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Overlay Toggles */}
                <div className="p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 space-y-2.5">
                  <span className="text-[9px] font-mono uppercase tracking-wider text-white/40 block font-bold">
                    Timeline Layers
                  </span>

                  {/* Caption Toggle */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-white/40" />
                      <span className="text-white/80">Kinetic Captions</span>
                    </div>
                    <button
                      onClick={() => setShowCaptions(!showCaptions)}
                      className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        showCaptions ? 'bg-brand-orange' : 'bg-white/10 border border-white/5'
                      }`}
                    >
                      <div
                        className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-300 ${
                          showCaptions ? 'translate-x-4.5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Audio Mute Toggle */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      {isAudioMuted ? (
                        <VolumeX className="w-3.5 h-3.5 text-white/40" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-brand-orange" />
                      )}
                      <span className="text-white/80">Ambient Foley SFX</span>
                    </div>
                    <button
                      onClick={() => setIsAudioMuted(!isAudioMuted)}
                      className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        !isAudioMuted ? 'bg-brand-orange' : 'bg-white/10 border border-white/5'
                      }`}
                    >
                      <div
                        className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-300 ${
                          !isAudioMuted ? 'translate-x-4.5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Mini Quick statistics */}
              <div className="p-3 rounded-xl bg-brand-orange/5 border border-brand-orange/10 hidden lg:block text-left">
                <div className="flex items-center gap-2 text-xs font-bold text-brand-orange mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Real-time Active LUT</span>
                </div>
                <p className="text-[10px] text-neutral-400 leading-normal">
                  Toggle effects to simulate final production values. Drag the timeline playhead to seek.
                </p>
              </div>

            </div>

            {/* Viewport and Timeline Area */}
            <div className="lg:col-span-3 space-y-4">
              
              {/* Dynamic Video Viewport Screen */}
              <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/5 flex items-center justify-center group shadow-inner">
                
                {/* HTML Video Element */}
                <video
                  ref={videoRef}
                  src="https://assets.mixkit.co/videos/preview/mixkit-futuristic-subway-station-with-neon-lights-41858-large.mp4"
                  loop
                  muted={isAudioMuted}
                  playsInline
                  className={`w-full h-full object-cover transition-all duration-300 ${getLutClass()}`}
                />

                {/* Subtitle / Caption Overlay */}
                {showCaptions && (
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center w-[90%] pointer-events-none">
                    <motion.div
                      key={currentTime < 4 ? 'cap-1' : currentTime < 8 ? 'cap-2' : 'cap-3'}
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="inline-block px-4 py-2 bg-brand-black/90 border border-brand-orange/30 text-white font-sora font-extrabold text-xs sm:text-base rounded-lg shadow-xl uppercase tracking-wider glow-orange-sm"
                    >
                      {currentTime < 4 ? (
                        <>🎨 Step 1: Apply <span className="text-brand-orange">Cinematic LUTs</span></>
                      ) : currentTime < 8 ? (
                        <>⚡ Step 2: Inject <span className="text-brand-orange">Smooth Transitions</span></>
                      ) : (
                        <>🔊 Step 3: Mix <span className="text-brand-orange">High-Fi Foley SFX</span></>
                      )}
                    </motion.div>
                  </div>
                )}

                {/* Play / Pause Overlap Button */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 rounded-full bg-brand-orange text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer shadow-lg shadow-brand-orange/30"
                  >
                    {isPlaying ? <Pause className="w-5 h-5 fill-white" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
                  </button>
                  <button
                    onClick={() => setIsAudioMuted(!isAudioMuted)}
                    className="w-10 h-10 rounded-full bg-brand-black/85 text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer border border-white/10"
                  >
                    {isAudioMuted ? <VolumeX className="w-4.5 h-4.5 text-neutral-400" /> : <Volume2 className="w-4.5 h-4.5 text-brand-orange" />}
                  </button>
                </div>

                {/* Time Indicator HUD overlay */}
                <div className="absolute top-3 left-3 bg-brand-black/85 backdrop-blur px-2.5 py-1 rounded-md border border-white/10 text-[10px] font-mono text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></span>
                  <span>{isPlaying ? 'PLAYING' : 'PAUSED'}</span>
                  <span>|</span>
                  <span className="text-brand-orange font-bold">
                    00:{currentTime.toFixed(2).padStart(5, '0')}
                  </span>
                </div>

                {/* active LUT tag inside viewport */}
                <div className="absolute top-3 right-3 bg-brand-orange/15 border border-brand-orange/30 backdrop-blur px-2 py-0.5 rounded text-[9px] font-mono text-brand-orange font-bold uppercase">
                  LUT: {lutMode}
                </div>
              </div>

              {/* Interactive Timeline Track */}
              <div className="bg-brand-black/45 rounded-xl border border-white/5 p-3.5 space-y-3 relative overflow-hidden">
                
                {/* Timeline Header Ruler */}
                <div className="flex items-center justify-between text-[8px] font-mono text-neutral-500 select-none pb-1">
                  <span>00:00:00</span>
                  <span>00:02:00</span>
                  <span>00:04:00</span>
                  <span>00:06:00</span>
                  <span>00:08:00</span>
                  <span>00:10:00</span>
                  <span>00:12:00</span>
                </div>

                {/* Playhead Scrub Bar Track */}
                <div
                  onClick={handleTimelineClick}
                  className="relative h-1.5 bg-neutral-800 rounded-full cursor-ew-resize group"
                >
                  {/* Active Filled Area */}
                  <div
                    className="absolute left-0 top-0 h-full bg-brand-orange rounded-full"
                    style={{ width: `${(currentTime / videoDuration) * 100}%` }}
                  />
                  {/* Slider head */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -ml-1.5 w-3 h-3 rounded-full bg-white border-2 border-brand-orange shadow-lg transition-transform scale-100 group-hover:scale-125"
                    style={{ left: `${(currentTime / videoDuration) * 100}%` }}
                  />
                </div>

                {/* Tracks Container */}
                <div className="space-y-2 pt-1 font-mono text-[9px]">
                  
                  {/* Video Track (V1) */}
                  <div className="flex items-center gap-2">
                    <div className="w-12 text-left text-neutral-400 font-bold uppercase select-none flex items-center gap-1">
                      <Video className="w-3 h-3 text-cyan-400" />
                      <span>V1</span>
                    </div>
                    <div className="flex-1 h-7 rounded bg-brand-charcoal border border-brand-orange/20 relative overflow-hidden flex items-center justify-between px-2 select-none">
                      {/* Interactive block visual items simulating video frames */}
                      <div className="absolute inset-y-0 left-0 bg-brand-orange/20 border-r border-brand-orange/30 w-[33%] flex items-center px-1">
                        <span className="text-[8px] text-brand-orange/80 font-semibold truncate">clip_intro.mp4</span>
                      </div>
                      <div className="absolute inset-y-0 left-[33%] bg-brand-neon/15 border-r border-brand-orange/30 w-[33%] flex items-center px-1">
                        <span className="text-[8px] text-brand-neon/80 font-semibold truncate">b-roll_desk.mp4</span>
                      </div>
                      <div className="absolute inset-y-0 left-[66%] bg-brand-amber/15 w-[34%] flex items-center px-1">
                        <span className="text-[8px] text-brand-amber/80 font-semibold truncate">outtro_outro.mov</span>
                      </div>
                    </div>
                  </div>

                  {/* Audio Track (A1) */}
                  <div className="flex items-center gap-2">
                    <div className="w-12 text-left text-neutral-400 font-bold uppercase select-none flex items-center gap-1">
                      <Volume2 className="w-3 h-3 text-green-400" />
                      <span>A1</span>
                    </div>
                    
                    {/* Animated Waveform simulating soundtrack playing */}
                    <div className="flex-1 h-7 rounded bg-brand-charcoal border border-green-500/20 relative overflow-hidden flex items-center gap-[2px] px-2 select-none">
                      <div className="absolute top-1 left-2 text-[8px] text-green-400/80 font-semibold">cinematic_beats.wav</div>
                      <div className="w-full h-full flex items-center justify-around opacity-30 pt-2">
                        {[...Array(38)].map((_, i) => {
                          const val = isPlaying 
                            ? Math.sin(i * 0.4 + currentTime * 4) * 12 + 16 
                            : Math.sin(i * 0.4) * 6 + 12;
                          return (
                            <div
                              key={i}
                              className="w-[2px] bg-green-500 rounded-full transition-all duration-100"
                              style={{ height: `${val}px` }}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>

                </div>

                {/* Simulator Playback controls */}
                <div className="flex items-center justify-between border-t border-white/5 pt-3 text-[10px]">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="px-3 py-1 bg-brand-orange text-white rounded font-bold hover:brightness-110 active:scale-95 transition-all cursor-pointer flex items-center gap-1 shadow shadow-brand-orange/20"
                    >
                      {isPlaying ? <Pause className="w-3 h-3 fill-white" /> : <Play className="w-3 h-3 fill-white" />}
                      <span>{isPlaying ? 'Pause Timeline' : 'Play Timeline'}</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        setCurrentTime(0);
                        if (videoRef.current) videoRef.current.currentTime = 0;
                      }}
                      className="px-2 py-1 bg-white/5 text-neutral-300 rounded hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
                    >
                      Reset Playhead
                    </button>
                  </div>

                  <span className="text-neutral-500 font-mono">
                    Scrub playhead or use options to preview workflow quality.
                  </span>
                </div>

              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

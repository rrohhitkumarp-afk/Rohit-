import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { Filter, Play, ExternalLink, X, Sliders, CheckCircle, Flame, Layers, Info } from 'lucide-react';

export default function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Track hovered cards for video preview
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  // Before / After slider state
  const [sliderPosition, setSliderPosition] = useState<number>(50); // percentage 0-100
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const [isDraggingSlider, setIsDraggingSlider] = useState<boolean>(false);

  // Filter project categories
  const filteredProjects = selectedFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedFilter);

  const filterCategories = [
    { id: 'all', label: 'All Projects' },
    { id: 'youtube', label: 'YouTube' },
    { id: 'reels', label: 'Reels & Shorts' },
    { id: 'commercial', label: 'Commercials' },
    { id: 'documentary', label: 'Documentaries' },
    { id: 'motion-graphics', label: 'Motion Graphics' },
  ];

  // Drag logic for Before vs After comparison slider
  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDraggingSlider || e.buttons === 1) {
      handleSliderMove(e.clientX);
    }
  };

  // Video hover preview refs and state triggers
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  useEffect(() => {
    // Play or pause hover videos
    Object.keys(videoRefs.current).forEach(id => {
      const vid = videoRefs.current[id];
      if (vid) {
        if (hoveredProjectId === id) {
          vid.currentTime = 0;
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    });
  }, [hoveredProjectId]);

  return (
    <section id="projects" className="relative py-24 bg-[#0a0a0a] overflow-hidden">
      {/* Background radial spotlight glows */}
      <div className="absolute top-[20%] left-[20%] w-[50%] h-[50%] bg-brand-orange/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange font-mono mb-2">
            // My Creative Showcase
          </p>
          <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white">
            Featured Masterpieces
          </h2>
          <div className="w-16 h-1 bg-brand-orange mt-4 rounded-full mx-auto"></div>
          <p className="text-neutral-400 text-sm sm:text-base mt-6 max-w-2xl mx-auto">
            Explore premium edits across YouTube, high-impact commercials, slow-burn documentaries, and procedural motion graphics. Click to play with the interactive color suite.
          </p>
        </div>

        {/* Filter Navigation list */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => {
            const isActive = selectedFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? 'bg-[#FF6B00] text-black font-bold border-[#FF6B00] shadow-lg shadow-[#FF6B00]/20'
                    : 'bg-white/5 text-white/60 border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, index) => (
              <motion.div
                layout
                key={proj.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onMouseEnter={() => setHoveredProjectId(proj.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                onClick={() => {
                  setSelectedProject(proj);
                  setSliderPosition(50); // Reset comparison slider to middle
                }}
                className="group rounded-xl overflow-hidden bg-white/5 border border-white/10 cursor-pointer hover:border-[#FF6B00]/40 hover:shadow-[0_10px_45px_rgba(255,107,0,0.15)] transition-all duration-300 backdrop-blur-md"
              >
                {/* Image / Video preview container */}
                <div className="relative aspect-video overflow-hidden bg-black">
                  
                  {/* Thumbnail Image */}
                  <img
                    src={proj.thumbnail}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* HTML5 Hover Loop Video Preview */}
                  {!proj.youtubeId && (
                    <video
                      ref={el => { videoRefs.current[proj.id] = el; }}
                      src={proj.videoUrl}
                      loop
                      muted
                      playsInline
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 pointer-events-none ${
                        hoveredProjectId === proj.id ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}

                  {/* Hover visual details play overlay */}
                  <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-brand-orange/90 text-white flex items-center justify-center shadow-lg shadow-brand-orange/30 transform scale-75 group-hover:scale-100 transition-transform">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Category indicator pill */}
                  <div className="absolute top-3 left-3 bg-brand-black/80 backdrop-blur-md px-2.5 py-1 rounded text-[9px] font-mono text-brand-orange font-extrabold uppercase border border-brand-orange/20">
                    {proj.categoryLabel}
                  </div>

                  {/* Duration label */}
                  <div className="absolute bottom-3 right-3 bg-brand-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[9px] font-mono text-white/80">
                    {proj.duration}
                  </div>
                </div>

                {/* Info and stats blocks */}
                <div className="p-5 text-left space-y-3">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500 block font-bold">
                    Client: {proj.client}
                  </span>
                  
                  <h3 className="font-sora font-extrabold text-base sm:text-lg text-white group-hover:text-brand-orange transition-colors line-clamp-1">
                    {proj.title}
                  </h3>

                  {/* Results badge overlay */}
                  <div className="py-2.5 px-3 rounded-lg bg-[#FF6B00]/10 border border-[#FF6B00]/25 flex items-center gap-2">
                    <Flame className="w-4 h-4 text-[#FF6B00] shrink-0" />
                    <span className="font-mono text-[10px] font-bold text-white tracking-wide">
                      {proj.results}
                    </span>
                  </div>

                  {/* Software used badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.software.map((sw, swIdx) => (
                      <span
                        key={swIdx}
                        className="px-2 py-0.5 bg-white/5 border border-white/10 text-[9px] font-mono text-white/50 rounded"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* DETAILED SUCCESS STORY & BEFORE-AFTER COLOR COMPARISON MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-brand-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <div className="absolute inset-0" onClick={() => setSelectedProject(null)}></div>
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-black/90 border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl scrollbar-thin"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-40 p-2 rounded-full bg-brand-black/85 hover:bg-brand-orange text-neutral-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Core Layout */}
              <div className="p-5 sm:p-8">
                
                {/* Header indicators */}
                <div className="text-left mb-4">
                  <span className="text-xs font-mono text-brand-orange uppercase tracking-wider font-extrabold">// Portfolio Case Study</span>
                  <h3 className="font-sora font-black text-xl sm:text-3xl text-white mt-1 leading-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-neutral-400 text-xs mt-1">Client Partner: <strong className="text-neutral-200">{selectedProject.client}</strong></p>
                </div>

                {/* INTERACTIVE VIDEO EMBED OR SPLIT-SCREEN SLIDER */}
                {selectedProject.youtubeId ? (
                  <div className="space-y-2 mb-6 text-left">
                    <div className="flex justify-between items-center text-xs text-neutral-400">
                      <span className="flex items-center gap-1.5 font-bold text-brand-orange">
                        <Play className="w-4 h-4 fill-brand-orange text-brand-orange animate-pulse" />
                        <span>Play Master Video</span>
                      </span>
                      <span className="text-[10px] text-neutral-500 font-mono">
                        YouTube Integrated Stream
                      </span>
                    </div>

                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
                      <iframe
                        src={`https://www.youtube.com/embed/${selectedProject.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                        title={selectedProject.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border-0"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 mb-6 text-left">
                    <div className="flex justify-between items-center text-xs text-neutral-400">
                      <span className="flex items-center gap-1.5">
                        <Sliders className="w-4 h-4 text-brand-orange" />
                        <strong>Before vs. After Grading Simulator</strong>
                      </span>
                      <span className="text-[10px] text-neutral-500 font-mono">
                        Drag central slider bar to split RAW flat footage vs Graded Master
                      </span>
                    </div>

                    <div
                      ref={sliderContainerRef}
                      onMouseMove={handleMouseMove}
                      onTouchMove={handleTouchMove}
                      onMouseDown={() => setIsDraggingSlider(true)}
                      onMouseUp={() => setIsDraggingSlider(false)}
                      onMouseLeave={() => setIsDraggingSlider(false)}
                      className="relative aspect-video rounded-xl overflow-hidden bg-black select-none border border-white/10"
                      style={{ cursor: isDraggingSlider ? 'ew-resize' : 'default' }}
                    >
                      
                      {/* Background Master layer: Fully Graded / After Edit Video */}
                      <div className="absolute inset-0 w-full h-full">
                        <video
                          src={selectedProject.videoUrl}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover contrast-[1.15] saturate-[1.2] brightness-[0.95]"
                        />
                        {/* Label badge */}
                        <div className="absolute bottom-3 right-3 bg-brand-orange/95 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded shadow z-10">
                          PRO-EDITED MASTER
                        </div>
                      </div>

                      {/* Foreground Top layer: RAW / Before unedited clip */}
                      <div
                        className="absolute inset-0 h-full overflow-hidden transition-all duration-75 pointer-events-none"
                        style={{ width: `${sliderPosition}%` }}
                      >
                        {/* We make a separate video element of the raw footage, aligned exactly */}
                        <div className="absolute inset-0 aspect-video w-[100vw] max-w-[830px] h-full">
                          <video
                            src={selectedProject.rawVideoUrl || selectedProject.videoUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            // Desaturated, flat style representing flat cameras (Log footage)
                            className="w-full h-full object-cover brightness-[1.15] contrast-[0.75] saturate-[0.55]"
                          />
                        </div>
                        
                        {/* Label badge */}
                        <div className="absolute bottom-3 left-3 bg-neutral-800/90 text-neutral-300 text-[9px] font-mono px-2 py-0.5 rounded shadow z-10">
                          RAW LOG FLAT FOOTAGE
                        </div>
                      </div>

                      {/* Drag Line Separator Handle */}
                      <div
                        className="absolute inset-y-0 w-[2px] bg-brand-orange hover:bg-white transition-colors cursor-ew-resize z-20 shadow-lg flex items-center justify-center"
                        style={{ left: `${sliderPosition}%` }}
                      >
                        <div className="w-8 h-8 rounded-full bg-brand-orange text-white border-2 border-white flex items-center justify-center shadow-md text-xs font-bold font-mono">
                          ↔
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* Case details grids */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left border-t border-white/5 pt-6">
                  
                  {/* Left stats detail column */}
                  <div className="md:col-span-1 space-y-4">
                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md space-y-3.5">
                      <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block font-bold">// Campaign Impact</span>
                      
                      <div className="flex gap-2.5 items-center">
                        <Flame className="w-5 h-5 text-brand-orange" />
                        <div>
                          <p className="text-white font-sora font-extrabold text-sm">{selectedProject.results}</p>
                          <p className="text-[9px] text-neutral-400">Audience Growth & ROI</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-center">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="text-white font-sora font-extrabold text-sm">{selectedProject.duration}</p>
                          <p className="text-[9px] text-neutral-400">Total Run Time</p>
                        </div>
                      </div>

                      <div className="flex gap-2.5 items-center">
                        <Layers className="w-5 h-5 text-brand-orange" />
                        <div>
                          <p className="text-white font-mono text-xs">{selectedProject.software.join(' • ')}</p>
                          <p className="text-[9px] text-neutral-400">Suite Software Engine</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right success narrative column */}
                  <div className="md:col-span-2 space-y-4">
                    <div>
                      <h4 className="font-sora font-extrabold text-lg text-white mb-2">The Creative Challenge</h4>
                      <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/25 flex gap-3 items-start">
                      <Info className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-white text-xs font-bold">Did you know?</p>
                        <p className="text-neutral-400 text-[11px] leading-relaxed">
                          This edit utilizes high-frequency audio foley triggers synced directly to focal frame zoom-ins, leading to a massive increase in watch retention in the first 15 seconds.
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

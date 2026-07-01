import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MessageCircle, MapPin, Send, CheckCircle, FileText, DollarSign, ArrowRight, Video } from 'lucide-react';

interface ContactProps {
  selectedBudget: string;
  selectedProjectType: string;
  onResetPreFill: () => void;
}

export default function Contact({ selectedBudget, selectedProjectType, onResetPreFill }: ContactProps) {
  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('youtube');
  const [budget, setBudget] = useState('1000');
  const [message, setMessage] = useState('');

  // Submit Feedback loops
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Auto-sync props when selected from services calculator
  useEffect(() => {
    if (selectedBudget) {
      // Extract numeric strings from '$1850' or '$350 - $800 / video'
      const numMatch = selectedBudget.replace(/[^0-9]/g, '');
      if (numMatch) {
        setBudget(numMatch);
      } else {
        setBudget('1500'); // generic high value
      }
    }
  }, [selectedBudget]);

  useEffect(() => {
    if (selectedProjectType) {
      const typeLower = selectedProjectType.toLowerCase();
      if (typeLower.includes('youtube')) setProjectType('youtube');
      else if (typeLower.includes('short') || typeLower.includes('reel') || typeLower.includes('smart')) setProjectType('reels');
      else if (typeLower.includes('commercial') || typeLower.includes('ad')) setProjectType('commercial');
      else if (typeLower.includes('doc')) setProjectType('documentary');
      else if (typeLower.includes('motion')) setProjectType('motion-graphics');
      else setProjectType('youtube');
    }
  }, [selectedProjectType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    if (!name || !email || !message) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }
    if (!email.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    // Simulate footage transmission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      onResetPreFill();
    }, 2000);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setProjectType('youtube');
    setBudget('1000');
    setMessage('');
    setSubmitSuccess(false);
  };

  return (
    <section id="contact" className="relative py-24 bg-brand-black overflow-hidden">
      {/* Background neon flares */}
      <div className="absolute bottom-[10%] right-[10%] w-[50%] h-[50%] bg-brand-orange/5 blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange font-mono mb-2">
            // client boarding lounge
          </p>
          <h2 className="font-sora font-extrabold text-3xl sm:text-5xl text-white">
            Let's Edit Something Legendary
          </h2>
          <div className="w-16 h-1 bg-brand-orange mt-4 rounded-full mx-auto"></div>
          <p className="text-neutral-400 text-sm mt-6 max-w-2xl mx-auto">
            Ready to scale your watch time or launch a premium brand campaign? Drop your brief and estimated budget below to queue your project timeline.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct info nodes */}
          <div className="lg:col-span-5 text-left space-y-6">
            
            <div className="space-y-4">
              <h3 className="font-sora font-extrabold text-2xl text-white">
                Post-Production HQ
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We onboard clients globally. All drafting, reviews, and revisions occur through Frame.io cloud environments for smooth, instantaneous iterations.
              </p>
            </div>

            {/* Direct Channel Contact cards */}
            <div className="space-y-4 pt-2">
              
              {/* Email link */}
              <a
                href="mailto:kumarrohit81754@gmail.com"
                className="p-5 rounded-xl bg-white/5 border border-white/10 flex gap-4 items-center hover:border-[#FF6B00]/40 hover:shadow-[0_0_25px_rgba(255,107,0,0.12)] transition-all duration-300 group block backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.2)]"
              >
                <div className="w-11 h-11 rounded-lg bg-[#FF6B00]/10 border border-[#FF6B00]/25 text-brand-orange flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-white/40 uppercase block font-bold">Inquiries inbox</span>
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-brand-orange transition-colors">
                    kumarrohit81754@gmail.com
                  </span>
                </div>
              </a>

              {/* Whatsapp link */}
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noreferrer"
                className="p-5 rounded-xl bg-white/5 border border-white/10 flex gap-4 items-center hover:border-green-500/30 hover:shadow-[0_0_25px_rgba(34,197,94,0.12)] transition-all duration-300 group block backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.2)]"
              >
                <div className="w-11 h-11 rounded-lg bg-green-500/10 border border-green-500/25 text-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-white/40 uppercase block font-bold">WhatsApp Direct</span>
                  <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-green-500 transition-colors">
                    +1 (234) 567-890
                  </span>
                </div>
              </a>

              {/* Location Card */}
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 flex gap-4 items-center backdrop-blur-md shadow-[0_4px_25px_rgba(0,0,0,0.2)]">
                <div className="w-11 h-11 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-white/40 uppercase block font-bold">Based in</span>
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    Los Angeles, CA • Remote Global Sync
                  </span>
                </div>
              </div>

            </div>

            {/* Quick trust checklist */}
            <div className="p-5 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/25 space-y-2.5">
              <span className="text-[10px] font-mono text-brand-orange uppercase font-bold block">Production Guarantees</span>
              <ul className="space-y-2 text-xs text-white/70">
                <li className="flex items-center gap-2">✓ NDA protection for unreleased footage</li>
                <li className="flex items-center gap-2">✓ Source raw assets backed up in cloud RAID</li>
                <li className="flex items-center gap-2">✓ Instant revision sync within 24 hours</li>
              </ul>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden backdrop-blur-xl shadow-[0_15px_50px_rgba(0,0,0,0.5)]">
              
              {/* Outer decorative light */}
              <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-brand-orange/10 blur-xl rounded-full"></div>

              <AnimatePresence mode="wait">
                {!submitSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5 text-left"
                  >
                    {/* Error Alerts */}
                    {errorMessage && (
                      <div className="p-3 bg-red-500/10 border border-red-500/35 rounded-lg text-xs text-red-400 font-medium">
                        ⚠️ {errorMessage}
                      </div>
                    )}

                    {/* Pre-fill highlight label when applied */}
                    {selectedBudget && (
                      <div className="p-2.5 rounded bg-brand-orange/15 border border-brand-orange/30 text-[10px] font-mono text-brand-orange font-bold uppercase tracking-wider flex items-center justify-between">
                        <span>✓ Connected calculator quote applied</span>
                        <button
                          type="button"
                          onClick={onResetPreFill}
                          className="hover:text-white font-extrabold cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    {/* Row 1: Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-white/40 font-bold">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Sarah Jenkins"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-black/40 border border-white/15 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30 rounded-lg p-3 text-sm text-white focus:outline-none transition-all backdrop-blur-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-white/40 font-bold">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. sarah@techvibe.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-black/40 border border-white/15 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30 rounded-lg p-3 text-sm text-white focus:outline-none transition-all backdrop-blur-sm"
                        />
                      </div>
                    </div>

                    {/* Row 2: Project Type and Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-white/40 font-bold">
                          Project Type
                        </label>
                        <select
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full bg-black/40 border border-white/15 focus:border-[#FF6B00] rounded-lg p-3 text-sm text-white focus:outline-none transition-all backdrop-blur-sm cursor-pointer"
                        >
                          <option value="youtube" className="bg-[#111]">YouTube Video Suite</option>
                          <option value="reels" className="bg-[#111]">Short Form Shorts & Reels</option>
                          <option value="commercial" className="bg-[#111]">Brand Commercial Spot</option>
                          <option value="documentary" className="bg-[#111]">Mini-Documentary Film</option>
                          <option value="motion-graphics" className="bg-[#111]">Kinetic Motion Graphics</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono uppercase text-white/40 font-bold flex justify-between">
                          <span>Target Budget</span>
                          <span className="text-brand-orange font-bold font-mono">${parseInt(budget).toLocaleString()}</span>
                        </label>
                        <div className="relative">
                          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                          <input
                            type="number"
                            min="100"
                            max="25000"
                            placeholder="e.g. 1500"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            className="w-full bg-black/40 border border-white/15 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30 rounded-lg p-3 pl-9 text-sm text-white focus:outline-none transition-all backdrop-blur-sm"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Row 3: Message Brief */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono uppercase text-white/40 font-bold">
                        Creative Brief / Project details *
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell me about your video goals, footage volume, reference channels/pacing, and what results you are trying to drive..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-black/40 border border-white/15 focus:border-[#FF6B00] focus:ring-1 focus:ring-[#FF6B00]/30 rounded-lg p-3 text-sm text-white focus:outline-none transition-all resize-none backdrop-blur-sm"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full py-4 rounded-lg font-sora font-semibold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        isSubmitting
                          ? 'bg-white/5 text-white/30 cursor-wait'
                          : 'bg-[#FF6B00] hover:bg-[#FF8A00] text-black font-extrabold shadow-[0_0_20px_rgba(255,107,0,0.3)] hover:scale-[1.01]'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4.5 h-4.5 rounded-full border-2 border-black border-t-transparent animate-spin"></div>
                          <span>Transmitting Secure brief...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmit Creative Brief</span>
                          <Send className="w-3.5 h-3.5 text-black" />
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="py-12 px-4 text-center space-y-6 flex flex-col items-center justify-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange flex items-center justify-center glow-box-orange">
                      <CheckCircle className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-sora font-extrabold text-xl sm:text-2xl text-white">
                        Brief Securely Transmitted!
                      </h3>
                      <p className="text-neutral-400 text-xs sm:text-sm max-w-md leading-relaxed">
                        Thank you <strong className="text-white">{name}</strong>. Your creative brief is synced in our queue. I am reviewing details and will send you a bookable Calendar link within 8 hours.
                      </p>
                    </div>

                    <div className="p-4 bg-brand-orange/5 border border-brand-orange/15 rounded-xl text-left max-w-sm flex gap-3">
                      <Video className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                      <div>
                        <p className="text-white text-xs font-bold font-mono uppercase">// Next step</p>
                        <p className="text-neutral-400 text-[10px] leading-relaxed">
                          We will sync raw mock clips on Frame.io during our strategical consultation call. Get your unedited cards ready!
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleResetForm}
                      className="px-6 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-neutral-300 text-xs font-sora font-bold rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>

                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

import { Project, Service, ProcessStep, Testimonial, PricingPackage } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'rohit-proj-1',
    title: 'Retention-Optimized Viral Short',
    category: 'reels',
    categoryLabel: 'Shorts & Reels',
    thumbnail: 'https://img.youtube.com/vi/tMozlKbWFwo/hqdefault.jpg',
    videoUrl: 'https://youtube.com/shorts/tMozlKbWFwo',
    duration: '00:34',
    software: ['Premiere Pro', 'After Effects'],
    results: '+1.2M Views • 85% Retention Rate',
    client: 'Creator Partner',
    description: 'A custom, retention-driven vertical video featuring dynamic animated subtitles, high-impact sound design foley, seamless quick-cuts, and precise visual pacing optimized for social feeds.',
    youtubeId: 'tMozlKbWFwo'
  },
  {
    id: 'rohit-proj-2',
    title: 'Premium Storytelling & Content Vlog',
    category: 'youtube',
    categoryLabel: 'YouTube Video',
    thumbnail: 'https://img.youtube.com/vi/BRd5bVe8zP0/hqdefault.jpg',
    videoUrl: 'https://youtu.be/BRd5bVe8zP0',
    duration: '10:15',
    software: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    results: '650k+ Views • CTR Increased by 14%',
    client: 'Tech & Vlog Creator',
    description: 'A complete long-form storytelling edit. Focuses on cinematic sound design, multi-track dialogue balancing, aesthetic visual timing, and bespoke grading.',
    youtubeId: 'BRd5bVe8zP0'
  },
  {
    id: 'rohit-proj-3',
    title: 'Aesthetic Cinema Montage Showcase',
    category: 'youtube',
    categoryLabel: 'YouTube Video',
    thumbnail: 'https://img.youtube.com/vi/x9ZgCJEtyQ0/hqdefault.jpg',
    videoUrl: 'https://youtu.be/x9ZgCJEtyQ0',
    duration: '08:40',
    software: ['Premiere Pro', 'DaVinci Resolve'],
    results: '320k+ Views • +22% Avg. Watch Time',
    client: 'Cinematic Travel Channel',
    description: 'A cinematic compilation featuring creative speed ramping, bespoke atmospheric foley soundscapes, and color grading optimized for modern rich-contrast styling.',
    youtubeId: 'x9ZgCJEtyQ0'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'srv-1',
    title: 'YouTube Storytelling Suite',
    description: 'Engaging, retention-optimized video editing tailored for professional YouTubers who want to grow their views and watch time.',
    features: [
      'High-retention structure & pacing',
      'Intelligent sound effects & music selection',
      'Custom styled intro/outro overlays',
      'Advanced zoom cuts and dynamic camera reframing',
      'Optimized exports for 4K / 1080p'
    ],
    iconName: 'Youtube',
    priceRange: '$350 - $800 / video',
    deliveryTime: '3-4 Days'
  },
  {
    id: 'srv-2',
    title: 'Viral Reels & Shorts Kit',
    description: 'Hyper-engaging vertical video edits featuring fast pacing, glowing animated captions, and sound triggers to boost viral reach.',
    features: [
      'Auto-captions with custom animation themes',
      'Sound effect design (swooshes, pops, glitches)',
      'Hook optimization (first 2-3 seconds focus)',
      'Subtle motion graphics & stickers',
      '9:16 optimized cinematic export'
    ],
    iconName: 'Smartphone',
    priceRange: '$75 - $150 / short',
    deliveryTime: '24-48 Hours'
  },
  {
    id: 'srv-3',
    title: 'High-Impact Brand Commercials',
    description: 'Premium advertising spots with industry-grade color grading, speed ramping, sound design, and bespoke motion graphics.',
    features: [
      'Premium DaVinci Resolve color grading',
      'Soundscapes & foley sound design integration',
      'Kinetic typography & graphic design overlay',
      'Speed ramping and smooth timing adjustments',
      'Ad platform aspect ratios (16:9, 1:1, 9:16)'
    ],
    iconName: 'Tv',
    priceRange: '$800 - $2,500 / ad',
    deliveryTime: '5-7 Days'
  },
  {
    id: 'srv-4',
    title: 'Color Grading & Correction',
    description: 'Transform flat camera logs into highly aesthetic, atmospheric masterpieces with custom LUT sets and exposure correction.',
    features: [
      'Log/Raw footage normalization',
      'Shot matching for multi-camera shoots',
      'Creative mood look creation (Teal/Orange, etc.)',
      'Skin tone tracking and correction',
      'HDR / SDR master optimization'
    ],
    iconName: 'Palette',
    priceRange: '$200 - $600 / project',
    deliveryTime: '2-3 Days'
  },
  {
    id: 'srv-5',
    title: 'Motion Graphics & Titling',
    description: 'Modern title cards, call-outs, HUD overlays, and explanatory graphics to simplify complex ideas beautifully.',
    features: [
      'Bespoke kinetic title sequences',
      'Technical UI/HUD tracking & callouts',
      'Lottie & SVG animations in 60fps',
      'Custom glitch & light sweep text effects',
      'Alpha-channel transparent exports'
    ],
    iconName: 'Sparkles',
    priceRange: '$150 - $500 / element',
    deliveryTime: '3-4 Days'
  },
  {
    id: 'srv-6',
    title: 'Podcast Highlights Pro',
    description: 'Convert 1-hour long podcast sessions into a series of snackable clips, multi-cam cuts, and full visual enhancements.',
    features: [
      'Multi-camera automated speaker switching',
      'Background noise removal & speech booster',
      'Dynamic audio spectrum waves',
      'Sponsorship integration overlays',
      'Intro, outro, and topic chapter inserts'
    ],
    iconName: 'Mic',
    priceRange: '$400 - $1,200 / episode',
    deliveryTime: '4-5 Days'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Strategic Consultation',
    description: 'We hop on a 20-minute call to discuss your creative brief, targeted audience, reference videos, pacing, sound vibes, and conversion objectives.',
    duration: 'Day 1',
    deliverables: ['Creative direction doc', 'Asset check list', 'Timeline agreement']
  },
  {
    step: 2,
    title: 'Footage Review & Selection',
    description: 'You upload flat footage / RAW cards to our secure high-speed frame cloud. I ingest, organize, sync double-system audio, and isolate prime shots.',
    duration: 'Day 1-2',
    deliverables: ['Footage assembly sheet', 'Rough select list']
  },
  {
    step: 3,
    title: 'Cinematic Editing',
    description: 'The real magic occurs. I build the story arc, apply color-grading passes, design motion graphics overlays, synchronize transitions, and compile premium foley.',
    duration: 'Day 2-4',
    deliverables: ['First Cut (Rough)', 'V1 Review Link (Frame.io)']
  },
  {
    step: 4,
    title: 'Collaborative Revision',
    description: 'Using Frame.io, you provide time-stamped comments directly on the video player. I execute your detailed feedback, fine-tuning frames to absolute perfection.',
    duration: 'Day 4-5',
    deliverables: ['Revised Draft', 'Final Audio mixdown']
  },
  {
    step: 5,
    title: 'Master Delivery',
    description: 'I compile and export your optimized masters in ProRes 422 or H.265 with maximum compression quality, complete with thumbnail assets if needed.',
    duration: 'Day 5',
    deliverables: ['Final 4K Master', 'Social aspect ratios', 'Project archive']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Sarah Jenkins',
    role: 'Founder',
    company: 'Sarah J. Tech',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    text: 'Working with Rohit Edits was a game-changer. Our retention rate shot up by 42% on YouTube in the first month! The sound effects and comedic pacing are absolutely spot on.',
    viewsGenerated: '1.2M+ Views Added'
  },
  {
    id: 't-2',
    name: 'David Zhao',
    role: 'Creative Director',
    company: 'Apex Media Agency',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    text: 'We commissioned three high-end commercial spots. The color grading and speed ramping gave our brand a premium feel that we could not achieve with previous editors. Absolute professional.',
    viewsGenerated: '+$140k Sales Driven'
  },
  {
    id: 't-3',
    name: 'Marcus Thorne',
    role: 'Creator',
    company: 'The Thorne Finance Show',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    text: 'He transforms standard 1-hour recordings into incredibly catchy 60-second viral goldmines. We gained 85k subscribers from just a dozen edited Shorts! Speed and communication are elite.',
    viewsGenerated: '12M+ Views Generated'
  },
  {
    id: 't-4',
    name: 'Elena Rostova',
    role: 'Marketing Lead',
    company: 'Velo Skate Co.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    text: 'The transition sequences and visual effects are breathtaking. He understands modern social trends perfectly and injects a sense of cinematic high fashion into commercial videos.',
    viewsGenerated: '8.4% Conversion Rate'
  }
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'pkg-1',
    name: 'Starter Creator',
    price: '$790',
    period: 'month',
    description: 'Perfect for content creators looking to consistently publish polished, highly engaging short-form content.',
    features: [
      '12x Short form videos / Reels / Tik-Toks',
      'Retention-focused caption animations',
      'Professional stock music & sound foley',
      'Up to 3 standard revisions per video',
      'Dedicated Slack communication channel',
      '48-hour standard delivery speed'
    ],
    isPopular: false,
    ctaText: 'Start Creator Tier',
    bestFor: 'TikTok, IG Reels, YT Shorts'
  },
  {
    id: 'pkg-2',
    name: 'Professional Channel',
    price: '$1,850',
    period: 'month',
    description: 'Our most popular tier. Full-service editing for active creators looking to dominate YouTube with premium storytelling.',
    features: [
      '4x Fully edited YouTube Videos (Up to 15 mins)',
      '6x Supporting Shorts / Reels compiled from footage',
      'Advanced kinetic title & motion graphics',
      'Pro DaVinci Resolve color grading look',
      'Unlimited adjustments (Frame.io sync)',
      'Dynamic sound design master mix',
      'Free high-CTR thumbnail concept asset'
    ],
    isPopular: true,
    ctaText: 'Scale My Channel Now',
    bestFor: 'Professional YouTube & Podcasts'
  },
  {
    id: 'pkg-3',
    name: 'Agency Elite / Ads',
    price: '$3,400',
    period: 'month',
    description: 'The ultimate production partnership. Custom tailored commercial ads, multi-cam podcasts, and high-converting marketing edits.',
    features: [
      '8x Extended length YouTube edits or 4 Commercials',
      'Unlimited Short Form vertical video cuts',
      'Bespoke visual graphics, HUD & green-screen tracking',
      'Cinematic soundscapes & audio engineering',
      'Priority 24h delivery express queue',
      'Asset storage, raw raw card backup for 6 months',
      'Full brand asset management integration'
    ],
    isPopular: false,
    ctaText: 'Partner with Elite Agency',
    bestFor: 'E-com Brands, Podcasts, Tech Startups'
  }
];

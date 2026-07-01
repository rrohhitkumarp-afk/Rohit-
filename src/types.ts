export interface Project {
  id: string;
  title: string;
  category: 'youtube' | 'reels' | 'commercial' | 'documentary' | 'motion-graphics';
  categoryLabel: string;
  thumbnail: string;
  videoUrl: string;
  rawVideoUrl?: string; // For the raw vs edited comparison
  duration: string;
  software: string[];
  results: string;
  client: string;
  description: string;
  youtubeId?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  iconName: string; // Dynamic icon rendering helper
  priceRange: string;
  deliveryTime: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  text: string;
  viewsGenerated?: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
  bestFor: string;
}

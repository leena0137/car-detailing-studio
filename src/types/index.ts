export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  price: number;
  duration: string;
  imageUrl: string;
  features: string[];
  benefits?: string[];
  active: boolean;
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export type ImageSection = 'all' | 'home' | 'services' | 'before_after' | 'gallery' | 'about' | 'process';

export interface WebsiteImage {
  id: string;
  key: string;
  name: string;
  section: string;
  imageUrl: string;
  altText: string;
  storagePath: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description?: string;
  order: number;
  active: boolean;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  photoUrl: string;
  rating: number;
  review: string;
  service: string;
  vehicleModel?: string;
  active: boolean;
  createdAt: string;
}

export interface BookingInquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  carModel: string;
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  message?: string;
  status: 'new' | 'contacted' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface StudioSettings {
  studioName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  openingHours: string;
  currencySymbol: string;
  instagramUrl?: string;
  facebookUrl?: string;
  youtubeUrl?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'staff';
}

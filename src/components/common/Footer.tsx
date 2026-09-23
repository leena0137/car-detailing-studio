import React from 'react';
import { Phone, Mail, MapPin, Clock, ArrowUpRight, Shield, Instagram, Facebook, Youtube, Sparkles } from 'lucide-react';
import { INITIAL_SETTINGS } from '../../services/initialData';
import { Service } from '../../types';

interface FooterProps {
  services: Service[];
  onNavigate: (view: string, param?: string) => void;
  onOpenBooking: (prefillService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  services,
  onNavigate,
  onOpenBooking,
}) => {
  return (
    <footer className="bg-[#F4F5F7] border-t border-neutral-200/80 pt-16 pb-12 text-neutral-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-neutral-200">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-neutral-950 flex items-center justify-center text-white font-bold text-sm tracking-widest">
                D
              </div>
              <span className="font-extrabold tracking-wider text-lg text-neutral-950 uppercase font-display">
                {INITIAL_SETTINGS.studioName}
              </span>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-sm">
              State-of-the-art automotive cosmetic refinement, certified 9H ceramic matrix coatings,
              jeweler-grade paint correction, and precision paint protection films for discerning automobile owners.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={INITIAL_SETTINGS.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-neutral-300 text-neutral-700 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={INITIAL_SETTINGS.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-neutral-300 text-neutral-700 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={INITIAL_SETTINGS.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white border border-neutral-300 text-neutral-700 flex items-center justify-center hover:bg-neutral-900 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-neutral-950 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-neutral-950 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-neutral-950 transition-colors">
                  Detailing Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('before-after')} className="hover:text-neutral-950 transition-colors">
                  Before & After Transformations
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="hover:text-neutral-950 transition-colors">
                  Automotive Gallery
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-neutral-950 transition-colors">
                  About Studio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-neutral-950 transition-colors">
                  Bookings & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-neutral-950 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm">
              {services.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <button
                    onClick={() => onNavigate('service-details', srv.slug)}
                    className="hover:text-neutral-950 transition-colors text-left truncate max-w-full block"
                  >
                    {srv.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Contact info */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-neutral-950 uppercase tracking-wider">Studio Concierge</h4>
            <div className="space-y-2.5 text-xs text-neutral-600">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                <span>{INITIAL_SETTINGS.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-neutral-800 shrink-0" />
                <a href={`tel:${INITIAL_SETTINGS.phone}`} className="hover:text-neutral-950">
                  {INITIAL_SETTINGS.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-neutral-800 shrink-0" />
                <a href={`mailto:${INITIAL_SETTINGS.email}`} className="hover:text-neutral-950">
                  {INITIAL_SETTINGS.email}
                </a>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <Clock className="w-4 h-4 text-neutral-800 shrink-0 mt-0.5" />
                <span>{INITIAL_SETTINGS.openingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Admin Portal access */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {INITIAL_SETTINGS.studioName}. All rights reserved. Precision Automotive Studio.</p>

          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1 text-neutral-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Showroom Certified
            </span>

            <button
              onClick={() => onNavigate('admin-login')}
              className="inline-flex items-center gap-1.5 text-neutral-600 hover:text-neutral-950 font-semibold transition-colors group"
            >
              <Shield className="w-3.5 h-3.5 text-amber-600 group-hover:scale-110 transition-transform" />
              <span>Admin CMS Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

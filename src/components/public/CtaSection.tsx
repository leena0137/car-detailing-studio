import React from 'react';
import { Calendar, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useWebsiteImages } from '../../hooks/useWebsiteImages';

interface CtaSectionProps {
  onOpenBooking: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenBooking }) => {
  const { getImageUrl } = useWebsiteImages();

  // CTA image managed directly via Website Images
  const ctaImageUrl = getImageUrl(
    'home_cta',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=85'
  );

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-neutral-200">
          {/* Background image with high-contrast, bright/subtle scrim */}
          <div className="absolute inset-0 z-0">
            <img
              src={ctaImageUrl}
              alt="Pristine vehicle in detailing showroom"
              className="w-full h-full object-cover"
            />
            {/* Gradient overlay keeping the section bright and readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/85 via-neutral-950/60 to-neutral-950/40 sm:from-neutral-950/90 sm:via-neutral-950/70 sm:to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 p-8 sm:p-14 lg:p-20 max-w-2xl text-left text-white space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-400/20 text-amber-300 border border-amber-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              Limited Bay Availability
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
              Ready to Give Your Car the Finish It Deserves?
            </h2>

            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed font-normal">
              Book your detailing service today and experience professional automotive care. Our team only takes a limited number of vehicles per week to guarantee uncompromised precision.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-base font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 shadow-xl transition-all hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5" />
                <span>Book Your Service</span>
              </button>

              <div className="text-xs text-neutral-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Satisfaction Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Calendar, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useWebsiteImages } from '../../hooks/useWebsiteImages';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenBooking,
  onExploreServices,
}) => {
  const { getImageUrl } = useWebsiteImages();

  // Read hero image strictly from Website Images data source
  const heroImageUrl = getImageUrl(
    'home_hero',
    'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1920&q=85'
  );

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#FAFAFA] overflow-hidden">
      {/* Subtle showroom background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-neutral-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Studio Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-neutral-200/90 shadow-sm text-xs font-semibold text-neutral-800">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span>Bangalore’s Premier Detailing Bay</span>
              <span className="text-neutral-300">|</span>
              <span className="text-amber-700 font-bold">Certified 9H Studio</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-950 font-display leading-[1.08]">
              Precision Detailing. <br />
              <span className="text-neutral-800">A Finish Worth Looking At.</span>
            </h1>

            {/* Supporting copy */}
            <p className="text-lg text-neutral-600 leading-relaxed max-w-xl font-normal">
              Professional car detailing, jeweler-grade paint correction, and certified ceramic surface protection crafted to keep your vehicle looking its absolute best.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-base font-semibold text-white bg-neutral-950 hover:bg-neutral-800 shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Book a Service</span>
              </button>

              <button
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-neutral-800 bg-white border border-neutral-300 hover:bg-neutral-50 hover:border-neutral-400 transition-all shadow-sm"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 text-neutral-500" />
              </button>
            </div>

            {/* Trust checkmarks */}
            <div className="pt-4 border-t border-neutral-200/60 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs font-medium text-neutral-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>Zero-Swirl Guarantee</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>Controlled Lighting Bays</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>Certified Master Detailers</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual from Admin Website Images */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Decorative Frame */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-neutral-200/90 bg-white aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src={heroImageUrl}
                  alt="Precision detailing sports car with mirror ceramic reflection"
                  className="w-full h-full object-cover transform hover:scale-102 transition-transform duration-700 ease-out"
                />

                {/* Floating Showcase Pill */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-white/95 backdrop-blur-md p-3.5 rounded-xl border border-neutral-200 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-neutral-950 text-amber-400 flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-neutral-950 block">Showroom Mirror Finish</span>
                      <span className="text-[11px] text-neutral-500 block">Controlled 5500K inspection lighting</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Backing subtle accent frame */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-neutral-200 to-amber-100 rounded-3xl -z-10 blur-[1px] opacity-70" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

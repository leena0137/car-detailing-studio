import React from 'react';
import { ShieldCheck, Award, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { useWebsiteImages } from '../../hooks/useWebsiteImages';

interface AboutSectionProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenBooking,
  onExploreServices,
}) => {
  const { getImageUrl } = useWebsiteImages();

  // Read About image strictly from Website Images
  const aboutImageUrl = getImageUrl(
    'home_about',
    'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1200&q=85'
  );

  return (
    <section id="about-section" className="py-20 lg:py-28 bg-white border-b border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image controlled through Website Images */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-neutral-200 aspect-[4/3] sm:aspect-[14/11] bg-neutral-100">
              <img
                src={aboutImageUrl}
                alt="Master detailer machine polishing luxury automobile paintwork"
                className="w-full h-full object-cover"
              />

              {/* Quality Seal Badge */}
              <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-neutral-200 shadow-xl max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-neutral-950 text-amber-400 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-sm font-extrabold text-neutral-950 block font-display">
                      5+ Years Mastery
                    </span>
                    <span className="text-xs text-neutral-500 block">
                      Dedicated to bespoke vehicle preservation
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Backdrop geometry */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-amber-100/60 to-neutral-200/50 rounded-3xl -z-10 blur-sm" />
          </div>

          {/* Right Column: Story & Philosophy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-neutral-800 bg-neutral-100 border border-neutral-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              About Our Studio
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 font-display tracking-tight leading-tight">
              Driven by Perfection. <br />
              Refined by Science.
            </h2>

            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
              Founded by passionate automobile purists, <strong>Detail Studio</strong> was created to redefine automotive surface refinement. We believe that true detailing is not simply washing away dirt—it is an exact discipline combining cosmetic optics, paint chemistry, and surgical machine polish work.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900">Our Studio Philosophy</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-0.5">
                    Clear coat is finite. We measure every panel with ultrasonic digital gauges to ensure we extract the deepest gloss while retaining maximum factory clear coat thickness.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="text-sm font-bold text-neutral-900">Atmospheric Climate Control</h4>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mt-0.5">
                    Our detailing bays are isolated from outdoor pollutants and dust, operating under humidity-regulated airflow for flawless ceramic bonding and clean PPF tucks.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-neutral-950 hover:bg-neutral-800 shadow-sm transition-all"
              >
                <span>Schedule a Studio Visit</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </button>

              <button
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-neutral-800 bg-white border border-neutral-300 hover:bg-neutral-50 transition-colors"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

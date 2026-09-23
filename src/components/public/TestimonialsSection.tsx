import React from 'react';
import { Star, Sparkles, Quote } from 'lucide-react';
import { useTestimonials } from '../../hooks/useTestimonials';

export const TestimonialsSection: React.FC = () => {
  const { activeTestimonials } = useTestimonials();

  return (
    <section id="testimonials-section" className="py-20 lg:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-neutral-800 bg-white border border-neutral-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Verified Customer Reviews
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 font-display tracking-tight">
            Trusted by Passionate Drivers
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Read firsthand experiences from sports car enthusiasts, daily commuters, and luxury car collectors.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeTestimonials.map((t) => (
            <div
              key={t.id}
              id={`testimonial_card_${t.id}`}
              className="bg-white p-7 rounded-2xl border border-neutral-200/90 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating ? 'text-amber-500 fill-amber-500' : 'text-neutral-200'
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-neutral-700 leading-relaxed italic">
                  "{t.review}"
                </p>
              </div>

              {/* Author & Service Meta */}
              <div className="pt-4 border-t border-neutral-100 flex items-center gap-3">
                <img
                  src={t.photoUrl}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border border-neutral-200"
                />
                <div className="overflow-hidden">
                  <h4 className="text-sm font-bold text-neutral-950 truncate">
                    {t.name}
                  </h4>
                  <p className="text-[11px] font-medium text-amber-700 truncate">
                    {t.service}
                  </p>
                  {t.vehicleModel && (
                    <p className="text-[10px] text-neutral-400 truncate">
                      {t.vehicleModel}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

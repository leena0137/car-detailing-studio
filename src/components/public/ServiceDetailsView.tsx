import React from 'react';
import { ArrowLeft, Check, Clock, Tag, Calendar, ShieldCheck, Sparkles, Phone } from 'lucide-react';
import { Service } from '../../types';
import { normalizeImageUrl, FALLBACK_SERVICE_IMAGE } from '../../utils/imageUrl';

interface ServiceDetailsViewProps {
  service: Service;
  onBack: () => void;
  onBook: (serviceName: string) => void;
}

export const ServiceDetailsView: React.FC<ServiceDetailsViewProps> = ({
  service,
  onBack,
  onBook,
}) => {
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(service.price);

  const safeImageUrl = normalizeImageUrl(service.imageUrl).url || FALLBACK_SERVICE_IMAGE;

  return (
    <div className="pt-28 pb-20 bg-[#FAFAFA] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb / Back button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-600 hover:text-neutral-950 mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to All Services</span>
        </button>

        <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-lg overflow-hidden">
          {/* Hero Banner / Image */}
          <div className="relative aspect-[21/9] sm:aspect-[21/8] overflow-hidden bg-neutral-900">
            <img
              src={safeImageUrl}
              alt={service.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-90"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_SERVICE_IMAGE;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 flex flex-wrap items-end justify-between gap-4 text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-white/20 backdrop-blur-md text-white mb-2">
                  <Tag className="w-3 h-3 text-amber-400" />
                  {service.category}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white">
                  {service.name}
                </h1>
              </div>

              <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-right">
                <span className="text-xs text-neutral-300 block font-medium">Standard Investment</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-display">
                  {formattedPrice}
                </span>
              </div>
            </div>
          </div>

          {/* Details Content Body */}
          <div className="p-6 sm:p-10 lg:p-12 space-y-12">
            {/* Quick Meta Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-neutral-50 border border-neutral-200/80">
              <div>
                <span className="text-xs text-neutral-500 font-medium block">Duration</span>
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-4 h-4 text-amber-600" />
                  {service.duration}
                </span>
              </div>
              <div>
                <span className="text-xs text-neutral-500 font-medium block">Warranty / Longevity</span>
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-1.5 mt-0.5">
                  <ShieldCheck className="w-4 h-4 text-amber-600" />
                  Studio Verified
                </span>
              </div>
              <div>
                <span className="text-xs text-neutral-500 font-medium block">Finish Type</span>
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-1.5 mt-0.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  High Gloss Hydrophobic
                </span>
              </div>
              <div>
                <span className="text-xs text-neutral-500 font-medium block">Facility</span>
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-1.5 mt-0.5">
                  Dust-Free Controlled Bay
                </span>
              </div>
            </div>

            {/* Description Section */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-neutral-950 font-display">
                About the Service
              </h2>
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-4xl">
                {service.fullDescription || service.shortDescription}
              </p>
            </div>

            {/* Two-Column Features & Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {/* Features Included */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-900">
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-950 font-display">
                    Included Process & Features
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {service.features && service.features.length > 0 ? (
                    service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-neutral-50 border border-neutral-100 text-sm text-neutral-800"
                      >
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">
                          ✓
                        </span>
                        <span className="font-medium">{feature}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-neutral-500">Standard studio detailing procedures apply.</p>
                  )}
                </div>
              </div>

              {/* Benefits for Your Vehicle */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-900">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-950 font-display">
                    Key Owner Benefits
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {(service.benefits && service.benefits.length > 0 ? service.benefits : [
                    'Significantly boosts resale value and physical aesthetics',
                    'Repels environmental fallout, acid rain, and bird etchings',
                    'Effortless maintenance washing with self-sheeting water contact',
                    'Preserves factory clear coat thickness with paint-safe techniques'
                  ]).map((benefit, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/40 border border-amber-100 text-sm text-neutral-800"
                    >
                      <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">
                        ★
                      </span>
                      <span className="font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Booking Action Box */}
            <div className="p-8 rounded-2xl bg-neutral-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-2xl font-bold font-display">
                  Ready to book {service.name}?
                </h4>
                <p className="text-sm text-neutral-300">
                  Select your preferred appointment slot. Our studio concierge will contact you immediately.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => onBook(service.name)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-md hover:shadow-lg"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book This Service</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

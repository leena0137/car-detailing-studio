import React from 'react';
import { Clock, Tag, ArrowRight, Sparkles } from 'lucide-react';
import { Service } from '../../types';
import { normalizeImageUrl, FALLBACK_SERVICE_IMAGE } from '../../utils/imageUrl';

interface ServiceCardProps {
  service: Service;
  onViewDetails: (slug: string) => void;
  onBook: (serviceName: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onViewDetails,
  onBook,
}) => {
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(service.price);

  const safeImageUrl = normalizeImageUrl(service.imageUrl).url || FALLBACK_SERVICE_IMAGE;

  return (
    <div
      id={`service_card_${service.id}`}
      className="group bg-white rounded-2xl border border-neutral-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
    >
      <div>
        {/* Card Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
          <img
            src={safeImageUrl}
            alt={service.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_SERVICE_IMAGE;
            }}
          />
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-white/95 backdrop-blur-md text-neutral-900 border border-neutral-200 shadow-sm">
              <Tag className="w-3 h-3 text-amber-600" />
              {service.category}
            </span>
          </div>

          {/* Featured pill if featured */}
          {service.featured && (
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase bg-neutral-950 text-white shadow-sm">
                <Sparkles className="w-3 h-3 text-amber-400" />
                Featured
              </span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-neutral-950 font-display tracking-tight group-hover:text-neutral-900 transition-colors">
              {service.name}
            </h3>
            <p className="text-sm text-neutral-600 line-clamp-2 mt-1.5 leading-relaxed">
              {service.shortDescription}
            </p>
          </div>

          {/* Pricing & Duration info */}
          <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-sm">
            <div>
              <span className="text-xs font-medium text-neutral-600 block">Starting from</span>
              <span className="text-xl font-extrabold text-neutral-950 font-display">
                {formattedPrice}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs font-medium text-neutral-600 block">Estimated Time</span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-neutral-800 bg-neutral-100 px-2.5 py-1 rounded-md mt-0.5">
                <Clock className="w-3 h-3 text-neutral-500" />
                {service.duration}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
        <button
          onClick={() => onViewDetails(service.slug)}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-neutral-800 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
        </button>

        <button
          onClick={() => onBook(service.name)}
          className="inline-flex items-center justify-center py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-neutral-950 hover:bg-neutral-800 transition-colors shadow-sm"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

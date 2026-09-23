import React, { useState, useMemo } from 'react';
import { Sparkles, Layers } from 'lucide-react';
import { Service } from '../../types';
import { ServiceCard } from './ServiceCard';

interface ServicesSectionProps {
  services: Service[];
  onViewDetails: (slug: string) => void;
  onBook: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  onViewDetails,
  onBook,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Extract unique categories from active services
  const categories = useMemo(() => {
    const set = new Set<string>();
    services.forEach((s) => {
      if (s.category) set.add(s.category);
    });
    return ['All', ...Array.from(set)];
  }, [services]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <section id="services-section" className="py-20 lg:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-neutral-800 bg-white border border-neutral-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Studio Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 font-display tracking-tight">
            Our Detailing Services
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Professional care for every part of your vehicle. Meticulous execution using certified compounds, nano-ceramic matrices, and hospital-grade steam extraction.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-neutral-950 text-white shadow-sm'
                  : 'bg-white text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 border border-neutral-200/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onViewDetails={onViewDetails}
                onBook={onBook}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-neutral-200 p-8">
            <Layers className="w-12 h-12 mx-auto text-neutral-300 mb-3" />
            <h3 className="text-lg font-bold text-neutral-900">No services found</h3>
            <p className="text-sm text-neutral-500 mt-1">
              There are currently no active services in the selected category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

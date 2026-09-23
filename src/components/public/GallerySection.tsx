import React, { useState, useMemo } from 'react';
import { Sparkles, Maximize2, X, Image as ImageIcon } from 'lucide-react';
import { useGallery } from '../../hooks/useGallery';
import { GalleryItem } from '../../types';

export const GallerySection: React.FC = () => {
  const { activeGallery } = useGallery();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>();
    activeGallery.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return ['All', ...Array.from(set)];
  }, [activeGallery]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return activeGallery;
    return activeGallery.filter((item) => item.category === selectedCategory);
  }, [activeGallery, selectedCategory]);

  return (
    <section id="gallery-section" className="py-20 lg:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-800 bg-white border border-neutral-200 px-3 py-1 rounded-full">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 font-display tracking-tight">
            Automotive Gallery
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            A curated gallery of recent supercar, sports car, and luxury SUV deliveries completed in our studio bay.
          </p>
        </div>

        {/* Category Pills */}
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

        {/* Responsive Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`gallery_card_${item.id}`}
                onClick={() => setActiveLightboxItem(item)}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-200 border border-neutral-200/80 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />

                {/* Hover overlay with details */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white">
                  <div className="self-end">
                    <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-amber-400 block mb-1">
                      {item.category}
                    </span>
                    <h4 className="text-sm font-bold text-white leading-snug">{item.title}</h4>
                    {item.description && (
                      <p className="text-xs text-neutral-300 line-clamp-1 mt-0.5">{item.description}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-neutral-200 p-8">
            <ImageIcon className="w-12 h-12 mx-auto text-neutral-300 mb-3" />
            <h3 className="text-lg font-bold text-neutral-900">No images available</h3>
            <p className="text-sm text-neutral-500 mt-1">
              Select another category or add photos in the Admin Gallery section.
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in"
          onClick={() => setActiveLightboxItem(null)}
        >
          <button
            onClick={() => setActiveLightboxItem(null)}
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close image preview"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxItem.imageUrl}
              alt={activeLightboxItem.title}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-4 text-center text-white max-w-xl">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block">
                {activeLightboxItem.category}
              </span>
              <h3 className="text-xl font-bold font-display mt-1">{activeLightboxItem.title}</h3>
              {activeLightboxItem.description && (
                <p className="text-sm text-neutral-300 mt-1">{activeLightboxItem.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

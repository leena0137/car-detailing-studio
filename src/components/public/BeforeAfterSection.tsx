import React from 'react';
import { Sparkles, CheckCircle } from 'lucide-react';
import { BeforeAfterSlider } from '../common/BeforeAfterSlider';
import { useWebsiteImages } from '../../hooks/useWebsiteImages';

export const BeforeAfterSection: React.FC = () => {
  const { getImageUrl } = useWebsiteImages();

  // Read images directly from website images store
  const beforeImage = getImageUrl(
    'before_after_01_before',
    'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80'
  );

  const afterImage = getImageUrl(
    'before_after_01_after',
    'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85'
  );

  return (
    <section id="before-after-section" className="py-20 lg:py-28 bg-white border-b border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-neutral-800 bg-neutral-100 border border-neutral-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Clear Coat Restoration
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 font-display tracking-tight">
            Before & After Transformations
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            See the optical transformation. Slide across to witness heavy swirl marks, clear coat oxidation, and wash scratches leveled into pristine mirror gloss.
          </p>
        </div>

        {/* The interactive slider */}
        <BeforeAfterSlider
          beforeImage={beforeImage}
          afterImage={afterImage}
          beforeAlt="Heavily swirled and scratched black paint before correction"
          afterAlt="Pristine wet-gloss ceramic reflection after 2-stage correction"
          servicePerformed="Multi-Stage Paint Correction & 9H Ceramic Matrix"
          vehicleType="Porsche 911 Carrera (Basalt Black Metallic)"
        />

        {/* Highlights under the slider */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12">
          <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200/80 space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-neutral-900">92% Defect Removal</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Diminishing micro-abrasives permanently level the clear coat without artificial glazes or fillers.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200/80 space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-neutral-900">Dual-Stage Polish</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Coarse wool leveling followed by fine foam jewel refinement to extract maximum color depth.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-neutral-50 border border-neutral-200/80 space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-bold text-neutral-900">Hydrophobic Glass Lock</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Finished with SiO2 ceramic barrier to seal the freshly clarified paint against environmental fallout.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

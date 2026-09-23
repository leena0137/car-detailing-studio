import React from 'react';
import { Search, Droplets, Sparkles, CheckCircle2 } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Vehicle Inspection',
      icon: Search,
      subtitle: 'Paint Depth & Swirl Mapping',
      description:
        'Comprehensive 360° inspection under 5500K CRI lighting. Digital micron gauge readings verify clear coat thickness before machine work.',
    },
    {
      step: '02',
      title: 'Deep Cleaning',
      icon: Droplets,
      subtitle: 'Multi-Stage Decontamination',
      description:
        'pH-neutral snow foam bath, iron fallout dissolution, clay bar decontamination, wheel barrel degreasing, and steam extraction.',
    },
    {
      step: '03',
      title: 'Detailing & Protection',
      icon: Sparkles,
      subtitle: 'Correction & Coating Matrix',
      description:
        'Jeweler-grade compounding and polish leveling, followed by certified 9H ceramic coating or precision computer-cut PPF installation.',
    },
    {
      step: '04',
      title: 'Final Quality Check',
      icon: CheckCircle2,
      subtitle: 'Infrared Curing & Delivery',
      description:
        'Infrared shortwave bake curing, secondary spot inspection, tire satin dress, and certificate of warranty handover.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white border-y border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-800 bg-neutral-100 px-3 py-1 rounded-full">
            Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 font-display tracking-tight">
            Our Detailing Process
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            A surgical 4-stage protocol designed for optical perfection and guaranteed paint safety.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((s, index) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="relative bg-neutral-50 p-7 rounded-2xl border border-neutral-200/90 flex flex-col justify-between space-y-4 group hover:bg-white hover:shadow-lg transition-all"
              >
                {/* Step Number Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-extrabold text-amber-600/80 font-display tracking-wider">
                    {s.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-800 group-hover:bg-neutral-950 group-hover:text-amber-400 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-neutral-950 font-display">
                    {s.title}
                  </h3>
                  <span className="text-xs font-semibold text-amber-700 uppercase tracking-wider block mt-0.5 mb-2">
                    {s.subtitle}
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

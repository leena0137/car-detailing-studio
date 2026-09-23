import React from 'react';
import { Car, Award, ShieldCheck, Star } from 'lucide-react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      id: 'stat_cars',
      icon: Car,
      value: '500+',
      label: 'Cars Detailed',
      description: 'Supercars, luxury sedans & performance SUVs',
    },
    {
      id: 'stat_years',
      icon: Award,
      value: '5+',
      label: 'Years Experience',
      description: 'Dedicated masters of automotive clear coat care',
    },
    {
      id: 'stat_detail',
      icon: ShieldCheck,
      value: '100%',
      label: 'Attention to Detail',
      description: 'Zero swirls, zero holograms, sealed perfection',
    },
    {
      id: 'stat_rating',
      icon: Star,
      value: '5.0★',
      label: 'Customer Satisfaction',
      description: 'Verified reviews from car enthusiasts & collectors',
    },
  ];

  return (
    <section className="py-12 bg-white border-y border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                id={item.id}
                className="flex flex-col items-center md:items-start text-center md:text-left space-y-2 group"
              >
                <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center text-neutral-800 mb-1 group-hover:bg-neutral-900 group-hover:text-amber-400 transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-neutral-950 font-display tracking-tight">
                  {item.value}
                </div>
                <div className="text-sm font-bold text-neutral-800">
                  {item.label}
                </div>
                <p className="text-xs text-neutral-500 max-w-[200px] leading-relaxed hidden sm:block">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

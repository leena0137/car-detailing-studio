import React from 'react';
import { ShieldCheck, UserCheck, Search, Sparkles, Droplets, CheckCircle2 } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  const benefits = [
    {
      id: 'benefit_products',
      icon: Droplets,
      title: 'Professional Products',
      description:
        'We exclusively apply certified 9H ceramic matrices, pH-neutral German decontamination snow foams, and self-healing TPU films.',
    },
    {
      id: 'benefit_experience',
      icon: UserCheck,
      title: 'Experienced Detailers',
      description:
        'Our master technicians are certified in rotary and dual-action micro-polishing, with over 5 years of supercar detailing mastery.',
    },
    {
      id: 'benefit_attention',
      icon: Search,
      title: 'Attention to Detail',
      description:
        'From digital paint thickness gauge inspections to micro-brushing AC vent crevices, not a single millimeter is overlooked.',
    },
    {
      id: 'benefit_finish',
      icon: Sparkles,
      title: 'Premium Finish',
      description:
        'Unrivaled optical reflection, intense color saturation, and a slick hydrophobic finish that turns heads in every light.',
    },
    {
      id: 'benefit_safe',
      icon: ShieldCheck,
      title: 'Paint-Safe Process',
      description:
        'Deionized filtered water, two-bucket grit-guard hand washes, and clear-coat preserving leveling techniques guarantee zero wash marring.',
    },
    {
      id: 'benefit_pricing',
      icon: CheckCircle2,
      title: 'Transparent Pricing',
      description:
        'All estimates and packages are completely upfront. No surprise fees, no hidden add-ons, and detailed panel-by-panel consultations.',
    },
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100/70 px-3 py-1 rounded-full">
            The Detail Studio Standard
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950 font-display tracking-tight">
            Why Choose Us
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            We operate an automotive laboratory, not a generic car wash. Every technique is calibrated to preserve your vehicle's structural clear coat and value.
          </p>
        </div>

        {/* 6 Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.id}
                id={b.id}
                className="bg-white p-8 rounded-2xl border border-neutral-200/90 shadow-sm hover:shadow-md transition-all duration-300 space-y-4 group hover:-translate-y-0.5"
              >
                <div className="w-12 h-12 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-900 group-hover:bg-neutral-950 group-hover:text-amber-400 transition-colors">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-neutral-950 font-display">
                  {b.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {b.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

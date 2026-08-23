import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Package, ShieldCheck, Check } from 'lucide-react';
import { ASSETS } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';
import { scrollToSection } from '@/utils/scrollToSection';

const serviceDirectory = [
  {
    number: '01',
    title: 'Residential Moving',
    subtitle: 'Apartments, Condos, Single-Family Homes & Townhouses',
    description: 'Professional support for moving between homes, apartments, condos, and other residential spaces. We take care of heavy furniture, awkward corners, and multiple flights of stairs so you do not have to stress.',
    features: [
      'Room-to-room handling and furniture positioning',
      'Protective techniques for walls, door frames, and floors',
      'Flexible options for small apartments to large homes',
      'Edmonton and nearby community relocations',
    ],
    image: ASSETS.hero,
    alt: 'Sterling Movers truck outside residential home in Edmonton',
    icon: Truck,
  },
  {
    number: '02',
    title: 'Packing & Preparation',
    subtitle: 'Organized Belongings & Box Readiness',
    description: 'Get your move organized with practical preparation and packing support. Proper boxing and cushioning make the entire moving day faster, safer, and significantly more controlled.',
    features: [
      'Guidance on box sizing, weight distribution, and labeling',
      'Preparation for fragile household items',
      'Organized staging for streamlined truck loading',
      'Advice tailored to your move timeline',
    ],
    image: ASSETS.boxes,
    alt: 'Moving boxes neatly prepared for relocation',
    icon: Package,
  },
  {
    number: '03',
    title: 'Loading & Unloading',
    subtitle: 'Strategic Stacking & Heavy Lifting',
    description: 'Professional help with the physical work of preparing, loading, unloading, and handling moving items. Our team ensures truck space is utilized securely and weight is properly balanced.',
    features: [
      'Safe heavy lifting of appliances, sofas, and bed frames',
      'Strategic truck loading to prevent transit shifting',
      'Direct unloading and placement into designated rooms',
      'Dependable muscle ready for long moving days',
    ],
    image: ASSETS.loading,
    alt: 'Movers loading moving truck in Edmonton',
    icon: ShieldCheck,
  },
];

export const ServiceOverview: React.FC = () => {
  const handleQuoteClick = () => {
    scrollToSection('quote');
  };

  return (
    <section className="py-20 lg:py-28 bg-[#F7F9FC] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <SectionLabel className="mb-4">
            Service Directory
          </SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.12] mb-4">
            Tailored solutions for every stage of your move.
          </h2>
          <p className="text-base sm:text-lg text-sterling-text-muted leading-relaxed">
            Whether you need a complete moving crew or targeted loading assistance, Sterling Movers delivers practical, reliable support throughout Edmonton.
          </p>
        </div>

        {/* In-depth Service Blocks */}
        <div className="flex flex-col gap-12 lg:gap-16">
          {serviceDirectory.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 1;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-3xl p-6 sm:p-8 lg:p-12 border border-[#0A1B31]/10 shadow-[0_10px_30px_rgba(7,20,38,0.05)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Content Side */}
                <div className={`lg:col-span-6 flex flex-col items-start ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold font-editorial italic text-[#1769C2]">
                      {service.number}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#071426] mb-1">
                    {service.title}
                  </h3>
                  
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1769C2] mb-4">
                    {service.subtitle}
                  </div>

                  <p className="text-base text-sterling-text-muted leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Bullet points */}
                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-[#071426] font-medium">
                        <span className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleQuoteClick}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-semibold text-sm transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <span>Request Quote for {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Image Side */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/11] bg-slate-100 border border-[#0A1B31]/10 group">
                    <img
                      src={service.image}
                      alt={service.alt}
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/30 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Note */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-[#0A1B31]/10 text-center">
          <p className="text-sm text-sterling-text-muted">
            Have custom items or unique requirements? <span className="font-semibold text-[#071426]">Discuss your specific requirements with Sterling Movers</span> by calling <a href="tel:8255565488" className="text-[#1769C2] font-bold hover:underline">825-556-5488</a>.
          </p>
        </div>

      </div>
    </section>
  );
};

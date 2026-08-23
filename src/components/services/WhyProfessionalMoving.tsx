import React from 'react';
import { motion } from 'framer-motion';
import { SectionLabel } from '@/components/common/SectionLabel';
import { HeartPulse, LayoutList, Smile } from 'lucide-react';

const reasons = [
  {
    icon: HeartPulse,
    number: '01',
    title: 'Less physical strain',
    description: 'Moving can be demanding. Professional support can take some of the heavy physical work off your shoulders, preventing fatigue and injury.',
  },
  {
    icon: LayoutList,
    number: '02',
    title: 'More organization',
    description: 'A planned approach helps keep the moving day focused and manageable, ensuring boxes and heavy furniture are handled in a structured order.',
  },
  {
    icon: Smile,
    number: '03',
    title: 'More confidence',
    description: 'Clear communication and professional handling can make the transition feel less overwhelming so you can settle in with peace of mind.',
  },
];

export const WhyProfessionalMoving: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <SectionLabel className="mb-4">
            The Difference
          </SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.12] mb-4">
            Why work with a professional moving team?
          </h2>
          <p className="text-base text-sterling-text-muted leading-relaxed">
            Hiring capable movers is about protecting your time, energy, and peace of mind on one of the busiest days of your year.
          </p>
        </div>

        {/* 3 Large Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 sm:p-10 rounded-3xl bg-[#F7F9FC] border border-[#0A1B31]/10 flex flex-col justify-between hover:border-[#1769C2]/30 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-3xl font-bold font-editorial italic text-[#1769C2]">
                      {item.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-white text-[#1769C2] shadow-sm flex items-center justify-center group-hover:bg-[#1769C2] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-[#071426] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-base text-sterling-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

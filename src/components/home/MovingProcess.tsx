import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';
import { PhoneCall, CalendarCheck, Truck, Home } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Tell us what you need',
    description: 'Get in touch with moving dates, property types, and specific furniture or box requirements.',
    icon: PhoneCall,
  },
  {
    number: '02',
    title: 'Plan the move',
    description: 'Coordinate timing, discuss packing preparation, and ensure everyone is aligned on moving day logistics.',
    icon: CalendarCheck,
  },
  {
    number: '03',
    title: 'Move with care',
    description: 'Our movers handle the heavy lifting, loading, and safe transport to keep your belongings protected.',
    icon: Truck,
  },
  {
    number: '04',
    title: 'Settle in',
    description: 'We unload your items at the destination, placing furniture and boxes right where you need them.',
    icon: Home,
  },
];

export const MovingProcess: React.FC = () => {
  return (
    <section id="process" className="py-20 lg:py-32 bg-[#F7F9FC] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <SectionLabel className="mb-4">
            How It Works
          </SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.1]">
            From planning to moving day.
          </h2>
          <p className="text-base text-sterling-text-muted mt-4 leading-relaxed">
            A straightforward 4-step process designed to remove the guesswork and keep your Edmonton move organized.
          </p>
        </div>

        {/* Sticky Visual & Steps Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Sticky Visual */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(7,20,38,0.1)] border border-[#0A1B31]/10 bg-white">
              <div className="aspect-[4/3] sm:aspect-[1/1] overflow-hidden">
                <img
                  src={ASSETS.loading}
                  alt="Professional movers loading boxes into a moving truck"
                  className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6 bg-white border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1769C2] mb-1">
                  <span>Execution & Loading</span>
                </div>
                <p className="text-sm font-semibold text-[#071426]">
                  Every move organized with precision and steady teamwork.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Process Steps */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="p-6 sm:p-8 rounded-3xl bg-white border border-[#0A1B31]/10 shadow-sm hover:shadow-md hover:border-[#1769C2]/30 transition-all duration-300 relative group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                    <div className="flex items-center gap-3 sm:flex-col sm:items-center shrink-0">
                      <span className="text-3xl sm:text-4xl font-bold font-editorial italic text-[#1769C2]">
                        {step.number}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="flex-grow pt-1">
                      <h3 className="text-xl font-bold text-[#071426] mb-2 group-hover:text-[#1769C2] transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-sterling-text-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

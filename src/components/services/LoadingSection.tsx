import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';
import { ArrowRight, Box, MoveRight, Truck, Home } from 'lucide-react';
import { scrollToSection } from '@/utils/scrollToSection';

const sequenceSteps = [
  {
    step: '01',
    title: 'Prepare',
    description: 'Staging boxed items and furniture for orderly loading.',
    icon: Box,
  },
  {
    step: '02',
    title: 'Load',
    description: 'Distributing weight and securing items inside the truck.',
    icon: MoveRight,
  },
  {
    step: '03',
    title: 'Transport',
    description: 'Moving carefully along Edmonton roads to the destination.',
    icon: Truck,
  },
  {
    step: '04',
    title: 'Unload',
    description: 'Placing boxes and furniture directly into requested rooms.',
    icon: Home,
  },
];

export const LoadingSection: React.FC = () => {
  const handleDiscussClick = () => {
    scrollToSection('quote');
  };

  return (
    <section className="py-20 lg:py-32 bg-[#071426] text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#1769C2]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <SectionLabel light className="mb-4">
            Loading & Transport
          </SectionLabel>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.12] mb-5">
            From the first box to the final unload.
          </h2>

          <p className="text-base sm:text-lg text-sterling-silver-300 leading-relaxed max-w-2xl">
            A continuous, coordinated sequence ensuring your goods are loaded logically, transported with care, and placed right where they belong.
          </p>
        </div>

        {/* Visual Banner */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl mb-12 lg:mb-16 bg-slate-900"
        >
          <div className="aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden">
            <img
              src={ASSETS.loading}
              alt="Sterling Movers loading truck systematically"
              className="w-full h-full object-cover object-center transform transition-transform duration-700 hover:scale-[1.02]"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* 4-Step Horizontal Sequence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {sequenceSteps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col justify-between hover:bg-white/[0.08] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold font-editorial italic text-sterling-blue-400">
                      {item.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-sterling-silver-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <button
            onClick={handleDiscussClick}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#2385E8] hover:bg-[#1769C2] text-white font-bold text-base transition-all duration-200 shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Discuss Your Move</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

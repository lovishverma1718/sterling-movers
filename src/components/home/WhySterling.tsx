import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, CheckCircle2, Users } from 'lucide-react';
import { ASSETS } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';

const trustCards = [
  {
    icon: Shield,
    title: 'Professional',
    description: 'Equipped to handle the heavy, awkward, and demanding parts of moving day with calm capability.',
  },
  {
    icon: Sparkles,
    title: 'Careful',
    description: 'Treating your furniture, boxes, and residential property with the attentiveness they deserve.',
  },
  {
    icon: CheckCircle2,
    title: 'Straightforward',
    description: 'Clear communication, reliable timing, and a focused local team serving Edmonton moves.',
  },
];

export const WhySterling: React.FC = () => {
  return (
    <section id="why-sterling" className="py-20 lg:py-32 bg-[#071426] text-white relative overflow-hidden">
      {/* Soft radial blue glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#1769C2]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#2385E8]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <SectionLabel light className="mb-4">
            Why Sterling Movers
          </SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.12] mb-5">
            Choose the team that treats your move like it matters.
          </h2>
          <p className="text-base sm:text-lg text-sterling-silver-300 leading-relaxed max-w-2xl">
            When you hire Sterling Movers Inc., you get a dedicated, hardworking Edmonton crew ready to handle the heavy lifting, load your truck safely, and support your relocation every step of the way.
          </p>
        </div>

        {/* Authentic Team Photo Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[28px] overflow-hidden border border-white/15 shadow-2xl mb-12 lg:mb-16 bg-slate-900"
        >
          <div className="aspect-[16/9] sm:aspect-[21/9] md:aspect-[21/9] w-full overflow-hidden">
            <img
              src={ASSETS.team}
              alt="Sterling Movers team beside a moving truck in Edmonton"
              className="w-full h-full object-cover object-center transform transition-transform duration-700 hover:scale-[1.02]"
              loading="lazy"
            />
          </div>

          {/* Subdued overlay label preserving all team members */}
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
            <div className="bg-[#071426]/85 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-xl flex items-center gap-2.5 shadow-lg">
              <Users className="w-4 h-4 text-sterling-blue-400" />
              <span className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                Authentic Sterling Movers Edmonton Team
              </span>
            </div>
          </div>
        </motion.div>

        {/* 3 Trust Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {trustCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 rounded-3xl bg-white/[0.04] border border-white/10 hover:border-white/20 hover:bg-white/[0.07] transition-all duration-300 backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#1769C2]/20 border border-sterling-blue-400/30 text-sterling-blue-400 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm text-sterling-silver-300 leading-relaxed">
                    {card.description}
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

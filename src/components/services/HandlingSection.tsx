import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Layers, Users2 } from 'lucide-react';
import { ASSETS } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Careful handling',
    description: 'Thoughtful protection and steady maneuvering around tight door frames, hallways, and stairs.',
  },
  {
    icon: Layers,
    title: 'Organized loading',
    description: 'Balancing weight and securing boxes and furniture properly inside the moving vehicle.',
  },
  {
    icon: Users2,
    title: 'Moving-day support',
    description: 'Reliable teamwork so you are not left carrying heavy or awkward items alone.',
  },
];

export const HandlingSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#F7F9FC] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Copy & 3 Benefits */}
          <div className="lg:col-span-6 flex flex-col items-start order-2 lg:order-1">
            <SectionLabel className="mb-4">
              Careful Execution
            </SectionLabel>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.12] mb-5">
              Professional hands for the heavy work.
            </h2>

            <p className="text-base sm:text-lg text-sterling-text-muted leading-relaxed mb-8">
              Moving furniture and boxes is physically demanding. A professional moving team can help reduce the physical workload while keeping the process organized.
            </p>

            {/* 3 Benefits Cards */}
            <div className="flex flex-col gap-4 w-full">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="p-5 rounded-2xl bg-white border border-[#0A1B31]/10 shadow-sm flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#071426] mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-sterling-text-muted leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(7,20,38,0.1)] border border-[#0A1B31]/10 bg-slate-100 group">
              <div className="aspect-[4/3] sm:aspect-[16/12] overflow-hidden">
                <img
                  src={ASSETS.moversSofa}
                  alt="Professional movers carrying a sofa with proper lifting technique"
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/50 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="text-xs font-bold uppercase tracking-widest text-sterling-blue-400 mb-1">
                  Team Handling
                </div>
                <div className="text-sm font-semibold">
                  Trained for synchronized lifting and mindful indoor care.
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

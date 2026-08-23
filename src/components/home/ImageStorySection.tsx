import React from 'react';
import { motion } from 'framer-motion';
import { ASSETS } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';
import { CheckCircle2 } from 'lucide-react';

const principles = [
  {
    number: '01',
    title: 'Careful handling',
    description: 'Protecting furniture, doorways, and boxes with deliberate moving techniques.',
  },
  {
    number: '02',
    title: 'Professional execution',
    description: 'Working steadily with proper lifting and transport methods to reduce hassle.',
  },
  {
    number: '03',
    title: 'A smoother moving day',
    description: 'Giving you room to focus on your family or business rather than the heavy lifting.',
  },
];

export const ImageStorySection: React.FC = () => {
  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(7,20,38,0.12)] border border-[#0A1B31]/10 bg-slate-100 group">
              <div className="aspect-[4/3] sm:aspect-[16/12] overflow-hidden">
                <img
                  src={ASSETS.moversSofa}
                  alt="Professional movers carrying a sofa through a home with care"
                  className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Image Badge */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto">
                <div className="liquid-glass rounded-2xl px-4 py-3 shadow-md flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1769C2] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#071426]">
                    Respectful in-home handling and care
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Copy & Principles */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionLabel className="mb-5">
                Care in Every Move
              </SectionLabel>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.12] mb-6"
            >
              Moving is more than getting from one place to another.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-sterling-text-muted leading-relaxed mb-10"
            >
              Your belongings matter. A professional moving team helps turn a physically demanding day into a process that feels more organized, deliberate, and manageable.
            </motion.p>

            {/* Vertical Numbered Principles */}
            <div className="flex flex-col gap-6 w-full">
              {principles.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-4 sm:gap-6 p-4 sm:p-5 rounded-2xl bg-[#F7F9FC] border border-[#0A1B31]/5 hover:border-[#1769C2]/30 transition-colors"
                >
                  <span className="text-xl sm:text-2xl font-bold font-editorial italic text-[#1769C2] w-8">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#071426] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-sterling-text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

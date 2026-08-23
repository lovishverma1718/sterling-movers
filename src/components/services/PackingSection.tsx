import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, PackageCheck } from 'lucide-react';
import { ASSETS } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';
import { scrollToSection } from '@/utils/scrollToSection';

const checklistItems = [
  {
    title: 'Organize belongings',
    description: 'Group items by room and purpose to simplify unpacking.',
  },
  {
    title: 'Prepare sturdy boxes',
    description: 'Use quality moving cartons with secure taping top and bottom.',
  },
  {
    title: 'Protect important items',
    description: 'Cushion fragile dishware, electronics, and keepsakes carefully.',
  },
  {
    title: 'Plan loading order',
    description: 'Stage heavy furniture first and essential boxes last for easy access.',
  },
  {
    title: 'Coordinate moving day',
    description: 'Clear pathways, ensure parking/loading access, and confirm timing.',
  },
];

export const PackingSection: React.FC = () => {
  const handleAskPacking = () => {
    scrollToSection('quote');
  };

  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Box Staging */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(7,20,38,0.08)] border border-[#0A1B31]/10 bg-[#F7F9FC] p-4 sm:p-8 group">
              <div className="aspect-[4/3] sm:aspect-[16/12] overflow-hidden rounded-2xl">
                <img
                  src={ASSETS.boxes}
                  alt="Moving boxes prepared for relocation in Edmonton"
                  className="w-full h-full object-contain transform transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Floating advice tag */}
              <div className="mt-4 p-4 rounded-2xl bg-white border border-[#0A1B31]/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center shrink-0">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#071426]">Structured Preparation</div>
                  <div className="text-xs text-sterling-text-muted">Consistent box sizes make truck stacking faster and safer</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Copy and Checklist */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionLabel className="mb-4">
                Prepare
              </SectionLabel>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.12] mb-5"
            >
              A smoother move starts before moving day.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-sterling-text-muted leading-relaxed mb-8"
            >
              Good preparation can make the moving process feel more controlled. Use Sterling Movers to discuss the support you need for packing and getting belongings ready.
            </motion.p>

            {/* Checklist */}
            <div className="flex flex-col gap-3.5 w-full mb-8">
              {checklistItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F7F9FC] border border-[#0A1B31]/5"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1769C2] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-bold text-[#071426]">{item.title}: </span>
                    <span className="text-sm text-sterling-text-muted">{item.description}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <button
              onClick={handleAskPacking}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-semibold text-base transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>Ask About Packing Support</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

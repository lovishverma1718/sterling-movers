import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MessageSquare, Boxes, MapPin } from 'lucide-react';

const trustItems = [
  {
    icon: ShieldCheck,
    title: 'Professional Handling',
    description: 'Deliberate care with furniture and packed items.',
  },
  {
    icon: MessageSquare,
    title: 'Clear Communication',
    description: 'Straightforward planning and moving day coordination.',
  },
  {
    icon: Boxes,
    title: 'Moving Support',
    description: 'Practical help from first box to final destination.',
  },
  {
    icon: MapPin,
    title: 'Edmonton-Based Service',
    description: 'Local moving team serving Edmonton & surrounding areas.',
  },
];

export const TrustStrip: React.FC = () => {
  return (
    <section className="bg-white border-y border-[#0A1B31]/10 relative z-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-8 lg:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#0A1B31]/10">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-start gap-4 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm md:text-base font-bold text-[#071426]">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-sterling-text-muted mt-0.5 leading-snug">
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

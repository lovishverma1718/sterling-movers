import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowDown, Sparkles } from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';
import { scrollToSection } from '@/utils/scrollToSection';

export const ServicesHero: React.FC = () => {
  const handleJumpToQuote = () => {
    scrollToSection('quote');
  };

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 lg:pt-44 lg:pb-24 bg-white overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#2385E8]/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Top Header */}
        <div className="max-w-3xl mb-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionLabel className="mb-4">
              Our Services
            </SectionLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-bold text-[#071426] tracking-tight leading-[1.05] mb-6"
          >
            Everything starts with a better moving plan.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg md:text-xl text-sterling-text-muted leading-relaxed max-w-2xl mb-8"
          >
            Explore the moving support Sterling Movers Inc. can provide and find the right starting point for your residential or commercial move in Edmonton.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={handleJumpToQuote}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>Jump to Quote Form</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <a
              href={COMPANY_INFO.phoneTel}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0A1B31] border border-[#CBD3DC] font-semibold text-sm sm:text-base transition-all duration-200"
            >
              <Phone className="w-4 h-4 text-[#1769C2] fill-current" />
              <span>Call {COMPANY_INFO.phone}</span>
            </a>
          </motion.div>
        </div>

        {/* Large Horizontal Composition Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[28px] overflow-hidden shadow-[0_25px_60px_-15px_rgba(7,20,38,0.14)] border border-[#0A1B31]/10 bg-slate-100"
        >
          <div className="aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden">
            <img
              src={ASSETS.loading}
              alt="Sterling Movers loading boxes and furniture into moving truck in Edmonton"
              className="w-full h-full object-cover object-center transform transition-transform duration-700 hover:scale-[1.02]"
              loading="eager"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/70 via-transparent to-transparent pointer-events-none" />

          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#2385E8] text-white flex items-center justify-center font-bold text-sm shadow-md">
                <Sparkles className="w-4 h-4" />
              </span>
              <div className="text-white">
                <div className="text-sm font-bold">Comprehensive Moving Support</div>
                <div className="text-xs text-white/80">From initial packing to final unloading in Edmonton</div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-xs font-semibold text-white/90 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-md border border-white/20">
              Edmonton, Canada
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

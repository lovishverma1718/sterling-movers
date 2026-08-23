import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, ShieldCheck, MapPin } from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';
import { scrollToSection } from '@/utils/scrollToSection';

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  const handleQuoteClick = () => {
    navigate('/services');
    setTimeout(() => {
      scrollToSection('quote');
    }, 150);
  };

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 lg:pt-44 lg:pb-28 overflow-hidden bg-white">
      {/* Background subtle grid pattern and soft glow */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-60" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2385E8]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-[#1769C2]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <SectionLabel className="mb-5">
                Edmonton Moving & Relocation
              </SectionLabel>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] xl:text-[76px] font-bold text-[#071426] tracking-[-0.035em] leading-[1.02] mb-6"
            >
              Move with confidence.
              <span className="block mt-2 font-normal text-[#173B68] font-editorial italic text-3xl sm:text-4xl md:text-5xl lg:text-[58px] xl:text-[64px] tracking-normal">
                Leave the heavy lifting to Sterling.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg md:text-xl text-sterling-text-muted max-w-xl leading-relaxed mb-8"
            >
              Professional moving services built around careful handling, dependable execution, and a smoother move from start to finish.
            </motion.p>

            {/* CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-8"
            >
              <button
                onClick={handleQuoteClick}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-semibold text-base transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer group"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href={COMPANY_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white hover:bg-[#F3F6F9] text-[#0A1B31] border border-[#CBD3DC] hover:border-[#9CA8B5] font-semibold text-base transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-[#1769C2] fill-current" />
                <span>Call {COMPANY_INFO.phone}</span>
              </a>
            </motion.div>

            {/* Trust Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex items-center gap-2 text-xs sm:text-sm text-sterling-text-muted font-medium"
            >
              <MapPin className="w-4 h-4 text-[#1769C2]" />
              <span>Serving Edmonton and surrounding areas</span>
            </motion.div>
          </div>

          {/* Right Column: Hero Image Composition */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-[28px] overflow-hidden shadow-[0_25px_60px_-15px_rgba(7,20,38,0.18)] border border-[#0A1B31]/10 bg-slate-100 group"
            >
              {/* Main Photograph */}
              <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] xl:aspect-[16/11] overflow-hidden">
                <img
                  src={ASSETS.hero}
                  alt="Sterling Movers truck and moving boxes outside a residential property in Edmonton"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              {/* Gradient overlay for bottom corner badge */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/60 via-transparent to-transparent opacity-60 pointer-events-none" />

              {/* Floating Reassurance Badge */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto max-w-sm">
                <div className="liquid-glass rounded-2xl p-4 sm:p-5 shadow-lg border border-white/40">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#0A1B31] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <ShieldCheck className="w-5 h-5 text-sterling-blue-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-xs sm:text-sm font-bold text-[#071426]">
                          Professional Moving Support
                        </h3>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <p className="text-xs text-sterling-text-muted mt-0.5 leading-snug">
                        Careful handling. Dependable local service across Edmonton.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

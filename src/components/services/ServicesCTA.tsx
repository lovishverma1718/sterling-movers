import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Phone, ShieldCheck } from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '@/constants/assets';
import { scrollToSection } from '@/utils/scrollToSection';

export const ServicesCTA: React.FC = () => {
  const handleQuoteClick = () => {
    scrollToSection('quote');
  };

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[32px] overflow-hidden bg-[#071426] text-white shadow-2xl border border-white/10"
        >
          {/* Subtle glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2385E8]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-stretch">
            
            {/* Left Content */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-[0.16em] text-sterling-blue-400 mb-6">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Edmonton Moving Services</span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-4">
                  Make the next move a little easier.
                </h2>

                <p className="text-base sm:text-lg text-sterling-silver-300 leading-relaxed max-w-xl mb-8">
                  Start with a conversation about what you need. From single-item transport to full house transitions, we are here to support you.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
                  <button
                    onClick={handleQuoteClick}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#2385E8] hover:bg-[#1769C2] text-white font-bold text-base transition-all duration-200 shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer group"
                  >
                    <span>Request a Quote</span>
                    <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                  </button>

                  <a
                    href={COMPANY_INFO.phoneTel}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Phone className="w-4 h-4 text-sterling-blue-400 fill-current" />
                    <span>Call {COMPANY_INFO.phone}</span>
                  </a>
                </div>
              </div>

              <div className="text-xs text-sterling-silver-400 pt-6 border-t border-white/10">
                Sterling Movers Inc. • Professional local moving services in Edmonton, Alberta.
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[440px] overflow-hidden">
              <img
                src={ASSETS.hero}
                alt="Sterling Movers truck ready for relocation"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#071426] via-[#071426]/30 to-transparent pointer-events-none" />
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, Clock, Sparkles } from 'lucide-react';
import { ASSETS, COMPANY_INFO } from '@/constants/assets';
import { scrollToSection } from '@/utils/scrollToSection';

export const QuoteCTA: React.FC = () => {
  const navigate = useNavigate();

  const handleQuoteClick = () => {
    navigate('/services');
    setTimeout(() => {
      scrollToSection('quote');
    }, 150);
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
          {/* Subtle blue glow */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#2385E8]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-stretch">
            
            {/* Left Content Area */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-[0.16em] text-sterling-blue-400 mb-6">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Start Your Moving Plan</span>
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.1] mb-5">
                  Ready to make your move?
                </h2>

                <p className="text-base sm:text-lg text-sterling-silver-300 leading-relaxed max-w-xl mb-8">
                  Tell Sterling Movers what you're planning and get the conversation started. We provide dependable, straightforward moving and loading assistance across Edmonton.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
                  <button
                    onClick={handleQuoteClick}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#2385E8] hover:bg-[#1769C2] text-white font-bold text-base transition-all duration-200 shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer group"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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

              {/* Sub-note */}
              <div className="flex items-center gap-2 text-xs sm:text-sm text-sterling-silver-400 pt-6 border-t border-white/10">
                <Clock className="w-4 h-4 text-sterling-blue-400 shrink-0" />
                <span>Quick quote turnaround & personalized moving support in Edmonton.</span>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-[460px] overflow-hidden">
              <img
                src={ASSETS.loading}
                alt="Movers loading truck for relocation"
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

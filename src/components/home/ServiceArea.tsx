import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, ArrowRight, Navigation, Check } from 'lucide-react';
import { COMPANY_INFO } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';
import { useNavigate } from 'react-router-dom';
import { scrollToSection } from '@/utils/scrollToSection';

export const ServiceArea: React.FC = () => {
  const navigate = useNavigate();

  const handleTalkClick = () => {
    navigate('/services');
    setTimeout(() => {
      scrollToSection('quote');
    }, 150);
  };

  const neighborhoods = [
    'Downtown Edmonton',
    'Strathcona & Old Strathcona',
    'Oliver & Grandin',
    'Windermere & Terwillegar',
    'Glenora & Westmount',
    'Summerside & Mill Woods',
    'St. Albert & Sherwood Park Area',
    'Spruce Grove & Leduc Area',
  ];

  return (
    <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Information */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <SectionLabel className="mb-4">
              Service Area
            </SectionLabel>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.12] mb-5">
              Moving in Edmonton?
            </h2>

            <p className="text-base sm:text-lg text-sterling-text-muted leading-relaxed mb-6">
              Sterling Movers Inc. is proudly based in Edmonton, Canada. Whether you are moving across town, transitioning to a new apartment, or relocating your home or office in the Edmonton metropolitan area, our team is ready to assist.
            </p>

            {/* Area coverage tags */}
            <div className="w-full mb-8">
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#1769C2] mb-3">
                Edmonton & Surrounding Communities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {neighborhoods.map((area) => (
                  <div key={area} className="flex items-center gap-2 text-sm text-[#071426] font-medium">
                    <span className="w-4 h-4 rounded-full bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={handleTalkClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-semibold text-sm md:text-base transition-all duration-200 shadow-sm cursor-pointer"
              >
                <span>Talk to Sterling</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={COMPANY_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0A1B31] border border-[#CBD3DC] font-semibold text-sm md:text-base transition-all duration-200"
              >
                <Phone className="w-4 h-4 text-[#1769C2] fill-current" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Stylized Abstract Map CSS Graphic */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl p-8 sm:p-12 bg-[#071426] text-white overflow-hidden shadow-2xl border border-white/10"
            >
              {/* Stylized vector map grid / roads background */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  
                  {/* Stylized river curve representing North Saskatchewan River in Edmonton */}
                  <path
                    d="M-20,300 C150,220 280,360 480,240 S600,120 700,90"
                    fill="none"
                    stroke="#2385E8"
                    strokeWidth="8"
                    strokeOpacity="0.4"
                  />
                  <path
                    d="M-20,300 C150,220 280,360 480,240 S600,120 700,90"
                    fill="none"
                    stroke="#4AA3FF"
                    strokeWidth="3"
                    strokeOpacity="0.7"
                  />

                  {/* Ring road abstract arcs */}
                  <circle cx="300" cy="220" r="140" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="6 4" />
                  <circle cx="300" cy="220" r="210" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                </svg>
              </div>

              {/* Center Location Pin & Ripple */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center py-10">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-[#1769C2]/30 flex items-center justify-center animate-ping absolute inset-0" />
                  <div className="w-20 h-20 rounded-full bg-[#1769C2]/40 backdrop-blur-md border border-sterling-blue-400 flex items-center justify-center relative shadow-xl">
                    <MapPin className="w-9 h-9 text-white fill-[#2385E8]" />
                  </div>
                </div>

                <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-[0.2em] text-sterling-blue-400 mb-2">
                  EDMONTON HUB
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  Edmonton, Alberta
                </h3>
                
                <p className="text-xs sm:text-sm text-sterling-silver-300 max-w-xs mb-6">
                  Ready to serve your residential and commercial moving needs throughout the region.
                </p>

                <div className="inline-flex items-center gap-2 text-xs font-semibold text-white/90 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/10">
                  <Navigation className="w-3.5 h-3.5 text-sterling-blue-400" />
                  <span>Local Dispatch • Quick Response</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

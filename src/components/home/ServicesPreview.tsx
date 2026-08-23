import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Package, ShieldCheck } from 'lucide-react';
import { ASSETS } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';

const services = [
  {
    title: 'Residential Moving',
    description: 'Professional support for moving homes, condos, and apartments with care and coordination.',
    image: ASSETS.moversSofa,
    alt: 'Professional movers carrying a sofa through a home',
    icon: Truck,
    badge: '01 / CORE SERVICE',
    link: '/services',
  },
  {
    title: 'Packing & Preparation',
    description: 'Get organized before moving day with practical advice, boxing, and item preparation support.',
    image: ASSETS.boxes,
    alt: 'Moving boxes prepared for relocation',
    icon: Package,
    badge: '02 / PLANNING',
    link: '/services',
  },
  {
    title: 'Loading & Unloading',
    description: 'Dependable muscle and strategic packing inside the truck to keep your move secure and efficient.',
    image: ASSETS.loading,
    alt: 'Professional movers loading boxes into a moving truck',
    icon: ShieldCheck,
    badge: '03 / EXECUTION',
    link: '/services',
  },
];

export const ServicesPreview: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#F7F9FC] relative overflow-hidden">
      {/* Background soft styling */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <SectionLabel className="mb-4">
              Moving Services
            </SectionLabel>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.1]">
              Moving services built around what you need.
            </h2>
          </div>
          <p className="text-base text-sterling-text-muted max-w-md leading-relaxed">
            From preparing your belongings to loading, transporting, and unloading, Sterling Movers Inc. helps make the moving process more organized and manageable.
          </p>
        </div>

        {/* 3-Card Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-[#0A1B31]/10 shadow-[0_10px_30px_rgba(7,20,38,0.05)] hover:shadow-[0_20px_50px_rgba(7,20,38,0.09)] transition-all duration-300"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover transform transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#0A1B31]/80 text-white backdrop-blur-sm">
                      {service.badge}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#071426] mb-2 group-hover:text-[#1769C2] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-sterling-text-muted leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0A1B31] group-hover:text-[#1769C2] transition-colors pt-4 border-t border-slate-100"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom exploration note */}
        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1769C2] hover:text-[#0A1B31] underline-offset-4 hover:underline"
          >
            <span>Explore all services and quote options</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};

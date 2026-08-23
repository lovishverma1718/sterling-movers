import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Phone, MapPin, ArrowUpRight, Shield } from 'lucide-react';
import { Logo } from './Logo';
import { COMPANY_INFO } from '@/constants/assets';
import { scrollToSection } from '@/utils/scrollToSection';

export const SiteFooter: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLinkClick = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    if (hash) {
      if (location.pathname === path) {
        scrollToSection(hash);
      } else {
        navigate(path);
        setTimeout(() => {
          scrollToSection(hash);
        }, 150);
      }
    } else {
      navigate(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#071426] text-white pt-16 md:pt-20 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Subtle radial glow in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-[#1769C2]/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col gap-5">
            <Link
              to="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2385E8] rounded-xl self-start"
            >
              <Logo variant="footer" />
            </Link>

            <p className="text-sterling-silver-300 text-sm md:text-base leading-relaxed max-w-md">
              Professional moving and relocation support in Edmonton. Built around careful handling, dependable execution, and straightforward moving day support.
            </p>

            <div className="flex flex-col gap-2 pt-2 text-sm text-sterling-silver-200">
              <a
                href={COMPANY_INFO.phoneTel}
                className="inline-flex items-center gap-2.5 text-white hover:text-sterling-blue-400 font-semibold transition-colors group"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#1769C2] transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <span>{COMPANY_INFO.phone}</span>
              </a>

              <div className="inline-flex items-center gap-2.5 text-sterling-silver-300">
                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-sterling-blue-400" />
                </span>
                <span>{COMPANY_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-sterling-blue-400">
              Company
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="text-sterling-silver-300 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLinkClick(e, '/services')}
                  className="text-sterling-silver-300 hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/#why-sterling"
                  onClick={(e) => handleLinkClick(e, '/', 'why-sterling')}
                  className="text-sterling-silver-300 hover:text-white transition-colors"
                >
                  Why Sterling
                </a>
              </li>
              <li>
                <a
                  href="/#process"
                  onClick={(e) => handleLinkClick(e, '/', 'process')}
                  className="text-sterling-silver-300 hover:text-white transition-colors"
                >
                  Our Process
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-sterling-blue-400">
              Get in Touch
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.phoneTel}
                  className="text-sterling-silver-300 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Call Us</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="/services#quote"
                  onClick={(e) => handleLinkClick(e, '/services', 'quote')}
                  className="text-sterling-silver-300 hover:text-white transition-colors"
                >
                  Request a Quote
                </a>
              </li>
              <li>
                <span className="text-sterling-silver-500">Edmonton, Canada</span>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-sterling-blue-400">
              Information
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <span className="text-sterling-silver-500">Privacy Policy</span>
              </li>
              <li>
                <span className="text-sterling-silver-500">Terms of Service</span>
              </li>
              <li>
                <span className="text-sterling-silver-500 flex items-center gap-1.5 text-xs">
                  <Shield className="w-3.5 h-3.5 text-sterling-blue-400" />
                  Local Relocation
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sterling-silver-500">
          <p>© {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name} All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Direct Line: <a href={COMPANY_INFO.phoneTel} className="text-white hover:text-sterling-blue-400 font-medium underline-offset-4 hover:underline">{COMPANY_INFO.phone}</a></span>
            <span>Edmonton, AB</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { COMPANY_INFO } from '@/constants/assets';
import { scrollToSection } from '@/utils/scrollToSection';

export const SiteHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Handle hash scrolling on page navigation
  const handleNavClick = (e: React.MouseEvent, path: string, hash?: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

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

  const navItems = [
    { label: 'Home', path: '/', hash: undefined, isPage: true },
    { label: 'Services', path: '/services', hash: undefined, isPage: true },
    { label: 'Why Sterling', path: '/', hash: 'why-sterling', isPage: false },
    { label: 'Our Process', path: '/', hash: 'process', isPage: false },
    { label: 'Contact', path: '/services', hash: 'quote', isPage: false },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-3 md:pt-5">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto rounded-2xl transition-all duration-300 ${
            isScrolled
              ? 'liquid-glass shadow-[0_16px_40px_rgba(7,20,38,0.12)] border-[#0A1B31]/15 py-2.5 px-4 md:px-6'
              : 'liquid-glass py-3 px-4 md:px-7'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link
              to="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2385E8] rounded-lg"
              aria-label="Sterling Movers Inc. Home"
            >
              <Logo />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navItems.map((item) => {
                const isActive = item.isPage && location.pathname === item.path && !location.hash;
                return (
                  <button
                    key={item.label}
                    onClick={(e) => handleNavClick(e, item.path, item.hash)}
                    className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#1769C2] bg-[#1769C2]/10 font-bold'
                        : 'text-[#0A1B31] hover:text-[#1769C2] hover:bg-black/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Actions (Desktop) */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={COMPANY_INFO.phoneTel}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A1B31] hover:text-[#1769C2] py-2 px-3 rounded-full hover:bg-black/5 transition-colors"
                aria-label={`Call ${COMPANY_INFO.phone}`}
              >
                <span className="w-8 h-8 rounded-full bg-[#1769C2]/10 flex items-center justify-center text-[#1769C2]">
                  <Phone className="w-4 h-4 fill-current" />
                </span>
                <span>Call {COMPANY_INFO.phone}</span>
              </a>

              <button
                onClick={(e) => handleNavClick(e, '/services', 'quote')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-semibold text-sm transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Actions */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={COMPANY_INFO.phoneTel}
                className="w-10 h-10 rounded-full bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center hover:bg-[#1769C2] hover:text-white transition-colors"
                aria-label={`Call ${COMPANY_INFO.phone}`}
              >
                <Phone className="w-4 h-4 fill-current" />
              </a>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0A1B31] flex items-center justify-center transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto fixed inset-0 z-50 bg-[#071426] text-white flex flex-col justify-between p-6 sm:p-8 lg:hidden overflow-y-auto"
          >
            {/* Header within Mobile Menu */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <Logo variant="on-dark" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 + 0.1, duration: 0.3 }}
                    onClick={(e) => handleNavClick(e, item.path, item.hash)}
                    className="text-left text-2xl sm:text-3xl font-bold py-2 text-white hover:text-sterling-blue-400 transition-colors flex items-center justify-between border-b border-white/5"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-5 h-5 text-white/40" />
                  </motion.button>
                ))}
              </nav>
            </div>

            {/* Mobile Footer CTAs */}
            <div className="pt-8 border-t border-white/10 flex flex-col gap-3">
              <a
                href={COMPANY_INFO.phoneTel}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-full bg-[#2385E8] hover:bg-[#1769C2] text-white font-bold text-base transition-colors"
              >
                <Phone className="w-5 h-5 fill-current" />
                <span>Call Sterling Movers ({COMPANY_INFO.phone})</span>
              </a>

              <button
                onClick={(e) => handleNavClick(e, '/services', 'quote')}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-base border border-white/20 transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-white/60 mt-2">
                Edmonton, Canada • Dependable Relocation Services
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

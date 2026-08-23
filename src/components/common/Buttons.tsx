import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from '@/constants/assets';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  icon?: 'arrow' | 'arrow-up-right' | 'phone' | 'none';
  disabled?: boolean;
}

export const PrimaryButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  href,
  className = '',
  type = 'button',
  icon = 'arrow',
  disabled = false,
}) => {
  const content = (
    <motion.span
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-semibold text-sm md:text-base shadow-sm transition-all duration-200 cursor-pointer select-none ${
        disabled ? 'opacity-60 cursor-not-allowed' : ''
      } ${className}`}
    >
      <span>{children}</span>
      {icon === 'arrow' && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
      {icon === 'arrow-up-right' && <ArrowUpRight className="w-4 h-4" />}
      {icon === 'phone' && <Phone className="w-4 h-4 fill-current" />}
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2385E8] rounded-full">
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2385E8] rounded-full"
    >
      {content}
    </button>
  );
};

export const SecondaryButton: React.FC<ButtonProps> = ({
  children,
  onClick,
  href,
  className = '',
  type = 'button',
  icon = 'none',
  disabled = false,
}) => {
  const content = (
    <motion.span
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#F3F6F9] text-[#0A1B31] border border-[#CBD3DC] hover:border-[#9CA8B5] font-semibold text-sm md:text-base shadow-sm transition-all duration-200 cursor-pointer select-none ${
        disabled ? 'opacity-60 cursor-not-allowed' : ''
      } ${className}`}
    >
      <span>{children}</span>
      {icon === 'arrow' && <ArrowRight className="w-4 h-4" />}
      {icon === 'arrow-up-right' && <ArrowUpRight className="w-4 h-4" />}
      {icon === 'phone' && <Phone className="w-4 h-4" />}
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2385E8] rounded-full">
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2385E8] rounded-full"
    >
      {content}
    </button>
  );
};

export const PhoneButton: React.FC<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'header';
  className?: string;
  label?: string;
}> = ({ variant = 'secondary', className = '', label }) => {
  const displayLabel = label || COMPANY_INFO.phone;

  if (variant === 'header') {
    return (
      <a
        href={COMPANY_INFO.phoneTel}
        className={`inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-[#0A1B31] hover:text-[#1769C2] transition-colors py-2 px-3 rounded-full hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2385E8] ${className}`}
        aria-label={`Call Sterling Movers at ${COMPANY_INFO.phone}`}
      >
        <span className="w-8 h-8 rounded-full bg-[#1769C2]/10 flex items-center justify-center text-[#1769C2]">
          <Phone className="w-3.5 h-3.5 fill-current" />
        </span>
        <span className="hidden sm:inline">Call {displayLabel}</span>
      </a>
    );
  }

  if (variant === 'primary') {
    return (
      <PrimaryButton href={COMPANY_INFO.phoneTel} icon="phone" className={className}>
        {displayLabel}
      </PrimaryButton>
    );
  }

  return (
    <SecondaryButton href={COMPANY_INFO.phoneTel} icon="phone" className={className}>
      Call {displayLabel}
    </SecondaryButton>
  );
};

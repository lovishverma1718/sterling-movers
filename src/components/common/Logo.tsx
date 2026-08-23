import React from 'react';
import { ASSETS } from '@/constants/assets';

interface LogoProps {
  variant?: 'default' | 'on-dark' | 'footer';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'default', className = '' }) => {
  if (variant === 'on-dark' || variant === 'footer') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="bg-white/95 rounded-xl px-3 py-1.5 backdrop-blur-sm shadow-sm flex items-center justify-center">
          <img
            src={ASSETS.logo}
            alt="Sterling Movers Inc. Logo"
            className="h-9 md:h-11 w-auto object-contain"
            loading="eager"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={ASSETS.logo}
        alt="Sterling Movers Inc. Logo"
        className="h-10 md:h-12 w-auto object-contain max-w-[170px] md:max-w-[200px]"
        loading="eager"
      />
    </div>
  );
};

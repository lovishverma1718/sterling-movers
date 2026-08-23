import React from 'react';

interface SectionLabelProps {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  children,
  light = false,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] md:text-[12px] font-bold tracking-[0.16em] uppercase transition-colors ${
      light 
        ? 'bg-white/10 text-sterling-blue-400 border border-white/15 backdrop-blur-sm' 
        : 'bg-[#1769C2]/10 text-[#1769C2] border border-[#1769C2]/20'
    } ${className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${light ? 'bg-sterling-blue-400' : 'bg-[#1769C2]'}`} />
      {children}
    </div>
  );
};

import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'horizontal' | 'vertical';
}

export function Logo({ className = '', variant = 'horizontal' }: LogoProps) {
  const SvgIcon = () => (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
      <defs>
        <linearGradient id="orangeSphere" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFC107" />
          <stop offset="100%" stopColor="#FF7B00" />
        </linearGradient>
        <linearGradient id="blueDark" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#003380" />
          <stop offset="100%" stopColor="#0055B3" />
        </linearGradient>
        <linearGradient id="blueLight" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0077D9" />
          <stop offset="100%" stopColor="#00BFFF" />
        </linearGradient>
      </defs>
      
      {/* Dark blue bottom/right crescent */}
      <path 
        d="M22 55 C22 75 38 92 58 92 C75 92 88 80 92 62 C94 52 90 42 85 35 C88 45 85 60 75 72 C62 88 38 85 30 70 C25 60 25 50 28 40 C24 45 22 50 22 55 Z" 
        fill="url(#blueDark)" 
      />
      
      {/* Light blue left/top flames */}
      <path 
        d="M22 55 C20 35 35 15 52 5 C45 18 38 30 42 48 C45 32 52 20 62 12 C55 25 48 38 50 55 C52 68 60 75 68 75 C50 80 32 72 28 55 C26 45 28 35 32 25 C25 35 22 45 22 55 Z" 
        fill="url(#blueLight)" 
      />
      
      {/* Orange Sphere */}
      <circle cx="60" cy="58" r="16" fill="url(#orangeSphere)" />
    </svg>
  );

  if (variant === 'vertical') {
    return (
      <div className={`flex flex-col items-center justify-center ${className}`}>
        <div className="w-24 h-24 mb-4">
          <SvgIcon />
        </div>
        <div className="flex flex-col items-center text-[#002855] dark:text-white">
          <span className="text-3xl font-black tracking-widest leading-none mb-1">K.K.M.</span>
          <span className="text-sm font-bold tracking-[0.2em] leading-none">INTERNATIONAL</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="w-10 h-10 shrink-0">
        <SvgIcon />
      </div>
      <div className="flex flex-col justify-center text-[#002855] dark:text-white">
        <span className="text-xl font-black tracking-widest leading-none mb-0.5">K.K.M.</span>
        <span className="text-[0.65rem] font-bold tracking-[0.2em] leading-none">INTERNATIONAL</span>
      </div>
    </div>
  );
}

import React from 'react';

export const BrandLogo = ({ className = '', size = 'md', variant = 'dark', onClick, showText = true }) => {
  const isDark = variant === 'dark';
  const sizeMap = {
    sm: { img: 'h-8', text: 'text-lg' },
    md: { img: 'h-10', text: 'text-xl md:text-2xl' },
    lg: { img: 'h-14', text: 'text-2xl md:text-3xl' }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-3 cursor-pointer group select-none ${className}`}
    >
      {/* Official Uploaded Logo Image */}
      <img 
        src="/logo.png" 
        alt="TripWise AI Logo" 
        className={`${currentSize.img} w-auto object-contain transition-transform duration-300 group-hover:scale-105 rounded-lg`}
      />

      {showText && (
        <span className={`font-serif tracking-tight font-bold ${currentSize.text} ${isDark ? 'text-primary' : 'text-on-primary'}`}>
          TripWise<span className={`font-sans font-medium text-xs ml-1 uppercase tracking-widest ${isDark ? 'text-secondary' : 'text-primary-fixed'}`}>AI</span>
        </span>
      )}
    </div>
  );
};


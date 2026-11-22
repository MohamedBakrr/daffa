import React from 'react';

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = ''
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`max-w-3xl ${isCenter ? 'mx-auto text-center' : 'text-start'} mb-12 md:mb-16 ${className}`}>
      {eyebrow && (
        <div className={`flex items-center gap-2 mb-3.5 ${isCenter ? 'justify-center' : 'justify-start'}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
          <span className={`text-xs md:text-sm font-mono font-bold tracking-[0.2em] uppercase ${
            light ? 'text-amber-300' : 'text-[#093b77]'
          }`}>
            {eyebrow}
          </span>
        </div>
      )}
      
      <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight md:leading-tight mb-4 ${
        light ? 'text-white' : 'text-slate-900'
      }`}>
        {title}
      </h2>

      {description && (
        <p className={`text-base md:text-lg leading-relaxed ${
          light ? 'text-slate-300' : 'text-slate-600'
        }`}>
          {description}
        </p>
      )}
    </div>
  );
};

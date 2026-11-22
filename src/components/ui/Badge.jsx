import React from 'react';

export const Badge = ({
  children,
  variant = 'blue',
  size = 'sm',
  className = ''
}) => {
  const variants = {
    blue: "bg-blue-50 text-[#093b77] border border-blue-200/60",
    gold: "bg-amber-50 text-[#927c4e] border border-amber-200/60",
    orange: "bg-orange-50 text-[#c9651a] border border-orange-200/60",
    green: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    dark: "bg-slate-900/80 text-white backdrop-blur-md border border-white/20"
  };

  const sizes = {
    xs: "text-[11px] px-2 py-0.5 rounded-md",
    sm: "text-xs px-2.5 py-1 rounded-lg font-medium",
    md: "text-sm px-3 py-1.5 rounded-lg font-medium"
  };

  return (
    <span className={`inline-flex items-center gap-1.5 select-none ${variants[variant] || variants.blue} ${sizes[size] || sizes.sm} ${className}`}>
      {children}
    </span>
  );
};

import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export const HomeCTA = () => {
  const { t, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Respect prefers-reduced-motion immediately
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="final-cta"
      ref={sectionRef}
      className="relative min-h-screen min-h-[100svh] py-24 sm:py-36 lg:py-44 bg-[#07182c] overflow-hidden flex flex-col justify-center items-center text-center"
    >
      {/* 1. Full-Bleed Cinematic Photography Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=2400&q=90"
          alt="DAFFA Marine Exploration Experience"
          className="w-full h-full object-cover object-center scale-105 motion-safe:animate-subtle-zoom opacity-50"
        />
        
        {/* Multi-Layered Editorial Contrast Overlays */}
        <div className="absolute inset-0 bg-[#07182c]/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07182c] via-transparent to-[#07182c]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#07182c_75%)] opacity-90" />
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]" />
      </div>

      {/* 2. Prominent Content Lockup with Controlled Entrance Motion */}
      <div 
        className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transition-all duration-1000 ease-out transform ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 motion-reduce:opacity-100 motion-reduce:translate-y-0'
        }`}
      >
        {/* Editorial Eyebrow (STRICT RULE: Pure typography on background, NO pill container) */}
        <div className="flex items-center justify-center gap-2 mb-6 sm:mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
          <span className="text-xs sm:text-sm font-mono font-bold tracking-[0.2em] text-brand-orange uppercase">
            {t('cta.tag')}
          </span>
        </div>

        {/* Monumental Editorial Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.16] mb-6 sm:mb-8 text-balance">
          {t('cta.title')}
        </h2>

        {/* Supporting Narrative Copy */}
        <p className="text-base sm:text-lg md:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-14">
          {t('cta.description')}
        </p>

        {/* 3. Exactly One Primary CTA Button */}
        <div className="flex items-center justify-center">
          <Link
            to="/experiences"
            className="inline-flex items-center justify-center gap-3 px-8 sm:px-12 py-4 sm:py-5 rounded-2xl bg-brand-orange hover:bg-brand-orange-hover text-white font-black text-base sm:text-lg shadow-2xl hover:shadow-orange-500/30 hover:scale-105 active:scale-95 transition-all duration-300 group cursor-pointer border border-white/20"
          >
            <span>{t('cta.btnPrimary')}</span>
            <ArrowIcon className="w-5 h-5 group-hover:translate-x-[-3px] rtl:group-hover:translate-x-[3px] transition-transform duration-200" />
          </Link>
        </div>

      </div>
    </section>
  );
};

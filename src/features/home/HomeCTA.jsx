import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { ArrowRight, ArrowLeft, Anchor } from 'lucide-react';

export const HomeCTA = () => {
  const { lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section
      id="cta"
      className="relative min-h-[100svh] py-28 sm:py-36 flex flex-col justify-center items-center text-center overflow-hidden bg-[#07182c] text-white"
    >
      {/* 1. Full-Bleed Cinematic Photography */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=90"
          alt="DAFFA Marine Escapes"
          className="w-full h-full object-cover object-center scale-105 opacity-40 transition-transform duration-[20s] hover:scale-110"
        />
        <div className="absolute inset-0 bg-[#07182c]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#102D55] via-transparent to-[#102D55]" />
      </div>

      {/* 2. Content Lockup: Exactly Two Lines of Impactful Copy + One Luxury CTA */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 flex flex-col items-center">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-6">
          <Anchor className="w-5 h-5 text-[#F1FF39]" />
          <span className="text-xs sm:text-sm font-black tracking-widest text-[#F1FF39] uppercase">
            {lang === 'ar' ? '«لو في المية يبقى في دفة»' : "IF IT'S ON THE WATER, IT'S ON DAFFA"}
          </span>
        </div>

        {/* Two Lines of Monumental Typography */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.15] mb-6">
          {lang === 'ar' ? (
            <>
              رحلتك القادمة على الماء تبدأ هنا.
              <br />
              <span className="text-[#A6CDE8]">مهما كانت وجهتك، لدينا المركب لقصتك.</span>
            </>
          ) : (
            <>
              Your Next Water Journey Begins Here.
              <br />
              <span className="text-[#A6CDE8]">Whatever your voyage, we have the boat for your story.</span>
            </>
          )}
        </h2>

        {/* Single Primary CTA Button */}
        <div className="mt-8">
          <Link
            to="/booking"
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-full bg-[#F1FF39] hover:bg-[#e6f42a] text-[#0B192C] font-black text-base sm:text-lg tracking-wide shadow-[0_20px_50px_rgba(241,255,57,0.3)] hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <span>{lang === 'ar' ? 'احجز رحلتك الآن' : 'Book Your Trip Now'}</span>
            <ArrowIcon className="w-5 h-5 transition-transform group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

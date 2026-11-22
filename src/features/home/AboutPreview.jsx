import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../../components/ui/Button';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  Quote,
  ShieldCheck
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const AboutPreview = () => {
  const { t, lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const sectionRef = useRef(null);
  const cardGroupRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-stagger-card', {
        scrollTrigger: {
          trigger: cardGroupRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen min-h-[100svh] flex flex-col justify-center py-20 lg:py-28 bg-[var(--bg-page)] border-b border-slate-200/60 relative overflow-hidden"
    >

      {/* 1. Subtle Background Editorial Typographic Watermark */}
      <div className="absolute top-12 start-1/2 -translate-x-1/2 w-full max-w-7xl select-none pointer-events-none opacity-[0.03] overflow-hidden">
        <span className="text-[140px] sm:text-[200px] lg:text-[280px] font-black tracking-tighter leading-none text-slate-900 block text-center uppercase">
          {lang === 'ar' ? 'دَفّة' : 'DAFFA'}
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">

        {/* 2. Top Asymmetric Editorial Headline & Manifesto Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 lg:mb-20">
          <div className="lg:col-span-8 space-y-4">

            {/* Editorial Eyebrow (STRICT RULE: Pure typography on background, NO pill container) */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0" />
              <span className="text-xs sm:text-sm font-mono font-bold tracking-[0.2em] text-[var(--brand-secondary)] uppercase">
                {t('about.eyebrow')}
              </span>
            </div>

            {/* Monumental Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
              {t('about.title')}
            </h2>
          </div>

          {/* Side Manifesto / Concept (Asymmetric layout) */}
          <div className="lg:col-span-4 lg:ps-6">
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-brand-accent uppercase">
                <Compass className="w-3.5 h-3.5" />
                <span>{t('about.philosophyTitle')}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {t('about.philosophyDesc')}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Experimental Editorial Card Composition (Staggered Dynamic Reveals) */}
        <div ref={cardGroupRef} className="relative mb-16 lg:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Primary Large-Format Immersive Photography (7 cols) */}
            <div className="lg:col-span-7 relative group about-stagger-card">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border-4 border-white aspect-4/3 sm:aspect-16/10">
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85"
                  alt="DAFFA Nile Heritage & Marine Discovery"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-page)]/90 via-[var(--bg-page)]/40 to-transparent" />

                {/* Embedded Editorial Quote */}
                <div className="absolute bottom-6 sm:bottom-8 start-6 sm:start-8 end-6 sm:end-8 text-white space-y-2">
                  <div className="flex items-center gap-2">
                    <Quote className="w-5 h-5 text-brand-accent shrink-0" />
                    <span className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                      {lang === 'ar' ? 'فلسفة دَفّة' : 'The DAFFA Philosophy'}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg md:text-xl font-bold font-arabic leading-snug text-white/95 max-w-xl">
                    {lang === 'ar'
                      ? '«الماء في مصر ليس mereسطح طبيعي، بل هو شريان حكايات وتجارب حية تنتظر من يكتشفها.»'
                      : '"Egypt\'s waters are not merely natural channels; they are living arteries of stories waiting to be explored."'}
                  </p>
                </div>

                {/* Nautical Coordinates Tag */}
                <div className="absolute top-4 start-4 bg-slate-950/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-[11px] font-mono text-slate-200">
                  <span>EGY · 24°05'N 32°53'E · NILE & RED SEA</span>
                </div>
              </div>
            </div>

            {/* Overlapping Platform App Mockup & Narrative Lead (5 cols) */}
            <div className="lg:col-span-5 space-y-6 about-stagger-card">

              {/* Existing Project Mockup Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-xl bg-white border border-slate-200/90 p-4 group">
                <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-16/10 border border-slate-200/60 shadow-xs">
                  <img
                    src="/images/boat-listing.png"
                    alt="DAFFA Digital Platform Interface"
                    className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute bottom-3 start-3 end-3 flex items-center justify-between text-white text-[11px] font-bold">
                    <span className="bg-[var(--brand-secondary)]/90 px-2.5 py-1 rounded-lg backdrop-blur-xs">
                      {lang === 'ar' ? 'سوق المراكب الموثق' : 'Verified Fleet Marketplace'}
                    </span>
                    <span className="text-amber-300">
                      {lang === 'ar' ? 'مقارنة وحجز مباشر' : 'Compare & Request'}
                    </span>
                  </div>
                </div>

                <div className="p-3 pt-4">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    {lang === 'ar' ? 'التقنية في خدمة الاستكشاف' : 'Technology Enhancing Discovery'}
                  </span>
                  <h4 className="text-base font-extrabold text-slate-900 leading-snug">
                    {lang === 'ar' ? 'منصة موحدة تربطك بأفضل مشغلي المراكب' : 'A Unified Platform Connecting You to Premier Vessel Operators'}
                  </h4>
                </div>
              </div>

              {/* Story Narrative Paragraph 1 */}
              <div className="bg-white/80 backdrop-blur-xs p-6 rounded-3xl border border-slate-200/70 shadow-2xs">
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
                  {t('about.storyP1')}
                </p>
              </div>

            </div>

          </div>
        </div>

        {/* 4. Full-Width Narrative Story & Core Pillars */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-md space-y-10">

          {/* Main Story Narrative Paragraph 2 */}
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <span className="text-xs uppercase font-extrabold text-[var(--brand-secondary)] tracking-widest block">
              {lang === 'ar' ? 'رسالتنا للمسافرين' : 'Our Mission to Travelers'}
            </span>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-slate-800 leading-relaxed font-arabic">
              {t('about.storyP2')}
            </p>
          </div>

          {/* Three Core Value Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-slate-100">

            {/* Pillar 1 */}
            <div className="p-6 rounded-2xl bg-[var(--surface-subtle)] border border-slate-100 hover:border-[var(--brand-secondary)]/30 hover:bg-white hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-[var(--brand-secondary)] text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-lg mb-2 group-hover:text-[var(--brand-secondary)] transition-colors">
                {t('about.value1Title')}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('about.value1Desc')}
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-2xl bg-[var(--surface-subtle)] border border-slate-100 hover:border-brand-accent/30 hover:bg-white hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-brand-accent text-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Eye className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-lg mb-2 group-hover:text-brand-accent transition-colors">
                {t('about.value2Title')}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('about.value2Desc')}
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-2xl bg-[var(--surface-subtle)] border border-slate-100 hover:border-emerald-500/30 hover:bg-white hover:shadow-lg transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h4 className="font-extrabold text-slate-900 text-lg mb-2 group-hover:text-emerald-700 transition-colors">
                {t('about.value3Title')}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t('about.value3Desc')}
              </p>
            </div>

          </div>

          {/* Action CTA */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
            <Button
              to="/about"
              variant="primary"
              size="lg"
              icon={ArrowIcon}
              iconPosition="end"
              className="px-8 shadow-md hover:shadow-xl"
            >
              {lang === 'ar' ? 'تعرف على قصة دَفّة وفريقنا' : 'Discover Our Story & Team'}
            </Button>
          </div>

        </div>

      </div>
    </section>
  );
};
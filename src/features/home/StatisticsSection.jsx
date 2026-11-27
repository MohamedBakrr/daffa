import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Star, Sparkles, Anchor, Compass } from 'lucide-react';

// Custom animated counter with easeOutExpo and prefers-reduced-motion check
const AnimatedCounter = ({ target, decimals = 0, duration = 1600, isVisible, prefix = '', suffix = '' }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    // Check prefers-reduced-motion
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(target);
      return;
    }

    let startTimestamp = null;
    let animationFrameId = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing: easeOutExpo (1 - Math.pow(2, -10 * progress))
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const val = easeProgress * target;
      
      setCurrent(val);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCurrent(target);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [target, duration, isVisible]);

  const formattedValue = decimals > 0 
    ? current.toFixed(decimals) 
    : Math.floor(current).toString();

  return (
    <span>
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
};

export const StatisticsSection = () => {
  const { t, lang, dir } = useLanguage();
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const destinationsList = [
    { ar: 'أسوان', en: 'Aswan' },
    { ar: 'الأقصر', en: 'Luxor' },
    { ar: 'الغردقة', en: 'Hurghada' },
    { ar: 'شرم الشيخ', en: 'Sharm El Sheikh' },
    { ar: 'دهب', en: 'Dahab' },
    { ar: 'نيل القاهرة', en: 'Cairo Nile' }
  ];

  return (
    <section 
      id="statistics" 
      ref={sectionRef}
      className="min-h-screen min-h-[100svh] flex flex-col justify-center py-20 sm:py-28 lg:py-36 bg-[var(--bg-page)] text-[var(--text-primary)] relative overflow-hidden border-y border-[var(--border-default)]"
    >
      
      {/* Editorial Background Atmosphere: Subtle Water Contour Waves & Deep Gradients */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
      <div className="absolute top-0 start-1/4 w-[600px] h-[600px] bg-[#093b77]/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 end-1/4 w-[500px] h-[500px] bg-brand-orange/[0.08] rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Oversized Watermark "DAFFA" in background */}
      <div className="absolute -bottom-10 end-0 text-[18vw] font-black text-white/[0.015] select-none pointer-events-none tracking-widest leading-none font-sans">
        DAFFA
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ======================================================== */}
        {/* 1. EDITORIAL HEADER & NARRATIVE LEAD                     */}
        {/* ======================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 lg:mb-28 gap-8 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold tracking-[0.2em] text-brand-orange uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0 animate-pulse" />
              <span>{t('stats.eyebrow')}</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              {t('stats.title')}
            </h2>
          </div>

          <div className="max-w-md lg:text-start">
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed font-normal">
              {lang === 'ar'
                ? 'أرقام حقيقية تعكس ثقة ضيوفنا وجودة الأسطول البحري والنهري المعتمد في مصر.'
                : 'Real numbers reflecting traveler trust and the caliber of Egypt’s certified marine fleet.'}
            </p>
          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. MONUMENTAL EDITORIAL DATA TAPESTRY (NO BOXED CARDS)   */}
        {/* ======================================================== */}
        <div className="space-y-20 lg:space-y-28">
          
          {/* ------------------------------------------------------ */}
          {/* TIER 1: THE TWO MONUMENTAL SCALE MILESTONES (150+ & 50+) */}
          {/* ------------------------------------------------------ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* STAT 1: 150+ Trips Hosted (The Primary Impact Monument) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              
              {/* Category Eyebrow */}
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-orange mb-3">
                <Anchor className="w-4 h-4" />
                <span>{lang === 'ar' ? 'سياحة حقيقية ورحلات منجزة' : 'Real Completed Voyages'}</span>
              </div>

              {/* Monumental Number */}
              <div className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[11.5rem] font-black tracking-tighter text-white font-sans leading-none select-none my-2">
                {lang === 'ar' ? (
                  <>
                    <span className="text-brand-orange font-mono me-1">+</span>
                    <AnimatedCounter target={150} isVisible={isVisible} duration={1600} />
                  </>
                ) : (
                  <>
                    <AnimatedCounter target={150} isVisible={isVisible} duration={1600} />
                    <span className="text-brand-orange font-mono ms-1">+</span>
                  </>
                )}
              </div>

              {/* Integrated Narrative Label */}
              <div className="mt-4 max-w-lg space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                  {t('stats.label1')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                  {lang === 'ar'
                    ? 'رحلات خاصة وسياحية أبحرت بأمان تام بين ضفاف النيل وأمواج البحر الأحمر، صُنعت خلالها ذكريات لا تُنسى لآلاف الضيوف.'
                    : 'Private charters and historical cruises navigated with safety across the Nile and Red Sea, creating unforgettable moments for thousands of guests.'}
                </p>
              </div>

            </div>

            {/* STAT 2: 50+ Verified Boats in Fleet (Architectural Counterpart) */}
            <div className="lg:col-span-5 flex flex-col justify-between lg:ps-12 lg:border-s lg:border-white/10 lg:min-h-[380px]">
              
              <div>
                {/* Category Eyebrow */}
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-300 mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{lang === 'ar' ? 'أسطول موثق ومعتمد' : 'Vetted Fleet Standard'}</span>
                </div>

                {/* Monumental Number */}
                <div className="text-6xl sm:text-7xl md:text-8xl lg:text-[8.5rem] xl:text-[9.5rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 font-sans leading-none select-none my-2">
                  {lang === 'ar' ? (
                    <>
                      <span className="text-brand-orange font-mono me-1">+</span>
                      <AnimatedCounter target={50} isVisible={isVisible} duration={1400} />
                    </>
                  ) : (
                    <>
                      <AnimatedCounter target={50} isVisible={isVisible} duration={1400} />
                      <span className="text-brand-orange font-mono ms-1">+</span>
                    </>
                  )}
                </div>

                {/* Integrated Label */}
                <div className="mt-4 space-y-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                    {t('stats.label2')}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
                    {lang === 'ar'
                      ? 'يخوت فاخرة، دهبيات أصيلة، ومراكب رياضية خضعت جميعها لفحص التراخيص ومعايير السلامة والتجهيزات الفندقية.'
                      : 'Luxury cruisers, heritage dahabiyas, and sports boats all manually inspected for marine licensing, safety protocols, and cleanliness.'}
                  </p>
                </div>
              </div>

              {/* Verification Micro-Guarantee */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-3 text-xs text-slate-300">
                <span className="font-mono text-emerald-400 font-bold">100%</span>
                <span>{lang === 'ar' ? 'فحص يدوي للتراخيص وأدوات السلامة' : 'Manual inspection for all safety equipment'}</span>
              </div>

            </div>

          </div>

          {/* Architectural Editorial Hairline Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {/* ------------------------------------------------------ */}
          {/* TIER 2: TRUST & REACH DUO (4.9 Rating & 6 Destinations) */}
          {/* ------------------------------------------------------ */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* STAT 3: 4.9 Average Traveler Rating (5 cols) */}
            <div className="md:col-span-5 space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-1.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-mono text-slate-400 tracking-wider">
                  {lang === 'ar' ? 'من 5 نجوم' : 'Out of 5 Stars'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-6 pt-2">
                <div className="text-6xl sm:text-7xl lg:text-8xl font-black text-amber-300 font-sans tracking-tight leading-none select-none">
                  <AnimatedCounter target={4.9} decimals={1} isVisible={isVisible} duration={1500} />
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {t('stats.label3')}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {lang === 'ar' 
                      ? 'تقييم موثق من مئات المسافرين والعائلات الذين خاضوا تجاربهم عبر دَفّة.'
                      : 'Authentic verified reviews from hundreds of travelers and families who booked through DAFFA.'}
                  </p>
                </div>
              </div>

            </div>

            {/* STAT 4: 6 Key Egyptian Marine Destinations (7 cols) */}
            <div className="md:col-span-7 space-y-4 md:ps-8 md:border-s md:border-white/10">
              
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-orange">
                  <Compass className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'انتشار جغرافي مائي' : 'Geographic Reach'}</span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {lang === 'ar' ? 'مصر' : 'Egypt'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 sm:gap-6 pt-2">
                <div className="text-6xl sm:text-7xl lg:text-8xl font-black text-white font-sans tracking-tight leading-none select-none">
                  <AnimatedCounter target={6} isVisible={isVisible} duration={1200} />
                </div>
                
                <div className="space-y-1 flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {t('stats.label4')}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {lang === 'ar'
                      ? 'تغطية شاملة لأبرز الموانئ النيلية والساحلية في مصر.'
                      : 'Comprehensive coverage across Egypt’s premier river and coastal docks.'}
                  </p>
                </div>
              </div>

              {/* Architectural Destination Stream */}
              <div className="pt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-300">
                {destinationsList.map((dest, i) => (
                  <React.Fragment key={i}>
                    <span className="font-semibold text-slate-200 hover:text-brand-orange transition-colors">
                      {dest[lang]}
                    </span>
                    {i < destinationsList.length - 1 && (
                      <span className="text-brand-orange/60 font-bold select-none">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

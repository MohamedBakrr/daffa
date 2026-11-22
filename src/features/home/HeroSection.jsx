import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../../components/ui/Button';
import { destinationsData } from '../../data/mock/destinations';
import { servicesData } from '../../data/mock/services';
import {
  Search,
  MapPin,
  Compass,
  Anchor,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Star,
  Sparkles,
  Waves
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection = () => {
  const { t, lang, dir } = useLanguage();
  const navigate = useNavigate();
  const [selectedDest, setSelectedDest] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [videoLoaded, setVideoLoaded] = useState(false);
  const tickerRef = useRef(null);
  const marqueeRef = useRef(null);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedDest) params.append('destination', selectedDest);
    if (selectedCat) params.append('category', selectedCat);
    navigate(`/experiences?${params.toString()}`);
  };

  // Direction-aware and velocity-sensitive horizontal ticker below Hero
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;

    let currentPos = 0;
    let targetVelocity = 1;

    const st = ScrollTrigger.create({
      trigger: tickerRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const vel = self.getVelocity();
        // Multiply velocity sensitivity: positive when scrolling down, negative when scrolling up
        targetVelocity = self.direction * (1.2 + Math.min(Math.abs(vel) / 250, 4));
      }
    });

    const tickerUpdate = () => {
      currentPos += targetVelocity;
      // Smoothly return target velocity back to gentle base drift of 1
      targetVelocity += ((targetVelocity > 0 ? 1 : -1) - targetVelocity) * 0.04;

      if (marqueeRef.current) {
        // Wrap around at 1200px
        const wrapped = currentPos % 1600;
        marqueeRef.current.style.transform = `translateX(${dir === 'rtl' ? wrapped : -wrapped}px)`;
      }
    };

    gsap.ticker.add(tickerUpdate);

    return () => {
      st.kill();
      gsap.ticker.remove(tickerUpdate);
    };
  }, [dir]);

  return (
    <section id="hero" className="relative min-h-screen min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 pb-0 overflow-hidden bg-[var(--bg-page)]">

      {/* 1. Cinematic Backdrop Video & Architectural Overlays */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=2400&q=85"
          onLoadedData={() => setVideoLoaded(true)}
          className={`w-full h-full object-cover object-center transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-40' : 'opacity-25'
          }`}
        >
          <source src="/videos/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Layered Architectural Scrim: Impeccable contrast and depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-page)] via-[var(--bg-page)]/80 to-[var(--bg-page)]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-page)]/95 via-[var(--bg-page)]/75 to-transparent rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]" />
      </div>

      {/* 2. OVERLAPPING DAFFA WORDMARK (Upper portion above video, middle portion interacts with video area) */}
      <div className="absolute top-12 sm:top-16 inset-x-0 flex justify-center items-center pointer-events-none select-none z-10 overflow-hidden">
        <span className="text-[17vw] sm:text-[18vw] lg:text-[19vw] font-black uppercase tracking-tighter leading-none text-white/[0.08] text-center whitespace-nowrap rotate-1-[-5deg]">
          {lang === 'ar' ? 'دَفّـــــــة' : 'DAFFA'}
        </span>
      </div>

      {/* 3. Main Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full my-auto py-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Main Editorial Text & Search Form (7 Cols on desktop) */}
          <div className="lg:col-span-7 space-y-6 text-start">

            {/* Editorial Eyebrow (STRICT RULE: Pure typography on background, NO pill container) */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
              <span className="text-xs sm:text-sm font-mono font-bold tracking-[0.2em] text-brand-accent uppercase">
                {t('hero.tag')}
              </span>
            </div>

            {/* Monumental Editorial Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08]">
                <span className="block text-white/95">{t('hero.titleStart')}</span>
                <span className="block text-brand-accent font-black drop-shadow-sm mt-1 sm:mt-2">
                  {t('hero.titleHighlight')}
                </span>
              </h1>
            </div>

            {/* Editorial Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-slate-200/90 font-normal max-w-2xl leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Button
                to="/experiences"
                variant="accent"
                size="lg"
                icon={Anchor}
                className="shadow-xl px-8 py-3.5 text-base sm:text-lg font-bold"
              >
                {t('hero.exploreBtn')}
              </Button>

              <Button
                to="/experiences"
                variant="outline"
                size="lg"
                icon={ArrowIcon}
                iconPosition="end"
                className="backdrop-blur-xs px-7 py-3.5 text-base sm:text-lg"
              >
                {t('hero.servicesBtn')}
              </Button>
            </div>

            {/* Editorial Concierge Search Bar */}
            <div className="pt-4">
              <div className="bg-[#07182c]/85 backdrop-blur-xl p-3 sm:p-4 rounded-2xl md:rounded-3xl border border-white/20 shadow-2xl max-w-3xl">
                <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">

                  {/* Destination Selector */}
                  <div className="sm:col-span-5 px-3 py-2 bg-white/10 hover:bg-white/15 rounded-xl transition-colors border border-white/15">
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                      <span>{t('hero.searchSelectDest')}</span>
                    </label>
                    <select
                      value={selectedDest}
                      onChange={(e) => setSelectedDest(e.target.value)}
                      className="w-full bg-transparent text-sm md:text-base font-semibold text-white focus:outline-none cursor-pointer [&>option]:text-slate-900"
                    >
                      <option value="">
                        {lang === 'ar' ? 'جميع الوجهات في مصر' : 'All Egyptian Destinations'}
                      </option>
                      {destinationsData.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Experience Category Selector */}
                  <div className="sm:col-span-4 px-3 py-2 bg-white/10 hover:bg-white/15 rounded-xl transition-colors border border-white/15">
                    <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-sky-400" />
                      <span>{t('hero.searchSelectCat')}</span>
                    </label>
                    <select
                      value={selectedCat}
                      onChange={(e) => setSelectedCat(e.target.value)}
                      className="w-full bg-transparent text-sm md:text-base font-semibold text-white focus:outline-none cursor-pointer [&>option]:text-slate-900"
                    >
                      <option value="">
                        {lang === 'ar' ? 'جميع أنواع التجارب' : 'All Experience Types'}
                      </option>
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Search Submit Button */}
                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="w-full h-12 md:h-14 bg-brand-accent hover-brand-accent-hover text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg border border-white/20 cursor-pointer text-sm md:text-base"
                    >
                      <Search className="w-4 h-4 md:w-5 md:h-5" />
                      <span>{t('hero.searchBtn')}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

          </div>

          {/* Central Featured Video Container & Preview (5 Cols on desktop - Interacting with DAFFA Typography) */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900 group aspect-4/3 sm:aspect-16/11">
              {/* Integrated Authentic Video Stream */}
              <video
                autoPlay
                muted
                loop
                playsInline
                poster="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              >
                <source src="/videos/hero-video.mp4" type="video/mp4" />
                <img
                  src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80"
                  alt="Featured Yacht Experience"
                  className="w-full h-full object-cover object-center"
                />
              </video>

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-page)] via-[var(--bg-page)]/40 to-transparent" />

              {/* Top Video Tag */}
              <div className="absolute top-4 start-4 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-ping" />
                <span className="text-xs font-mono font-bold text-white uppercase tracking-wider bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  {lang === 'ar' ? 'فيديو ترويجي حصري' : 'DAFFA Marine Reel'}
                </span>
              </div>

              {/* Bottom Video Text Lockup */}
              <div className="absolute bottom-5 start-5 end-5 text-white space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-accent">
                  <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                  <span>{lang === 'ar' ? 'نيل أسوان • البحر الأحمر' : 'Nile Waters • Red Sea Reserves'}</span>
                </div>
                <h3 className="text-lg font-black text-white leading-tight">
                  {lang === 'ar' ? 'دهبية «نور النيل» الفاخرة' : 'Luxury Dahabiya «Noor Al-Nil»'}
                </h3>
                <div className="flex items-center justify-between pt-2 border-t border-white/20 text-xs">
                  <span className="text-slate-300">
                    4,500 {t('common.currency')} / {t('common.perHour')}
                  </span>
                  <Link
                    to="/experiences/exp-002"
                    className="inline-flex items-center gap-1.5 font-bold text-brand-accent hover:text-white transition-colors"
                  >
                    <span>{t('common.viewDetails')}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Nautical Coordinate Tag */}
              <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-slate-400 px-2">
                <span>EGY · 24°05'N 32°53'E</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
                  {lang === 'ar' ? 'متاح للحجز الفوري' : 'Live Booking'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* 4. Horizontal Trust Signal Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-slate-300">
          <div className="flex items-center justify-start sm:justify-center gap-3 py-2 px-3 rounded-xl bg-white/5 border border-white/10">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <div className="text-xs sm:text-sm font-semibold">
              {lang === 'ar' ? 'مراكب ويخوت موثقة بالكامل' : '100% Verified Fleet'}
            </div>
          </div>

          <div className="flex items-center justify-start sm:justify-center gap-3 py-2 px-3 rounded-xl bg-white/5 border border-white/10">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
            <div className="text-xs sm:text-sm font-semibold">
              {lang === 'ar' ? 'تقييم 4.9/5 من المسافرين' : '4.9/5 Guest Satisfaction'}
            </div>
          </div>

          <div className="flex items-center justify-start sm:justify-center gap-3 py-2 px-3 rounded-xl bg-white/5 border border-white/10">
            <Anchor className="w-4 h-4 text-sky-400 shrink-0" />
            <div className="text-xs sm:text-sm font-semibold">
              {lang === 'ar' ? 'قباطنة مرخصون ومحترفون' : 'Licensed Master Captains'}
            </div>
          </div>
        </div>

      </div>

      {/* 5. DIRECTION-AWARE VELOCITY-SENSITIVE SCROLL TICKER RIBBON (Directly below Hero) */}
      <div
        ref={tickerRef}
        className="w-full bg-[var(--bg-page-hover)] border-t border-b border-white/15 py-3.5 overflow-hidden select-none relative z-10"
      >
        <div
          ref={marqueeRef}
          className="flex items-center gap-8 whitespace-nowrap will-change-transform"
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 shrink-0 text-white font-mono text-xs sm:text-sm uppercase tracking-widest">
              <span className="font-black text-brand-accent">
                {lang === 'ar' ? '«لو في المية، يبقى في دَفّة»' : 'IF ON THE WATER, IT IS ON DAFFA'}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">
                {lang === 'ar' ? 'رحلات نيلية خاصة' : 'BESPOKE NILE CHARTERS'}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-300">
                {lang === 'ar' ? 'يخوت البحر الأحمر' : 'RED SEA YACHTING'}
              </span>
              <span className="text-slate-500">•</span>
              <span className="text-amber-300 font-bold">
                {lang === 'ar' ? 'قباطنة معتمدون' : 'CERTIFIED CAPTAINS'}
              </span>
              <span className="text-slate-500">•</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};
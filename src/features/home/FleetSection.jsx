import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useLanguage } from '../../i18n/LanguageContext';
import { experiencesData } from '../../data/mock/experiences';
import {
  Users,
  Star,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Anchor,
  Compass
} from 'lucide-react';

const destLabels = {
  aswan: { ar: 'أسوان / النيل', en: 'Aswan / Nile' },
  hurghada: { ar: 'الغردقة / البحر الأحمر', en: 'Hurghada / Red Sea' },
  cairo: { ar: 'القاهرة / النيل', en: 'Cairo / Nile' },
  sharm: { ar: 'شرم الشيخ / البحر الأحمر', en: 'Sharm / Red Sea' },
  dahab: { ar: 'دهب / البحر الأحمر', en: 'Dahab / Red Sea' },
  luxor: { ar: 'الأقصر / النيل', en: 'Luxor / Nile' },
};

export const FleetSection = () => {
  const { lang, dir } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const fleetBoats = experiencesData.filter(
    (b) =>
      b.category === 'private-boats' ||
      b.category === 'travel-boats' ||
      b.category === 'special-occasions' ||
      b.category === 'water-sports'
  );

  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const cardRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);

  // References for drag math (avoid re-render during active drag)
  const dragInfo = useRef({
    startX: 0,
    currentX: 0,
    dragStartX: 0,
    isPointerDown: false,
    stepWidth: 340,
    pointerId: null
  });

  // Calculate step width (card width + gap) dynamically
  const updateStepWidth = useCallback(() => {
    if (cardRef.current && trackRef.current) {
      const cardWidth = cardRef.current.offsetWidth;
      // Gap can be computed from flex style or computed style
      const computed = window.getComputedStyle(trackRef.current);
      const gap = parseFloat(computed.gap) || 24;
      dragInfo.current.stepWidth = cardWidth + gap;
    }
  }, []);

  useEffect(() => {
    updateStepWidth();
    window.addEventListener('resize', updateStepWidth);
    return () => window.removeEventListener('resize', updateStepWidth);
  }, [updateStepWidth]);

  // Animate track to a specific card index
  const animateToIndex = useCallback((targetIndex, duration = 0.55) => {
    if (!trackRef.current) return;
    const maxIdx = Math.max(0, fleetBoats.length - 1);
    const clampedIndex = Math.max(0, Math.min(targetIndex, maxIdx));
    setCurrentIndex(clampedIndex);

    updateStepWidth();
    const step = dragInfo.current.stepWidth || 340;
    // In RTL, moving to index i translates positively in X; in LTR, negatively
    const multiplier = dir === 'rtl' ? 1 : -1;
    const targetX = clampedIndex * step * multiplier;
    dragInfo.current.currentX = targetX;

    gsap.to(trackRef.current, {
      x: targetX,
      duration,
      ease: 'power3.out',
      overwrite: 'auto'
    });
  }, [dir, fleetBoats.length, updateStepWidth]);

  // Adjust on language / dir change
  useEffect(() => {
    animateToIndex(currentIndex, 0.3);
  }, [dir, animateToIndex]);

  // Pointer Grab & Threshold Drag Handlers
  const handlePointerDown = (e) => {
    if (!trackRef.current) return;
    // Only respond to primary mouse button or touch
    if (e.button !== undefined && e.button !== 0) return;

    dragInfo.current.isPointerDown = true;
    dragInfo.current.startX = e.clientX;
    dragInfo.current.dragStartX = dragInfo.current.currentX;
    dragInfo.current.pointerId = e.pointerId;

    setIsDragging(true);
    setHasMoved(false);

    // Pause any active tween
    gsap.killTweensOf(trackRef.current);

    // Capture pointer
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  const handlePointerMove = (e) => {
    if (!dragInfo.current.isPointerDown || !trackRef.current) return;

    const deltaX = e.clientX - dragInfo.current.startX;
    if (Math.abs(deltaX) > 6) {
      setHasMoved(true);
    }

    const step = dragInfo.current.stepWidth || 340;
    const maxIdx = Math.max(0, fleetBoats.length - 1);
    const multiplier = dir === 'rtl' ? 1 : -1;

    // Apply elastic resistance at ends
    let effectiveDelta = deltaX;
    const atStart = (dir === 'rtl' && deltaX < 0) || (dir !== 'rtl' && deltaX > 0);
    const atEnd = (dir === 'rtl' && deltaX > 0) || (dir !== 'rtl' && deltaX < 0);

    if (currentIndex === 0 && atStart) {
      effectiveDelta = deltaX * 0.25;
    } else if (currentIndex === maxIdx && atEnd) {
      effectiveDelta = deltaX * 0.25;
    }

    const newX = dragInfo.current.dragStartX + effectiveDelta;
    dragInfo.current.currentX = newX;
    gsap.set(trackRef.current, { x: newX });
  };

  const handlePointerUp = (e) => {
    if (!dragInfo.current.isPointerDown) return;
    dragInfo.current.isPointerDown = false;
    setIsDragging(false);

    try {
      if (dragInfo.current.pointerId !== null) {
        e.currentTarget.releasePointerCapture(dragInfo.current.pointerId);
      }
    } catch (_) {}

    const deltaX = e.clientX - dragInfo.current.startX;
    const step = dragInfo.current.stepWidth || 340;
    const threshold = Math.min(75, step * 0.18); // Threshold drag distance

    // In LTR: dragging left (deltaX < 0) advances to next
    // In RTL: dragging right (deltaX > 0) advances to next
    const signedProgress = dir === 'rtl' ? deltaX : -deltaX;

    let targetIdx = currentIndex;
    if (signedProgress > threshold) {
      targetIdx = Math.min(currentIndex + 1, fleetBoats.length - 1);
    } else if (signedProgress < -threshold) {
      targetIdx = Math.max(currentIndex - 1, 0);
    }

    animateToIndex(targetIdx, 0.55);

    // Keep hasMoved true for a brief instant to prevent accidental click on card links
    setTimeout(() => {
      setHasMoved(false);
    }, 60);
  };

  const handlePointerCancel = (e) => {
    if (!dragInfo.current.isPointerDown) return;
    dragInfo.current.isPointerDown = false;
    setIsDragging(false);
    animateToIndex(currentIndex, 0.4);
    setTimeout(() => setHasMoved(false), 60);
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      animateToIndex(currentIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentIndex < fleetBoats.length - 1) {
      animateToIndex(currentIndex + 1);
    }
  };

  return (
    <section
      id="fleet"
      className="relative min-h-[100svh] py-20 sm:py-28 lg:py-32 flex flex-col justify-center overflow-hidden bg-[#0B192C]"
    >
      {/* 1. LUXURY BACKGROUND WITH DIVER & OCEANIC AMBIENCE */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=2400&q=80"
          alt="Fleet underwater background"
          className="w-full h-full object-cover object-center opacity-30 scale-105 filter saturate-150 mix-blend-screen"
        />
        {/* Cinematic Multi-stop Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B192C] via-[#0B192C]/80 to-[#0B192C]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#0B192C_80%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full flex flex-col items-center">
        {/* 2. CENTERED EDITORIAL HEADER (DEFINING THE SECTION) */}
        <div className="w-full max-w-3xl text-center mb-8 sm:mb-12">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-4 shadow-sm">
            <Anchor className="w-3.5 h-3.5 text-[#F1FF39]" />
            <span className="text-xs font-black tracking-widest text-[#F1FF39] uppercase">
              {lang === 'ar' ? 'أسطول المراكب واليخوت الفاخرة' : 'FLEET OF LUXURY BOATS'}
            </span>
          </div>

          {/* Monumental Main Title */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">
            {lang === 'ar' ? 'أسطول المراكب واليخوت الفاخرة' : 'Fleet of Luxury Boats'}
          </h2>

          {/* Exact Centered Paragraph */}
          <p className="text-sm sm:text-base lg:text-lg text-[#A6CDE8] font-medium leading-relaxed max-w-2xl mx-auto mb-8">
            {lang === 'ar'
              ? 'استكشف مجموعتنا الفاخرة من اليخوت والمراكب الراقية، المصممة خصيصاً لرحلات استثنائية عبر نيل أسوان الساحر والبحر الأحمر الخلاب في مصر.'
              : "Explore our exquisite collection of high-end yachts and premium vessels, perfect for tailored trips across Aswan's majestic Nile and Egypt's stunning Red Sea."}
          </p>

          {/* 3. PROMINENT NAVIGATION CONTROLS (ARROWS & COUNTER) */}
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            {/* Prev Button */}
            <button
              type="button"
              onClick={goToPrev}
              disabled={currentIndex === 0}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-xl cursor-pointer ${
                currentIndex === 0
                  ? 'bg-white/5 border-white/10 text-white/30 cursor-not-allowed'
                  : 'bg-white/10 hover:bg-[#F1FF39] text-white hover:text-[#0B192C] border-white/20 backdrop-blur-md hover:scale-110 active:scale-95'
              }`}
              aria-label="Previous boats"
            >
              {dir === 'rtl' ? <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" /> : <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-inherit" />}
            </button>

            {/* Counter & Drag Hint */}
            <div className="flex flex-col items-center px-2">
              <span className="font-mono text-sm sm:text-base font-black text-white tracking-widest">
                {String(currentIndex + 1).padStart(2, '0')}{' '}
                <span className="text-[#A6CDE8]/60">/</span>{' '}
                {String(fleetBoats.length).padStart(2, '0')}
              </span>
              <span className="text-[10px] font-bold text-[#A6CDE8]/70 uppercase tracking-wider mt-0.5">
                {lang === 'ar' ? 'اسحب أو تنقل بالأسهم' : 'Drag or use arrows'}
              </span>
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={goToNext}
              disabled={currentIndex >= fleetBoats.length - 1}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-xl cursor-pointer ${
                currentIndex >= fleetBoats.length - 1
                  ? 'bg-white/5 border-white/10 text-white/30 cursor-not-allowed'
                  : 'bg-[#F1FF39] text-[#0B192C] hover:bg-white hover:text-[#0B192C] border-[#F1FF39] hover:scale-110 active:scale-95'
              }`}
              aria-label="Next boats"
            >
              {dir === 'rtl' ? <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-inherit" /> : <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-inherit" />}
            </button>
          </div>
        </div>

        {/* 4. DRAGGABLE / GRABABLE CARDS TRACK WITH THRESHOLD SNAPPING */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          className={`w-full overflow-hidden py-4 select-none touch-pan-y ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ touchAction: 'pan-y' }}
        >
          <div
            ref={trackRef}
            className="flex gap-5 sm:gap-6 will-change-transform"
            style={{ width: 'max-content' }}
          >
            {fleetBoats.map((boat, idx) => {
              const locationText =
                destLabels[boat.destination]?.[lang] ||
                (lang === 'ar' ? 'أسوان / البحر الأحمر' : 'Aswan / Red Sea');
              const priceFormatted = boat.price
                ? `${boat.price.toLocaleString()} ${lang === 'ar' ? 'ج.م' : 'EGP'}`
                : (lang === 'ar' ? 'عند الطلب' : 'On Request');
              const unitText =
                boat.priceUnit === 'perHour'
                  ? (lang === 'ar' ? '/ ساعة' : '/ hr')
                  : (lang === 'ar' ? '/ يوم' : '/ day');
              const guestsCount = boat.capacity || 12;

              return (
                <article
                  key={boat.id}
                  ref={idx === 0 ? cardRef : null}
                  className={`w-[280px] sm:w-[325px] md:w-[340px] shrink-0 rounded-3xl bg-[#142C4D]/90 backdrop-blur-xl text-white overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.35)] border transition-all duration-400 flex flex-col justify-between group ${
                    idx === currentIndex
                      ? 'border-[#F1FF39]/60 ring-2 ring-[#F1FF39]/20'
                      : 'border-white/15 hover:border-white/30'
                  }`}
                >
                  {/* Card Image Banner */}
                  <div className="relative h-44 sm:h-48 overflow-hidden bg-[#07182c]">
                    <img
                      src={
                        boat.images?.[0] ||
                        'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=800&q=80'
                      }
                      alt={boat.title[lang] || boat.title.en}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 pointer-events-none select-none"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#142C4D] via-transparent to-transparent pointer-events-none" />

                    {/* Rating Badge */}
                    <div className="absolute top-3 left-3 bg-[#0B192C]/85 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-black text-amber-300 flex items-center gap-1 border border-white/10 shadow-md">
                      <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                      <span>{boat.rating || '4.95'}</span>
                    </div>

                    {/* Location Badge */}
                    <div className="absolute bottom-3 right-3 bg-[#0B192C]/85 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#A6CDE8] flex items-center gap-1.5 border border-white/15 shadow-md">
                      <MapPin className="w-3.5 h-3.5 text-[#F1FF39]" />
                      <span>{locationText}</span>
                    </div>
                  </div>

                  {/* Card Body — Cohesive, Clean & Proportional */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-white mb-3 line-clamp-1 group-hover:text-[#F1FF39] transition-colors">
                        {boat.title[lang] || boat.title.en}
                      </h3>

                      {/* Specs Row */}
                      <dl className="grid grid-cols-2 gap-3 text-xs py-2.5 border-y border-white/10 mb-4 bg-white/[0.02] rounded-xl px-2">
                        <div>
                          <dt className="text-[#A6CDE8]/80 font-bold text-[10px] uppercase">
                            {lang === 'ar' ? 'السعر' : 'Price'}
                          </dt>
                          <dd className="font-black text-[#F1FF39] text-sm sm:text-base mt-0.5">
                            {priceFormatted}{' '}
                            <span className="text-[10px] text-white/60 font-medium">{unitText}</span>
                          </dd>
                        </div>

                        <div>
                          <dt className="text-[#A6CDE8]/80 font-bold text-[10px] uppercase">
                            {lang === 'ar' ? 'السعة' : 'Capacity'}
                          </dt>
                          <dd className="font-extrabold text-white text-sm sm:text-base mt-0.5 flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-[#A6CDE8]" />
                            <span>
                              {guestsCount} {lang === 'ar' ? 'أفراد' : 'Guests'}
                            </span>
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Action CTA Button */}
                    <Link
                      to={`/booking?experience=${boat.id}`}
                      onClick={(e) => {
                        if (hasMoved) e.preventDefault();
                      }}
                      className="w-full py-2.5 sm:py-3 rounded-full bg-[#F1FF39] hover:bg-white text-[#0B192C] font-black text-xs sm:text-sm text-center tracking-wide transition-all duration-300 shadow-md hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 group-hover:bg-[#F1FF39]"
                    >
                      <span>{lang === 'ar' ? 'طلب حجز هذا المركب' : 'Request this boat'}</span>
                      <ArrowIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* 5. BOTTOM LINK TO ALL EXPERIENCES / FLEET */}
        <div className="flex justify-center mt-8 sm:mt-10">
          <Link
            to="/experiences"
            className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-[#F1FF39] text-white hover:text-[#0B192C] border border-white/20 backdrop-blur-md font-black text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-lg hover:scale-105 flex items-center gap-2.5"
          >
            <Compass className="w-4 h-4" />
            <span>{lang === 'ar' ? 'عرض كافة المراكب والأسطول' : 'View all boats & fleet'}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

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
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { MEDIA } from '../../config/media';
import patternBlue156 from '../../assets/pattern/Blue/Asset 156@3x.png';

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
    const hasDraggedRef = useRef(false);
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

    const [scrollOffset, setScrollOffset] = useState(0);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(true);
    const [isDragging, setIsDragging] = useState(false);
    const [hasMoved, setHasMoved] = useState(false);

    // References for drag math (avoid re-render during active drag)
    const dragInfo = useRef({
        startX: 0,
        dragStartOffset: 0,
        currentOffset: 0,
        isPointerDown: false,
        stepWidth: 364,
        pointerId: null
    });

    // Calculate step width (card width + gap) dynamically
    const getStepWidth = useCallback(() => {
        if (cardRef.current && trackRef.current) {
            const cardWidth = cardRef.current.offsetWidth;
            const computed = window.getComputedStyle(trackRef.current);
            const gap = parseFloat(computed.gap) || 24;
            const step = cardWidth + gap;
            dragInfo.current.stepWidth = step;
            return step;
        }
        return dragInfo.current.stepWidth || 364;
    }, []);

    // Compute maximum scroll distance: totalTrackWidth - containerWidth
    // This guarantees we never scroll past the point where the last card hits the edge!
    const getMaxScroll = useCallback(() => {
        if (!trackRef.current || !containerRef.current) return 0;
        const trackWidth = trackRef.current.scrollWidth;
        const containerWidth = containerRef.current.clientWidth;
        return Math.max(0, trackWidth - containerWidth);
    }, []);

    // Animate track to a specific scroll offset
    const animateToOffset = useCallback((targetOffset, duration = 0.55) => {
        if (!trackRef.current) return;
        const maxScroll = getMaxScroll();
        const clampedOffset = Math.max(0, Math.min(targetOffset, maxScroll));

        setScrollOffset(clampedOffset);
        dragInfo.current.currentOffset = clampedOffset;
        setCanScrollPrev(clampedOffset > 5);
        setCanScrollNext(clampedOffset < maxScroll - 5);

        // In LTR, scrolling forward translates track by -clampedOffset
        // In RTL, scrolling forward translates track by +clampedOffset
        const targetX = dir === 'rtl' ? clampedOffset : -clampedOffset;

        gsap.to(trackRef.current, {
            x: targetX,
            duration,
            ease: 'power3.out',
            overwrite: 'auto'
        });
    }, [dir, getMaxScroll]);

    // Update boundaries on resize
    useEffect(() => {
        const handleResize = () => {
            getStepWidth();
            const maxScroll = getMaxScroll();
            if (dragInfo.current.currentOffset > maxScroll) {
                animateToOffset(maxScroll, 0.2);
            } else {
                setCanScrollPrev(dragInfo.current.currentOffset > 5);
                setCanScrollNext(dragInfo.current.currentOffset < maxScroll - 5);
            }
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [getStepWidth, getMaxScroll, animateToOffset]);

    // Reset to start on language / dir change
    useEffect(() => {
        animateToOffset(0, 0.3);
    }, [dir, animateToOffset]);

    // Navigation handlers
    const scrollForward = useCallback(() => {
        const maxScroll = getMaxScroll();
        if (scrollOffset >= maxScroll - 5) return;
        const step = getStepWidth();
        const nextOffset = Math.min(scrollOffset + step, maxScroll);
        animateToOffset(nextOffset);
    }, [scrollOffset, getMaxScroll, getStepWidth, animateToOffset]);

    const scrollBackward = useCallback(() => {
        if (scrollOffset <= 5) return;
        const step = getStepWidth();
        const prevOffset = Math.max(scrollOffset - step, 0);
        animateToOffset(prevOffset);
    }, [scrollOffset, getStepWidth, animateToOffset]);

    // Pointer Grab & Threshold Drag Handlers

    const handlePointerDown = (e) => {
        // Don't start dragging when interacting with buttons or links
        if (e.target.closest('a, button, [role="button"]')) {
            return;
        }

        if (!trackRef.current) return;
        if (e.button !== undefined && e.button !== 0) return;

        dragInfo.current.isPointerDown = true;
        dragInfo.current.startX = e.clientX;
        dragInfo.current.dragStartOffset = dragInfo.current.currentOffset;
        dragInfo.current.pointerId = e.pointerId;

        hasDraggedRef.current = false;
        setIsDragging(true);
        setHasMoved(false);

        gsap.killTweensOf(trackRef.current);

        try {
            e.currentTarget.setPointerCapture(e.pointerId);
        } catch (_) { }
    };


    const handlePointerMove = (e) => {
        if (!dragInfo.current.isPointerDown || !trackRef.current) return;

        const deltaX = e.clientX - dragInfo.current.startX;
        if (Math.abs(deltaX) > 6) {
            hasDraggedRef.current = true;
            setHasMoved(true);
        }

        const maxScroll = getMaxScroll();

        // In LTR: dragging left (deltaX < 0) increases scroll offset (advances)
        // In RTL: dragging right (deltaX > 0) increases scroll offset (advances)
        const offsetDelta = dir === 'rtl' ? deltaX : -deltaX;
        const tentativeOffset = dragInfo.current.dragStartOffset + offsetDelta;

        // Apply elastic resistance at ends
        let effectiveOffset = tentativeOffset;
        if (tentativeOffset < 0) {
            effectiveOffset = tentativeOffset * 0.25;
        } else if (tentativeOffset > maxScroll) {
            effectiveOffset = maxScroll + (tentativeOffset - maxScroll) * 0.25;
        }

        const currentX = dir === 'rtl' ? effectiveOffset : -effectiveOffset;
        gsap.set(trackRef.current, { x: currentX });
    };

    const handlePointerUp = (e) => {
        if (!dragInfo.current.isPointerDown) return;
        dragInfo.current.isPointerDown = false;
        setIsDragging(false);

        try {
            if (dragInfo.current.pointerId !== null) {
                e.currentTarget.releasePointerCapture(dragInfo.current.pointerId);
            }
        } catch (_) { }

        const deltaX = e.clientX - dragInfo.current.startX;
        const maxScroll = getMaxScroll();
        const step = getStepWidth();

        const offsetDelta = dir === 'rtl' ? deltaX : -deltaX;
        const tentativeOffset = dragInfo.current.dragStartOffset + offsetDelta;

        // Snap to nearest card step clamped to [0, maxScroll]
        const snapped = Math.round(tentativeOffset / step) * step;
        const finalOffset = Math.max(0, Math.min(snapped, maxScroll));

        animateToOffset(finalOffset, 0.55);

        setTimeout(() => {
            setHasMoved(false);
        }, 60);
    };

    const handlePointerCancel = () => {
        if (!dragInfo.current.isPointerDown) return;
        dragInfo.current.isPointerDown = false;
        setIsDragging(false);
        animateToOffset(dragInfo.current.dragStartOffset, 0.4);
        setTimeout(() => setHasMoved(false), 60);
    };

    const activeCardIndex = Math.round(scrollOffset / (dragInfo.current.stepWidth || 364));

    return (
        <section
            id="fleet"
            className="relative min-h-[100svh] py-20 sm:py-28 lg:py-32 flex flex-col justify-center overflow-hidden text-white"
            style={{ background: 'linear-gradient(180deg, #EBF4FF 0%, #BDD8F5 25%, #2E8BFF 65%, #0A5FA3 100%)' }}
        >
            {/* Blue pattern overlay */}
            <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.06]"
                style={{ backgroundImage: `url(${patternBlue156})`, backgroundSize: '550px', backgroundRepeat: 'repeat' }} />

            {/* 1. LUXURY BACKGROUND WITH DIVER & OCEANIC AMBIENCE */}
            <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
                <img
                    src={MEDIA.hero.posterUrl}
                    alt="Fleet underwater background"
                    className="w-full h-full object-cover object-center opacity-15 scale-105 filter saturate-150"
                />
                {/* Gradient overlay matching the sky-to-sea journey */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#BDD8F5]/90 via-[#2E8BFF]/30 to-[#0A5FA3]/90" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#0A3D7A_85%)]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full flex flex-col items-center">
                {/* 2. CENTERED EDITORIAL HEADER (DEFINING THE SECTION) */}
                <div className="w-full max-w-3xl text-center mb-8 sm:mb-12">
                    {/* Eyebrow */}
                    <p className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#F1FF39] uppercase mb-3">
                        {lang === 'ar' ? 'أسطول المراكب واليخوت الفاخرة' : 'FLEET OF LUXURY BOATS'}
                    </p>

                    {/* Monumental Main Title */}
                    <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-4">
                        {lang === 'ar' ? 'أسطول المراكب واليخوت الفاخرة' : 'Fleet of Luxury Boats'}
                    </h2>

                    {/* Exact Centered Paragraph */}
                    <p className="text-sm sm:text-base lg:text-lg text-[#D6ECFA] font-medium leading-relaxed max-w-2xl mx-auto">
                        {lang === 'ar'
                            ? 'استكشف مجموعتنا الفاخرة من اليخوت والمراكب الراقية، المصممة خصيصاً لرحلات استثنائية عبر نيل أسوان الساحر والبحر الأحمر الخلاب في مصر.'
                            : "Explore our exquisite collection of high-end yachts and premium vessels, perfect for tailored trips across Aswan's majestic Nile and Egypt's stunning Red Sea."}
                    </p>
                </div>

                {/* 3. DRAGGABLE CARDS TRACK WITH PROMINENT SIDE ARROWS */}
                <div className="relative w-full">
                    {/* Left Side Arrow Button */}
                    <button
                        type="button"
                        onClick={dir === 'rtl' ? scrollForward : scrollBackward}
                        disabled={dir === 'rtl' ? !canScrollNext : !canScrollPrev}
                        className={`absolute left-0 sm:left-2 lg:-left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${(dir === 'rtl' ? !canScrollNext : !canScrollPrev)
                            ? 'bg-white/5 border-white/10 text-white/20 cursor-not-allowed pointer-events-none opacity-30 scale-100'
                            : 'bg-[#0B192C]/90 hover:bg-[#F1FF39] text-white hover:text-[#0B192C] border-white/25 hover:border-[#F1FF39] backdrop-blur-md hover:scale-110 active:scale-95 cursor-pointer hover:shadow-[0_0_25px_rgba(241,255,57,0.4)]'
                            }`}
                        aria-label={dir === 'rtl' ? 'Next boats' : 'Previous boats'}
                    >
                        <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>

                    {/* Right Side Arrow Button */}
                    <button
                        type="button"
                        onClick={dir === 'rtl' ? scrollBackward : scrollForward}
                        disabled={dir === 'rtl' ? !canScrollPrev : !canScrollNext}
                        className={`absolute right-0 sm:right-2 lg:-right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${(dir === 'rtl' ? !canScrollPrev : !canScrollNext)
                            ? 'bg-white/5 border-white/10 text-white/20 cursor-not-allowed pointer-events-none opacity-30 scale-100'
                            : 'bg-[#0B192C]/90 hover:bg-[#F1FF39] text-white hover:text-[#0B192C] border-white/25 hover:border-[#F1FF39] backdrop-blur-md hover:scale-110 active:scale-95 cursor-pointer hover:shadow-[0_0_25px_rgba(241,255,57,0.4)]'
                            }`}
                        aria-label={dir === 'rtl' ? 'Previous boats' : 'Next boats'}
                    >
                        <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>

                    {/* Cards Container */}
                    <div
                        ref={containerRef}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerCancel}
                        className={`w-full overflow-hidden py-4 select-none touch-pan-y ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
                            }`}
                        style={{ touchAction: 'pan-y' }}
                    >
                        <div
                            ref={trackRef}
                            className="flex gap-5 sm:gap-6 will-change-transform px-1 sm:px-2"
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
                                        className={`w-[280px] sm:w-[325px] md:w-[340px] shrink-0 rounded-3xl backdrop-blur-xl text-white overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)] border transition-all duration-400 flex flex-col justify-between group ${idx === activeCardIndex
                                            ? 'border-[#F1FF39]/60 ring-2 ring-[#F1FF39]/20 bg-[#1A5FA8]/95'
                                            : 'border-white/20 hover:border-white/40 bg-[#0A3D7A]/90'
                                            }`}
                                    >
                                        {/* Card Image Banner */}
                                        <div className="relative h-44 sm:h-48 overflow-hidden bg-[#07182c]">
                                            <img
                                                src={
                                                    boat.images?.[0] ||
                                                    MEDIA.fleet.majestyCruiser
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
                                            <LuxuryButton
                                                to={`/booking/${boat.id}`}
                                                onClick={(e) => {
                                                    if (hasDraggedRef.current) {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                    }
                                                }}
                                                variant="volt"
                                                size="sm"
                                                fullWidth
                                            >
                                                {lang === 'ar' ? 'طلب حجز هذا المركب' : 'Request this boat'}
                                            </LuxuryButton>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* 4. BOTTOM LINK TO ALL EXPERIENCES / FLEET */}
                <div className="flex justify-center mt-8 sm:mt-10">
                    <LuxuryButton
                        to="/experiences"
                        variant="glass"
                        size="lg"
                    >
                        {lang === 'ar' ? 'عرض كافة المراكب والأسطول' : 'View all boats & fleet'}
                    </LuxuryButton>
                </div>
            </div>
        </section>
    );
};

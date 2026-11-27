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

const destLabels = {
    aswan: { ar: 'أسوان / النيل', en: 'Aswan / Nile' },
    luxor: { ar: 'الأقصر / النيل', en: 'Luxor / Nile' },
    philae: { ar: 'معبد فيلة — أسوان', en: 'Philae — Aswan' },
    'nubian-village': { ar: 'القرية النوبية — أسوان', en: 'Nubian Village' },
    elephantine: { ar: 'جزيرة إلفنتين — أسوان', en: 'Elephantine Island' },
    'abu-simbel': { ar: 'أبو سمبل — أسوان', en: 'Abu Simbel' },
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
            className="relative min-h-[100svh] py-20 sm:py-28 lg:py-32 flex flex-col justify-center overflow-hidden text-[var(--text-primary)] bg-[var(--bg-page)] transition-colors duration-500"
        >
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 w-full flex flex-col items-center">
                {/* 2. CENTERED EDITORIAL HEADER (DEFINING THE SECTION) */}
                <div className="w-full max-w-3xl text-center mb-8 sm:mb-12">
                    {/* Eyebrow */}
                    <p className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#005A9C] dark:text-[#F1FF39] uppercase mb-3">
                        {lang === 'ar' ? 'أسطول المراكب واليخوت الفاخرة' : 'FLEET OF LUXURY BOATS'}
                    </p>

                    {/* Monumental Main Title */}
                    <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[var(--text-primary)] tracking-tight mb-4">
                        {lang === 'ar' ? 'أسطول المراكب واليخوت الفاخرة' : 'Fleet of Luxury Boats'}
                    </h2>

                    {/* Exact Centered Paragraph */}
                    <p className="text-sm sm:text-base lg:text-lg text-[var(--text-secondary)] font-medium leading-relaxed max-w-2xl mx-auto">
                        {lang === 'ar'
                            ? 'استكشف أسطولنا المتنوع من الدهبيات والفلوكات ومراكب الموتور والأنشطة النيلية في الأقصر وأسوان.'
                            : "Explore our curated fleet of dahabiyas, feluccas, motor boats, and river activities across Luxor and Aswan."}
                    </p>
                </div>

                {/* 3. DRAGGABLE CARDS TRACK WITH PROMINENT SIDE ARROWS */}
                <div className="relative w-full">
                    {/* Left Side Arrow Button */}
                    <button
                        type="button"
                        onClick={dir === 'rtl' ? scrollForward : scrollBackward}
                        disabled={dir === 'rtl' ? !canScrollNext : !canScrollPrev}
                        className={`absolute left-0 sm:left-2 lg:-left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.25)] ${(dir === 'rtl' ? !canScrollNext : !canScrollPrev)
                            ? 'bg-[var(--bg-surface)]/50 border-[var(--border-default)] text-[var(--text-muted)] cursor-not-allowed pointer-events-none opacity-30 scale-100'
                            : 'bg-[var(--bg-surface)] hover:bg-[#F1FF39] text-[var(--text-primary)] hover:text-[#0B192C] border-[var(--border-default)] hover:border-[#F1FF39] backdrop-blur-md hover:scale-110 active:scale-95 cursor-pointer hover:shadow-[0_0_25px_rgba(241,255,57,0.4)]'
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
                        className={`absolute right-0 sm:right-2 lg:-right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.25)] ${(dir === 'rtl' ? !canScrollPrev : !canScrollNext)
                            ? 'bg-[var(--bg-surface)]/50 border-[var(--border-default)] text-[var(--text-muted)] cursor-not-allowed pointer-events-none opacity-30 scale-100'
                            : 'bg-[var(--bg-surface)] hover:bg-[#F1FF39] text-[var(--text-primary)] hover:text-[#0B192C] border-[var(--border-default)] hover:border-[#F1FF39] backdrop-blur-md hover:scale-110 active:scale-95 cursor-pointer hover:shadow-[0_0_25px_rgba(241,255,57,0.4)]'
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
                                        className={`w-[280px] sm:w-[325px] md:w-[340px] shrink-0 rounded-3xl backdrop-blur-xl text-[var(--text-primary)] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.15)] border transition-all duration-400 flex flex-col justify-between group ${idx === activeCardIndex
                                            ? 'border-[#F1FF39] ring-2 ring-[#F1FF39]/30 bg-[var(--bg-surface)]'
                                            : 'border-[var(--border-default)] hover:border-[#2E8BFF] bg-[var(--bg-surface)]'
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
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#07182c]/80 via-transparent to-transparent pointer-events-none" />

                                            {/* Rating Badge */}
                                            <div className="absolute top-3 left-3 bg-[#0B192C]/85 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-black text-amber-300 flex items-center gap-1 border border-white/10 shadow-md">
                                                <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                                                <span>{boat.rating || '4.95'}</span>
                                            </div>

                                            {/* Location Badge */}
                                            <div className="absolute bottom-3 right-3 bg-[#0B192C]/85 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1.5 border border-white/15 shadow-md">
                                                <MapPin className="w-3.5 h-3.5 text-[#F1FF39]" />
                                                <span>{locationText}</span>
                                            </div>
                                        </div>

                                        {/* Card Body — Cohesive, Clean & Proportional */}
                                        <div className="p-5 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="text-base sm:text-lg font-black text-[var(--text-primary)] mb-3 line-clamp-1 group-hover:text-[#2E8BFF] dark:group-hover:text-[#F1FF39] transition-colors">
                                                    {boat.title[lang] || boat.title.en}
                                                </h3>

                                                {/* Specs Row */}
                                                <dl className="grid grid-cols-2 gap-3 text-xs py-2.5 border-y border-[var(--border-subtle)] mb-4 bg-[var(--bg-elevated)]/40 rounded-xl px-2">
                                                    <div>
                                                        <dt className="text-[var(--text-muted)] font-bold text-[10px] uppercase">
                                                            {lang === 'ar' ? 'السعر' : 'Price'}
                                                        </dt>
                                                        <dd className="font-black text-[#005A9C] dark:text-[#F1FF39] text-sm sm:text-base mt-0.5">
                                                            {priceFormatted}{' '}
                                                            <span className="text-[10px] text-[var(--text-muted)] font-medium">{unitText}</span>
                                                        </dd>
                                                    </div>

                                                    <div>
                                                        <dt className="text-[var(--text-muted)] font-bold text-[10px] uppercase">
                                                            {lang === 'ar' ? 'السعة' : 'Capacity'}
                                                        </dt>
                                                        <dd className="font-extrabold text-[var(--text-primary)] text-sm sm:text-base mt-0.5 flex items-center gap-1.5">
                                                            <Users className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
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

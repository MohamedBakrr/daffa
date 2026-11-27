import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../i18n/LanguageContext';
import { servicesData } from '../../data/mock/services';
import {
    Ship,
    Users,
    Compass,
    Waves,
    Sparkles,
    ArrowRight,
    ArrowLeft,
    Anchor
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ---- Arc geometry (desktop) ----
const GAP = 215;          // horizontal distance between cards
const Y_BASE = -8;        // slight lift only (keeps cards clear of the title)
const Y_CURVE = 20;       // arc bend per diff²
const ROT_STEP = 9;       // degrees per step
const STAGGER = 0.12;     // delay between cards (fraction of scroll progress)
const SPAN = 1 - 4 * STAGGER;
const DEAL_ORDER = [2, 1, 3, 0, 4]; // center first, then outward

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

export const ServicesOverview = () => {
    const { lang, dir } = useLanguage();
    const isRtl = dir === 'rtl';
    const sectionRef = useRef(null);
    const desktopContainerRef = useRef(null);
    const desktopCardsRef = useRef([]);
    const mobileCardsRef = useRef([]);

    // deal.v -> 0..1 driven by scroll (below section -> arc)
    // pos.v  -> float index of the card in the center (driven by nav)
    const dealRef = useRef({ v: 0 });
    const posRef = useRef({ v: 2 });
    const startYRef = useRef(700);
    const renderRef = useRef(null);
    const posTweenRef = useRef(null);
    const readyRef = useRef(false);
    const dragRef = useRef({ x: 0, active: false });

    const [activeCardIndex, setActiveCardIndex] = useState(2);
    const [ready, setReady] = useState(false);

    const services = servicesData.slice(0, 5);
    const total = services.length;
    const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

    const getServiceIcon = (id) => {
        switch (id) {
            case 'private-boats':
                return Ship;
            case 'sharing-trips':
                return Users;
            case 'travel-boats':
                return Compass;
            case 'water-sports':
                return Waves;
            case 'special-occasions':
                return Sparkles;
            default:
                return Anchor;
        }
    };

    const goTo = useCallback(
        (index) => {
            const next = clamp(index, 0, total - 1);
            setActiveCardIndex(next);
            if (!renderRef.current) return;

            posTweenRef.current?.kill();
            posTweenRef.current = gsap.to(posRef.current, {
                v: next,
                duration: 0.95,
                ease: 'power3.out',
                onUpdate: renderRef.current
            });
        },
        [total]
    );

    const handlePrev = () => ready && goTo(activeCardIndex - 1);
    const handleNext = () => ready && goTo(activeCardIndex + 1);

    const handleKeyDown = (e) => {
        if (!ready) return;
        if (e.key === 'ArrowRight') isRtl ? handlePrev() : handleNext();
        if (e.key === 'ArrowLeft') isRtl ? handleNext() : handlePrev();
    };

    const onPointerDown = (e) => {
        dragRef.current = { x: e.clientX, active: true };
    };
    const onPointerUp = (e) => {
        if (!dragRef.current.active) return;
        dragRef.current.active = false;
        const delta = e.clientX - dragRef.current.x;
        if (Math.abs(delta) < 50 || !ready) return;
        const goNext = isRtl ? delta > 0 : delta < 0;
        goTo(activeCardIndex + (goNext ? 1 : -1));
    };

    useEffect(() => {
        const isReduced =
            window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const mm = gsap.matchMedia();

        // 1. DESKTOP: cards rise from below the section into the arc, then nav flips them
        mm.add('(min-width: 1024px)', () => {
            const cards = desktopCardsRef.current.filter(Boolean);
            if (!cards.length) return;

            const sign = isRtl ? -1 : 1;

            // How far below the card's resting spot is the section's bottom edge (+ margin)
            const measure = () => {
                const s = sectionRef.current;
                const c = desktopContainerRef.current;
                if (!s || !c) return;
                const sRect = s.getBoundingClientRect();
                const cRect = c.getBoundingClientRect();
                const cardH = cards[0].offsetHeight || 400;
                startYRef.current =
                    sRect.bottom - (cRect.top + cRect.height / 2) + cardH / 2 + 90;
            };

            const render = () => {
                const deal = dealRef.current.v;
                const active = posRef.current.v;
                const startY = startYRef.current;

                cards.forEach((card, i) => {
                    const diff = i - active;
                    const abs = Math.abs(diff);

                    const arc = {
                        x: diff * GAP,
                        y: Y_BASE + diff * diff * Y_CURVE,
                        rot: diff * ROT_STEP,
                        scale: 1.05 - abs * 0.035,
                        op: 1 - Math.min(abs, 2) * 0.06
                    };

                    // Start: below the section, slightly fanned and tilted
                    const from = {
                        x: (i - 2) * 40,
                        y: startY,
                        rot: (i - 2) * 7 + (i % 2 === 0 ? -4 : 4),
                        scale: 0.88,
                        op: 0
                    };

                    const rank = DEAL_ORDER.indexOf(i);
                    const raw = clamp((deal - rank * STAGGER) / SPAN, 0, 1);
                    const p = easeOutQuart(raw);               // smooth rise
                    const pSide = easeOutCubic(raw);           // x/rotation settle
                    const fade = clamp(raw * 3, 0, 1);         // quick fade-in

                    gsap.set(card, {
                        x: sign * lerp(from.x, arc.x, pSide),
                        y: lerp(from.y, arc.y, p),
                        rotation: sign * lerp(from.rot, arc.rot, pSide),
                        scale: lerp(from.scale, arc.scale, p),
                        opacity: lerp(0, arc.op, fade),
                        zIndex: 100 - Math.round(abs * 10),
                        force3D: true
                    });
                });

                const isReady = deal >= 0.98;
                if (isReady !== readyRef.current) {
                    readyRef.current = isReady;
                    setReady(isReady);
                }
            };

            renderRef.current = render;
            measure();

            if (isReduced) {
                dealRef.current.v = 1;
                render();
                return () => {
                    renderRef.current = null;
                };
            }

            dealRef.current.v = 0;
            render();

            const onRefreshInit = () => {
                measure();
                render();
            };
            ScrollTrigger.addEventListener('refreshInit', onRefreshInit);

            const dealTween = gsap.to(dealRef.current, {
                v: 1,
                ease: 'none',
                onUpdate: render,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: '+=180%',
                    scrub: 0.9,
                    pin: true,
                    anticipatePin: 1
                }
            });

            return () => {
                ScrollTrigger.removeEventListener('refreshInit', onRefreshInit);
                dealTween.scrollTrigger?.kill();
                dealTween.kill();
                posTweenRef.current?.kill();
                renderRef.current = null;
            };
        });

        // 2. MOBILE: cards thrown sequentially into a vertical column
        mm.add('(max-width: 1023px)', () => {
            if (isReduced) return;
            const cards = mobileCardsRef.current.filter(Boolean);
            cards.forEach((card, i) => {
                const startX = i % 2 === 0 ? -60 : 60;
                const startRot = i % 2 === 0 ? -10 : 10;

                gsap.fromTo(
                    card,
                    {
                        x: isRtl ? -startX : startX,
                        y: 80,
                        rotation: isRtl ? -startRot : startRot,
                        opacity: 0,
                        scale: 0.88
                    },
                    {
                        x: 0,
                        y: 0,
                        rotation: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 0.8,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 88%',
                            end: 'top 55%',
                            scrub: 0.6
                        }
                    }
                );
            });
        });

        return () => mm.revert();
    }, [dir]); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <section
            id="services"
            ref={sectionRef}
            className="relative min-h-[100svh] pt-24 pb-10 sm:pt-28 flex flex-col justify-start lg:justify-center bg-[#1E4070] text-white overflow-hidden"
        >
            {/* Background Subtle Watermark */}
            <div className="absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center justify-center">
                <div className="flex flex-col items-center whitespace-nowrap -rotate-6">
                    <span className="text-[clamp(5rem,13vw,14rem)] font-black tracking-[-0.08em] leading-[0.8] text-white/[0.06]">
                        DAFFA
                    </span>
                    <span className="text-[clamp(2rem,6vw,6rem)] font-bold tracking-[0.18em] leading-none text-white/[0.09]">
                        WATER ESCAPES
                    </span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full flex flex-col items-center">
                {/* Section Header */}
                <div className="relative z-30 text-center max-w-2xl mb-6 sm:mb-8">
                    <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#F1FF39] uppercase mb-1.5">
                        {lang === 'ar' ? 'ماذا نقدم' : 'WHAT WE OFFER'}
                    </p>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-2">
                        {lang === 'ar' ? 'خدماتنا البحرية' : 'Our Services'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#A6CDE8] font-medium max-w-lg mx-auto">
                        {lang === 'ar'
                            ? 'مجموعة متكاملة من الرحلات والأنشطة المائية مصممة لتناسب كل تجربة وقصة'
                            : 'Handcrafted boat charters and water experiences tailored for every story.'}
                    </p>
                </div>

                {/* ===================== DESKTOP: ARC + FLIP NAVIGATION (lg+) ===================== */}
                <div
                    ref={desktopContainerRef}
                    tabIndex={0}
                    onKeyDown={handleKeyDown}
                    onPointerDown={onPointerDown}
                    onPointerUp={onPointerUp}
                    onPointerLeave={() => (dragRef.current.active = false)}
                    className="hidden lg:flex relative z-10 w-full h-[clamp(430px,52svh,520px)] items-center justify-center select-none outline-none touch-pan-y"
                >
                    {services.map((service, index) => {
                        const Icon = getServiceIcon(service.id);
                        const isCenter = activeCardIndex === index;

                        return (
                            <div
                                key={service.id}
                                ref={(el) => (desktopCardsRef.current[index] = el)}
                                onClick={() => ready && goTo(index)}
                                className={`absolute w-[290px] xl:w-[310px] rounded-3xl bg-white text-[#0B192C] overflow-hidden shadow-[0_20px_50px_rgba(7,24,44,0.35)] border-2 will-change-transform transition-[box-shadow,border-color] duration-500 ${
                                    isCenter
                                        ? 'border-[#F1FF39] ring-4 ring-[#F1FF39]/40 cursor-default'
                                        : 'border-white/80 cursor-pointer'
                                }`}
                                style={{ transformOrigin: '50% 120%', opacity: 0 }}
                            >
                                {/* Card media */}
                                <div className="relative h-44 overflow-hidden bg-[#102D55]">
                                    <img
                                        src={service.image}
                                        alt={service.name[lang] || service.name.en}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                        draggable={false}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                    <div className="absolute top-3 left-3 bg-[#102D55]/85 backdrop-blur-md text-[#F1FF39] text-xs font-black px-2.5 py-1 rounded-full border border-white/20">
                                        0{index + 1}
                                    </div>

                                    <div className="absolute bottom-3 right-3 bg-[#F1FF39] text-[#0B192C] text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                                        {service.tag?.[lang] || service.tag?.en}
                                    </div>
                                </div>

                                {/* Card body */}
                                <div className="p-5 flex flex-col justify-between h-[210px]">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2 text-[#005a9c]">
                                            <Icon className="w-4.5 h-4.5 shrink-0" />
                                            <span className="text-xs font-bold uppercase tracking-wider">
                                                {lang === 'ar' ? 'فئة معتمدة' : 'Verified Charter'}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-black text-[#0B192C] leading-snug line-clamp-1 mb-2">
                                            {service.name[lang] || service.name.en}
                                        </h3>

                                        <p className="text-xs text-[#475569] font-medium line-clamp-2 leading-relaxed">
                                            {service.shortDesc[lang] || service.shortDesc.en}
                                        </p>
                                    </div>

                                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                                        <div>
                                            <span className="text-[10px] uppercase font-bold text-slate-400 block">
                                                {lang === 'ar' ? 'تبدأ من' : 'From'}
                                            </span>
                                            <span className="text-sm font-black text-[#005a9c]">
                                                {service.startingPrice} {lang === 'ar' ? 'ج.م' : 'EGP'}
                                            </span>
                                        </div>

                                        <Link
                                            to={`/experiences?category=${service.slug}`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="w-9 h-9 rounded-full bg-[#102D55] text-white hover:bg-[#F1FF39] hover:text-[#0B192C] transition-colors flex items-center justify-center shadow-md shrink-0"
                                            aria-label="View Category"
                                        >
                                            <ArrowIcon className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Desktop navigation: buttons + dots */}
                <div
                    className={`hidden lg:flex relative z-20 items-center gap-5 mt-8 transition-opacity duration-500 ${
                        ready ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                >
                    <button
                        type="button"
                        onClick={handlePrev}
                        disabled={activeCardIndex === 0}
                        aria-label="Previous service"
                        className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-xl ${
                            activeCardIndex === 0
                                ? 'bg-white/5 border-white/10 text-white/20 cursor-not-allowed opacity-30'
                                : 'bg-[#102D55] text-white border-white/20 hover:bg-[#F1FF39] hover:text-[#0B192C] hover:scale-110 active:scale-90 cursor-pointer'
                        }`}
                    >
                        {isRtl ? <ArrowRight className="w-6 h-6" /> : <ArrowLeft className="w-6 h-6" />}
                    </button>

                    <div className="flex items-center gap-2">
                        {services.map((s, i) => (
                            <button
                                key={s.id}
                                type="button"
                                onClick={() => goTo(i)}
                                aria-label={`Go to service ${i + 1}`}
                                className={`h-2 rounded-full transition-all duration-500 ${
                                    i === activeCardIndex
                                        ? 'w-8 bg-[#F1FF39]'
                                        : 'w-2 bg-white/30 hover:bg-white/60'
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={handleNext}
                        disabled={activeCardIndex === total - 1}
                        aria-label="Next service"
                        className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-xl ${
                            activeCardIndex === total - 1
                                ? 'bg-white/5 border-white/10 text-white/20 cursor-not-allowed opacity-30'
                                : 'bg-[#F1FF39] text-[#0B192C] border-[#F1FF39] hover:bg-white hover:scale-110 active:scale-90 cursor-pointer'
                        }`}
                    >
                        {isRtl ? <ArrowLeft className="w-6 h-6" /> : <ArrowRight className="w-6 h-6" />}
                    </button>
                </div>

                {/* ===================== MOBILE: VERTICAL COLUMN (< lg) ===================== */}
                <div className="flex lg:hidden flex-col gap-6 w-full max-w-md mx-auto">
                    {services.map((service, index) => {
                        const Icon = getServiceIcon(service.id);

                        return (
                            <div
                                key={service.id}
                                ref={(el) => (mobileCardsRef.current[index] = el)}
                                className="w-full rounded-3xl bg-white text-[#0B192C] overflow-hidden shadow-xl border-2 border-white/80"
                            >
                                <div className="relative h-44 overflow-hidden bg-[#102D55]">
                                    <img
                                        src={service.image}
                                        alt={service.name[lang] || service.name.en}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                    <div className="absolute top-3 left-3 bg-[#102D55]/85 backdrop-blur-md text-[#F1FF39] text-xs font-black px-2.5 py-1 rounded-full border border-white/20">
                                        0{index + 1}
                                    </div>

                                    <div className="absolute bottom-3 right-3 bg-[#F1FF39] text-[#0B192C] text-xs font-black px-3 py-1 rounded-full">
                                        {service.tag?.[lang] || service.tag?.en}
                                    </div>
                                </div>

                                <div className="p-5 flex flex-col gap-3">
                                    <div className="flex items-center gap-2 text-[#005a9c]">
                                        <Icon className="w-4 h-4 shrink-0" />
                                        <span className="text-xs font-bold uppercase tracking-wider">
                                            {lang === 'ar' ? 'فئة معتمدة' : 'Verified Charter'}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-black text-[#0B192C]">
                                        {service.name[lang] || service.name.en}
                                    </h3>

                                    <p className="text-xs text-[#475569] leading-relaxed">
                                        {service.shortDesc[lang] || service.shortDesc.en}
                                    </p>

                                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                                        <div>
                                            <span className="text-[10px] uppercase font-bold text-slate-400 block">
                                                {lang === 'ar' ? 'تبدأ من' : 'From'}
                                            </span>
                                            <span className="text-base font-black text-[#005a9c]">
                                                {service.startingPrice} {lang === 'ar' ? 'ج.م' : 'EGP'}
                                            </span>
                                        </div>

                                        <Link
                                            to={`/experiences?category=${service.slug}`}
                                            className="px-4 py-2 rounded-full bg-[#102D55] text-white hover:bg-[#F1FF39] hover:text-[#0B192C] text-xs font-black flex items-center gap-2 transition-colors"
                                        >
                                            <span>{lang === 'ar' ? 'استكشف' : 'Explore'}</span>
                                            <ArrowIcon className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
import React, { useEffect, useRef, useState } from 'react';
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

export const ServicesOverview = () => {
    const { lang, dir } = useLanguage();
    const sectionRef = useRef(null);
    const desktopContainerRef = useRef(null);
    const desktopCardsRef = useRef([]);
    const mobileCardsRef = useRef([]);
    const [activeCardIndex, setActiveCardIndex] = useState(2);
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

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

    // Semicircular Arc Layout Positions for Large Screens (Desktop) — Shifted higher up so all cards are 100% visible
    const arcPositions = [
        { x: -430, y: 15, rot: -18, z: 10 },
        { x: -215, y: -45, rot: -9, z: 20 },
        { x: 0, y: -85, rot: 0, z: 30 },
        { x: 215, y: -45, rot: 9, z: 20 },
        { x: 430, y: 15, rot: 18, z: 10 }
    ];

    useEffect(() => {
        const isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (isReduced) return;

        const mm = gsap.matchMedia();

        // 1. DESKTOP ANIMATION: Cards thrown one by one per scroll interval into Semicircular Arc
        mm.add('(min-width: 1024px)', () => {
            const cards = desktopCardsRef.current.filter(Boolean);
            if (!cards.length) return;

            // Start: Deck stacked tightly in the center (elevated)
            gsap.set(cards, {
                x: 0,
                y: 20,
                rotation: (i) => (i - 2) * 2,
                scale: 0.85,
                opacity: 0.4
            });

            // Pin section and throw one card per scroll step
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: '+=180%',
                    scrub: 0.8,
                    pin: true,
                    anticipatePin: 1
                }
            });

            // Staggered throw sequence: Each card flings out dynamically
            cards.forEach((card, i) => {
                const target = arcPositions[i] || { x: 0, y: 0, rot: 0, z: 1 };
                const targetX = dir === 'rtl' ? -target.x : target.x;
                const targetRot = dir === 'rtl' ? -target.rot : target.rot;

                // Fling / throw motion with dynamic arc launch
                tl.to(
                    card,
                    {
                        x: targetX,
                        y: target.y,
                        rotation: targetRot,
                        scale: i === 2 ? 1.05 : 0.98,
                        opacity: 1,
                        duration: 0.35,
                        ease: 'power3.out'
                    },
                    i * 0.18 // Sequential throw: each scroll increment deals the next card!
                );
            });
        });

        // 2. MOBILE ANIMATION: Cards thrown sequentially into a vertical column
        mm.add('(max-width: 1023px)', () => {
            const cards = mobileCardsRef.current.filter(Boolean);
            cards.forEach((card, i) => {
                const startX = i % 2 === 0 ? -60 : 60;
                const startRot = i % 2 === 0 ? -10 : 10;

                gsap.fromTo(
                    card,
                    {
                        x: dir === 'rtl' ? -startX : startX,
                        y: 80,
                        rotation: dir === 'rtl' ? -startRot : startRot,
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
    }, [dir]);

    return (
        <section
            id="services"
            ref={sectionRef}
            className="relative min-h-[100svh] pt-14 pb-12 sm:pt-16 sm:pb-16 flex flex-col justify-center bg-[#1E4070] text-white overflow-hidden"
        >
            {/* Background Subtle Watermark */}
            {/* <div className="absolute inset-0 opacity-10 pointer-events-none select-none overflow-hidden">
                <div className="text-[25vw] font-black tracking-tighter leading-none text-white whitespace-nowrap -rotate-6 translate-y-1/2">
                    DAFFA SERVICES • WATER ESCAPES
                </div>
            </div> */}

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
                {/* Section Header (Compact to maximize vertical visibility for cards) */}
                <div className="text-center max-w-2xl mb-4 sm:mb-8">
                    <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#F1FF39] uppercase mb-1.5">
                        {lang === 'ar' ? 'ماذا نقدم' : 'WHAT WE OFFER'}
                    </p>
                    <h2 className="text-3xl sm:text-5xl lg:text-5xl font-black tracking-tight text-white mb-2">
                        {lang === 'ar' ? 'خدماتنا البحرية' : 'Our Services'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#A6CDE8] font-medium max-w-lg mx-auto">
                        {lang === 'ar'
                            ? 'مجموعة متكاملة من الرحلات والأنشطة المائية مصممة لتناسب كل تجربة وقصة'
                            : 'Handcrafted boat charters and water experiences tailored for every story.'}
                    </p>
                </div>

                {/* ========================================================================= */}
                {/* DESKTOP VIEW: SEMICIRCULAR ARC WITH THROWING PLAYING CARD SCROLL (lg+)   */}
                {/* ========================================================================= */}
                <div
                    ref={desktopContainerRef}
                    className="hidden lg:flex relative w-full h-[490px] items-center justify-center select-none"
                >
                    {servicesData.slice(0, 5).map((service, index) => {
                        const Icon = getServiceIcon(service.id);
                        const isCenter = activeCardIndex === index;

                        return (
                            <div
                                key={service.id}
                                ref={(el) => (desktopCardsRef.current[index] = el)}
                                onMouseEnter={() => setActiveCardIndex(index)}
                                className={`absolute w-[290px] xl:w-[310px] rounded-3xl bg-white text-[#0B192C] overflow-hidden shadow-[0_20px_50px_rgba(7,24,44,0.35)] border-2 border-white/80 transition-shadow duration-300 cursor-pointer ${isCenter ? 'ring-4 ring-[#F1FF39] z-30' : 'hover:scale-105 z-10'
                                    }`}
                                style={{
                                    zIndex: isCenter ? 35 : arcPositions[index]?.z || 10,
                                    transformOrigin: '50% 120%',
                                }}
                            >
                                {/* Playing Card Top Media Banner */}
                                <div className="relative h-44 overflow-hidden bg-[#102D55]">
                                    <img
                                        src={service.image}
                                        alt={service.name[lang] || service.name.en}
                                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                                    {/* Card Corner Index Badge */}
                                    <div className="absolute top-3 left-3 bg-[#102D55]/85 backdrop-blur-md text-[#F1FF39] text-xs font-black px-2.5 py-1 rounded-full border border-white/20">
                                        0{index + 1}
                                    </div>

                                    {/* Card Category Tag */}
                                    <div className="absolute bottom-3 right-3 bg-[#F1FF39] text-[#0B192C] text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                                        {service.tag?.[lang] || service.tag?.en}
                                    </div>
                                </div>

                                {/* Playing Card Body */}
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

                                    {/* Price & Link CTA */}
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

                {/* ========================================================================= */}
                {/* MOBILE VIEW: VERTICAL COLUMN WHERE CARDS ARE THROWN SEQUENTIALLY (< lg)   */}
                {/* ========================================================================= */}
                <div className="flex lg:hidden flex-col gap-6 w-full max-w-md mx-auto">
                    {servicesData.slice(0, 5).map((service, index) => {
                        const Icon = getServiceIcon(service.id);

                        return (
                            <div
                                key={service.id}
                                ref={(el) => (mobileCardsRef.current[index] = el)}
                                className="w-full rounded-3xl bg-white text-[#0B192C] overflow-hidden shadow-xl border-2 border-white/80"
                            >
                                {/* Mobile Card Media */}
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

                                {/* Mobile Card Content */}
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

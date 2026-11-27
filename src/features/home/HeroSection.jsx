import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../i18n/LanguageContext';
import { ArrowRight, ArrowLeft, VolumeX, Sparkles, Anchor } from 'lucide-react';
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { MEDIA } from '../../config/media';
import patternBlue157 from '../../assets/pattern/Blue/Asset 157@3x.png';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection = () => {
    const { lang, dir } = useLanguage();
    const [videoLoaded, setVideoLoaded] = useState(false);
    const heroRef = useRef(null);
    const videoBoxRef = useRef(null);
    const tickerRow1Ref = useRef(null);
    const tickerRow2Ref = useRef(null);
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    // Ultra-responsive Dual Ribbon with Scroll Velocity and Direction Reversal
    useEffect(() => {
        const isReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (isReduced) return;

        const p = [0, 0];
        const rows = [tickerRow1Ref.current, tickerRow2Ref.current];
        let lastScrollY = window.scrollY;
        let dynamicVelocity = 0;

        // Track scroll velocity directly from window scroll events as well
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const delta = currentScrollY - lastScrollY;
            lastScrollY = currentScrollY;
            dynamicVelocity = delta;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        const tickerUpdate = () => {
            // Get velocity from Lenis or native scroll delta
            const lenisVel = window.__lenis ? window.__lenis.velocity : 0;
            const currentVel = Math.abs(lenisVel) > 0.05 ? lenisVel : dynamicVelocity;
            // Decay dynamic velocity smoothly
            dynamicVelocity *= 0.88;

            const absVel = Math.min(Math.abs(currentVel), 35);
            // Direction: positive when scrolling down, negative when scrolling up
            const isUp = currentVel < -0.2;
            const scrollFactor = isUp ? -1 : 1;
            const speedMultiplier = 1.0 + absVel * 0.75;

            rows.forEach((el, i) => {
                if (!el) return;
                const w = el.scrollWidth / 2;
                if (w <= 0) return;

                // Base direction: Row 0 goes left (-1), Row 1 goes right (+1)
                const baseDir = i === 0 ? -1 : 1;
                p[i] += baseDir * scrollFactor * speedMultiplier;

                // Seamless wrap
                p[i] = ((p[i] % w) + w) % w - w;
                gsap.set(el, { x: p[i] });
            });
        };

        gsap.ticker.add(tickerUpdate);

        // Initial entrance animation
        if (heroRef.current) {
            gsap.fromTo(
                '.hero-title-letter',
                { y: 80, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, stagger: 0.08, ease: 'power4.out', delay: 0.2 }
            );
            gsap.fromTo(
                videoBoxRef.current,
                { scale: 0.94, opacity: 0, y: 40 },
                { scale: 1, opacity: 1, y: 0, duration: 1.4, ease: 'power3.out', delay: 0.4 }
            );
        }

        return () => {
            window.removeEventListener('scroll', handleScroll);
            gsap.ticker.remove(tickerUpdate);
        };
    }, []);

    return (
        <section
            id="top"
            ref={heroRef}
            className="relative min-h-[100svh] flex flex-col justify-between pt-20 pb-0 overflow-hidden text-white"
            style={{ background: 'linear-gradient(180deg, #2E8BFF 0%, #5BA8FF 35%, #A8D4F5 70%, #D6ECFA 100%)' }}
        >
            {/* Sky pattern overlay */}
            <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-10" />

            {/* 1. ARCHITECTURAL DAFFA SLANTED TYPOGRAPHY BEHIND THE VIDEO */}
            <div className="absolute inset-x-0 top-12 sm:top-14 flex justify-center items-center pointer-events-none select-none z-0">
                <h1
                    dir="ltr"
                    className="flex text-[30vw] sm:text-[25vw] md:text-[23vw] lg:text-[21vw] font-black italic tracking-tighter leading-none text-white/25 select-none transform -skew-x-3 drop-shadow-[0_10px_35px_rgba(0,0,0,0.12)]"
                    style={{ unicodeBidi: 'isolate' }}
                >
                    <span className="hero-title-letter inline-block">D</span>
                    <span className="hero-title-letter inline-block">A</span>
                    <span className="hero-title-letter inline-block">F</span>
                    <span className="hero-title-letter inline-block">F</span>
                    <span className="hero-title-letter inline-block">A</span>
                </h1>
            </div>

            {/* 2. CIRCULAR ROTATING TEXT BADGE (Tucked Behind Video Box) */}
            {/* <div
                className="absolute top-35 right-[6%] sm:right-[12%] w-36 h-36 sm:w-48 sm:h-48 z-0 pointer-events-none select-none animate-spin"
                style={{ animationDuration: '30s' }}
            >
                <svg viewBox="0 0 200 200" className="w-full h-full fill-[#F1FF39]/80">
                    <path
                        id="textCircle"
                        d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                        fill="none"
                    />
                    <text className="text-[12px] font-black uppercase tracking-[3px]">
                        <textPath href="#textCircle" startOffset="0%">
                            • IF IT IS ON THE WATER • IT IS ON DAFFA • لو في المية يبقى في دفة •
                        </textPath>
                    </text>
                </svg>
            </div> */}

            {/* 3. MAIN CINEMATIC VIDEO SECTION (Lowered to proudly reveal DAFFA) */}
            <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 mt-20 sm:mt-24 lg:mt-25 mb-8 sm:mb-10">
                <div
                    ref={videoBoxRef}
                    className="relative w-full aspect-[16/10] sm:aspect-[21/9] min-h-[400px] sm:min-h-[480px] rounded-[32px] overflow-hidden bg-[#07182c] border border-white/20 shadow-[0_24px_80px_rgba(7,24,44,0.6)]"
                >
                    {/* Background Video */}
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        onLoadedData={() => setVideoLoaded(true)}
                        poster=" https://res.cloudinary.com/opnul5cj/image/upload/v1795732448/vcqok5b3ijcgeb8jebos.webp"
                        className={`w-full h-full object-cover object-center transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-85'
                            }`}
                    >
                        <source src={MEDIA.hero.videoUrl} type="video/mp4" />
                    </video>

                    {/* Luxury Editorial Overlay Gradient (Clean dark scrim masking any video artifacts) */}
                    {/* Soft Cinematic Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07182c]/75 via-[#102D55]/10 to-transparent pointer-events-none" />

                    {/* Top Pill / Badge inside Video */}
                    {/* <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 flex items-center gap-2 bg-[#07182c]/75 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#A6CDE8] border border-white/10">
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'فيديو تجارب دفّة' : 'DAFFA Marine Reel'}</span>
                    </div> */}

                    {/* Content Inside Video Box */}
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 z-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="max-w-xl">
                            <span className="inline-block text-[#F1FF39] text-xs sm:text-sm font-extrabold tracking-widest uppercase mb-2">
                                {lang === 'ar' ? 'مهما كانت الموجة، فهي "دفة".' : "WHATEVER THE WAVE, IT'S DAFFA."}
                            </span>
                            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                                {lang === 'ar'
                                    ? 'بوابتك الرقمية لتأجير المراكب واليخوت عبر النيل والبحر الأحمر'
                                    : 'Private Boats, Yachts & Feluccas across the Nile and Red Sea.'}
                            </h2>
                        </div>

                        {/* Direct Primary CTA */}
                        <div className="shrink-0 flex items-center">
                            <LuxuryButton
                                to="/experiences"
                                variant="volt"
                                size="lg"
                            >
                                {lang === 'ar' ? 'استكشف الأسطول' : 'Explore Fleet'}
                            </LuxuryButton>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. MONUMENTAL DUAL VELOCITY-SENSITIVE SCROLL TICKER RIBBONS (Wireframe Style: Large, Bold & Dynamic) */}
            <div className="relative z-10 w-full border-y border-white/20 py-4 sm:py-6 overflow-hidden flex flex-col gap-2 sm:gap-3 select-none"
                style={{ background: 'rgba(0,60,140,0.55)', backdropFilter: 'blur(8px)' }}>
                {/* Ribbon 1: MONUMENTAL YELLOW TICKER - Moving LEFT by default, accelerates/reverses on scroll */}
                <div className="overflow-hidden flex whitespace-nowrap">
                    <div
                        ref={tickerRow1Ref}
                        className="flex items-center gap-8 sm:gap-14 whitespace-nowrap text-[10vw] sm:text-[7.5vw] font-black uppercase text-[#F1FF39] leading-[0.9] tracking-tight font-display"
                    >
                        {[0, 1, 2, 3].map((k) => (
                            <span key={k} className="flex items-center gap-8 sm:gap-14 shrink-0">
                                <span>DAFFA .</span>
                                <span>WHATEVER THE WAVE .</span>
                                <span>IT'S DAFFA .</span>
                                <span>DAFFA .</span>
                                <span>ايا كانت الموجة، فهي "دفة".</span>
                            </span>
                        ))}
                    </div>
                </div>

                {/* Ribbon 2: MONUMENTAL SKY-BLUE TICKER - Moving RIGHT by default, accelerates/reverses on scroll */}
                <div className="overflow-hidden flex whitespace-nowrap">
                    <div
                        ref={tickerRow2Ref}
                        className="flex items-center gap-8 sm:gap-14 whitespace-nowrap text-[6.5vw] sm:text-[4.5vw] font-black uppercase text-[#A6CDE8] leading-[0.9] tracking-tight font-display"
                    >
                        {[0, 1, 2, 3].map((k) => (
                            <span key={k} className="flex items-center gap-8 sm:gap-14 shrink-0">
                                <span>NILE .</span>
                                <span>PRIVATE YACHTS .</span>
                                <span>FELUCCA .</span>
                                <span>FAMILY TRIPS .</span>
                                <span>ASWAN .</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

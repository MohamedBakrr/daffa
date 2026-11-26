import React, { useState, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Anchor, ShieldCheck, Compass, Users, Sparkles, Plus, ArrowRight, ArrowLeft } from 'lucide-react';
import { MEDIA } from '../../config/media';
import patternBlue from '../../assets/pattern/Blue/Asset 159@3x.png';

export const AboutPreview = () => {
    const { lang, dir } = useLanguage();
    const [activeIndex, setActiveIndex] = useState(0);
    const touchStartX = useRef(0);
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    const aboutPanels = [
        {
            id: 'captains',
            title: {
                ar: 'ربابنة محليون بخبرة موروثة',
                en: 'Authentic Local Captains'
            },
            subtitle: {
                ar: 'خبراء يعرفون كل منحنى في النيل وأسرار شعاب البحر الأحمر',
                en: 'Seasoned skippers who know every bend of the river and hidden coral reefs.'
            },
            image: MEDIA.destinations.sharm,
            icon: Users,
            badge: '01'
        },
        {
            id: 'fleet',
            title: {
                ar: 'من الفلوكة التراثية إلى اليخت الفاخر',
                en: 'From Felucca to Luxury Yacht'
            },
            subtitle: {
                ar: 'اختر المركب الذي يكتب فصلاً جديداً من قصتك البحرية',
                en: 'Choose the vessel that perfectly fits your journey and personal aesthetic.'
            },
            image: MEDIA.fleet.majestyCruiser,
            icon: Anchor,
            badge: '02'
        },
        {
            id: 'waters',
            title: {
                ar: 'النيل والبحر الأحمر في منصة واحدة',
                en: 'Two Waterways, One Gateway'
            },
            subtitle: {
                ar: 'من هدوء ضفاف أسوان التاريخية إلى زرقة ساحل الغردقة وشرم الشيخ',
                en: 'From peaceful Aswan Nile waters to the vibrant coasts of the Red Sea.'
            },
            image: MEDIA.destinations.hurghada,
            icon: Compass,
            badge: '03'
        },
        {
            id: 'tailored',
            title: {
                ar: 'رحلات خاصة وتجارب مفصلة',
                en: 'Bespoke Private Journeys'
            },
            subtitle: {
                ar: 'مسارات ومواعيد مصممة بالكامل حول رغباتك ومناسباتك',
                en: 'Flexible timing, custom itineraries, and celebrations shaped around you.'
            },
            image: MEDIA.destinations.dahab,
            icon: Sparkles,
            badge: '04'
        },
        {
            id: 'trust',
            title: {
                ar: 'بساطة الحجز وموثوقية التجربة',
                en: 'Seamless Digital Booking'
            },
            subtitle: {
                ar: 'حدد رغبتك بكل سهولة ونحن نتولى تنسيق المركب والقبطان المعتمد',
                en: 'Tell us your plan and we handle the boat, safety checks, and local crew.'
            },
            image: MEDIA.activities.sunsetCruise,
            icon: ShieldCheck,
            badge: '05'
        }
    ];

    return (
        <section
            id="about"
            className="relative min-h-[100svh] py-24 sm:py-32 flex flex-col justify-center overflow-hidden text-[#0B2C52]"
            style={{ background: 'linear-gradient(180deg, #D6ECFA 0%, #EDF6FF 30%, #FFFFFF 60%, #EBF4FF 100%)' }}
        >
            {/* Blue pattern overlay */}
            <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.07]"
                style={{ backgroundImage: `url(${patternBlue})`, backgroundSize: '500px', backgroundRepeat: 'repeat' }} />

            {/* Background Architectural Typographic Watermark */}
            {/* <div className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none select-none z-0 opacity-[0.03]">
                <span className="text-[32vw] font-black leading-none tracking-tighter text-[#005A9C]">
                    DAFFA
                </span>
            </div> */}
            <div className="absolute inset-x-0 bottom-0 flex justify-center items-end pointer-events-none select-none z-0 overflow-hidden">
                <span
                    className="text-[32vw] font-black leading-[0.85] tracking-tighter text-[#005A9C] whitespace-nowrap"
                    style={{
                        opacity: 0.10,
                        WebkitTextStroke: '1px rgba(0, 90, 156, 0.12)',
                    }}
                >
                    DAFFA
                </span>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full">
                {/* Section Header Centered */}
                <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 flex flex-col items-center">
                    <p className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#005A9C] uppercase mb-3">
                        {lang === 'ar' ? 'ما هي دَفّة' : 'WHAT IS DAFFA'}
                    </p>
                    <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-[#0B2C52] mb-4">
                        {lang === 'ar' ? 'من نحن' : 'About us'}
                    </h2>
                    <p className="text-sm sm:text-base lg:text-lg text-[#1E5A8A] font-medium leading-relaxed max-w-2xl mx-auto">
                        {lang === 'ar'
                            ? 'دَفّة هي بوابتك الرقمية الأولى لاستئجار المراكب واليخوت عبر النيل والبحر الأحمر في مصر، نجمع بين خبرة القادة المحليين والتكنولوجيا الذكية.'
                            : "DAFFA is Egypt's premier digital gateway for boat and yacht rentals across the Nile and Red Sea, merging local captain expertise with modern seamless booking."}
                    </p>
                </div>

                {/* 1. MOBILE & TABLET LAYOUT (< lg): Uncropped Natural Aspect-Ratio Image Card */}
                <div className="flex flex-col lg:hidden w-full gap-5">
                    {/* Quick Tab Selector */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full select-none">
                        {aboutPanels.map((panel, idx) => {
                            const isSelected = activeIndex === idx;
                            return (
                                <button
                                    key={panel.id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 shrink-0 flex items-center gap-2 cursor-pointer ${isSelected
                                        ? 'bg-[#F1FF39] text-[#0B192C] font-black shadow-md scale-[1.02]'
                                        : 'bg-white/10 text-white/80 hover:bg-white/20'
                                        }`}
                                >
                                    <span className="font-mono text-[11px] font-black">{panel.badge}</span>
                                    <span className="line-clamp-1">{panel.title[lang]}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Featured Card with Natural Aspect-Ratio Image */}
                    <div
                        className="relative rounded-3xl overflow-hidden bg-[#DAEEFF] border border-[#2E8BFF]/20 shadow-xl flex flex-col group transition-all duration-500"
                        onTouchStart={(e) => {
                            touchStartX.current = e.touches[0].clientX;
                        }}
                        onTouchEnd={(e) => {
                            const deltaX = e.changedTouches[0].clientX - touchStartX.current;
                            if (deltaX < -45) {
                                if (dir === 'rtl') {
                                    setActiveIndex((prev) => Math.max(0, prev - 1));
                                } else {
                                    setActiveIndex((prev) => Math.min(aboutPanels.length - 1, prev + 1));
                                }
                            } else if (deltaX > 45) {
                                if (dir === 'rtl') {
                                    setActiveIndex((prev) => Math.min(aboutPanels.length - 1, prev + 1));
                                } else {
                                    setActiveIndex((prev) => Math.max(0, prev - 1));
                                }
                            }
                        }}
                    >
                        {/* Natural Aspect-Ratio Image Box: Preserves full width and natural height without vertical cropping */}
                        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#07182c]">
                            <img
                                src={aboutPanels[activeIndex].image}
                                alt={aboutPanels[activeIndex].title[lang]}
                                className="w-full h-full object-cover object-center transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2C52]/50 via-transparent to-transparent pointer-events-none" />

                            {/* Standard Badge Overlay */}
                            <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#2E8BFF]/20 shadow-md">
                                <span className="w-6 h-6 rounded-full bg-[#F1FF39] text-[#0B192C] font-black text-xs flex items-center justify-center">
                                    {aboutPanels[activeIndex].badge}
                                </span>
                                <span className="text-xs uppercase font-extrabold tracking-wider text-[#0B2C52]">
                                    {lang === 'ar' ? 'معيار دَفّة' : 'DAFFA Standard'}
                                </span>
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-6 sm:p-8 flex flex-col justify-between bg-white">
                            <div>
                                <h3 className="text-xl sm:text-2xl font-black text-[#0B2C52] mb-3 leading-snug">
                                    {aboutPanels[activeIndex].title[lang]}
                                </h3>
                                <p className="text-sm sm:text-base text-[#365B7D] leading-[1.9] font-medium">
                                    {aboutPanels[activeIndex].subtitle[lang]}
                                </p>
                            </div>

                            {/* Navigation Arrows & Dot Indicators */}
                            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                                    disabled={activeIndex === 0}
                                    className={`w-11 h-11 rounded-full bg-[#0B2C52] border border-[#0B2C52] text-white flex items-center justify-center shadow-md hover:bg-[#174B78] hover:border-[#174B78] transition-all duration-300 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-[#0B2C52] ${activeIndex === 0
                                        ? 'border-white/10 text-white/20 cursor-not-allowed'
                                        : 'border-white/20 text-white hover:bg-[#F1FF39] hover:text-[#0B192C]'
                                        }`}
                                    aria-label="Previous"
                                >
                                    {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                                </button>

                                <div className="flex items-center gap-1.5">
                                    {aboutPanels.map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setActiveIndex(i)}
                                            className={`
                                                    h-2.5 rounded-full cursor-pointer
                                                    transition-all duration-500 ease-out
                                                    focus-visible:outline-none focus-visible:ring-2
                                                    focus-visible:ring-[#0B2C52] focus-visible:ring-offset-2
                                                ${i === activeIndex
                                                    ? 'w-9 bg-[#0B2C52] shadow-[0_2px_8px_rgba(11,44,82,0.25)]'
                                                    : 'w-2.5 bg-[#AFC5D9] hover:bg-[#5D82A5] hover:scale-110'
                                                }
    `}
                                            aria-label={`Slide ${i + 1}`}
                                            aria-current={i === activeIndex ? 'true' : undefined}
                                        />
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setActiveIndex((prev) => Math.min(aboutPanels.length - 1, prev + 1))}
                                    disabled={activeIndex === aboutPanels.length - 1}
                                    className={`w-11 h-11 rounded-full bg-[#0B2C52] border border-[#0B2C52] text-white flex items-center justify-center shadow-md hover:bg-[#174B78] hover:border-[#174B78] transition-all duration-300 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-[#0B2C52] ${activeIndex === aboutPanels.length - 1
                                        ? 'border-white/10 text-white/20 cursor-not-allowed'
                                        : 'border-white/20 text-white hover:bg-[#F1FF39] hover:text-[#0B192C]'
                                        }`}
                                    aria-label="Next"
                                >
                                    {dir === 'rtl' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. DESKTOP ACCORDION (Visible only on lg and above): 5 Horizontal Expanding Columns */}
                <div className="hidden lg:flex flex-row gap-3 h-[550px] xl:h-[570px] w-full">
                    {aboutPanels.map((panel, idx) => {
                        const isExpanded = activeIndex === idx;
                        const Icon = panel.icon;

                        return (
                            <div
                                key={panel.id}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={() => setActiveIndex(idx)}
                                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] flex flex-col justify-between p-6 ${isExpanded
                                    ? 'flex-[5] shadow-2xl ring-2 ring-[#2E8BFF]/50'
                                    : 'flex-[1] hover:bg-[#D6ECFA]/80'
                                    }`}
                                style={{
                                    background: isExpanded
                                        ? 'linear-gradient(145deg, #1A5FA8 0%, #0A3D7A 100%)'
                                        : 'rgba(44, 120, 200, 0.12)'
                                }}
                            >
                                {/* Background Image for Expanded State with Smooth Crossfade */}
                                <div
                                    className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${isExpanded ? 'opacity-100' : 'opacity-0'
                                        }`}
                                >
                                    <img
                                        src={panel.image}
                                        alt={panel.title[lang]}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#07182c]/65 via-[#07182c]/10 to-transparent" />
                                    {/* <div className="absolute inset-0 bg-gradient-to-t from-[#061D38]/95 via-[#0B2C52]/65 to-[#0B2C52]/30" /> */}
                                </div>

                                {/* Top Bar of Panel */}
                                <div className="relative z-10 flex items-center justify-between w-full">
                                    <div className="flex items-center gap-3">
                                        <span className="w-9 h-9 rounded-full bg-[#F1FF39] text-[#0B192C] font-black text-xs flex items-center justify-center shrink-0">
                                            {panel.badge}
                                        </span>
                                        {isExpanded && (
                                            <span className="text-xs uppercase font-extrabold tracking-wider text-[#0b0e11] flex items-center gap-1.5">
                                                <Icon className="w-3.5 h-3.5" />
                                                {lang === 'ar' ? 'معيار دَفّة' : 'DAFFA Standard'}
                                            </span>
                                        )}
                                    </div>

                                    {/* <span
                                        className={`w-8 h-8 rounded-full border border-white/20 flex items-center justify-center transition-transform duration-500 shrink-0 ${isExpanded ? 'rotate-45 bg-white text-[#0B192C]' : 'text-white/60'
                                            }`}
                                    >
                                        <Plus className="w-4 h-4" />
                                    </span> */}
                                    <span
                                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 border ${isExpanded
                                            ? 'rotate-45 bg-[#F1FF39] text-[#0B192C] border-[#F1FF39] shadow-md'
                                            : 'bg-[#0B2C52] text-white border-[#0B2C52] shadow-md hover:bg-[#174B78]'
                                            }`}
                                    >
                                        <Plus className="w-4 h-4 stroke-[2.5]" />
                                    </span>
                                </div>

                                {/* Collapsed Vertical Title (Smooth fade transition) */}
                                <div
                                    className={`hidden lg:flex items-center justify-center flex-1 my-auto transition-opacity duration-300 ${isExpanded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                                        }`}
                                >
                                    <h3
                                        className="text-xl font-black text-[#0B3C68] whitespace-nowrap tracking-wide"
                                        style={{
                                            writingMode: 'vertical-rl',
                                            transform: 'rotate(180deg)',
                                        }}
                                    >
                                        {panel.title[lang]}
                                    </h3>
                                </div>

                                {/* Expanded Content: Stable Width & Staggered Reveal so text NEVER re-wraps or stutters */}
                                <div
                                    style={{
                                        transitionDelay: isExpanded ? '200ms' : '0ms',
                                    }}
                                    className={`relative z-10 w-[420px] xl:w-[460px] max-w-none transition-all duration-500 ease-out ${isExpanded
                                        ? 'opacity-100 translate-y-0 filter-none'
                                        : 'opacity-0 translate-y-6 pointer-events-none'
                                        }`}
                                >
                                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-2 leading-snug whitespace-normal">
                                        {panel.title[lang]}
                                    </h3>
                                    {/* <p className="text-sm sm:text-base text-[#BDD8F5] font-medium leading-relaxed bg-[#003D7A]/70 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-lg">
                                        {panel.subtitle[lang]}
                                    </p> */}
                                    <p className="text-sm sm:text-base text-white font-medium leading-[1.9] bg-[#061D38]/85 backdrop-blur-md p-5 rounded-2xl border border-white/20 shadow-xl">
                                        {panel.subtitle[lang]}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

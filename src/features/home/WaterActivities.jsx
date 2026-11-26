import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { Waves, Plus, ArrowRight, ArrowLeft, Zap, Sparkles } from 'lucide-react';
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { MEDIA } from '../../config/media';
import patternBlue158 from '../../assets/pattern/Blue/Asset 158@3x.png';

export const WaterActivities = () => {
    const { lang, dir } = useLanguage();
    const [activeIndex, setActiveIndex] = useState(0);
    const touchStartX = useRef(0);
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    const activityPanels = [
        {
            id: 'jetski',
            badge: '01',
            title: {
                ar: 'جت سكي وسفاري السرعة',
                en: 'Jet Ski & High-Speed Safari'
            },
            desc: {
                ar: 'انطلاق حر فوق أمواج البحر الأحمر مع أحدث معدات السلامة ومدربين محترفين.',
                en: 'High-octane throttle across open Red Sea waters with professional safety guides.'
            },
            image: MEDIA.activities.kiteSurfing,
            duration: { ar: 'ساعة واحدة', en: '1 Hour' },
            price: { ar: '900 ج.م', en: '900 EGP' }
        },
        {
            id: 'diving',
            badge: '02',
            title: {
                ar: 'غوص سكوبا واستكشاف الشعاب',
                en: 'Scuba Diving & Coral Exploration'
            },
            desc: {
                ar: 'اكتشف حطام السفن التاريخية والشعاب المرجانية الساحرة في محمية رأس محمد.',
                en: 'Descend into world-famous coral reefs and marine nature reserves.'
            },
            image: MEDIA.activities.scubaCoral,
            duration: { ar: '3 ساعات', en: '3 Hours' },
            price: { ar: '1,500 ج.م', en: '1,500 EGP' }
        },
        {
            id: 'kayak',
            badge: '03',
            title: {
                ar: 'كاياك وتجديف نهري هادئ',
                en: 'Nile Kayak & Paddleboarding'
            },
            desc: {
                ar: 'تجديف انسيابي بين جزر أسوان الصخرية وأشجار النخيل في أجواء شروق ساحرة.',
                en: 'Glide silently between ancient Nile granite boulders and peaceful riverbanks.'
            },
            image: MEDIA.destinations.hurghada,
            duration: { ar: 'ساعتان', en: '2 Hours' },
            price: { ar: '450 ج.م', en: '450 EGP' }
        },
        {
            id: 'parasail',
            badge: '04',
            title: {
                ar: 'باراسيلينج والتحليق الشراعي',
                en: 'Coastal Parasailing'
            },
            desc: {
                ar: 'إطلالة بانورامية لا تُنسى من السماء على صفحة البحر والساحل الذهبي.',
                en: 'Soar high above azure coastal waters with stunning panoramic aerial views.'
            },
            image: MEDIA.destinations.dahab,
            duration: { ar: '30 دقيقة', en: '30 Mins' },
            price: { ar: '850 ج.م', en: '850 EGP' }
        },
        {
            id: 'fishing',
            badge: '05',
            title: {
                ar: 'رحلات صيد الأسماك في الفجر',
                en: 'Early Dawn Fishing Trip'
            },
            desc: {
                ar: 'سكون الفجر ومياه بكر مع ريس يعرف أماكن أفضل الصيد في النيل والبحر.',
                en: 'Quiet dawn waters with seasoned captains who know every active fishing spot.'
            },
            image: MEDIA.activities.sunsetCruise,
            duration: { ar: '4 ساعات', en: '4 Hours' },
            price: { ar: '1,200 ج.م', en: '1,200 EGP' }
        }
    ];

    return (
        <section
            id="activities"
            className="relative min-h-[100svh] py-24 sm:py-32 flex flex-col justify-center overflow-hidden text-white"
            style={{ background: 'linear-gradient(180deg, #0A5FA3 0%, #005A9C 50%, #004273 100%)' }}
        >
            {/* Blue pattern overlay */}
            <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.07]"
                style={{ backgroundImage: `url(${patternBlue158})`, backgroundSize: '500px', backgroundRepeat: 'repeat' }} />
            <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
                    <div className="max-w-2xl">
                        <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#F1FF39] uppercase mb-2">
                            {lang === 'ar' ? 'أنشطة وتجارب مائية' : 'DISCOVER BEST ACTIVITIES'}
                        </p>
                        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                            {lang === 'ar' ? 'أفضل الأنشطة المائية في الممرات المائية' : 'Best Activities at Waterways'}
                        </h2>
                        <p className="text-sm sm:text-base text-[#A6CDE8] mt-2 font-medium">
                            {lang === 'ar'
                                ? 'حرك مؤشر الماوس فوق أي نشاط لاستكشاف التفاصيل والأسعار الحصرية'
                                : 'Hover or tap any card to reveal details, durations, and exclusive rates.'}
                        </p>
                    </div>

                    <LuxuryButton
                        to="/experiences?category=water-sports"
                        variant="glass"
                        size="md"
                        className="self-start md:self-end"
                    >
                        {lang === 'ar' ? 'كافة الأنشطة المائية' : 'View all water sports'}
                    </LuxuryButton>
                </div>

                {/* 1. MOBILE & TABLET LAYOUT (< lg): Natural Aspect-Ratio Image Card */}
                <div className="flex flex-col lg:hidden w-full gap-5">
                    {/* Quick Tab Selector */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none w-full select-none">
                        {activityPanels.map((activity, idx) => {
                            const isSelected = activeIndex === idx;
                            return (
                                <button
                                    key={activity.id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 shrink-0 flex items-center gap-2 cursor-pointer ${isSelected
                                            ? 'bg-[#F1FF39] text-[#0B192C] font-black shadow-md scale-[1.02]'
                                            : 'bg-white/10 text-white/80 hover:bg-white/20'
                                        }`}
                                >
                                    <span className="font-mono text-[11px] font-black">{activity.badge}</span>
                                    <span className="line-clamp-1">{activity.title[lang]}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Featured Card with Uncropped Natural Aspect-Ratio Image */}
                    <div
                        className="relative rounded-3xl overflow-hidden bg-[#102D55] border border-white/15 shadow-2xl flex flex-col group transition-all duration-500"
                        onTouchStart={(e) => {
                            touchStartX.current = e.touches[0].clientX;
                        }}
                        onTouchEnd={(e) => {
                            const deltaX = e.changedTouches[0].clientX - touchStartX.current;
                            if (deltaX < -45) {
                                if (dir === 'rtl') {
                                    setActiveIndex((prev) => Math.max(0, prev - 1));
                                } else {
                                    setActiveIndex((prev) => Math.min(activityPanels.length - 1, prev + 1));
                                }
                            } else if (deltaX > 45) {
                                if (dir === 'rtl') {
                                    setActiveIndex((prev) => Math.min(activityPanels.length - 1, prev + 1));
                                } else {
                                    setActiveIndex((prev) => Math.max(0, prev - 1));
                                }
                            }
                        }}
                    >
                        {/* Natural Aspect-Ratio Image Container */}
                        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-[#07182c]">
                            <img
                                src={activityPanels[activeIndex].image}
                                alt={activityPanels[activeIndex].title[lang]}
                                className="w-full h-full object-cover object-center transition-all duration-700"
                            />
                            {/* <div className="absolute inset-0 bg-gradient-to-t from-[#102D55] via-transparent to-transparent pointer-events-none" /> */}

                            {/* Badges Overlay */}
                            <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0B192C]/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-md">
                                <span className="w-6 h-6 rounded-full bg-[#F1FF39] text-[#0B192C] font-black text-xs flex items-center justify-center">
                                    {activityPanels[activeIndex].badge}
                                </span>
                                <span className="text-xs uppercase font-extrabold tracking-wider text-[#A6CDE8] flex items-center gap-1.5">
                                    <Waves className="w-3.5 h-3.5 text-[#F1FF39]" />
                                    <span>{activityPanels[activeIndex].duration[lang]}</span>
                                </span>
                            </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-6 flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl sm:text-2xl font-black text-white mb-2 leading-snug">
                                    {activityPanels[activeIndex].title[lang]}
                                </h3>
                                <p className="text-sm sm:text-base text-[#A6CDE8] leading-relaxed font-medium mb-4">
                                    {activityPanels[activeIndex].desc[lang]}
                                </p>
                            </div>

                            {/* Price & Book Action */}
                            <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                <div>
                                    <span className="text-xs text-[#A6CDE8] uppercase font-bold block">
                                        {lang === 'ar' ? 'السعر التقديري' : 'Starting Price'}
                                    </span>
                                    <span className="text-xl sm:text-2xl font-black text-[#F1FF39]">
                                        {activityPanels[activeIndex].price[lang]}
                                    </span>
                                </div>

                                <LuxuryButton
                                    to="/booking"
                                    variant="volt"
                                    size="sm"
                                >
                                    {lang === 'ar' ? 'حجز النشاط' : 'Book Activity'}
                                </LuxuryButton>
                            </div>

                            {/* Navigation Arrows & Dot Indicators */}
                            <div className="flex items-center justify-between mt-5 pt-3 border-t border-white/10">
                                <button
                                    type="button"
                                    onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                                    disabled={activeIndex === 0}
                                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${activeIndex === 0
                                            ? 'border-white/10 text-white/20 cursor-not-allowed'
                                            : 'border-white/20 text-white hover:bg-[#F1FF39] hover:text-[#0B192C]'
                                        }`}
                                    aria-label="Previous"
                                >
                                    {dir === 'rtl' ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                                </button>

                                <div className="flex items-center gap-1.5">
                                    {activityPanels.map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setActiveIndex(i)}
                                            className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex
                                                    ? 'w-6 bg-[#F1FF39]'
                                                    : 'w-2 bg-white/20 hover:bg-white/40'
                                                }`}
                                            aria-label={`Slide ${i + 1}`}
                                        />
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setActiveIndex((prev) => Math.min(activityPanels.length - 1, prev + 1))}
                                    disabled={activeIndex === activityPanels.length - 1}
                                    className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all ${activeIndex === activityPanels.length - 1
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

                {/* 2. DESKTOP ACCORDION (Visible only on lg and above) */}
                <div className="hidden lg:flex flex-row gap-3 h-[550px] xl:h-[570px] w-full">
                    {activityPanels.map((activity, idx) => {
                        const isExpanded = activeIndex === idx;

                        return (
                            <div
                                key={activity.id}
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={() => setActiveIndex(idx)}
                                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] flex flex-col justify-between p-6 ${isExpanded
                                        ? 'flex-[5] bg-[#102D55] shadow-2xl ring-2 ring-[#F1FF39]/70'
                                        : 'flex-[1] bg-[#0f2d52] hover:bg-[#153a66]'
                                    }`}
                            >
                                {/* Background Image for Active Card */}
                                <div
                                    className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${isExpanded ? 'opacity-100' : 'opacity-0'
                                        }`}
                                >
                                    <img
                                        src={activity.image}
                                        alt={activity.title[lang]}
                                        className="w-full h-full object-cover"
                                    />
                                    {/* <div className="absolute inset-0 bg-gradient-to-t from-[#102D55] via-[#102D55]/60 to-transparent" /> */}
                                </div>

                                {/* Top Bar */}
                                <div className="relative z-10 flex items-center justify-between w-full">
                                    <div className="flex items-center gap-3">
                                        <span className="w-9 h-9 rounded-full bg-[#F1FF39] text-[#0B192C] font-black text-xs flex items-center justify-center shrink-0">
                                            {activity.badge}
                                        </span>
                                        {isExpanded && (
                                            <span className="text-xs uppercase font-extrabold tracking-wider text-[#A6CDE8] flex items-center gap-1.5">
                                                <Waves className="w-3.5 h-3.5 text-[#F1FF39]" />
                                                <span>{activity.duration[lang]}</span>
                                            </span>
                                        )}
                                    </div>

                                    <span
                                        className={`w-8 h-8 rounded-full border border-[#F1FF39] flex items-center justify-center transition-transform duration-500 shrink-0 ${isExpanded ? 'rotate-45 bg-white text-[#0B192C]' : 'text-white/60'
                                            }`}
                                    >
                                        <Plus className="w-4 h-4" />
                                    </span>
                                </div>

                                {/* Vertical Title for Collapsed Panels (Smooth fade) */}
                                <div
                                    className={`hidden lg:flex items-center justify-center flex-1 my-auto transition-opacity duration-300 ${isExpanded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                                        }`}
                                >
                                    <h3
                                        className="text-xl font-black text-[#A6CDE8] whitespace-nowrap tracking-wide"
                                        style={{
                                            writingMode: 'vertical-rl',
                                            transform: 'rotate(180deg)',
                                        }}
                                    >
                                        {activity.title[lang]}
                                    </h3>
                                </div>

                                {/* Expanded Card Details: Structured to fit comfortably without any bottom overflow */}
                                <div
                                    style={{
                                        transitionDelay: isExpanded ? '200ms' : '0ms',
                                    }}
                                    className={`relative z-10 w-[380px] sm:w-[420px] xl:w-[460px] max-w-none transition-all duration-500 ease-out ${isExpanded
                                            ? 'opacity-100 translate-y-0'
                                            : 'opacity-0 translate-y-6 pointer-events-none'
                                        }`}
                                >
                                    <div className="bg-[#07182c]/90 backdrop-blur-md p-5 rounded-2xl border border-white/15 shadow-2xl">
                                        <h3 className="text-xl xl:text-2xl font-black text-white mb-1.5 leading-snug whitespace-normal">
                                            {activity.title[lang]}
                                        </h3>
                                        <p className="text-xs xl:text-sm text-[#A6CDE8] leading-relaxed mb-4 line-clamp-2">
                                            {activity.desc[lang]}
                                        </p>

                                        <div className="flex items-center justify-between pt-3 border-t border-white/10">
                                            <div>
                                                <span className="text-[10px] text-[#A6CDE8] uppercase font-bold block">
                                                    {lang === 'ar' ? 'السعر' : 'Price'}
                                                </span>
                                                <span className="text-lg xl:text-xl font-black text-[#F1FF39]">
                                                    {activity.price[lang]}
                                                </span>
                                            </div>

                                            <LuxuryButton
                                                to="/booking"
                                                variant="volt"
                                                size="sm"
                                            >
                                                {lang === 'ar' ? 'حجز النشاط' : 'Book Activity'}
                                            </LuxuryButton>
                                        </div>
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

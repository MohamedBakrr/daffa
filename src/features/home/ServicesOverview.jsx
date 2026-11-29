import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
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

/**
 * Renders the service visual element by default and smoothly crossfades
 * to a real photograph on card hover (or tap when `revealed` is true).
 */
const ServiceCardMedia = ({ service, alt, containerClassName, paddingClassName, revealed = false, onClick }) => (
    <div
        onClick={onClick}
        className={`relative w-full bg-white flex items-center justify-center overflow-hidden ${containerClassName}`}
    >
        <div
            className={`w-full h-full flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${paddingClassName} ${
                revealed
                    ? 'opacity-0 scale-95 blur-[2px]'
                    : 'group-hover/card:opacity-0 group-hover/card:scale-95 group-hover/card:blur-[2px]'
            }`}
        >
            <img
                src={service.image}
                alt={alt}
                className="w-full h-full object-contain"
                loading="lazy"
                draggable={false}
            />
        </div>
        {service.hoverImage && (
            <img
                src={service.hoverImage}
                alt={alt}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    revealed
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-110 group-hover/card:opacity-100 group-hover/card:scale-100'
                }`}
                decoding="async"
                draggable={false}
            />
        )}
    </div>
);

export const ServicesOverview = () => {
    const { lang, dir } = useLanguage();
    const isRtl = dir === 'rtl';
    const services = servicesData;
    const total = services.length;
    const [activeIndex, setActiveIndex] = useState(2); // Center card active by default
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [mobilePhotoVisible, setMobilePhotoVisible] = useState(false);
    const dragRef = useRef({ x: 0, active: false });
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

    const selectServiceIndex = (index) => {
        setMobilePhotoVisible(false);
        setActiveIndex(Math.max(0, Math.min(total - 1, index)));
    };

    const handlePrev = () => selectServiceIndex(activeIndex - 1);
    const handleNext = () => selectServiceIndex(activeIndex + 1);

    const handleKeyDown = (e) => {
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
        if (Math.abs(delta) < 45) return;
        const goNext = isRtl ? delta > 0 : delta < 0;
        if (goNext) handleNext();
        else handlePrev();
    };

    return (
        <section
            id="services"
            className="relative py-12 sm:py-16 lg:py-20 flex flex-col justify-center bg-[var(--bg-page)] text-[var(--text-primary)] overflow-hidden transition-colors duration-500"
        >
            {/* Background Subtle Watermark */}
            <div className="absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center justify-center">
                <div className="flex flex-col items-center whitespace-nowrap -rotate-6">
                    <span className="text-[clamp(5rem,13vw,14rem)] font-black tracking-[-0.08em] leading-[0.8] text-[#005A9C]/10 dark:text-white/[0.06]">
                        DAFFA
                    </span>
                    <span className="text-[clamp(2rem,6vw,6rem)] font-bold tracking-[0.18em] leading-none text-[#005A9C]/10 dark:text-white/[0.06]">
                        WATER ESCAPES
                    </span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full flex flex-col items-center">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
                    <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#005A9C] dark:text-[#F1FF39] uppercase mb-2">
                        {lang === 'ar' ? 'ماذا نقدم' : 'WHAT WE OFFER'}
                    </p>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[var(--text-primary)] mb-3">
                        {lang === 'ar' ? 'خدماتنا البحرية' : 'Our Services'}
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] font-medium max-w-lg mx-auto leading-relaxed">
                        {lang === 'ar'
                            ? 'مجموعة متكاملة من الرحلات والأنشطة المائية مصممة لتناسب كل تجربة وقصة'
                            : 'Handcrafted boat charters and water experiences tailored for every story.'}
                    </p>
                </div>

                {/* ===================== DESKTOP: 3D PERSPECTIVE COVERFLOW (lg+) ===================== */}
                <div
                    tabIndex={0}
                    onKeyDown={handleKeyDown}
                    onPointerDown={onPointerDown}
                    onPointerUp={onPointerUp}
                    onPointerLeave={() => {
                        dragRef.current.active = false;
                        setHoveredIndex(null);
                    }}
                    className="hidden lg:flex relative w-full h-[470px] xl:h-[500px] items-center justify-center select-none outline-none"
                    style={{ perspective: '1400px' }}
                >
                    {services.map((service, index) => {
                        const Icon = getServiceIcon(service.id);
                        const diff = index - activeIndex;
                        const abs = Math.abs(diff);
                        const isCenter = diff === 0;
                        const isHovered = hoveredIndex === index;
                        const sign = isRtl ? -1 : 1;

                        // 3D Coverflow geometry showing all 6 cards cleanly
                        const translateX = sign * diff * 185;
                        const scale = isCenter ? 1 : abs === 1 ? 0.88 : abs === 2 ? 0.77 : 0.67;
                        const rotateY = sign * (diff === 0 ? 0 : diff > 0 ? -12 - (abs - 1) * 5 : 12 + (abs - 1) * 5);
                        const translateZ = -abs * 55;
                        const opacity = isHovered || isCenter ? 1 : abs === 1 ? 0.95 : abs === 2 ? 0.88 : 0.78;
                        const zIndex = isHovered ? 100 : 60 - abs * 10;

                        return (
                            <div
                                key={service.id}
                                onClick={() => !isCenter && selectServiceIndex(index)}
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex((prev) => (prev === index ? null : prev))}
                                className={`group/card absolute w-[310px] xl:w-[330px] h-[430px] xl:h-[450px] rounded-[28px] overflow-hidden flex flex-col justify-between transition-[transform,opacity,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-[var(--bg-surface)] ${
                                    isCenter
                                        ? 'cursor-default border-2 border-[#005A9C] dark:border-[#F1FF39] shadow-[0_25px_60px_-12px_rgba(7,24,44,0.45)]'
                                        : 'cursor-pointer border border-[var(--border-default)] hover:border-[#2E8BFF] hover:shadow-[0_28px_65px_-12px_rgba(7,24,44,0.5)] shadow-[0_18px_40px_-12px_rgba(7,24,44,0.35)]'
                                }`}
                                style={{
                                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                                    opacity,
                                    zIndex
                                }}
                            >
                                {/* Top Notch Pill (Anchored at top center) */}
                                <div
                                    className={`absolute top-0 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-b-2xl text-[11px] font-black tracking-wide whitespace-nowrap shadow-sm ${
                                        isCenter
                                            ? 'bg-[#005A9C] text-white dark:bg-[#F1FF39] dark:text-[#0B192C]'
                                            : 'bg-[#102D55] text-white'
                                    }`}
                                >
                                    {service.tag?.[lang] || service.tag?.en}
                                </div>

                                {/* Top Illustration Area — Visual element by default, smoothly swaps to real photo on hover */}
                                <ServiceCardMedia
                                    service={service}
                                    alt={service.name[lang] || service.name.en}
                                    containerClassName="h-[55%]"
                                    paddingClassName="p-5 pt-10"
                                />

                                {/* Bottom Content Area */}
                                <div className="flex-1 p-5 flex flex-col justify-between bg-[var(--bg-surface)] border-t border-[var(--border-subtle)]">
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-1.5">
                                            <h3 className="text-xl font-black text-[var(--text-primary)] leading-tight line-clamp-1">
                                                {service.name[lang] || service.name.en}
                                            </h3>
                                            <Icon
                                                className="w-4 h-4 shrink-0 text-[#005A9C] dark:text-[#2E8BFF]"
                                                strokeWidth={2.2}
                                            />
                                        </div>

                                        <p className="text-xs text-[var(--text-secondary)] font-medium line-clamp-2 leading-relaxed">
                                            {service.shortDesc[lang] || service.shortDesc.en}
                                        </p>
                                    </div>

                                    {/* Bottom Bar: Brand CTA + Price */}
                                    <div className="pt-3 flex items-center justify-between gap-3">
                                        <Link
                                            to={`/experiences?category=${service.slug}`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black transition-all hover:scale-105 active:scale-95 shadow-sm bg-[#005A9C] text-white hover:bg-[#004273] dark:bg-[#F1FF39] dark:text-[#0B192C] dark:hover:bg-white"
                                        >
                                            <span>{lang === 'ar' ? 'استكشف الآن' : 'Explore Now'}</span>
                                            <ArrowIcon className="w-3.5 h-3.5" />
                                        </Link>

                                        <div className="text-end">
                                            <span className="block text-[10px] font-bold text-[var(--text-muted)] uppercase">
                                                {lang === 'ar' ? 'تبدأ من' : 'From'}
                                            </span>
                                            <span className="text-sm font-black text-[#005A9C] dark:text-[#F1FF39]">
                                                {service.startingPrice} {lang === 'ar' ? 'ج.م' : 'EGP'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Desktop Coverflow Controls */}
                <div className="hidden lg:flex items-center gap-5 mt-8">
                    <button
                        type="button"
                        onClick={handlePrev}
                        disabled={activeIndex === 0}
                        aria-label="Previous service"
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 shadow-md ${
                            activeIndex === 0
                                ? 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-muted)] cursor-not-allowed opacity-40'
                                : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-default)] hover:bg-[#005A9C] hover:text-white dark:hover:bg-[#F1FF39] dark:hover:text-[#0B192C] hover:scale-110 active:scale-95 cursor-pointer'
                        }`}
                    >
                        {isRtl ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
                    </button>

                    <div className="flex items-center gap-2">
                        {services.map((s, i) => (
                            <button
                                key={s.id}
                                type="button"
                                onClick={() => selectServiceIndex(i)}
                                aria-label={`Go to service ${i + 1}`}
                                className={`h-2.5 rounded-full transition-all duration-400 cursor-pointer ${
                                    i === activeIndex
                                        ? 'w-8 bg-[#005A9C] dark:bg-[#F1FF39]'
                                        : 'w-2.5 bg-[var(--border-default)] hover:bg-[#2E8BFF]'
                                }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={handleNext}
                        disabled={activeIndex === total - 1}
                        aria-label="Next service"
                        className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 shadow-md ${
                            activeIndex === total - 1
                                ? 'bg-[var(--bg-surface)] border-[var(--border-default)] text-[var(--text-muted)] cursor-not-allowed opacity-40'
                                : 'bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C] border-transparent hover:scale-110 active:scale-95 cursor-pointer'
                        }`}
                    >
                        {isRtl ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
                    </button>
                </div>

                {/* ===================== MOBILE & TABLET (< lg): CLEAN CARD CAROUSEL ===================== */}
                <div className="flex lg:hidden flex-col items-center w-full max-w-md mx-auto gap-6">
                    {(() => {
                        const service = services[activeIndex];
                        const Icon = getServiceIcon(service.id);

                        return (
                            <div className="group/card relative w-full rounded-[28px] overflow-hidden bg-[var(--bg-surface)] border-2 border-[#005A9C] dark:border-[#F1FF39] shadow-xl transition-all duration-300">
                                {/* Top Notch Pill */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-b-2xl text-[11px] font-black tracking-wide whitespace-nowrap shadow-sm bg-[#005A9C] text-white dark:bg-[#F1FF39] dark:text-[#0B192C]">
                                    {service.tag?.[lang] || service.tag?.en}
                                </div>

                                {/* White Background Visual Image & Real Photo Hover/Tap Swap */}
                                <ServiceCardMedia
                                    service={service}
                                    alt={service.name[lang] || service.name.en}
                                    containerClassName="h-60 cursor-pointer"
                                    paddingClassName="p-6 pt-11"
                                    revealed={mobilePhotoVisible}
                                    onClick={() => setMobilePhotoVisible((prev) => !prev)}
                                />

                                {/* Card Body */}
                                <div className="p-5 flex flex-col gap-3 border-t border-[var(--border-subtle)]">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="text-xl font-black text-[var(--text-primary)]">
                                            {service.name[lang] || service.name.en}
                                        </h3>
                                        <Icon className="w-4.5 h-4.5 text-[#005A9C] dark:text-[#2E8BFF] shrink-0" />
                                    </div>

                                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                                        {service.shortDesc[lang] || service.shortDesc.en}
                                    </p>

                                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                                        <Link
                                            to={`/experiences?category=${service.slug}`}
                                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black shadow-sm bg-[#005A9C] text-white hover:bg-[#004273] dark:bg-[#F1FF39] dark:text-[#0B192C] dark:hover:bg-white transition-colors"
                                        >
                                            <span>{lang === 'ar' ? 'استكشف الآن' : 'Explore Now'}</span>
                                            <ArrowIcon className="w-3.5 h-3.5" />
                                        </Link>

                                        <div className="text-end">
                                            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block">
                                                {lang === 'ar' ? 'تبدأ من' : 'From'}
                                            </span>
                                            <span className="text-base font-black text-[#005A9C] dark:text-[#F1FF39]">
                                                {service.startingPrice} {lang === 'ar' ? 'ج.م' : 'EGP'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })()}

                    {/* Mobile Navigation Controls */}
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={handlePrev}
                            disabled={activeIndex === 0}
                            aria-label="Previous service"
                            className="w-10 h-10 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] text-[var(--text-primary)] flex items-center justify-center disabled:opacity-35 cursor-pointer"
                        >
                            {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                        </button>

                        <div className="flex items-center gap-1.5">
                            {services.map((s, i) => (
                                <button
                                    key={s.id}
                                    type="button"
                                    onClick={() => selectServiceIndex(i)}
                                    aria-label={`Service ${i + 1}`}
                                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                        i === activeIndex
                                            ? 'w-6 bg-[#005A9C] dark:bg-[#F1FF39]'
                                            : 'w-2 bg-[var(--border-default)]'
                                    }`}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={activeIndex === total - 1}
                            aria-label="Next service"
                            className="w-10 h-10 rounded-full bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C] flex items-center justify-center disabled:opacity-35 cursor-pointer"
                        >
                            {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

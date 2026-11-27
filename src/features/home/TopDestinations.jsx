import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { destinationsData } from '../../data/mock/destinations';
import { MapPin, ArrowRight, ArrowLeft, Compass, Sparkles } from 'lucide-react';
import { LuxuryButton } from '../../components/ui/LuxuryButton';

export const TopDestinations = () => {
    const { lang, dir } = useLanguage();
    const [activeIndex, setActiveIndex] = useState(2); // Start with center destination (Hurghada / Aswan)
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    const destinations = destinationsData.slice(0, 5);

    const canPrev = activeIndex > 0;
    const canNext = activeIndex < destinations.length - 1;

    const handlePrev = () => {
        if (canPrev) {
            setActiveIndex((prev) => Math.max(0, prev - 1));
        }
    };

    const handleNext = () => {
        if (canNext) {
            setActiveIndex((prev) => Math.min(destinations.length - 1, prev + 1));
        }
    };

    return (
        <section
            id="destinations"
            className="relative min-h-[100svh] py-24 sm:py-32 flex flex-col justify-center bg-[var(--bg-page)] text-[var(--text-primary)] overflow-hidden transition-colors duration-500"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10 w-full flex flex-col items-center">
                {/* Section Header with Navigation Buttons */}
                <div className="w-full flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
                    <div className="max-w-2xl">
                        <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#005A9C] dark:text-[#F1FF39] uppercase mb-2">
                            {lang === 'ar' ? 'أين تبحر الآن' : 'WHERE TO SAIL NOW'}
                        </p>
                        <h2 className="text-3xl sm:text-5xl font-black text-[var(--text-primary)] tracking-tight">
                            {lang === 'ar' ? 'أبرز الوجهات البحرية' : 'Top Destinations'}
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2 font-medium">
                            {lang === 'ar'
                                ? 'رحلات منتقاة بعناية عبر أجمل معالم النيل في الأقصر وأسوان'
                                : "Curated Nile journeys across Luxor and Aswan's most iconic landmarks."}
                        </p>
                    </div>

                    {/* TWO STRONG ANIMATED NAVIGATION BUTTONS */}
                    <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
                        <button
                            type="button"
                            onClick={handlePrev}
                            disabled={!canPrev}
                            className={`w-13 h-13 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-xl ${!canPrev
                                    ? 'bg-[var(--bg-surface)]/50 border-[var(--border-default)] text-[var(--text-muted)] cursor-not-allowed pointer-events-none opacity-30 scale-100'
                                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[#F1FF39] hover:text-[#0B192C] border-[var(--border-default)] hover:scale-110 active:scale-90 cursor-pointer'
                                }`}
                            aria-label="Previous destination"
                        >
                            {dir === 'rtl' ? <ArrowRight className="w-6 h-6" /> : <ArrowLeft className="w-6 h-6" />}
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={!canNext}
                            className={`w-13 h-13 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center transition-all duration-300 shadow-xl ${!canNext
                                    ? 'bg-[var(--bg-surface)]/50 border-[var(--border-default)] text-[var(--text-muted)] cursor-not-allowed pointer-events-none opacity-30 scale-100'
                                    : 'bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C] hover:bg-[#2E8BFF] dark:hover:bg-white border-[#005A9C] dark:border-[#F1FF39] hover:scale-110 active:scale-90 cursor-pointer'
                                }`}
                            aria-label="Next destination"
                        >
                            {dir === 'rtl' ? <ArrowLeft className="w-6 h-6" /> : <ArrowRight className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* SEMICIRCULAR ARC CARDS CONTAINER */}
                <div className="relative w-full h-[520px] sm:h-[580px] flex items-center justify-center select-none overflow-visible">
                    {destinations.map((dest, i) => {
                        const diff = i - activeIndex;
                        const absDiff = Math.abs(diff);

                        // Semicircular arc geometrical transformation
                        const xOffset = diff * (window.innerWidth < 640 ? 120 : 210);
                        const yOffset = absDiff * absDiff * (window.innerWidth < 640 ? 15 : 24);
                        const rot = diff * (window.innerWidth < 640 ? 7 : 11);
                        const scale = 1 - absDiff * 0.12;
                        const opacity = 1 - absDiff * 0.28;
                        const zIndex = 20 - absDiff * 3;
                        const isCenter = diff === 0;

                        return (
                            <div
                                key={dest.id}
                                onClick={() => setActiveIndex(i)}
                                style={{
                                    transform: `translate3d(${dir === 'rtl' ? -xOffset : xOffset}px, ${yOffset}px, 0) rotate(${dir === 'rtl' ? -rot : rot
                                        }deg) scale(${scale})`,
                                    opacity: Math.max(opacity, 0.2),
                                    zIndex,
                                    transformOrigin: '50% 120%',
                                }}
                                className={`absolute w-[260px] sm:w-[320px] rounded-3xl bg-[var(--bg-surface)] text-[var(--text-primary)] overflow-hidden shadow-[0_24px_60px_rgba(7,24,44,0.3)] border-2 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] cursor-pointer ${isCenter
                                        ? 'border-[#F1FF39] ring-4 ring-[#F1FF39]/30'
                                        : 'border-[var(--border-default)] hover:border-[#2E8BFF]'
                                    }`}
                            >
                                {/* Destination Image */}
                                <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-900">
                                    <img
                                        src={dest.image}
                                        alt={dest.name[lang] || dest.name.en}
                                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#07182c]/80 via-transparent to-transparent" />

                                    {/* Waterway tag */}
                                    <div className="absolute top-4 left-4 bg-[#102D55]/85 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-[#F1FF39] border border-white/20">
                                        {dest.waterway?.[lang] || dest.waterway?.en || 'Nile & Sea'}
                                    </div>

                                    {/* Experience Count */}
                                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-white">
                                        {dest.experienceCount || '12+'} {lang === 'ar' ? 'رحلة' : 'trips'}
                                    </div>
                                </div>

                                {/* Destination Info */}
                                <div className="p-6">
                                    <h3 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)] mb-2">
                                        {dest.name[lang] || dest.name.en}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] line-clamp-2 mb-4 leading-relaxed">
                                        {dest.description[lang] || dest.description.en}
                                    </p>

                                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                                        <span className="text-xs font-extrabold text-[#005A9C] dark:text-[#F1FF39] flex items-center gap-1.5">
                                            <MapPin className="w-3.5 h-3.5" />
                                            <span>{dest.region?.[lang] || 'Egypt'}</span>
                                        </span>

                                        <LuxuryButton
                                            to={`/experiences?destination=${dest.id}`}
                                            onClick={(e) => e.stopPropagation()}
                                            variant="glass"
                                            size="sm"
                                        >
                                            {lang === 'ar' ? 'استكشف' : 'Explore'}
                                        </LuxuryButton>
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

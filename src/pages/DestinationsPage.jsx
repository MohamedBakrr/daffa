import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { destinationsData } from '../data/mock/destinations';
import {
    Search,
    Compass,
    Sparkles,
    Waves,
    Star,
    MapPin,
    ArrowRight,
    ArrowLeft,
    X,
    RotateCcw
} from 'lucide-react';

export const DestinationsPage = () => {
    const { t, lang, dir } = useLanguage();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredDestinations = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return destinationsData;

        return destinationsData.filter((d) =>
            [d.name?.[lang], d.waterType?.[lang], d.description?.[lang], d.popularFor?.[lang]]
                .filter(Boolean)
                .some((field) => field.toLowerCase().includes(q))
        );
    }, [searchQuery, lang]);

    return (
        <div className="pt-0 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">

            {/* Header */}
            <section className="relative isolate min-h-[360px] sm:min-h-[420px] flex items-center text-white mb-10 overflow-hidden">

                {/* Cloudinary Cover Image */}
                <img
                    src="https://res.cloudinary.com/opnul5cj/image/upload/v1795703775/lzmc1ouvdonmm3tqydmm.jpg"
                    alt=""
                    aria-hidden="true"
                    fetchPriority="high"
                    className="absolute inset-0 -z-20 w-full h-full object-cover object-center"
                />

                {/* Overlay */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07182c]/95 via-[#07182c]/70 to-[#07182c]/30" />

                {/* Content */}
                <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                    <div className="max-w-3xl">

                        <span className="text-xs uppercase font-bold text-[#F1FF39] tracking-widest block mb-4">
                            {lang === 'ar' ? 'سحر المياه المصرية' : "Egypt's Majestic Waters"}
                        </span>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5 leading-tight">
                            {t('destinations.title')}
                        </h1>

                        <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-2xl">
                            {t('destinations.description')}
                        </p>

                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Search Bar */}
                <div className="bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-default)] shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-4 sm:p-5 mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">

                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 shrink-0 rounded-xl bg-[#2E8BFF]/20 flex items-center justify-center text-[#2E8BFF]">
                                <Search className="w-[18px] h-[18px]" />
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-base font-black text-white">
                                    {lang === 'ar' ? 'ابحث عن وجهة' : 'Find a destination'}
                                </h2>
                                <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                                    {lang === 'ar' ? 'اكتب اسم الوجهة أو نوع المياه' : 'Search by name or water type'}
                                </p>
                            </div>
                        </div>

                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('common.searchPlaceholder')}
                                className="w-full ps-10 pe-9 py-3 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:bg-[var(--bg-surface)] focus:border-[#2E8BFF]/60 focus:ring-4 focus:ring-[#2E8BFF]/[0.12] transition-all"
                            />

                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="absolute end-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                                    aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Results Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-black text-[var(--text-primary)]">
                            {lang === 'ar' ? 'الوجهات المتاحة' : 'Available Destinations'}
                        </h2>

                        <p className="text-xs text-[var(--text-secondary)] mt-1">
                            <span className="font-bold text-[#2E8BFF]">
                                {filteredDestinations.length}
                            </span>{' '}
                            {lang === 'ar' ? 'وجهات متاحة' : 'destinations found'}
                        </p>
                    </div>
                </div>

                {filteredDestinations.length === 0 ? (

                    /* Empty State */
                    <div className="bg-[var(--bg-surface)] rounded-3xl p-12 text-center border border-[var(--border-default)] max-w-lg mx-auto space-y-4 my-8">
                        <div className="w-16 h-16 rounded-full bg-white/10 text-[var(--text-secondary)] flex items-center justify-center mx-auto">
                            <Compass className="w-8 h-8" />
                        </div>

                        <h3 className="text-xl font-bold text-[var(--text-primary)]">
                            {t('common.noResults')}
                        </h3>

                        <p className="text-sm text-[var(--text-secondary)]">
                            {t('common.tryAdjusting')}
                        </p>

                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#F1FF39] text-[#0A192F] font-bold text-sm hover:bg-[#E4F51D] transition-colors"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            {t('common.resetFilters')}
                        </button>
                    </div>

                ) : (

                    /* Destination Cards */
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredDestinations.map((dest) => (
                            <div
                                key={dest.id}
                                id={`dest-${dest.id}`}
                                className="bg-[var(--bg-surface)] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[var(--border-default)] flex flex-col group scroll-mt-28"
                            >
                                {/* Image */}
                                <div className="relative h-60 overflow-hidden bg-slate-900">
                                    <img
                                        src={dest.image}
                                        alt={dest.name[lang]}
                                        loading="lazy"
                                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 motion-reduce:transition-none"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

                                    <div className="absolute top-3.5 start-3.5">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#005A9C]/90 backdrop-blur-md text-white text-xs font-bold shadow-sm">
                                            <Sparkles className="w-3.5 h-3.5 text-[#F1FF39]" />
                                            {dest.experienceCount} {lang === 'ar' ? 'تجارب ومراكب' : 'Experiences'}
                                        </span>
                                    </div>

                                    <div className="absolute top-3.5 end-3.5 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-amber-300 text-xs font-bold">
                                        <Waves className="w-3.5 h-3.5" />
                                        <span>{dest.waterType[lang]}</span>
                                    </div>

                                    <div className="absolute bottom-3 start-3.5 flex items-center gap-1 text-white text-xs font-semibold drop-shadow-sm">
                                        <MapPin className="w-3.5 h-3.5 text-[#F1FF39]" />
                                        <span>{dest.name[lang]}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-extrabold text-[var(--text-primary)] text-lg group-hover:text-[#2E8BFF] transition-colors line-clamp-1 mb-2">
                                            {dest.name[lang]}
                                        </h3>

                                        <p className="text-xs text-[var(--text-secondary)] line-clamp-3 leading-relaxed mb-4">
                                            {dest.description[lang]}
                                        </p>

                                        <div className="py-2.5 px-3 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-default)] mb-4">
                                            <span className="text-[10px] text-[var(--text-secondary)] block">
                                                {lang === 'ar' ? 'تشتهر بـ' : 'Famous for'}
                                            </span>
                                            <span className="text-xs font-bold text-[var(--text-primary)] line-clamp-2">
                                                {dest.popularFor[lang]}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Count and Details */}
                                    <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <span className="text-[10px] text-[var(--text-secondary)] block font-medium">
                                                {lang === 'ar' ? 'متاح الآن' : 'Available now'}
                                            </span>

                                            <div className="text-[#2E8BFF] font-black text-lg whitespace-nowrap">
                                                {dest.experienceCount}

                                                <span className="text-[10px] font-normal text-[var(--text-secondary)] ms-1">
                                                    {lang === 'ar' ? 'تجربة' : 'experiences'}
                                                </span>
                                            </div>
                                        </div>

                                        <Link
                                            to={`/experiences?destination=${dest.id}`}
                                            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F1FF39] hover:bg-[#E4F51D] text-[#0A192F] text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E8BFF]"
                                        >
                                            <span>{t('destinations.discoverDest')} {dest.name[lang]}</span>
                                            <ArrowIcon className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
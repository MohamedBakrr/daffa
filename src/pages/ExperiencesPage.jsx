import React, { useState, useEffect } from 'react';
import { Skeleton } from 'skullet/react';
import 'skullet/styles.css';
import { useSearchParams, Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { experienceService } from '../services/experienceService';
import { servicesData } from '../data/mock/services';
import { destinationsData } from '../data/mock/destinations';
import {
    Search,
    Filter,
    MapPin,
    Compass,
    Star,
    Users,
    Ruler,
    ArrowRight,
    ArrowLeft,
    X,
    RotateCcw
} from 'lucide-react';

const PAGE_SIZE = 9;

const formatPrice = (price) => {
    const amount = Number(price);

    if (!Number.isFinite(amount)) return price;

    if (amount >= 1000) {
        return `${(amount / 1000).toFixed(1).replace(/\.0$/, '')}K`;
    }

    return amount.toLocaleString();
};

const ExperienceCardSkeleton = () => (
    <div className="bg-[var(--bg-surface)] rounded-3xl overflow-hidden border border-[var(--border-default)]">
        <div className="h-60 bg-[var(--bg-elevated)]" />

        <div className="p-6 space-y-4">
            <div className="h-5 w-3/4 rounded-md bg-white/20" />
            <div className="space-y-2">
                <div className="h-3 w-full rounded bg-white/10" />
                <div className="h-3 w-2/3 rounded bg-white/10" />
            </div>

            <div className="h-16 rounded-xl bg-white/10" />

            <div className="pt-3 border-t border-[var(--border-default)] flex justify-between items-center">
                <div className="space-y-2">
                    <div className="h-3 w-16 rounded bg-white/10" />
                    <div className="h-5 w-24 rounded bg-white/20" />
                </div>
                <div className="h-10 w-28 rounded-xl bg-white/20" />
            </div>
        </div>
    </div>
);

export const ExperiencesPage = () => {
    const { t, lang, dir } = useLanguage();
    const [searchParams, setSearchParams] = useSearchParams();

    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filter states
    const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
    const [selectedDestination, setSelectedDestination] = useState(searchParams.get('destination') || 'all');
    const [sortBy, setSortBy] = useState('featured');
    const [currentPage, setCurrentPage] = useState(1);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
    const totalPages = Math.ceil(experiences.length / PAGE_SIZE);

    const paginatedExperiences = experiences.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE
    );

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Sync state with URL params
    useEffect(() => {
        const cat = searchParams.get('category');
        const dest = searchParams.get('destination');
        const q = searchParams.get('q');
        if (cat) setSelectedCategory(cat);
        if (dest) setSelectedDestination(dest);
        if (q) setSearchQuery(q);
    }, [searchParams]);

    // Fetch filtered data
    useEffect(() => {
        let isActive = true;

        const fetchData = async () => {
            setLoading(true);

            try {
                const results = await experienceService.search({
                    query: searchQuery,
                    category: selectedCategory,
                    destination: selectedDestination,
                    sortBy
                });

                if (isActive) {
                    setExperiences(results);
                    setCurrentPage(1);
                }
            } catch (error) {
                console.error('Failed to fetch experiences:', error);

                if (isActive) {
                    setExperiences([]);
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        };

        fetchData();

        return () => {
            isActive = false;
        };
    }, [searchQuery, selectedCategory, selectedDestination, sortBy]);

    const handleCategoryChange = (catId) => {
        setSelectedCategory(catId);
        setCurrentPage(1);
        const newParams = new URLSearchParams(searchParams);
        if (catId === 'all') {
            newParams.delete('category');
        } else {
            newParams.set('category', catId);
        }
        setSearchParams(newParams);
    };

    const handleDestinationChange = (destId) => {
        setSelectedDestination(destId);
        setCurrentPage(1);
        const newParams = new URLSearchParams(searchParams);
        if (destId === 'all') {
            newParams.delete('destination');
        } else {
            newParams.set('destination', destId);
        }
        setSearchParams(newParams);
    };

    const handleResetFilters = () => {
        setSearchQuery('');
        setSelectedCategory('all');
        setSelectedDestination('all');
        setSortBy('featured');
        setCurrentPage(1);
        setMobileFiltersOpen(false);
        setSearchParams({});
    };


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
                            {lang === 'ar'
                                ? 'سوق الرحلات البحرية والنيلية'
                                : 'Marine Experiences Marketplace'}
                        </span>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5 leading-tight">
                            {lang === 'ar'
                                ? 'استكشف المراكب، اليخوت والأنشطة'
                                : 'Explore Boats, Yachts & Activities'}
                        </h1>

                        <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-2xl">
                            {lang === 'ar'
                                ? 'قارن بين مختلف المراكب والرحلات المصممة بعناية في مياه مصر، واطلع على المواصفات والأسعار بشفافية تامة.'
                                : 'Browse and compare carefully vetted nautical experiences across Egypt, with clear specifications and pricing.'}
                        </p>

                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Mobile Filter Toggle */}
                <div className="lg:hidden mb-5">
                    <button
                        type="button"
                        onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                        aria-expanded={mobileFiltersOpen}
                        className="w-full flex items-center justify-between px-5 py-4 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-default)] shadow-sm text-[#2E8BFF] font-bold"
                    >
                        <span className="flex items-center gap-2">
                            <Filter className="w-5 h-5" />
                            {lang === 'ar' ? 'البحث والفلاتر' : 'Search & Filters'}
                        </span>

                        <span className="text-xs text-[var(--text-secondary)]">
                            {mobileFiltersOpen
                                ? (lang === 'ar' ? 'إخفاء' : 'Close')
                                : (lang === 'ar' ? 'عرض الفلاتر' : 'Show Filters')}
                        </span>
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 items-start">

                    {/* Sidebar */}

                    {/* Sidebar */}
                    <aside
                        className={`
        ${mobileFiltersOpen ? 'block' : 'hidden'}
        lg:block lg:sticky lg:top-28
    `}
                    >
                        <div className="bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-default)] shadow-[0_8px_30px_rgba(0,0,0,0.3)] overflow-hidden">

                            {/* Header */}
                            {/* Header */}
                            <div className="px-5 py-4 border-b border-[var(--border-default)]">
                                <div className="flex items-center justify-between gap-3">

                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="w-10 h-10 shrink-0 rounded-xl bg-[#2E8BFF]/20 flex items-center justify-center text-[#2E8BFF]">
                                            <Filter className="w-[18px] h-[18px]" />
                                        </div>

                                        <div className="min-w-0">
                                            <h2 className="text-base font-black text-white">
                                                {lang === 'ar' ? 'تصفية النتائج' : 'Filters'}
                                            </h2>

                                            <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                                                {lang === 'ar'
                                                    ? 'خصص بحثك بسهولة'
                                                    : 'Customize your search'}
                                            </p>
                                        </div>
                                    </div>

                                    {(selectedCategory !== 'all' ||
                                        selectedDestination !== 'all' ||
                                        searchQuery ||
                                        sortBy !== 'featured') && (
                                            <button
                                                type="button"
                                                onClick={handleResetFilters}
                                                className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[10px] font-bold text-[#2E8BFF] bg-[#2E8BFF]/10 hover:bg-[#2E8BFF]/20 transition-colors"
                                            >
                                                <RotateCcw className="w-3 h-3" />

                                                <span>
                                                    {lang === 'ar' ? 'إعادة ضبط' : 'Reset'}
                                                </span>
                                            </button>
                                        )}
                                </div>
                            </div>

                            <div className="p-5 space-y-5">

                                {/* Search */}
                                <div>
                                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                                        {lang === 'ar' ? 'ابحث عن تجربة' : 'Search'}
                                    </label>

                                    <div className="relative">
                                        <Search className="w-4 h-4 text-[var(--text-secondary)] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />

                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => {
                                                setSearchQuery(e.target.value);
                                                setCurrentPage(1);
                                            }}
                                            placeholder={t('common.searchPlaceholder')}
                                            className="w-full ps-10 pe-9 py-3 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:bg-[var(--bg-surface)] focus:border-[#2E8BFF]/60 focus:ring-4 focus:ring-[#2E8BFF]/[0.12] transition-all"
                                        />

                                        {searchQuery && (
                                            <button
                                                type="button"
                                                onClick={() => setSearchQuery('')}
                                                className="absolute end-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                                                aria-label="Clear search"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Destination + Sorting */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">

                                    <div>
                                        <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                                            {lang === 'ar' ? 'الوجهة' : 'Destination'}
                                        </label>

                                        <div className="relative">
                                            <MapPin className="w-4 h-4 text-[var(--text-secondary)] absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />

                                            <select
                                                value={selectedDestination}
                                                onChange={(e) => {
                                                    handleDestinationChange(e.target.value);
                                                    setMobileFiltersOpen(false);
                                                }}
                                                className="w-full appearance-none ps-9 pe-8 py-3 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl text-xs font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[#2E8BFF]/60 cursor-pointer"
                                            >
                                                <option value="all">
                                                    {lang === 'ar' ? 'جميع الوجهات' : 'All Destinations'}
                                                </option>

                                                {destinationsData.map((d) => (
                                                    <option key={d.id} value={d.id}>
                                                        {d.name[lang]}
                                                    </option>
                                                ))}
                                            </select>

                                            <span className="absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-secondary)]">
                                                <ArrowLeft className="w-3 h-3 -rotate-90" />
                                            </span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                                            {lang === 'ar' ? 'ترتيب النتائج' : 'Sort By'}
                                        </label>

                                        <select
                                            value={sortBy}
                                            onChange={(e) => {
                                                setSortBy(e.target.value);
                                                setCurrentPage(1);
                                                setMobileFiltersOpen(false);
                                            }}
                                            className="w-full appearance-none px-3 py-3 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-xl text-xs font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[#2E8BFF]/60 cursor-pointer"
                                        >
                                            <option value="featured">
                                                {lang === 'ar' ? 'الموصى بها' : 'Recommended'}
                                            </option>
                                            <option value="price-low">
                                                {lang === 'ar' ? 'السعر: الأقل أولاً' : 'Price: Low to High'}
                                            </option>
                                            <option value="price-high">
                                                {lang === 'ar' ? 'السعر: الأعلى أولاً' : 'Price: High to Low'}
                                            </option>
                                            <option value="rating">
                                                {lang === 'ar' ? 'الأعلى تقييماً' : 'Highest Rated'}
                                            </option>
                                            <option value="capacity">
                                                {lang === 'ar' ? 'سعة الركاب' : 'Guest Capacity'}
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="h-px bg-white/10" />

                                {/* Categories */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <label className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                                            {lang === 'ar' ? 'نوع التجربة' : 'Experience Type'}
                                        </label>

                                        <span className="text-[10px] text-[var(--text-secondary)]">
                                            {lang === 'ar' ? 'اختر نوعاً واحداً' : 'Select one'}
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">

                                        <button
                                            type="button"
                                            onClick={() => {
                                                handleCategoryChange('all');
                                                setMobileFiltersOpen(false);
                                            }}
                                            className={`min-h-10 px-3 rounded-xl text-xs font-bold border transition-all ${selectedCategory === 'all'
                                                ? 'bg-[#F1FF39] border-[#F1FF39] text-[#0A192F] shadow-sm'
                                                : 'bg-[var(--bg-elevated)] border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[#2E8BFF]/40 hover:bg-[var(--bg-surface)]'
                                                }`}
                                        >
                                            {t('common.all')}
                                        </button>

                                        {servicesData.map((s) => (
                                            <button
                                                key={s.id}
                                                type="button"
                                                onClick={() => {
                                                    handleCategoryChange(s.id);
                                                    setMobileFiltersOpen(false);
                                                }}
                                                className={`min-h-10 px-3 rounded-xl text-xs font-bold border transition-all ${selectedCategory === s.id
                                                    ? 'bg-[#F1FF39] border-[#F1FF39] text-[#0A192F] shadow-sm'
                                                    : 'bg-[var(--bg-elevated)] border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[#2E8BFF]/40 hover:bg-[var(--bg-surface)]'
                                                    }`}
                                            >
                                                <span className="line-clamp-1">
                                                    {s.name[lang]}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            {/* {(selectedCategory !== 'all' ||
                                selectedDestination !== 'all' ||
                                searchQuery ||
                                sortBy !== 'featured') && (
                                    <div className="px-5 py-4 bg-slate-50/80 border-t border-slate-100">
                                        <button
                                            type="button"
                                            onClick={handleResetFilters}
                                            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-[#005A9C] dark:text-[#F1FF39] hover:bg-[#093b77]/[0.06] transition-colors"
                                        >
                                            <RotateCcw className="w-3.5 h-3.5" />
                                            {t('common.resetFilters')}
                                        </button>
                                    </div>
                                )} */}
                        </div>
                    </aside>


                    {/* Results */}
                    <main className="min-w-0">

                        {/* Results Header */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                            <div>
                                <h2 className="text-xl font-black text-[var(--text-primary)]">
                                    {lang === 'ar' ? 'التجارب المتاحة' : 'Available Experiences'}
                                </h2>

                                <p className="text-xs text-[var(--text-secondary)] mt-1">
                                    <span className="font-bold text-[#2E8BFF]">
                                        {experiences.length}
                                    </span>{' '}
                                    {lang === 'ar' ? 'تجارب متاحة' : 'experiences found'}
                                </p>
                            </div>

                            <div className="text-xs text-[var(--text-secondary)] font-medium">
                                {lang === 'ar'
                                    ? `الصفحة ${currentPage} من ${Math.max(totalPages, 1)}`
                                    : `Page ${currentPage} of ${Math.max(totalPages, 1)}`}
                            </div>
                        </div>

                        {/* Loading Skeletons */}
                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {Array.from({ length: PAGE_SIZE }).map((_, index) => (
                                    <Skeleton
                                        key={index}
                                        loading={true}
                                        label={lang === 'ar' ? 'جاري تحميل التجربة' : 'Loading experience'}
                                        skeleton={<ExperienceCardSkeleton />}
                                    >
                                        <div />
                                    </Skeleton>
                                ))}
                            </div>
                        ) : experiences.length === 0 ? (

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
                                    onClick={handleResetFilters}
                                    className="px-6 py-2.5 rounded-xl bg-[#F1FF39] text-[#0A192F] font-bold text-sm hover:bg-[#E4F51D] transition-colors"
                                >
                                    {t('common.resetFilters')}
                                </button>
                            </div>

                        ) : (

                            /* Experience Cards */
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {paginatedExperiences.map((exp) => (
                                    <div
                                        key={exp.id}
                                        className="bg-[var(--bg-surface)] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[var(--border-default)] flex flex-col group"
                                    >
                                        {/* Image */}
                                        <div className="relative h-60 overflow-hidden bg-slate-900">
                                            <img
                                                src={exp.images[0]}
                                                alt={exp.title[lang]}
                                                loading="lazy"
                                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                                            />

                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

                                            {exp.badge && (
                                                <div className="absolute top-3.5 start-3.5">
                                                    <span className="px-3 py-1 rounded-full bg-[#005A9C]/90 backdrop-blur-md text-white text-xs font-bold shadow-sm">
                                                        {exp.badge[lang]}
                                                    </span>
                                                </div>
                                            )}

                                            <div className="absolute top-3.5 end-3.5 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-amber-300 text-xs font-bold">
                                                <Star className="w-3.5 h-3.5 fill-amber-300" />
                                                <span>{exp.rating}</span>
                                            </div>

                                            <div className="absolute bottom-3 start-3.5 flex items-center gap-1 text-white text-xs font-semibold drop-shadow-sm">
                                                <MapPin className="w-3.5 h-3.5 text-[#F1FF39]" />
                                                <span className="capitalize">{exp.destination}</span>
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-6 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3 className="font-extrabold text-[var(--text-primary)] text-lg group-hover:text-[#2E8BFF] transition-colors line-clamp-1 mb-2">
                                                    {exp.title[lang]}
                                                </h3>

                                                <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-4">
                                                    {exp.description[lang]}
                                                </p>

                                                {exp.length > 0 && (
                                                    <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-default)] text-center mb-4">
                                                        <div>
                                                            <span className="text-[10px] text-[var(--text-secondary)] block">
                                                                {t('common.guests')}
                                                            </span>
                                                            <span className="text-xs font-bold text-[var(--text-primary)]">
                                                                {exp.capacity}
                                                            </span>
                                                        </div>

                                                        <div className="border-x border-[var(--border-default)]">
                                                            <span className="text-[10px] text-[var(--text-secondary)] block">
                                                                {t('fleet.capacity')}
                                                            </span>
                                                            <span className="text-xs font-bold text-[var(--text-primary)]">
                                                                {exp.length}m
                                                            </span>
                                                        </div>

                                                        <div>
                                                            <span className="text-[10px] text-[var(--text-secondary)] block">
                                                                {t('common.cabins')}
                                                            </span>
                                                            <span className="text-xs font-bold text-[var(--text-primary)]">
                                                                {exp.cabins}
                                                            </span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Price and Details */}
                                            <div className="pt-3 border-t border-[var(--border-default)] flex items-center justify-between gap-2">
                                                <div className="min-w-0">
                                                    <span className="text-[10px] text-[var(--text-secondary)] block font-medium">
                                                        {t('fleet.startingFrom')}
                                                    </span>

                                                    <div className="text-[#2E8BFF] font-black text-lg whitespace-nowrap">
                                                        {formatPrice(exp.price)} {t('common.currency')}

                                                        <span className="text-[10px] font-normal text-[var(--text-secondary)] ms-1">
                                                            / {t(`common.${exp.priceUnit}`)}
                                                        </span>
                                                    </div>
                                                </div>

                                                <Link
                                                    to={`/experiences/${exp.id}`}
                                                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F1FF39] hover:bg-[#E4F51D] text-[#0A192F] text-xs font-bold transition-colors"
                                                >
                                                    <span>{t('common.viewDetails')}</span>
                                                    <ArrowIcon className="w-3.5 h-3.5" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {!loading && totalPages > 1 && (
                            <nav
                                className="flex flex-wrap items-center justify-center gap-2 mt-12"
                                aria-label={lang === 'ar' ? 'التنقل بين الصفحات' : 'Pagination'}
                            >
                                <button
                                    type="button"
                                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                                    disabled={currentPage === 1}
                                    className="w-10 h-10 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] text-[#2E8BFF] flex items-center justify-center hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                                    aria-label={lang === 'ar' ? 'الصفحة السابقة' : 'Previous page'}
                                >
                                    {dir === 'rtl'
                                        ? <ArrowRight className="w-4 h-4" />
                                        : <ArrowLeft className="w-4 h-4" />}
                                </button>

                                {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                                    <button
                                        key={page}
                                        type="button"
                                        onClick={() => setCurrentPage(page)}
                                        aria-current={currentPage === page ? 'page' : undefined}
                                        className={`w-10 h-10 rounded-xl text-sm font-bold transition-all ${currentPage === page
                                            ? 'bg-[#2E8BFF] text-white shadow-md shadow-black/20'
                                            : 'bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[#2E8BFF] hover:text-[var(--text-primary)]'
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    type="button"
                                    onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                                    disabled={currentPage === totalPages}
                                    className="w-10 h-10 rounded-xl border border-[var(--border-default)] bg-[var(--bg-surface)] text-[#2E8BFF] flex items-center justify-center hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                                    aria-label={lang === 'ar' ? 'الصفحة التالية' : 'Next page'}
                                >
                                    {dir === 'rtl'
                                        ? <ArrowLeft className="w-4 h-4" />
                                        : <ArrowRight className="w-4 h-4" />}
                                </button>
                            </nav>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );

};

import React, { useState, useEffect } from 'react';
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

    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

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
        const fetchData = async () => {
            setLoading(true);
            const results = await experienceService.search({
                query: searchQuery,
                category: selectedCategory,
                destination: selectedDestination,
                sortBy
            });
            setExperiences(results);
            setLoading(false);
        };

        fetchData();
    }, [searchQuery, selectedCategory, selectedDestination, sortBy]);

    const handleCategoryChange = (catId) => {
        setSelectedCategory(catId);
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
        setSearchParams({});
    };

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[#fcfbf8]">

            {/* Header Banner */}
            <div className="bg-[#07182c] text-white py-14 mb-10 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <span className="text-xs uppercase font-bold text-brand-orange tracking-widest block mb-2">
                            {lang === 'ar' ? 'سوق الرحلات البحرية والنيلية' : 'Marine Experiences Marketplace'}
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
                            {lang === 'ar' ? 'استكشف المراكب، اليخوت والأنشطة' : 'Explore Boats, Yachts & Activities'}
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                            {lang === 'ar'
                                ? 'قارن بين مختلف المراكب والرحلات المصممة بعناية في مياه مصر، واطلع على المواصفات والأسعار بشفافية تامة.'
                                : 'Browse and compare carefully vetted nautical experiences across Egypt, with clear specifications and pricing.'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Search & Filter Bar */}
                <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200/80 mb-8 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">

                        {/* Search Input */}
                        <div className="md:col-span-5 relative">
                            <Search className="w-5 h-5 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('common.searchPlaceholder')}
                                className="w-full ps-11 pe-4 py-3 bg-slate-50 border border-slate-200/80 rounded-xl text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#093b77]"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="absolute end-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Destination Dropdown */}
                        <div className="md:col-span-4">
                            <select
                                value={selectedDestination}
                                onChange={(e) => handleDestinationChange(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200/80 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#093b77] cursor-pointer"
                            >
                                <option value="all">
                                    {lang === 'ar' ? 'جميع الوجهات (أسوان، البحر الأحمر، القاهرة)' : 'All Destinations'}
                                </option>
                                {destinationsData.map((d) => (
                                    <option key={d.id} value={d.id}>
                                        {d.name[lang]}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Sort Dropdown */}
                        <div className="md:col-span-3">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200/80 rounded-xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#093b77] cursor-pointer"
                            >
                                <option value="featured">{lang === 'ar' ? 'الموصى بها أولاً' : 'Recommended / Featured'}</option>
                                <option value="price-low">{lang === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                                <option value="price-high">{lang === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                                <option value="rating">{lang === 'ar' ? 'الأعلى تقييماً' : 'Highest Rated'}</option>
                                <option value="capacity">{lang === 'ar' ? 'سعة الركاب' : 'Guest Capacity'}</option>
                            </select>
                        </div>
                    </div>

                    {/* Category Tabs */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-2 border-t border-slate-100">
                        <button
                            type="button"
                            onClick={() => handleCategoryChange('all')}
                            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${selectedCategory === 'all'
                                    ? 'bg-[#093b77] text-white shadow-xs'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                                }`}
                        >
                            {t('common.all')}
                        </button>
                        {servicesData.map((s) => (
                            <button
                                key={s.id}
                                type="button"
                                onClick={() => handleCategoryChange(s.id)}
                                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${selectedCategory === s.id
                                        ? 'bg-[#093b77] text-white shadow-xs'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                                    }`}
                            >
                                {s.name[lang]}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results Count & Reset Button */}
                <div className="flex items-center justify-between mb-6 text-sm text-slate-600">
                    <div>
                        <span className="font-bold text-slate-900">{experiences.length}</span>{' '}
                        {lang === 'ar' ? 'تجارب ومراكب متاحة' : 'experiences found'}
                    </div>

                    {(selectedCategory !== 'all' || selectedDestination !== 'all' || searchQuery) && (
                        <button
                            type="button"
                            onClick={handleResetFilters}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:underline cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>{t('common.resetFilters')}</span>
                        </button>
                    )}
                </div>

                {/* Grid or Empty State */}
                {loading ? (
                    <div className="py-20 text-center text-slate-500 font-bold">
                        {t('common.loading')}
                    </div>
                ) : experiences.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 max-w-lg mx-auto space-y-4 my-8">
                        <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                            <Compass className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">{t('common.noResults')}</h3>
                        <p className="text-sm text-slate-500">{t('common.tryAdjusting')}</p>
                        <button
                            type="button"
                            onClick={handleResetFilters}
                            className="px-6 py-2.5 rounded-xl bg-[#093b77] text-white font-bold text-sm shadow-sm hover:bg-[#072d5b] transition-colors cursor-pointer"
                        >
                            {t('common.resetFilters')}
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {experiences.map((exp) => (
                            <div
                                key={exp.id}
                                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200/80 flex flex-col group"
                            >
                                {/* Image */}
                                <div className="relative h-60 overflow-hidden bg-slate-900">
                                    <img
                                        src={exp.images[0]}
                                        alt={exp.title[lang]}
                                        className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                                    {/* Top Badge */}
                                    {exp.badge && (
                                        <div className="absolute top-3.5 start-3.5">
                                            <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#093b77] text-xs font-bold shadow-xs">
                                                {exp.badge[lang]}
                                            </span>
                                        </div>
                                    )}

                                    {/* Rating Badge */}
                                    <div className="absolute top-3.5 end-3.5 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/70 backdrop-blur-md text-amber-300 text-xs font-bold">
                                        <Star className="w-3.5 h-3.5 fill-amber-300" />
                                        <span>{exp.rating}</span>
                                    </div>

                                    {/* Destination Tag */}
                                    <div className="absolute bottom-3 start-3.5 flex items-center gap-1 text-white text-xs font-semibold drop-shadow-sm">
                                        <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                                        <span className="capitalize">{exp.destination}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-extrabold text-slate-900 text-lg group-hover:text-[#093b77] transition-colors line-clamp-1 mb-2">
                                            {exp.title[lang]}
                                        </h3>

                                        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-4">
                                            {exp.description[lang]}
                                        </p>

                                        {/* Specs if boat */}
                                        {exp.length > 0 && (
                                            <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl border border-slate-100 text-center mb-4">
                                                <div>
                                                    <span className="text-[10px] text-slate-400 block">{t('common.guests')}</span>
                                                    <span className="text-xs font-bold text-slate-800">{exp.capacity}</span>
                                                </div>
                                                <div className="border-x border-slate-200/80">
                                                    <span className="text-[10px] text-slate-400 block">{t('fleet.capacity')}</span>
                                                    <span className="text-xs font-bold text-slate-800">{exp.length}m</span>
                                                </div>
                                                <div>
                                                    <span className="text-[10px] text-slate-400 block">{t('common.cabins')}</span>
                                                    <span className="text-xs font-bold text-slate-800">{exp.cabins}</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Pricing and Button */}
                                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                                        <div>
                                            <span className="text-[10px] text-slate-400 block font-medium">
                                                {t('fleet.startingFrom')}
                                            </span>
                                            <div className="text-[#093b77] font-black text-lg">
                                                {exp.price.toLocaleString()} {t('common.currency')}
                                                <span className="text-[10px] font-normal text-slate-500 ms-1">
                                                    / {t(`common.${exp.priceUnit}`)}
                                                </span>
                                            </div>
                                        </div>

                                        <Link
                                            to={`/experiences/${exp.id}`}
                                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#093b77] hover:bg-[#072d5b] text-white text-xs font-bold shadow-xs transition-colors"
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

            </div>
        </div>
    );
};

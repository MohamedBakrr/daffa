import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { destinationsData } from '../data/mock/destinations';
import { experiencesData } from '../data/mock/experiences';
import { servicesData } from '../data/mock/services';
import { LuxuryButton } from '../components/ui/LuxuryButton';
import { getShortUnitLabel } from '../utils/pricing';
import {
    Search,
    Compass,
    Sparkles,
    Waves,
    MapPin,
    ArrowRight,
    ArrowLeft,
    X,
    RotateCcw,
    Ship,
    Users,
    Anchor,
    ShieldCheck,
    SlidersHorizontal,
    Calculator,
    CalendarCheck
} from 'lucide-react';

const ASWAN_IDS = new Set([
    'aswan',
    'philae',
    'nubian-village',
    'elephantine',
    'abu-simbel',
]);

const SERVICE_ICONS = {
    'private-boats': Ship,
    'sharing-trips': Users,
    'travel-boats': Compass,
    'fishing-boats': Anchor,
    'special-occasions': Sparkles,
    'water-sports': Waves,
};

/**
 * Derive matching hub metadata, starting price, and available boat types
 * for each destination card directly from the live catalog.
 */
const getDestinationMeta = (destId, lang) => {
    const hub = destId === 'luxor' ? 'luxor' : 'aswan';
    const matching = experiencesData.filter((exp) => exp.destination === hub);

    const minExp = matching.reduce(
        (best, exp) => (!best || exp.price < best.price ? exp : best),
        null
    );

    const typeChips = [];
    const seenTypes = new Set();
    for (const exp of matching) {
        const label = exp.typeLabel?.[lang] || exp.typeLabel?.en;
        if (label && !seenTypes.has(label)) {
            seenTypes.add(label);
            typeChips.push(label);
        }
        if (typeChips.length === 3) break;
    }

    const totalCapacity = matching.reduce((max, exp) => Math.max(max, exp.capacity || 0), 0);

    return {
        hub,
        minExp,
        typeChips,
        totalCapacity,
    };
};

const PLATFORM_BENEFITS = [
    {
        id: 'catalog',
        icon: Ship,
        title: {
            ar: 'دليل شامل لمراكب الأقصر وأسوان',
            en: 'Curated Luxor & Aswan Fleet Directory',
        },
        desc: {
            ar: 'استعرض المراكب الخاصة، الفلوكة الشراعية، الدهبيات الفاخرة، قوارب المناسبات والأنشطة المائية بالصور الحقيقية والمواصفات الدقيقة.',
            en: 'Browse private motor boats, classic feluccas, luxury dahabyias, occasion vessels, and water activities with verified photos and specs.',
        },
    },
    {
        id: 'pricing',
        icon: Calculator,
        title: {
            ar: 'تسعير شفاف وحساب فوري للتكلفة',
            en: 'Transparent Instant Price Calculator',
        },
        desc: {
            ar: 'يحسب الموقع التكلفة تلقائياً حسب نوع الحجز (بالساعة، للفرد، أو باليوم) وعدد الضيوف والمدة الزمنية بدون أي رسوم مفاجئة.',
            en: 'Automatically calculates totals by booking model (per hour, per person, or multi-day), guest count, and duration with zero hidden fees.',
        },
    },
    {
        id: 'customize',
        icon: SlidersHorizontal,
        title: {
            ar: 'تخصيص مرن للرحلة والإضافات',
            en: 'Flexible Trip & Add-On Customization',
        },
        desc: {
            ar: 'اختر موعد الإبحار ووقت البداية والنهاية، وأضف الضيافة النيلية أو المصور المحترف أو المرشد المحلي مع مراجعة طلبك خطوة بخطوة.',
            en: 'Pick your ideal schedule and customize add-ons like Nile hospitality, photography, or local guides while reviewing your trip summary.',
        },
    },
    {
        id: 'safety',
        icon: ShieldCheck,
        title: {
            ar: 'ربابنة معتمدون وتأكيد منسّق',
            en: 'Certified Local Skippers & Concierge Review',
        },
        desc: {
            ar: 'جميع الرحلات بقيادة ربابنة محليين من أهل النيل مع تجهيزات الأمان الكاملة، ويراجع فريق دَفّة كل طلب لضمان الجاهزية التامة.',
            en: 'Every vessel operates with licensed local Nile skippers and full safety gear, backed by DAFFA team review before confirmation.',
        },
    },
];

export const DestinationsPage = () => {
    const { t, lang, dir } = useLanguage();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
    const isAr = lang === 'ar';

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedHub, setSelectedHub] = useState('all');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const hubFilters = useMemo(() => ([
        {
            id: 'all',
            label: isAr ? 'جميع الوجهات' : 'All Destinations',
            count: destinationsData.length,
        },
        {
            id: 'aswan',
            label: isAr ? 'أسوان والنوبة' : 'Aswan & Nubia',
            count: destinationsData.filter((d) => ASWAN_IDS.has(d.id)).length,
        },
        {
            id: 'luxor',
            label: isAr ? 'الأقصر' : 'Luxor',
            count: destinationsData.filter((d) => d.id === 'luxor').length,
        },
    ]), [isAr]);

    const filteredDestinations = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();

        return destinationsData.filter((d) => {
            const hubMatch =
                selectedHub === 'all' ||
                (selectedHub === 'luxor' ? d.id === 'luxor' : ASWAN_IDS.has(d.id));

            if (!hubMatch) return false;
            if (!q) return true;

            return [
                d.name?.[lang],
                d.title?.[lang],
                d.waterType?.[lang],
                d.description?.[lang],
                d.popularFor?.[lang],
            ]
                .filter(Boolean)
                .some((field) => field.toLowerCase().includes(q));
        });
    }, [searchQuery, selectedHub, lang]);

    const resetAllFilters = () => {
        setSearchQuery('');
        setSelectedHub('all');
    };

    return (
        <div className="pt-0 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-500">

            {/* 1. EDITORIAL HERO BANNER */}
            <section className="relative isolate pt-28 sm:pt-32 pb-14 sm:pb-18 text-white overflow-hidden">
                <img
                    src="https://res.cloudinary.com/opnul5cj/image/upload/v1795703775/lzmc1ouvdonmm3tqydmm.jpg"
                    alt=""
                    aria-hidden="true"
                    fetchPriority="high"
                    className="absolute inset-0 -z-20 w-full h-full object-cover object-center"
                />

                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07182c]/95 via-[#07182c]/80 to-[#07182c]/45" />

                <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] sm:text-xs font-extrabold text-[#F1FF39] uppercase tracking-widest mb-4">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{t('destinations.eyebrow')}</span>
                        </span>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4 leading-tight">
                            {t('destinations.title')}
                        </h1>

                        <p className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl mb-7">
                            {t('destinations.description')}
                        </p>

                        {/* Platform Capability Pills */}
                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8">
                            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-xs font-bold text-white">
                                <Compass className="w-4 h-4 text-[#F1FF39]" />
                                {isAr ? `${destinationsData.length} معالم ووجهات نيلية` : `${destinationsData.length} Iconic Nile Stops`}
                            </span>
                            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-xs font-bold text-white">
                                <Ship className="w-4 h-4 text-[#F1FF39]" />
                                {isAr ? `${experiencesData.length} مركب وتجربة موثقة` : `${experiencesData.length} Verified Boats & Trips`}
                            </span>
                            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md text-xs font-bold text-white">
                                <CalendarCheck className="w-4 h-4 text-[#F1FF39]" />
                                {isAr ? 'حجز بالساعة أو اليوم أو للفرد' : 'Hourly, Per-Person & Multi-Day'}
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <LuxuryButton to="/experiences" variant="volt" size="md">
                                {isAr ? 'تصفح كل المراكب والرحلات' : 'Browse All Boats & Trips'}
                            </LuxuryButton>
                            <LuxuryButton to="/booking" variant="white" size="md">
                                {isAr ? 'اطلب رحلة مخصصة' : 'Request a Custom Trip'}
                            </LuxuryButton>
                        </div>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">

                {/* 2. SEARCH + REGION FILTER BAR */}
                <div className="bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-default)] shadow-[var(--shadow-card)] p-4 sm:p-6 mb-10">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                        <div className="flex items-center gap-3 min-w-0 shrink-0">
                            <div className="w-11 h-11 shrink-0 rounded-2xl bg-[#005A9C]/10 dark:bg-[#2E8BFF]/20 flex items-center justify-center text-[#005A9C] dark:text-[#F1FF39]">
                                <Search className="w-5 h-5" />
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-base font-black text-[var(--text-primary)]">
                                    {isAr ? 'ابحث واختر وجهتك' : 'Search & Filter Destinations'}
                                </h2>
                                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                                    {isAr ? 'ابحث باسم المعلم، نوع المياه، أو المدينة' : 'Filter by city, landmark, or Nile experience'}
                                </p>
                            </div>
                        </div>

                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-[var(--text-muted)] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />

                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={isAr ? 'ابحث عن أسوان، الأقصر، معبد فيلة، القرية النوبية...' : 'Search Aswan, Luxor, Philae, Nubian Village...'}
                                className="w-full ps-10 pe-9 py-3 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-2xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:bg-[var(--bg-surface)] focus:border-[#005A9C] dark:focus:border-[#2E8BFF] focus:ring-4 focus:ring-[#005A9C]/10 transition-all"
                            />

                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="absolute end-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                                    aria-label={isAr ? 'مسح البحث' : 'Clear search'}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        {/* Hub Filter Pills */}
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {hubFilters.map((hub) => {
                                const active = selectedHub === hub.id;
                                return (
                                    <button
                                        key={hub.id}
                                        type="button"
                                        onClick={() => setSelectedHub(hub.id)}
                                        className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer ${
                                            active
                                                ? 'bg-[#005A9C] text-white dark:bg-[#F1FF39] dark:text-[#0B192C] shadow-sm'
                                                : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-default)] hover:border-[#005A9C] dark:hover:border-[#F1FF39]/60 hover:text-[var(--text-primary)]'
                                        }`}
                                    >
                                        <span>{hub.label}</span>
                                        <span
                                            className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                                                active
                                                    ? 'bg-white/20 text-current dark:bg-[#0B192C]/15'
                                                    : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                                            }`}
                                        >
                                            {hub.count}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* 3. DESTINATIONS GRID */}
                <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                    <div>
                        <p className="text-xs font-extrabold tracking-widest text-[#005A9C] dark:text-[#F1FF39] uppercase mb-1">
                            {isAr ? 'مسارات النيل المعتمدة' : 'CURATED NILE ROUTES'}
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
                            {isAr ? 'الوجهات المتاحة في الأقصر وأسوان' : 'Available Destinations in Luxor & Aswan'}
                        </h2>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-medium">
                        <span className="font-black text-[#005A9C] dark:text-[#F1FF39]">
                            {filteredDestinations.length}
                        </span>{' '}
                        {isAr ? 'وجهة جاهزة للاستكشاف' : 'destinations ready to explore'}
                    </p>
                </div>

                {filteredDestinations.length === 0 ? (
                    <div className="bg-[var(--bg-surface)] rounded-3xl p-12 text-center border border-[var(--border-default)] max-w-lg mx-auto space-y-4 my-10 shadow-sm">
                        <div className="w-16 h-16 rounded-full bg-[#005A9C]/10 dark:bg-white/10 text-[#005A9C] dark:text-[#F1FF39] flex items-center justify-center mx-auto">
                            <Compass className="w-8 h-8" />
                        </div>

                        <h3 className="text-xl font-black text-[var(--text-primary)]">
                            {t('common.noResults')}
                        </h3>

                        <p className="text-sm text-[var(--text-secondary)]">
                            {t('common.tryAdjusting')}
                        </p>

                        <button
                            type="button"
                            onClick={resetAllFilters}
                            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#005A9C] text-white dark:bg-[#F1FF39] dark:text-[#0B192C] font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            {t('common.resetFilters')}
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 mb-16 sm:mb-20">
                        {filteredDestinations.map((dest) => {
                            const meta = getDestinationMeta(dest.id, lang);
                            const hubName =
                                meta.hub === 'luxor'
                                    ? (isAr ? 'الأقصر' : 'Luxor')
                                    : (isAr ? 'أسوان' : 'Aswan');

                            return (
                                <article
                                    key={dest.id}
                                    id={`dest-${dest.id}`}
                                    className="h-full bg-[var(--bg-surface)] rounded-[28px] overflow-hidden shadow-[var(--shadow-card)] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-[var(--border-default)] hover:border-[#005A9C] dark:hover:border-[#F1FF39]/60 flex flex-col group scroll-mt-28"
                                >
                                    {/* Consistent Aspect Media Area with 2 Clean Badges */}
                                    <div className="relative h-56 sm:h-60 shrink-0 overflow-hidden bg-slate-900">
                                        <img
                                            src={dest.image}
                                            alt={dest.name[lang]}
                                            loading="lazy"
                                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 motion-reduce:transition-none"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-[#07182c]/80 via-[#07182c]/15 to-transparent pointer-events-none" />

                                        <div className="absolute top-3.5 start-3.5">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#07182c]/75 backdrop-blur-md text-white border border-white/15 text-[11px] font-bold">
                                                <Waves className="w-3.5 h-3.5 text-[#F1FF39]" />
                                                <span>{dest.waterType[lang]}</span>
                                            </span>
                                        </div>

                                        <div className="absolute bottom-3.5 start-3.5 end-3.5 flex items-center justify-between gap-2 text-white text-xs font-bold">
                                            <span className="inline-flex items-center gap-1.5 drop-shadow-sm">
                                                <MapPin className="w-3.5 h-3.5 text-[#F1FF39] shrink-0" />
                                                <span>{hubName}</span>
                                            </span>

                                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#005A9C]/90 backdrop-blur-md text-[11px] font-extrabold border border-white/15">
                                                <Sparkles className="w-3 h-3 text-[#F1FF39]" />
                                                <span>
                                                    {dest.experienceCount} {isAr ? 'رحلات' : 'Trips'}
                                                </span>
                                            </span>
                                        </div>
                                    </div>

                                    {/* Harmonious Card Body */}
                                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                                        <div>
                                            <p className="text-xs font-extrabold text-[#005A9C] dark:text-[#F1FF39] line-clamp-1 mb-1">
                                                {dest.title?.[lang] || dest.title?.en}
                                            </p>

                                            <h3 className="font-black text-[var(--text-primary)] text-xl group-hover:text-[#005A9C] dark:group-hover:text-[#F1FF39] transition-colors line-clamp-1 mb-2.5">
                                                {dest.name[lang]}
                                            </h3>

                                            <p className="text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed min-h-[3.9rem]">
                                                {dest.description[lang]}
                                            </p>
                                        </div>

                                        <div className="space-y-4">
                                            {/* Landmarks & Available Vessel Types */}
                                            <div className="p-3.5 bg-[var(--bg-elevated)] rounded-2xl border border-[var(--border-subtle)] space-y-2.5">
                                                <div>
                                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] block mb-0.5">
                                                        {isAr ? 'أبرز المعالم والأنشطة' : 'Highlights & Landmarks'}
                                                    </span>
                                                    <span className="text-xs font-bold text-[var(--text-primary)] line-clamp-2 leading-relaxed">
                                                        {dest.popularFor[lang]}
                                                    </span>
                                                </div>

                                                {meta.typeChips.length > 0 && (
                                                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                                                        {meta.typeChips.map((chip) => (
                                                            <span
                                                                key={chip}
                                                                className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[var(--bg-surface)] text-[#005A9C] dark:text-[#A6CDE8] border border-[var(--border-default)]"
                                                            >
                                                                {chip}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Equal-Height Footer */}
                                            <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                                                <div className="min-w-0">
                                                    <span className="text-[10px] text-[var(--text-muted)] block font-bold uppercase">
                                                        {isAr ? 'تبدأ الرحلات من' : 'Trips from'}
                                                    </span>

                                                    {meta.minExp ? (
                                                        <div className="text-[#005A9C] dark:text-[#F1FF39] font-black text-base sm:text-lg whitespace-nowrap">
                                                            {meta.minExp.price.toLocaleString()} {t('common.currency')}
                                                            <span className="text-[10px] font-semibold text-[var(--text-secondary)] ms-1">
                                                                / {getShortUnitLabel(meta.minExp.priceUnit, lang)}
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <div className="text-[#005A9C] dark:text-[#F1FF39] font-black text-base">
                                                            {dest.experienceCount} {isAr ? 'تجارب' : 'trips'}
                                                        </div>
                                                    )}
                                                </div>

                                                <Link
                                                    to={`/experiences?destination=${dest.id}`}
                                                    className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#005A9C] hover:bg-[#004273] text-white dark:bg-[#F1FF39] dark:hover:bg-white dark:text-[#0B192C] text-xs font-black transition-all hover:scale-[1.03] active:scale-95 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E8BFF]"
                                                >
                                                    <span>{t('destinations.discoverDest')}</span>
                                                    <ArrowIcon className="w-3.5 h-3.5" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* 4. TRIPS & PLATFORM CAPABILITIES */}
                <section className="mb-16 sm:mb-20">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                        <div className="max-w-2xl">
                            <p className="text-xs font-extrabold tracking-widest text-[#005A9C] dark:text-[#F1FF39] uppercase mb-1.5">
                                {isAr ? 'الرحلات والإمكانيات' : 'TRIPS & CAPABILITIES'}
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
                                {isAr ? 'ماذا توفر لك وجهات دَفّة من تجارب ومراكب؟' : 'Every Boat Style & Water Experience Available'}
                            </h2>
                            <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                                {isAr
                                    ? 'سواء كنت تبحث عن مركب خاص للعائلة، رحلة فلوكة هادئة، إقامة نيلية على دهبية، أو احتفال خاص ومغامرات تجديف — كل فئة مصممة لتناسب احتياجك.'
                                    : 'Whether you want a private family motor boat, sunset felucca, multi-day dahabyia, celebration boat, or guided kayaking — filter directly by trip type.'}
                            </p>
                        </div>

                        <LuxuryButton to="/experiences" variant="glass" size="sm" className="self-start md:self-end">
                            {isAr ? 'عرض جميع الفئات' : 'Explore All Categories'}
                        </LuxuryButton>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {servicesData.map((service) => {
                            const Icon = SERVICE_ICONS[service.id] || Anchor;
                            return (
                                <Link
                                    key={service.id}
                                    to={`/experiences?category=${service.slug}`}
                                    className="group bg-[var(--bg-surface)] rounded-3xl p-5 sm:p-6 border border-[var(--border-default)] hover:border-[#005A9C] dark:hover:border-[#F1FF39]/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-4"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-3 mb-4">
                                            <div className="w-11 h-11 rounded-2xl bg-[#005A9C]/10 dark:bg-[#F1FF39]/15 text-[#005A9C] dark:text-[#F1FF39] flex items-center justify-center group-hover:scale-105 transition-transform">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                                                {service.tag?.[lang] || service.tag?.en}
                                            </span>
                                        </div>

                                        <h3 className="text-lg font-black text-[var(--text-primary)] mb-1.5 group-hover:text-[#005A9C] dark:group-hover:text-[#F1FF39] transition-colors">
                                            {service.name[lang]}
                                        </h3>

                                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                                            {service.shortDesc[lang]}
                                        </p>
                                    </div>

                                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-bold">
                                        <span className="text-[#005A9C] dark:text-[#F1FF39] font-black">
                                            {isAr ? `تبدأ من ${service.startingPrice.toLocaleString()} ج.م` : `From ${service.startingPrice.toLocaleString()} EGP`}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                                            <span>{isAr ? 'استعراض' : 'View'}</span>
                                            <ArrowIcon className="w-3.5 h-3.5" />
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* 5. WHAT DAFFA OFFERS & HOW USERS BENEFIT */}
                <section className="mb-14 sm:mb-16 bg-[var(--bg-section)] rounded-[32px] border border-[var(--border-default)] p-6 sm:p-10">
                    <div className="max-w-2xl mb-8">
                        <p className="text-xs font-extrabold tracking-widest text-[#005A9C] dark:text-[#F1FF39] uppercase mb-1.5">
                            {isAr ? 'كيف تستفيد من موقع دَفّة؟' : 'PLATFORM OVERVIEW & USER BENEFITS'}
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
                            {isAr ? 'محتوى المنصة وكيف تخطّط رحلتك بسهولة' : 'Everything You Can Explore & Plan on DAFFA'}
                        </h2>
                        <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
                            {isAr
                                ? 'يجمع موقع دَفّة بين استكشاف الوجهات النيلية ومقارنة المراكب وتخصيص الحجز بخطوات واضحة تمنحك تجربة موثوقة من التصفح حتى الإبحار.'
                                : 'DAFFA connects destination discovery, live boat comparison, transparent pricing, and custom trip booking in one smooth workflow.'}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {PLATFORM_BENEFITS.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.id}
                                    className="bg-[var(--bg-surface)] rounded-2xl p-5 sm:p-6 border border-[var(--border-default)] flex items-start gap-4"
                                >
                                    <div className="w-11 h-11 rounded-2xl shrink-0 bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C] flex items-center justify-center font-black shadow-sm">
                                        <Icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[11px] font-mono font-black text-[#005A9C] dark:text-[#F1FF39]">
                                                0{idx + 1}
                                            </span>
                                            <h3 className="text-base sm:text-lg font-black text-[var(--text-primary)]">
                                                {item.title[lang]}
                                            </h3>
                                        </div>
                                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                                            {item.desc[lang]}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* 6. CLOSING CTA BANNER */}
                <section className="relative overflow-hidden rounded-[32px] bg-[#07182C] text-white p-8 sm:p-12 border border-white/10 shadow-2xl">
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="max-w-2xl">
                            <span className="text-xs font-extrabold uppercase tracking-widest text-[#F1FF39] block mb-2">
                                {isAr ? 'جاهز للإبحار؟' : 'READY TO SAIL?'}
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-black mb-2.5 leading-tight">
                                {isAr
                                    ? 'اختر وجهتك في الأقصر أو أسوان وابدأ حجز رحلتك الآن'
                                    : 'Pick Your Luxor or Aswan Destination & Plan Your Voyage'}
                            </h2>
                            <p className="text-sm text-slate-300 leading-relaxed">
                                {isAr
                                    ? 'قارن الأسعار والسعات والإضافات المتاحة لكل مركب، أو أرسل طلب رحلة مخصص وسيتواصل معك فريق دَفّة فوراً.'
                                    : 'Compare real boats, capacities, and add-ons or send a tailored booking request for fast confirmation from our team.'}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <LuxuryButton to="/experiences" variant="volt" size="md">
                                {isAr ? 'استعرض المراكب المتاحة' : 'Browse Boats'}
                            </LuxuryButton>
                            <LuxuryButton to="/contact" variant="white" size="md">
                                {isAr ? 'تواصل معنا' : 'Contact Team'}
                            </LuxuryButton>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

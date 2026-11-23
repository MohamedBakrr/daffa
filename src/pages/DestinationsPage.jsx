import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/ui/SectionHeading';
import { destinationsData } from '../data/mock/destinations';
import { MapPin, ArrowRight, ArrowLeft, Waves } from 'lucide-react';

export const DestinationsPage = () => {
    const { t, lang, dir } = useLanguage();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-on-dark)]">

            {/* Hero Banner */}
            <div className="bg-[#07182c] text-white py-14 mb-12 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <span className="text-xs uppercase font-bold text-brand-orange tracking-widest block mb-2">
                            {lang === 'ar' ? 'سحر المياه المصرية' : 'Egypt\'s Majestic Waters'}
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
                            {t('destinations.title')}
                        </h1>
                        <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                            {t('destinations.description')}
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinationsData.map((dest) => (
                        <div
                            key={dest.id}
                            className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200/80 flex flex-col group"
                        >
                            {/* Image */}
                            <div className="relative h-64 overflow-hidden bg-slate-900">
                                <img
                                    src={dest.image}
                                    alt={dest.name[lang]}
                                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#07182c]/80 via-transparent to-black/20" />

                                <div className="absolute top-4 start-4">
                                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#093b77] text-xs font-bold shadow-xs">
                                        {dest.experienceCount} {lang === 'ar' ? 'تجارب ومراكب' : 'Experiences'}
                                    </span>
                                </div>

                                <div className="absolute bottom-4 start-4 end-4 text-white">
                                    <span className="text-xs text-brand-orange font-bold uppercase tracking-wider block mb-0.5">
                                        {dest.waterType[lang]}
                                    </span>
                                    <h3 className="text-2xl font-black text-white">
                                        {dest.name[lang]}
                                    </h3>
                                </div>
                            </div>

                            {/* Body */}
                            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                                <div className="space-y-3">
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {dest.description[lang]}
                                    </p>

                                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600">
                                        <span className="font-bold text-slate-800 block mb-0.5">
                                            {lang === 'ar' ? 'تشتهر بـ:' : 'Famous For:'}
                                        </span>
                                        {dest.popularFor[lang]}
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-slate-100">
                                    <Link
                                        to={`/experiences?destination=${dest.id}`}
                                        className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#093b77] hover:bg-[#072d5b] text-white font-bold text-xs shadow-xs transition-colors"
                                    >
                                        <span>{t('destinations.discoverDest')} {dest.name[lang]}</span>
                                        <ArrowIcon className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

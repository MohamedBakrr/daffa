import React, { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { teamData } from '../data/mock/team';
import {
    ShieldCheck,
    Compass,
    Eye,
    HeartHandshake,
    Anchor,
    Sparkles,
    Award
} from 'lucide-react';

export const AboutPage = () => {
    const { t, lang } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-on-dark)]">

            {/* Editorial Story Header */}
            <div className="bg-[#07182c] text-white py-16 md:py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <span className="text-xs uppercase font-bold text-brand-orange tracking-widest block mb-3">
                            {t('about.eyebrow')}
                        </span>
                        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight mb-6">
                            {t('about.title')}
                        </h1>
                        <p className="text-slate-300 text-base sm:text-xl leading-relaxed">
                            {t('about.storyP1')}
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">

                {/* Core Pillars Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200/80 space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#093b77] flex items-center justify-center">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">{t('about.value1Title')}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{t('about.value1Desc')}</p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200/80 space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-orange-50 text-brand-orange flex items-center justify-center">
                            <Eye className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">{t('about.value2Title')}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{t('about.value2Desc')}</p>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-200/80 space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <HeartHandshake className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">{t('about.value3Title')}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{t('about.value3Desc')}</p>
                    </div>
                </div>

                {/* Narrative Section with Photo */}
                <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-md mb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-7 space-y-5">
                            <span className="text-xs uppercase font-bold text-[#093b77] tracking-wider block">
                                {t('about.philosophyTitle')}
                            </span>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-snug">
                                {lang === 'ar' ? 'رحلتك تبدأ بالاستكشاف، وتنتهي بذكريات تدوم' : 'Your Voyage Begins with Discovery, Ends with Lasting Memories'}
                            </h2>
                            <p className="text-base text-slate-600 leading-relaxed">
                                {t('about.philosophyDesc')}
                            </p>
                            <p className="text-base text-slate-600 leading-relaxed">
                                {t('about.storyP2')}
                            </p>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
                                    alt="Nile Felucca Exploration"
                                    className="w-full h-80 object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Core Team Showcase */}
                <div className="mb-16">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs uppercase font-bold text-brand-orange tracking-widest block mb-2">
                            {lang === 'ar' ? 'وراء كل رحلة ناجحة' : 'Behind Every Journey'}
                        </span>
                        <h2 className="text-3xl font-black text-slate-900">
                            {lang === 'ar' ? 'فريق عمل دَفّة' : 'The DAFFA Core Team'}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {teamData.map((member) => (
                            <div
                                key={member.id}
                                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-lg transition-all p-5 text-center group"
                            >
                                <div className="w-24 h-24 rounded-2xl overflow-hidden mx-auto mb-4 border-2 border-slate-100 shadow-xs">
                                    <img
                                        src={member.image}
                                        alt={member.name[lang]}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <h4 className="font-extrabold text-slate-900 text-lg mb-1">{member.name[lang]}</h4>
                                <div className="text-xs font-bold text-brand-orange mb-3">{member.role[lang]}</div>
                                <p className="text-xs text-slate-500 leading-relaxed">{member.bio[lang]}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

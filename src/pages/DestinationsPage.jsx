import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { destinationsData } from '../data/mock/destinations';
import { ArrowRight, ArrowLeft, Waves, Sparkles } from 'lucide-react';

/* Bento rhythm on large screens: wide / narrow, narrow / wide, then thirds */
const LG_SPANS = [
    'lg:col-span-7',
    'lg:col-span-5',
    'lg:col-span-5',
    'lg:col-span-7',
    'lg:col-span-4',
    'lg:col-span-4',
    'lg:col-span-4'
];

const styles = `
@keyframes daffa-drift-a { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes daffa-drift-b { from { transform: translateX(-50%); } to { transform: translateX(0); } }
@keyframes daffa-glow { 0%,100% { opacity:.85; transform: translateY(0) scale(1);} 50% { opacity:1; transform: translateY(-6px) scale(1.04);} }
@keyframes daffa-rise { from { opacity:0; transform: translateY(28px);} to { opacity:1; transform: translateY(0);} }
.daffa-wave-a { animation: daffa-drift-a 28s linear infinite; }
.daffa-wave-b { animation: daffa-drift-b 38s linear infinite; }
.daffa-sun    { animation: daffa-glow 7s ease-in-out infinite; }
.daffa-rise   { animation: daffa-rise .9s cubic-bezier(.2,.7,.2,1) both; }
@media (prefers-reduced-motion: reduce) {
  .daffa-wave-a, .daffa-wave-b, .daffa-sun, .daffa-rise { animation: none; }
}
`;

const WavePath = () => (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-1/2 h-full shrink-0" aria-hidden="true">
        <path d="M0 60 C 120 100, 240 100, 360 60 S 600 20, 720 60 S 960 100, 1080 60 S 1320 20, 1440 60 V120 H0 Z" />
    </svg>
);

export const DestinationsPage = () => {
    const { t, lang, dir } = useLanguage();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
    const heroImages = destinationsData.slice(0, 3);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-on-dark)]">
            <style>{styles}</style>

            {/* ============================ HERO ============================ */}
            <section className="relative overflow-hidden bg-[#06162a] text-white pt-32 pb-40 lg:pb-48">
                {/* sky + sun */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            'linear-gradient(180deg,#06162a 0%,#0a2c55 48%,#8a4a2a 86%,#e9822f 100%)'
                    }}
                />
                <div
                    className="daffa-sun absolute -bottom-24 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 w-[620px] h-[620px] rounded-full"
                    style={{
                        background:
                            'radial-gradient(circle, var(--color-accent) 0%, rgba(241, 255, 57, 0.45) 38%, rgba(241, 255, 57, 0) 68%)'
                    }}
                />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
                    {/* Copy */}
                    <div className="lg:col-span-6 daffa-rise">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200/95 mb-5">
                            <Waves className="w-4 h-4" />
                            {lang === 'ar' ? 'سحر المياه المصرية' : "Egypt's Majestic Waters"}
                        </span>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight mb-6">
                            {t('destinations.title')}
                        </h1>
                        <p className="text-slate-200/90 text-base md:text-lg leading-relaxed max-w-xl">
                            {t('destinations.description')}
                        </p>

                        {/* quick jump chips */}
                        <div className="flex flex-wrap gap-2.5 mt-8">
                            {destinationsData.map(d => (
                                <a
                                    key={d.id}
                                    href={`#dest-${d.id}`}
                                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    {d.name[lang]}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Arches */}
                    <div className="hidden lg:flex lg:col-span-6 justify-end items-end gap-4 h-[420px]" aria-hidden="true">
                        {heroImages.map((d, i) => (
                            <div
                                key={d.id}
                                className="daffa-rise relative w-44 xl:w-52 rounded-t-full overflow-hidden border border-white/25 shadow-2xl shadow-black/40"
                                style={{
                                    height: ['78%', '100%', '64%'][i],
                                    animationDelay: `${0.15 + i * 0.12}s`
                                }}
                            >
                                <img src={d.image} alt="" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#06162a]/60 to-transparent" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Waves blending into the page */}
                <div className="absolute bottom-0 inset-x-0 h-24 lg:h-32 overflow-hidden pointer-events-none" aria-hidden="true">
                    <div className="daffa-wave-a absolute bottom-0 start-0 w-[200%] h-full flex opacity-40" style={{ fill: '#ffffff' }}>
                        <WavePath />
                        <WavePath />
                    </div>
                    <div className="daffa-wave-b absolute bottom-0 start-0 w-[200%] h-[78%] flex" style={{ fill: 'var(--bg-page)' }}>
                        <WavePath />
                        <WavePath />
                    </div>
                </div>
            </section>

            {/* ========================== DESTINATIONS ========================== */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
                    {destinationsData.map((dest, i) => (
                        <Link
                            key={dest.id}
                            id={`dest-${dest.id}`}
                            to={`/experiences?destination=${dest.id}`}
                            className={`${LG_SPANS[i % LG_SPANS.length]} group relative isolate overflow-hidden rounded-[2rem] h-[440px] lg:h-[500px] bg-slate-900 shadow-lg hover:shadow-2xl transition-shadow duration-500 scroll-mt-28 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#093b77]`}
                        >
                            {/* Image */}
                            <img
                                src={dest.image}
                                alt={dest.name[lang]}
                                loading="lazy"
                                className="absolute inset-0 -z-10 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110 motion-reduce:transition-none"
                            />
                            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06162a] via-[#06162a]/35 to-transparent" />

                            {/* Count badge */}
                            <div className="absolute top-5 start-5 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#093b77] text-xs font-bold shadow">
                                <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                                {dest.experienceCount} {lang === 'ar' ? 'تجارب ومراكب' : 'Experiences'}
                            </div>

                            {/* Round action button */}
                            <div className="absolute top-5 end-5 w-11 h-11 rounded-full bg-white/15 border border-white/30 backdrop-blur-md text-white flex items-center justify-center transition-all duration-300 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:scale-110">
                                <ArrowIcon className="w-5 h-5 -rotate-45 rtl:rotate-45" />
                            </div>

                            {/* Content */}
                            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 text-white">
                                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 mb-2">
                                    <Waves className="w-4 h-4" />
                                    {dest.waterType[lang]}
                                </div>
                                <h3 className="text-3xl sm:text-4xl font-black leading-tight mb-3">
                                    {dest.name[lang]}
                                </h3>

                                {/* Reveals on hover (always visible on touch / small screens) */}
                                <div className="grid transition-[grid-template-rows] duration-500 ease-out grid-rows-[1fr] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-visible:grid-rows-[1fr]">
                                    <div className="overflow-hidden">
                                        <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed mb-4 max-w-xl">
                                            {dest.description[lang]}
                                        </p>
                                        <div className="inline-flex flex-col gap-0.5 px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-xs mb-5">
                                            <span className="font-bold text-amber-200">
                                                {lang === 'ar' ? 'تشتهر بـ' : 'Famous for'}
                                            </span>
                                            <span className="text-slate-100">{dest.popularFor[lang]}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-sm font-bold">
                                    <span className="border-b-2 border-brand-orange pb-0.5">
                                        {t('destinations.discoverDest')} {dest.name[lang]}
                                    </span>
                                    <ArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};
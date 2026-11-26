import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { ArrowRight, ArrowLeft, Anchor } from 'lucide-react';
import { LuxuryButton } from '../../components/ui/LuxuryButton';
import { MEDIA } from '../../config/media';
import patternBlue157 from '../../assets/pattern/Blue/Asset 157@3x.png';

export const HomeCTA = () => {
    const { lang, dir } = useLanguage();
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    return (
        <section
            id="cta"
            className="relative min-h-[100svh] py-28 sm:py-36 flex flex-col justify-center items-center text-center overflow-hidden text-white"
            style={{ background: 'linear-gradient(180deg, #002855 0%, #001F45 60%, #001229 100%)' }}
        >
            {/* Abyss pattern overlay */}
            <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-[0.06]"
                style={{ backgroundImage: `url(${patternBlue157})`, backgroundSize: '600px', backgroundRepeat: 'repeat' }} />

            {/* 1. Full-Bleed Cinematic Photography */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
                <img
                    src={MEDIA.cta.background}
                    alt="DAFFA Marine Escapes"
                    className="w-full h-full object-cover object-center scale-105 transition-transform duration-[20s] hover:scale-110"
                />
                {/* <div className="absolute inset-0 bg-[#001F45]/0" /> */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#001229] via-transparent to-[#002855]/80" />
            </div>

            {/* 2. Content Lockup: Exactly Two Lines of Impactful Copy + One Luxury CTA */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 flex flex-col items-center">
                {/* Eyebrow */}
                <div className="flex items-center gap-2 mb-6">
                    <Anchor className="w-5 h-5 text-[#F1FF39]" />
                    <span className="text-xs sm:text-sm font-black tracking-widest text-[#F1FF39] uppercase">
                        {lang === 'ar' ? '«لو في المية يبقى في دفة»' : "IF IT'S ON THE WATER, IT'S ON DAFFA"}
                    </span>
                </div>

                {/* Two Lines of Monumental Typography */}
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.15] mb-6">
                    {lang === 'ar' ? (
                        <>
                            رحلتك القادمة على الماء تبدأ هنا.
                            <br />
                            <span className="text-[#A6CDE8]">مهما كانت وجهتك، لدينا المركب لقصتك.</span>
                        </>
                    ) : (
                        <>
                            Your Next Water Journey Begins Here.
                            <br />
                            <span className="text-[#A6CDE8]">Whatever your voyage, we have the boat for your story.</span>
                        </>
                    )}
                </h2>

                {/* Single Primary CTA Button */}
                <div className="mt-8">
                    <LuxuryButton
                        to="/booking"
                        variant="volt"
                        size="lg"
                        className="shadow-[0_20px_50px_rgba(241,255,57,0.3)] !px-10 !py-4 sm:!py-5 text-base sm:text-lg"
                    >
                        {lang === 'ar' ? 'احجز رحلتك الآن' : 'Book Your Trip Now'}
                    </LuxuryButton>
                </div>
            </div>
        </section>
    );
};

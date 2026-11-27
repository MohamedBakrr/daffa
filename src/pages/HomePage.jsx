import React, { useEffect } from 'react';
import { HeroSection } from '../features/home/HeroSection';
import { ServicesOverview } from '../features/home/ServicesOverview';
import { AboutPreview } from '../features/home/AboutPreview';
import { FleetSection } from '../features/home/FleetSection';
import { WhyChooseDaffa } from '../features/home/WhyChooseDaffa';
import { WaterActivities } from '../features/home/WaterActivities';
import { TopDestinations } from '../features/home/TopDestinations';
import { FAQSection } from '../features/home/FAQSection';
import { HomeCTA } from '../features/home/HomeCTA';
import { useLanguage } from '../i18n/LanguageContext';

export const HomePage = () => {
    const { lang } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [lang]);

    return (
        <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-300">
            {/* 1. Hero / Promotional Experience with rotating circular badge & dual velocity tickers */}
            <HeroSection />

            {/* 2. Our Services (Throwing Playing Card Arc Animation) */}
            <ServicesOverview />

            {/* 3. About DAFFA (Interactive Accordion Slider) */}
            <AboutPreview />

            {/* 4. Fleet of Luxury Boats (Half-in-image Modern Card Slider) */}
            <FleetSection />

            {/* 5. Why Choose DAFFA (Interactive Image-Fill Panels + Large Organized Stats) */}
            <WhyChooseDaffa />

            {/* 6. Water Activities (Interactive Accordion Slider) */}
            <WaterActivities />

            {/* 7. Top Destinations (Semicircular Arc Deck with Strong Navigation Animation) */}
            <TopDestinations />

            {/* 8. FAQs (Minimal Editorial Accordion) */}
            <FAQSection />

            {/* 9. Final CTA (Cinematic Full-Bleed Imagery with Direct Booking) */}
            <HomeCTA />
        </div>
    );
};

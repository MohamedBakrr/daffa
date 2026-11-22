import React, { useEffect } from 'react';
import { HeroSection } from '../features/home/HeroSection';
import { ServicesOverview } from '../features/home/ServicesOverview';
import { AboutPreview } from '../features/home/AboutPreview';
import { FleetSection } from '../features/home/FleetSection';
import { WhyChooseDaffa } from '../features/home/WhyChooseDaffa';
import { StatisticsSection } from '../features/home/StatisticsSection';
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
        <div className="min-h-screen">
            {/* 1. Hero / Promotional Experience */}
            <HeroSection />

            {/* 2. Our Services (Interactive Accordion Slider) */}
            <ServicesOverview />

            {/* 3. About DAFFA (Experimental Editorial Card Composition) */}
            <AboutPreview />

            {/* 4. Fleet of Luxury Boats */}
            <FleetSection />

            {/* 5. Why Choose DAFFA */}
            <WhyChooseDaffa />

            {/* 6. Statistics / Our Impact */}
            <StatisticsSection />

            {/* 7. Water Activities (Interactive Expanding Cards) */}
            <WaterActivities />

            {/* 8. Top Destinations (Interactive Expanding Cards) */}
            <TopDestinations />

            {/* 9. FAQs (Minimal Editorial Accordion) */}
            <FAQSection />

            {/* 10. Booking / Exploration Final CTA */}
            <HomeCTA />
        </div>
    );
};
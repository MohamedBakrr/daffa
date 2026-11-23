import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '../../i18n/LanguageContext';
import { destinationsData } from '../../data/mock/destinations';
import { servicesData } from '../../data/mock/services';
import { Search, MapPin, Compass } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [selectedDest, setSelectedDest] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const wordmarkRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const context = gsap.context(() => {
      gsap.from('.hero-letter', {
        yPercent: 70,
        opacity: 0,
        stagger: 0.08,
        duration: 1.1,
        ease: 'power4.out'
      });
      gsap.from(frameRef.current, {
        clipPath: 'inset(30% 30% 30% 30% round 40px)',
        duration: 1.4,
        ease: 'power4.out',
        delay: 0.2
      });
    }, wordmarkRef);

    return () => context.revert();
  }, []);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (selectedDest) params.append('destination', selectedDest);
    if (selectedCat) params.append('category', selectedCat);
    navigate(`/experiences?${params.toString()}`);
  };

  return (
    <section id="hero" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#005A9C]">
      <h1
        ref={wordmarkRef}
        dir="ltr"
        className="absolute inset-x-0 top-[84px] flex flex-row justify-center text-center text-[#2E8BFF] text-[24vw] md:text-[23vw] leading-[.8] font-bold select-none"
      >
        {'DAFFA'.split('').map((letter, index) => (
          <span className="hero-letter" key={index}>{letter}</span>
        ))}
      </h1>

      <div
        ref={frameRef}
        className="absolute left-[5vw] right-[5vw] md:left-[8vw] md:right-[8vw] top-[30svh] bottom-[4svh] rounded-[28px] overflow-hidden bg-[#0A192F]"
      >
        <img
          src="/images/boat-listing.png"
          alt={lang === 'ar' ? 'يخت فاخر في مصر' : 'Luxury boat in Egypt'}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F]/90 via-[#0A192F]/25 to-transparent" />

        <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 text-center w-[78vw] md:w-[62vw]">
          <p className="text-[#F1FF39] font-semibold mb-2">
            {lang === 'ar' ? 'رحلات مصر المائية' : 'Egypt, one boat away'}
          </p>
          <h2 className="text-4xl md:text-7xl font-bold leading-[.95]">
            {lang === 'ar' ? 'مراكب تستحق الرحلة' : 'Boats that deserve the journey'}
          </h2>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="absolute bottom-4 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[600px] grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2 p-2 rounded-2xl bg-[#0A192F]/85 backdrop-blur-md"
        >
          <label className="relative px-3 py-2 rounded-xl bg-white/10">
            <span className="flex items-center gap-1.5 text-[10px] text-white/70 mb-0.5">
              <MapPin className="w-3 h-3 text-[#F1FF39]" />
              {lang === 'ar' ? 'الوجهة' : 'Destination'}
            </span>
            <select
              value={selectedDest}
              onChange={(event) => setSelectedDest(event.target.value)}
              className="w-full bg-transparent text-sm font-semibold outline-none cursor-pointer [&>option]:text-[#0A192F]"
            >
              <option value="">{lang === 'ar' ? 'كل الوجهات' : 'All destinations'}</option>
              {destinationsData.map((destination) => (
                <option key={destination.id} value={destination.id}>{destination.name[lang]}</option>
              ))}
            </select>
          </label>

          <label className="relative px-3 py-2 rounded-xl bg-white/10">
            <span className="flex items-center gap-1.5 text-[10px] text-white/70 mb-0.5">
              <Compass className="w-3 h-3 text-[#F1FF39]" />
              {lang === 'ar' ? 'نوع الرحلة' : 'Experience'}
            </span>
            <select
              value={selectedCat}
              onChange={(event) => setSelectedCat(event.target.value)}
              className="w-full bg-transparent text-sm font-semibold outline-none cursor-pointer [&>option]:text-[#0A192F]"
            >
              <option value="">{lang === 'ar' ? 'كل التجارب' : 'All experiences'}</option>
              {servicesData.map((service) => (
                <option key={service.id} value={service.id}>{service.name[lang]}</option>
              ))}
            </select>
          </label>

          <button type="submit" className="h-full min-h-12 px-5 rounded-xl bg-[#F1FF39] text-[#0A192F] font-extrabold flex items-center justify-center gap-2">
            <Search className="w-4 h-4" />
            <span>{lang === 'ar' ? 'بحث' : 'Search'}</span>
          </button>
        </form>
      </div>
    </section>
  );
};

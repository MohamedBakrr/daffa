import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { faqsData } from '../data/mock/faqs';
import { Plus, Minus, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

const LIME = '#F1FF39';

export const FAQPage = () => {
    const { lang } = useLanguage();
    const isArabic = lang === 'ar';
    const [openId, setOpenId] = useState(faqsData[0]?.id ?? null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const toggle = id => setOpenId(prev => (prev === id ? null : id));

    return (
        <div className="pt-32 pb-24 min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

                {/* ================= Left: intro card ================= */}
                <aside className="lg:col-span-5 lg:sticky lg:top-28">
                    <div
                        className="relative overflow-hidden rounded-[28px] min-h-[420px] lg:min-h-[586px] p-8 sm:p-10 text-white shadow-[0_24px_60px_rgba(7,24,44,0.25)]"
                        style={{ background: 'linear-gradient(170deg, #12407f 0%, #0b2b57 48%, #06162a 100%)' }}
                    >
                        <span
                            className={`block text-xs font-bold mb-8 ${isArabic ? '' : 'uppercase tracking-wide'}`}
                            style={{ color: LIME }}
                        >
                            {isArabic ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
                        </span>

                        <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.15] tracking-tight mb-8">
                            {isArabic ? 'إجابات على' : 'Answers to'}
                            <br />
                            <span style={{ color: LIME }}>{isArabic ? 'أسئلتك' : 'your questions'}</span>
                        </h1>

                        <p className="text-slate-200/90 text-base sm:text-[17px] leading-relaxed max-w-xs">
                            {isArabic
                                ? 'كل ما تحتاج معرفته عن الحجز الآمن للمراكب وخطوات رحلتك البحرية مع دَفّة.'
                                : 'Everything you need to know about safe boat bookings and the process for your marine trip with DAFFA.'}
                        </p>

                        {/* Faded watermark, clipped by the card edge */}
                        <span
                            aria-hidden="true"
                            dir="ltr"
                            className="pointer-events-none select-none absolute -bottom-6 -start-3 text-[150px] sm:text-[190px] leading-none font-black tracking-tight text-[#2a63b3]/45"
                        >
                            FAQ
                        </span>
                    </div>
                </aside>

                {/* ================= Right: accordion ================= */}
                <div className="lg:col-span-7 space-y-3.5">
                    {faqsData.map(faq => {
                        const isOpen = openId === faq.id;
                        const panelId = `faq-panel-${faq.id}`;

                        return (
                            <div
                                key={faq.id}
                                className={`rounded-2xl bg-[var(--bg-surface)] border transition-all duration-300 ${
                                    isOpen
                                        ? 'border-[#005A9C] dark:border-[#F1FF39] shadow-[var(--shadow-card)]'
                                        : 'border-[var(--border-default)] hover:border-[#005A9C]/40 dark:hover:border-white/25'
                                }`}
                            >
                                <button
                                    type="button"
                                    onClick={() => toggle(faq.id)}
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    className="w-full px-6 py-5 text-start flex items-center justify-between gap-4 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E8BFF]"
                                >
                                    <h3 className="font-bold text-[15px] sm:text-base text-[var(--text-primary)]">
                                        {faq.question[lang]}
                                    </h3>

                                    <span
                                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300 ${
                                            isOpen
                                                ? 'bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C]'
                                                : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-default)]'
                                        }`}
                                    >
                                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                    </span>
                                </button>

                                {/* Smooth height animation */}
                                <div
                                    id={panelId}
                                    role="region"
                                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <div className="mx-6 border-t border-dashed border-[var(--border-subtle)]" />
                                        <p className="px-6 pt-4 pb-6 text-sm text-[var(--text-secondary)] leading-7">
                                            {faq.answer[lang]}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {/* Support callout */}
                    <div className="mt-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-default)] shadow-[var(--shadow-card)] p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-start">
                        <div>
                            <h4 className="text-lg font-bold text-[var(--text-primary)] mb-1">
                                {isArabic ? 'هل لديك سؤال آخر؟' : 'Still have a question?'}
                            </h4>
                            <p className="text-sm text-[var(--text-secondary)] max-w-sm">
                                {isArabic
                                    ? 'تحدث مباشرة مع أحد منسقي الرحلات وسنساعدك على مدار الساعة.'
                                    : 'Chat directly with one of our trip specialists. We are here around the clock.'}
                            </p>
                        </div>
                        <Button
                            href="https://wa.me/201023456789"
                            variant="blue"
                            size="md"
                            icon={MessageCircle}
                            className="shrink-0"
                        >
                            {isArabic ? 'واتساب' : 'WhatsApp Support'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
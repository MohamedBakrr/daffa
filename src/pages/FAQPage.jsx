import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { faqsData } from '../data/mock/faqs';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const FAQPage = () => {
    const { lang } = useLanguage();
    const [openId, setOpenId] = useState(faqsData[0].id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const toggleAccordion = (id) => {
        setOpenId(prev => (prev === id ? null : id));
    };

    return (
        <div className="pt-24 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-on-dark)]">

            {/* Banner */}
            <div className="bg-[#07182c] text-white py-14 mb-12 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="text-xs uppercase font-bold text-brand-orange tracking-widest block mb-2">
                        {lang === 'ar' ? 'إجابات واضحة وشفافة' : 'Clear & Transparent Answers'}
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4">
                        {lang === 'ar' ? 'الأسئلة الشائعة حول دَفّة' : 'Frequently Asked Questions'}
                    </h1>
                    <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
                        {lang === 'ar'
                            ? 'كل ما تود معرفته عن خطوات الحجز، تأكيد المواعيد، الأمان، وطرق السداد في منصة دَفّة.'
                            : 'Everything you need to know about booking steps, availability confirmation, safety, and payment.'}
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
                {faqsData.map((faq) => {
                    const isOpen = openId === faq.id;

                    return (
                        <div
                            key={faq.id}
                            className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-all duration-200"
                        >
                            <button
                                type="button"
                                onClick={() => toggleAccordion(faq.id)}
                                className="w-full p-5 sm:p-6 text-start flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${isOpen ? 'bg-[#093b77] text-white' : 'bg-slate-100 text-slate-500'
                                        }`}>
                                        <HelpCircle className="w-4 h-4" />
                                    </div>
                                    <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                                        {faq.question[lang]}
                                    </h3>
                                </div>

                                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? 'transform rotate-180 text-[#093b77]' : ''
                                    }`} />
                            </button>

                            {isOpen && (
                                <div className="px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                                    <p className="ps-11">{faq.answer[lang]}</p>
                                </div>
                            )}
                        </div>
                    );
                })}

                {/* Support Callout */}
                <div className="mt-12 bg-white rounded-3xl p-8 border border-slate-200/80 text-center space-y-4 shadow-sm">
                    <h4 className="text-xl font-bold text-slate-900">
                        {lang === 'ar' ? 'هل لديك سؤال آخر لم تجد إجابته هنا؟' : 'Have a Question Not Listed Here?'}
                    </h4>
                    <p className="text-sm text-slate-500 max-w-md mx-auto">
                        {lang === 'ar'
                            ? 'تحدث مباشرة مع أحد منسقي الرحلات لدينا وسنكون سعداء بمساعدتك على مدار الساعة.'
                            : 'Chat directly with one of our trip specialists; we are glad to assist you around the clock.'}
                    </p>
                    <div className="pt-2 flex justify-center">
                        <Button
                            href="https://wa.me/201023456789"
                            variant="orange"
                            size="md"
                            icon={MessageCircle}
                        >
                            {lang === 'ar' ? 'محادثة واتساب سريعة' : 'Instant WhatsApp Support'}
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    );
};

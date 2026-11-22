import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

export const FAQSection = () => {
  const { t, lang } = useLanguage();

  // Preserved existing FAQ content - minimal editorial accordion
  const faqItems = [
    {
      id: '1',
      question: lang === 'ar' ? 'ما هي تجارب دَفّة البحرية؟' : 'What are DAFFA marine experiences?',
      answer: lang === 'ar'
        ? 'نقدم مجموعة متنوعة من تجارب اليخوت والنقل البحري في مصر، بما في ذلك رحلات النيل، يخوت الفخرة، والرياضات المائية.'
        : 'We offer a diverse range of yacht and maritime experiences in Egypt, including Nile cruises, luxury yachts, and water sports.'
    },
    {
      id: '2',
      question: lang === 'ar' ? 'كيف أحجز تجربة؟' : 'How do I book an experience?',
      answer: lang === 'ar'
        ? 'يمكنك حجز أي تجربة عبر تصفح الوجهات المتاحة واختيار الرحلة المفضلة لديك، ثم النقر على زر الحجز. فريقنا سيتواصل معك لتأكيد الحجز.'
        : 'You can book any experience by browsing available destinations, selecting your preferred trip, and clicking the book button. Our team will contact you to confirm the booking.'
    },
    {
      id: '3',
      question: lang === 'ar' ? 'هل التجارب مناسبة للأطفال؟' : 'Are experiences suitable for children?',
      answer: lang === 'ar'
        ? 'نعم، العديد من تجاربنا مناسبة للأطفال، ولكن نوصي بمراجعة تفاصيل كل تجربة لمعرفة الحد الأدنى لعمر المشارك والمتطلبات الأمنية.'
        : 'Yes, many of our experiences are suitable for children, but we recommend reviewing the details of each experience to see the minimum participant age and safety requirements.'
    },
  ];

  return (
    <section id="faqs" className="py-24 lg:py-32 bg-[var(--bg-page)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12] mb-6">
            {t('faqs.title')}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {t('faqs.description')}
          </p>
        </div>

        {/* FAQ Accordion Grid */}
        <div className="grid max-w-xl mx-auto space-y-3">
          {faqItems.map((item) => (
            <div key={item.id} className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
              <div
                className="px-6 py-4 cursor-pointer select-none border-b border-slate-200/60 flex items-center justify-between group"
                onClick={() => {}}
              >
                <h3 className="font-black text-lg text-slate-900">
                  {item.question}
                </h3>
                <svg
                  className="w-5 h-5 text-slate-400 transition-transform group-open:rotate-180"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M7 10l5 5 5-5M7 14l5-5 5-5M7 18l5 5 5-5M7 6l5 5 5-5" />
                </svg>
              </div>
              <div className="px-6 py-4 text-sm text-slate-600 leading-relaxed">
                {item.answer}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
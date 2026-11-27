import React, { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Plus } from 'lucide-react';

export const FAQSection = () => {
  const { lang, dir } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);

  const faqList = [
    {
      q: {
        ar: 'كيف أقوم بحجز مركب أو يخت عبر دَفّة؟',
        en: 'How do I book a boat or yacht through DAFFA?'
      },
      a: {
        ar: 'يمكنك اختيار المركب أو الوجهة والنقر على زر الحجز، أو إرسال تفاصيل رحلتك مباشرة عبر الموقع. سيتواصل معك فريقنا خلال دقائق لتأكيد المواعيد والقبطان المحلي المناسب.',
        en: 'Choose your vessel or destination and click Book Now, or share your plan directly through the site. Our team replies promptly with confirmed options and a licensed local captain.'
      }
    },
    {
      q: {
        ar: 'ما هي الممرات المائية والمحافظات التي تغطيها المنصة؟',
        en: 'Which waterways and regions do you cover?'
      },
      a: {
        ar: 'نغطي نهر النيل العريق في أسوان، الأقصر، والقاهرة، إلى جانب أجمل شواطئ وجزر ومحميات البحر الأحمر في الغردقة، شرم الشيخ، ومرسى علم.',
        en: "We cover the majestic Nile across Aswan, Luxor, and Cairo, alongside Egypt's prime Red Sea coasts in Hurghada, Sharm El Sheikh, and Marsa Alam."
      }
    },
    {
      q: {
        ar: 'ما هي أنواع المراكب المتاحة في الأسطول؟',
        en: 'What kinds of vessels are available in the fleet?'
      },
      a: {
        ar: 'يضم أسطول دَفّة الفلوكات النيلية التراثية، الدهبيات الشراعية الكلاسيكية، اليخوت الفاخرة المجهزة بالكامل، اللنشات السريعة، ومراكب الصيد والأنشطة المائية.',
        en: 'Our fleet features authentic Nile feluccas, luxury heritage dahabiyas, modern private yachts, speedboats, and fully equipped fishing and diving craft.'
      }
    },
    {
      q: {
        ar: 'هل يمكن تنظيم مناسبات واحتفالات خاصة على متن المركب؟',
        en: 'Can I arrange private events or celebrations on board?'
      },
      a: {
        ar: 'نعم بكل تأكيد. ننظم أعياد الميلاد، مناسبات الخطوبة والزواج، والاجتماعات العائلية وجلسات العمل، مع إمكانية توفير الضيافة والتزيين الصوتي والمرئي حسب الطلب.',
        en: 'Absolutely. We curate birthdays, proposals, anniversaries, corporate retreats, and family gatherings with custom catering, music, and bespoke setups.'
      }
    },
    {
      q: {
        ar: 'كيف يتم تحديد واحتساب الأسعار؟',
        en: 'How do pricing and payment work?'
      },
      a: {
        ar: 'نعتمد تسعيراً واضحاً وشفافاً بحسب نوع المركب، السعة، ومدة الرحلة بالساعة أو اليوم، دون أي رسوم خفية أو تكاليف غير معلنة قبل بدء الرحلة.',
        en: 'Pricing is transparent and based on vessel type, duration, and group size, with confirmed upfront quotes and no hidden fees.'
      }
    }
  ];

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section
      id="faqs"
      className="relative min-h-[100svh] py-24 sm:py-32 flex flex-col justify-center bg-[var(--bg-page)] text-[var(--text-primary)] overflow-hidden transition-colors duration-500"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10 w-full">
        {/* Editorial Section Header */}
        <div className="text-center sm:text-start mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-extrabold tracking-widest text-[#005A9C] dark:text-[#F1FF39] uppercase mb-2">
            {lang === 'ar' ? 'الأسئلة الشائعة' : 'FREQUENTLY ASKED QUESTIONS'}
          </p>
          <h2 className="text-4xl sm:text-6xl font-black text-[var(--text-primary)] tracking-tight">
            {lang === 'ar' ? 'إجابات على استفساراتك' : 'FAQs'}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3 font-medium max-w-xl">
            {lang === 'ar'
              ? 'كل ما تود معرفته عن حجز المراكب، الأمان، وإجراءات الرحلات البحرية عبر دَفّة'
              : 'Everything you need to know about boat rentals, captain safety, and booking policies.'}
          </p>
        </div>

        {/* Minimal Editorial Accordion (Prototype & Canva Authority Pattern) */}
        <div className="border-t border-[var(--border-default)] divide-y divide-[var(--border-subtle)]">
          {faqList.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div key={idx} className="group transition-colors">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 sm:py-7 flex items-center justify-between gap-4 text-start cursor-pointer select-none focus:outline-none"
                >
                  <div className="flex items-center gap-4 sm:gap-6 flex-1">
                    <span className="font-mono text-xs sm:text-sm font-extrabold text-[#005A9C] dark:text-[#F1FF39] shrink-0">
                      0{idx + 1}
                    </span>
                    <h3
                      className={`text-lg sm:text-2xl font-black tracking-tight transition-colors duration-300 ${
                        isOpen ? 'text-[#005A9C] dark:text-[#F1FF39]' : 'text-[var(--text-primary)] group-hover:text-[#2E8BFF]'
                      }`}
                    >
                      {item.q[lang]}
                    </h3>
                  </div>

                  <span
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-500 shrink-0 ${
                      isOpen
                        ? 'bg-[#005A9C] dark:bg-[#F1FF39] text-white dark:text-[#0B192C] rotate-45'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-default)] group-hover:border-[#2E8BFF]'
                    }`}
                  >
                    <Plus className="w-5 h-5" />
                  </span>
                </button>

                {/* Smooth Grid-Template-Rows Expand Transition */}
                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 sm:pb-8 ps-8 sm:ps-12 pe-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl font-medium">
                      {item.a[lang]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { teamData } from '../data/mock/team';
import { MEDIA } from '../config/media';
import {
    ShieldCheck,
    HeartHandshake,
    Lightbulb,
    Waves,
    Award,
    ArrowRight,
    ArrowLeft,
    Anchor
} from 'lucide-react';

const COVER_IMAGE = 'https://res.cloudinary.com/opnul5cj/image/upload/v1795732448/vcqok5b3ijcgeb8jebos.webp';
const LIME = '#F1FF39';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

/* Fade-up on scroll, no extra dependency. Respects reduced motion. */
const Reveal = ({ children, delay = 0, className = '' }) => {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (typeof IntersectionObserver === 'undefined') {
            el.dataset.visible = 'true';
            return;
        }
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    el.dataset.visible = 'true';
                    io.disconnect();
                }
            },
            { threshold: 0.15 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`opacity-0 translate-y-8 data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0 transition-all duration-700 ease-out motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none ${className}`}
        >
            {children}
        </div>
    );
};

/* Card with a soft light that follows the cursor */
const SpotlightCard = ({ children, className = '' }) => {
    const ref = useRef(null);
    const onMove = e => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    return (
        <div ref={ref} onMouseMove={onMove} className={`group relative overflow-hidden ${className}`}>
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(46,139,255,.12), transparent 60%)' }}
            />
            <div className="relative">{children}</div>
        </div>
    );
};

const LinkedInIcon = props => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
);

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export const AboutPage = () => {
    const { lang, dir } = useLanguage();
    const isArabic = lang === 'ar';
    const tr = (en, ar) => (isArabic ? ar : en);
    const eyebrow = isArabic ? '' : 'uppercase tracking-widest';
    const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    /* up to 3 photos from the media config, repeated if fewer exist */
    const pool = Object.values(MEDIA?.destinations || {}).filter(v => typeof v === 'string');
    const photo = i => pool.length ? pool[i % pool.length] : COVER_IMAGE;

    const values = [
        {
            icon: HeartHandshake,
            title: tr('Authentic Connection', 'ارتباط أصيل'),
            desc: tr(
                'We are "Born on the Nile," and our passion is sharing the true essence of Egypt\'s waterways. We value genuine experiences, local knowledge, and helping you connect with the culture and history of the Nile and the Red Sea, not just the water itself.',
                'نحن "وُلدنا على النيل"، وشغفنا أن نشارك الجوهر الحقيقي لمجاري مصر المائية. نقدّر التجارب الصادقة والمعرفة المحلية، ونساعدك على التعرف على ثقافة وتاريخ النيل والبحر الأحمر، لا على المياه فقط.'
            )
        },
        {
            icon: Lightbulb,
            title: tr('Effortless Innovation', 'ابتكار بلا عناء'),
            desc: tr(
                'Finding and booking an aquatic adventure should be simple and enjoyable. We continuously leverage technology, from AR previews to our AI concierge, to remove friction, ensure transparency, and make booking your dream boat as effortless as possible.',
                'يجب أن يكون العثور على مغامرتك المائية وحجزها بسيطًا وممتعًا. نستخدم التقنية باستمرار، من المعاينة بالواقع المعزز إلى مساعدنا الذكي، لإزالة التعقيد وضمان الشفافية وجعل حجز مركب أحلامك سهلًا قدر الإمكان.'
            )
        },
        {
            icon: Waves,
            title: tr('Stewardship of the Water', 'رعاية المياه'),
            desc: tr(
                'Our greatest asset is the environment. We promote sustainable practices among our partners and users, and actively work to protect the pristine beauty of the Nile and the Red Sea for generations of travelers to come.',
                'أعظم ما نملكه هو البيئة. نشجع الممارسات المستدامة بين شركائنا ومستخدمينا، ونعمل بنشاط لحماية جمال النيل والبحر الأحمر الأخّاذ لأجيال قادمة من المسافرين.'
            )
        },
        {
            icon: Award,
            title: tr('Curated Excellence', 'تميّز منتقى'),
            desc: tr(
                'We don\'t settle for average. We hand-pick a diverse fleet, from traditional feluccas to modern yachts, and maintain high standards of quality, cleanliness, and service so every vessel and every trip meets a benchmark of excellence.',
                'لا نرضى بالمتوسط. ننتقي أسطولًا متنوعًا بعناية، من الفلايك التقليدية إلى اليخوت الحديثة، ونحافظ على معايير عالية للجودة والنظافة والخدمة ليكون كل مركب وكل رحلة على مستوى التميّز.'
            )
        }
    ];

    const [founder, ...others] = teamData;

    return (
        <div className="pt-0 pb-20 min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">

            {/* ======================== Header (unchanged) ======================== */}
            <section className="relative isolate min-h-[400px] sm:min-h-[420px] flex items-center text-white mb-10 overflow-hidden">
                <img
                    src={COVER_IMAGE}
                    alt=""
                    aria-hidden="true"
                    fetchPriority="high"
                    className="absolute inset-0 -z-20 w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#07182c]/95 via-[#07182c]/70 to-[#07182c]/30" />

                <div className="pt-5 relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
                    <div className="max-w-3xl">
                        <span className={`text-xs font-bold text-[#F1FF39] block mb-4 ${eyebrow}`}>
                            {tr('About DAFFA', 'عن دَفّة')}
                        </span>
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5 leading-tight">
                            {tr('Our Team', 'فريقنا')}
                        </h1>
                        <p className="text-slate-200 text-sm md:text-base leading-relaxed max-w-2xl">
                            {tr(
                                'Daffa is powered by a dedicated team of maritime professionals, travel experts, and hospitality specialists. Our team combines deep local knowledge with modern booking tools to deliver seamless boat experiences.',
                                'تعمل دَفّة بفريق متفانٍ من المتخصصين في المجال البحري وخبراء السفر والضيافة. يجمع فريقنا بين المعرفة المحلية العميقة وأدوات الحجز الحديثة لتقديم تجارب بحرية سلسة.'
                            )}
                        </p>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* ======================== Know us more ======================== */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-24">
                    <Reveal className="lg:col-span-5 space-y-5">
                        <span className={`inline-flex items-center gap-2 text-xs font-extrabold text-brand-orange ${eyebrow}`}>
                            <span className="w-6 h-px bg-brand-orange" />
                            {tr('Welcome to Daffa', 'أهلاً بك في دَفّة')}
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-black text-[var(--text-primary)] leading-tight">
                            {tr("Sail with the people who know Egypt's waters", 'أبحر مع من يعرفون مياه مصر جيدًا')}
                        </h2>
                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-8">
                            {tr(
                                'Daffa is powered by a small, dedicated team of maritime professionals, travel experts and hospitality specialists. We combine local knowledge with modern booking tools to deliver seamless boat experiences, from private charters to group trips and water-sports adventures.',
                                'تعمل دَفّة بفريق صغير متفانٍ من المتخصصين في المجال البحري وخبراء السفر والضيافة. نجمع بين المعرفة المحلية وأدوات الحجز الحديثة لنقدّم تجارب بحرية سلسة، من الرحلات الخاصة إلى الرحلات الجماعية ومغامرات الرياضات المائية.'
                            )}
                        </p>
                        <Link
                            to="/experiences"
                            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F1FF39] hover:bg-[#E4F51D] text-[#0A192F] text-sm font-bold shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5"
                        >
                            {tr('Book Now', 'احجز الآن')}
                            <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                        </Link>
                    </Reveal>

                    {/* Staggered photo trio */}
                    <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-4 items-end">
                        {[
                            { i: "https://res.cloudinary.com/opnul5cj/image/upload/v1795968784/qeg4gq1yxr0vgmdltmzg.webp", h: 'h-56 sm:h-80', delay: 0 },
                            { i: "https://res.cloudinary.com/opnul5cj/image/upload/v1795968071/cjtrhbgnv1vtogykyvdx.webp", h: 'h-72 sm:h-[26rem]', delay: 120 },
                            { i: "https://res.cloudinary.com/opnul5cj/image/upload/v1795894510/dwwzcgisy1hbmzjykm6b.jpg", h: 'h-48 sm:h-64', delay: 240 }
                        ].map(({ i, h, delay }) => (
                            <Reveal key={i} delay={delay}>
                                <div className={`${h} rounded-[1.75rem] overflow-hidden shadow-lg group`}>
                                    <img
                                        src={i}
                                        alt=""
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms] motion-reduce:transition-none"
                                    />
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                {/* ======================== Main goal ======================== */}
                <Reveal>
                    <section
                        className="relative overflow-hidden rounded-[2rem] text-white mb-24 shadow-[0_24px_60px_rgba(7,24,44,0.22)]"
                        style={{ background: 'linear-gradient(165deg, #12407f 0%, #0b2b57 50%, #06162a 100%)' }}
                    >
                        <Anchor
                            className="absolute -bottom-12 -end-8 w-72 h-72 text-white/[0.05] pointer-events-none"
                            strokeWidth={1.2}
                            aria-hidden="true"
                        />
                        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10 items-center p-8 sm:p-12 lg:p-14">
                            <div className="space-y-5">
                                <span className={`block text-xs font-bold ${eyebrow}`} style={{ color: LIME }}>
                                    {tr("Daffa's Main Goal", 'هدف دَفّة الرئيسي')}
                                </span>
                                <h2 className="text-2xl sm:text-4xl font-semibold leading-snug">
                                    {tr(
                                        'Daffa is dedicated to making boat trips easy for everyone.',
                                        'تلتزم دَفّة بجعل الرحلات البحرية سهلة للجميع.'
                                    )}
                                </h2>
                                <p className="text-slate-200/90 text-sm sm:text-base leading-8 max-w-lg">
                                    {tr(
                                        "We believe that every person, whether you are booking your first boat or you're an experienced sailor, should have no trouble finding the perfect ride.",
                                        'نؤمن بأن كل شخص، سواء كان يحجز مركبه الأول أو بحارًا متمرسًا، يجب ألا يجد صعوبة في العثور على الرحلة المثالية.'
                                    )}
                                </p>
                            </div>

                            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl shadow-black/40 group">
                                <img
                                    src="https://res.cloudinary.com/opnul5cj/image/upload/v1795969226/hpyu4q0znwu8uklw7zpl.webp"
                                    alt=""
                                    loading="lazy"
                                    className="w-full h-72 sm:h-80 object-cover group-hover:scale-105 transition-transform duration-[1200ms] motion-reduce:transition-none"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#06162a]/55 to-transparent pointer-events-none" />
                            </div>
                        </div>
                    </section>
                </Reveal>

                {/* ======================== Why choose Daffa ======================== */}
                <section className="mb-24">
                    <Reveal>
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <span className={`block text-xs font-extrabold text-brand-orange mb-3 ${eyebrow}`}>
                                {tr('Know the Reason', 'اعرف السبب')}
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black text-[var(--text-primary)]">
                                {tr('Why Choose Daffa?', 'لماذا تختار دَفّة؟')}
                            </h2>
                        </div>
                    </Reveal>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
                        {/* Trust & safety */}
                        <Reveal className="lg:col-span-5">
                            <div
                                className="relative h-full min-h-[360px] overflow-hidden rounded-[2rem] p-8 sm:p-10 text-white shadow-[0_24px_60px_rgba(7,24,44,0.22)]"
                                style={{ background: 'linear-gradient(170deg, #12407f 0%, #0b2b57 48%, #06162a 100%)' }}
                            >
                                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                                    <ShieldCheck className="w-6 h-6" style={{ color: LIME }} />
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-semibold mb-4">
                                    {tr('Trust and Safety First', 'الثقة والسلامة أولًا')}
                                </h3>
                                <p className="text-slate-200/90 text-sm sm:text-base leading-8">
                                    {tr(
                                        'Every journey on the water begins with trust. We are uncompromising in our commitment to safety, meticulously vetting every boat and captain in our fleet so you embark on every trip with complete peace of mind. Your well-being is our highest priority.',
                                        'كل رحلة على الماء تبدأ بالثقة. نلتزم بالسلامة دون أي تهاون، ونراجع كل مركب وكل قبطان في أسطولنا بدقة لتنطلق في كل رحلة بكامل راحة البال. سلامتك هي أولويتنا القصوى.'
                                    )}
                                </p>
                                <ShieldCheck
                                    className="absolute -bottom-10 -end-8 w-60 h-60 text-white/[0.05] pointer-events-none"
                                    strokeWidth={1.2}
                                    aria-hidden="true"
                                />
                            </div>
                        </Reveal>

                        {/* Core values */}
                        <div className="lg:col-span-7">
                            <Reveal>
                                <span className={`block text-xs font-extrabold text-[#005A9C] dark:text-[#F1FF39] mb-4 ${eyebrow}`}>
                                    {tr('Core Values', 'قيمنا الأساسية')}
                                </span>
                            </Reveal>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {values.map(({ icon: Icon, title, desc }, i) => (
                                    <Reveal key={title} delay={i * 90}>
                                        <SpotlightCard className="h-full bg-[var(--bg-surface)] rounded-3xl p-6 border border-[var(--border-default)] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                            <div className="w-11 h-11 rounded-xl bg-[#005A9C]/10 dark:bg-[#2E8BFF]/20 text-[#005A9C] dark:text-[#2E8BFF] flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-[#005A9C] dark:group-hover:bg-[#2E8BFF] group-hover:text-white">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <h4 className="text-base font-black text-[var(--text-primary)] mb-2">{title}</h4>
                                            <p className="text-sm text-[var(--text-secondary)] leading-7">{desc}</p>
                                        </SpotlightCard>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ======================== Team ======================== */}
                <section>
                    <Reveal>
                        <div className="text-center max-w-2xl mx-auto mb-12">
                            <span className={`block text-xs font-extrabold text-brand-orange mb-3 ${eyebrow}`}>
                                {tr('The Team', 'الفريق')}
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-black text-[var(--text-primary)] mb-3">
                                {tr('Meet the Founder', 'تعرّف على المؤسس')}
                            </h2>
                            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                                {tr(
                                    'Meet the passionate mind and dedicated hand behind Daffa.',
                                    'تعرّف على العقل الشغوف واليد المتفانية وراء دَفّة.'
                                )}
                            </p>
                        </div>
                    </Reveal>

                    {/* Featured founder */}
                    {founder && (
                        <Reveal>
                            <article className="group grid grid-cols-1 md:grid-cols-5 items-center bg-[var(--bg-surface)] rounded-[2rem] overflow-hidden border border-[var(--border-default)] shadow-sm hover:shadow-xl transition-shadow duration-300 max-w-4xl mx-auto">
                                {/* Full image, natural width and height (no cropping) */}
                                <div className="md:col-span-2 bg-[var(--bg-elevated)]">
                                    <img
                                        src={founder.image}
                                        alt={founder.name[lang]}
                                        loading="lazy"
                                        className="block w-full h-auto"
                                    />
                                </div>

                                <div className="md:col-span-3 p-8 sm:p-10 flex flex-col justify-center gap-4">
                                    <span className="self-start px-3 py-1 rounded-full bg-[#005A9C]/10 dark:bg-[#2E8BFF]/20 text-[#005A9C] dark:text-[#2E8BFF] text-xs font-bold">
                                        {founder.role[lang]}
                                    </span>
                                    <h3 className="text-2xl sm:text-3xl font-black text-[var(--text-primary)]">
                                        {founder.name[lang]}
                                    </h3>
                                    {founder.bio?.[lang] && (
                                        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-8">{founder.bio[lang]}</p>
                                    )}
                                    {founder.linkedin && (
                                        <a
                                            href={founder.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${founder.name[lang]} LinkedIn`}
                                            className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border-default)] text-[#005A9C] dark:text-[#2E8BFF] text-sm font-bold hover:bg-[#005A9C] dark:hover:bg-[#2E8BFF] hover:text-white hover:border-transparent transition-colors"
                                        >
                                            <LinkedInIcon className="w-4 h-4" />
                                            LinkedIn
                                        </a>
                                    )}
                                </div>
                            </article>
                        </Reveal>
                    )}

                    {/* Rest of the team */}
                    {others.length > 0 && (
                        <div className="mt-14">
                            <h3 className="text-xl font-black text-[var(--text-primary)] mb-6">
                                {tr('The DAFFA Core Team', 'فريق عمل دَفّة')}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                                {others.map((member, i) => (
                                    <Reveal key={member.id} delay={(i % 4) * 100}>
                                        <article className="h-full bg-[var(--bg-surface)] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-[var(--border-default)] flex flex-col group">
                                            {/* Full image, natural width and height (no cropping) */}
                                            <div className="relative bg-[var(--bg-elevated)]">
                                                <img
                                                    src={member.image}
                                                    alt={member.name[lang]}
                                                    loading="lazy"
                                                    className="block w-full h-auto"
                                                />
                                                <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/35 to-transparent pointer-events-none" />
                                                <span className="absolute top-3.5 start-3.5 px-3 py-1 rounded-full bg-[#005A9C]/90 backdrop-blur-md text-white text-xs font-bold shadow-sm">
                                                    {member.role[lang]}
                                                </span>
                                            </div>
                                            <div className="p-6 flex-1">
                                                <h4 className="font-extrabold text-[var(--text-primary)] text-lg group-hover:text-[#005A9C] dark:group-hover:text-[#2E8BFF] transition-colors mb-2">
                                                    {member.name[lang]}
                                                </h4>
                                                {member.bio?.[lang] && (
                                                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{member.bio[lang]}</p>
                                                )}
                                            </div>
                                        </article>
                                    </Reveal>
                                ))}
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};
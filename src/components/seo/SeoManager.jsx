import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';

const BASE_URL = 'https://daffa-unofficial.vercel.app';

const ROUTE_META = {
    '/': {
        ar: {
            title: 'DAFFA | دَفّة — منصة اكتشاف وحجز المراكب والرحلات النيلية في الأقصر وأسوان',
            description:
                'دَفّة (DAFFA) هي بوابتك الرقمية لحجز الدهبيات والفلوكات ومراكب الموتور والأنشطة النيلية في الأقصر وأسوان — معبد فيلة، القرية النوبية، جزيرة إلفنتين، وأبو سمبل.'
        },
        en: {
            title: 'DAFFA | Nile Boat & Experience Booking in Luxor & Aswan',
            description:
                'Discover, compare, and book Nile boats, dahabiyas, feluccas, motor boats, and river activities across Luxor and Aswan with DAFFA.'
        }
    },
    '/experiences': {
        ar: {
            title: 'المراكب والرحلات النيلية | دَفّة — الأقصر وأسوان',
            description:
                'استكشف وقارن بين الدهبيات والفلوكات ومراكب الموتور والأنشطة المائية في الأقصر وأسوان بأسعار شفافة وحجز مباشر.'
        },
        en: {
            title: 'Explore Nile Boats & Experiences | DAFFA — Luxor & Aswan',
            description:
                'Browse and compare vetted dahabiyas, feluccas, motor boats, and Nile activities in Luxor and Aswan with transparent pricing.'
        }
    },
    '/destinations': {
        ar: {
            title: 'الوجهات النيلية | دَفّة — الأقصر وأسوان',
            description:
                'تعرف على أبرز معالمنا النيلية في الأقصر وأسوان: معبد فيلة، القرية النوبية، جزيرة إلفنتين، الحديقة النباتية، ومعابد أبو سمبل.'
        },
        en: {
            title: 'Top Nile Destinations | DAFFA — Luxor & Aswan',
            description:
                'Explore DAFFA Nile destinations in Luxor and Aswan: Philae Temple, Nubian Village, Elephantine Island, Botanical Garden, and Abu Simbel.'
        }
    },
    '/booking': {
        ar: {
            title: 'حجز رحلة نيلية | دَفّة',
            description: 'خصّص رحلتك النيلية في الأقصر أو أسوان واحجز مركبك بسهولة وأمان عبر دَفّة.'
        },
        en: {
            title: 'Book Your Nile Trip | DAFFA',
            description: 'Customize your Nile charter in Luxor or Aswan and submit your booking request effortlessly with DAFFA.'
        }
    },
    '/about': {
        ar: {
            title: 'من نحن | دَفّة — رحلات النيل في الأقصر وأسوان',
            description: 'تعرف على قصة دَفّة، معايير السلامة البحرية، وفريقنا المتخصص في رحلات النيل بالأقصر وأسوان.'
        },
        en: {
            title: 'About Us | DAFFA — Luxor & Aswan Nile Charters',
            description: 'Learn about DAFFA, our maritime safety standards, and the team connecting travelers with Nile skippers in Luxor and Aswan.'
        }
    },
    '/contact': {
        ar: {
            title: 'تواصل معنا | دَفّة',
            description: 'تواصل مع فريق دعم دَفّة عبر الهاتف أو واتساب أو البريد الإلكتروني لتنسيق رحلتك في الأقصر وأسوان.'
        },
        en: {
            title: 'Contact Us | DAFFA',
            description: 'Reach DAFFA traveler support via phone, WhatsApp, or email for Nile trip coordination in Luxor and Aswan.'
        }
    },
    '/faq': {
        ar: {
            title: 'الأسئلة الشائعة | دَفّة',
            description: 'إجابات وافية حول حجز المراكب، معايير الأمان، التراخيص، وطرق الدفع عبر منصة دَفّة.'
        },
        en: {
            title: 'Frequently Asked Questions | DAFFA',
            description: 'Find answers about safe boat bookings, licensed captains, and trip planning with DAFFA.'
        }
    }
};

export const SeoManager = () => {
    const { pathname } = useLocation();
    const { lang } = useLanguage();

    useEffect(() => {
        const normalizedPath =
            pathname.startsWith('/experiences/')
                ? '/experiences'
                : pathname.startsWith('/booking/')
                    ? '/booking'
                    : pathname === '/faqs'
                        ? '/faq'
                        : pathname === '/our-team'
                            ? '/about'
                            : ROUTE_META[pathname]
                                ? pathname
                                : '/';

        const meta = ROUTE_META[normalizedPath]?.[lang] || ROUTE_META['/'][lang];
        const canonicalUrl = `${BASE_URL}${pathname === '/' ? '/' : pathname}`;

        document.title = meta.title;

        const setMeta = (selector, attr, value) => {
            const el = document.querySelector(selector);
            if (el) el.setAttribute(attr, value);
        };

        setMeta('meta[name="description"]', 'content', meta.description);
        setMeta('meta[property="og:title"]', 'content', meta.title);
        setMeta('meta[property="og:description"]', 'content', meta.description);
        setMeta('meta[property="og:url"]', 'content', canonicalUrl);
        setMeta('meta[name="twitter:title"]', 'content', meta.title);
        setMeta('meta[name="twitter:description"]', 'content', meta.description);
        setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    }, [pathname, lang]);

    return null;
};

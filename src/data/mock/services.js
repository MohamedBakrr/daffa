import { MEDIA } from "../../config/media";

export const servicesData = [
    {
        id: "private-boats",
        slug: "private-boats",
        name: {
            ar: "المراكب واليخوت الخاصة",
            en: "Private Boats & Luxury Yachts",
        },
        shortDesc: {
            ar: "خصوصية كاملة مع طاقم محترف لرحلات عائلية واجتماعات استثنائية على النيل أو البحر الأحمر.",
            en: "Exclusive charters with dedicated crew for family escapes, meetings, and bespoke sea escapes.",
        },
        tag: {
            ar: "الأكثر طلباً",
            en: "Most Popular",
        },
        iconName: "Ship",
        image: MEDIA.fleet.majestyCruiser,
        experienceCount: 14,
        startingPrice: 2200,
    },
    {
        id: "sharing-trips",
        slug: "sharing-trips",
        name: {
            ar: "الرحلات المشتركة",
            en: "Group & Sharing Trips",
        },
        shortDesc: {
            ar: "شارك متعة الإبحار بتكلفة اقتصادية مع مجموعات سياحية وأصدقاء يشاركونك الشغف.",
            en: "Experience the magic of sailing at affordable rates alongside fellow travelers.",
        },
        tag: {
            ar: "اقتصادي وممتع",
            en: "Budget Friendly",
        },
        iconName: "Users",
        image: MEDIA.destinations.sharm,
        experienceCount: 8,
        startingPrice: 350,
    },
    {
        id: "travel-boats",
        slug: "travel-boats",
        name: {
            ar: "الرحلات السياحية والتاريخية",
            en: "Heritage & Tourism Cruises",
        },
        shortDesc: {
            ar: "رحلات نيلية وسياحية ساحرة بين المعابد والآثار التاريخية في أسوان والأقصر.",
            en: "Historical voyages along ancient routes exploring timeless temples and Nile heritage.",
        },
        tag: {
            ar: "طبيعة وتاريخ",
            en: "Culture & Nature",
        },
        iconName: "Compass",
        image: MEDIA.destinations.luxor,
        experienceCount: 10,
        startingPrice: 1800,
    },
    {
        id: "water-sports",
        slug: "water-sports",
        name: {
            ar: "الرياضات والأنشطة المائية",
            en: "Water Sports & Adventures",
        },
        shortDesc: {
            ar: "جرعة أدرينالين حقيقية مع الجت سكي، الغوص، الباراسيلينج، والتجديف مع مدربين معتمدين.",
            en: "High adrenaline thrills including jet skiing, scuba diving, parasailing, and paddleboarding.",
        },
        tag: {
            ar: "حماس ومغامرة",
            en: "High Adrenaline",
        },
        iconName: "Waves",
        image: MEDIA.fleet.speedboatHurghada,
        experienceCount: 12,
        startingPrice: 650,
    },
    {
        id: "special-occasions",
        slug: "special-occasions",
        name: {
            ar: "المناسبات والاحتفالات الخاصة",
            en: "Special Occasions & Events",
        },
        shortDesc: {
            ar: "أعياد ميلاد، احتفالات خطوبة، أو عشاء رومانسي وسط المياه بأجواء لا تُنسى وديكورات مخصصة.",
            en: "Celebrate romantic dinners, birthdays, and anniversaries with custom onboard decor and dinner.",
        },
        tag: {
            ar: "لحظات لا تُنسى",
            en: "Unforgettable",
        },
        iconName: "Sparkles",
        image: MEDIA.destinations.dahab,
        experienceCount: 6,
        startingPrice: 3200,
    },
    {
        id: "fishing-boats",
        slug: "fishing-boats",
        name: {
            ar: "رحلات الصيد المتخصصة",
            en: "Sport Fishing Expeditions",
        },
        shortDesc: {
            ar: "معدات صيد متكاملة ومواقع بحرية غنية برفقة صيادين ومرشدين ذوي خبرة عميقة.",
            en: "Fully geared deep-sea and river fishing excursions with experienced skippers.",
        },
        tag: {
            ar: "مغامرة الصيد",
            en: "Angler Choice",
        },
        iconName: "Anchor",
        image: MEDIA.activities.scubaCoral,
        experienceCount: 5,
        startingPrice: 2800,
    },
];

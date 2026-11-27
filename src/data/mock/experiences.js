import { MEDIA } from "../../config/media";

const DEFAULT_SERVICES = [
  {
    id: "srv-snacks",
    title: { ar: "مشروبات وضيافة نيلية", en: "Snacks & Drinks" },
    price: 150,
    perPerson: true
  },
  {
    id: "srv-photo",
    title: { ar: "مصور فوتوغرافي محترف", en: "Professional Photographer" },
    price: 500,
    perPerson: false
  },
  {
    id: "srv-guide",
    title: { ar: "مرشد سياحي محلي", en: "Local Tour Guide" },
    price: 400,
    perPerson: false
  }
];

export const experiencesData = [
  {
    id: "exp-001",
    title: {
      ar: "دهبية سندس الفاخرة — أسوان",
      en: "Sondos Dahabyia — Aswan"
    },
    category: "travel-boats",
    typeLabel: { ar: "دهبية", en: "Dahabyia" },
    destination: "aswan",
    price: 6000,
    priceUnit: "perDay",
    capacity: 24,
    length: 30,
    cabins: 6,
    speed: 12,
    captain: true,
    crew: 5,
    rating: 4.95,
    reviewCount: 28,
    featured: true,
    badge: {
      ar: "دهبية فاخرة",
      en: "Dahabyia"
    },
    images: [
      MEDIA.destinations.aswan,
      MEDIA.fleet.majestyCruiser,
      MEDIA.destinations.luxor
    ],
    description: {
      ar: "دهبية سندس الفاخرة في أسوان توفر إبحاراً هادئاً وتجربة إقامة نيلية أصيلة تتسع حتى 24 ضيفاً مع جلسات مفتوحة وإطلالة بانورامية على النيل.",
      en: "Sondos Dahabyia in Aswan offers a serene Nile sailing experience for up to 24 guests with open-air lounges and panoramic river views."
    },
    amenities: {
      ar: ["جلسات نيلية فاخرة", "سطح تشميس واسع", "ضيافة نوبية أصيلة", "سترات نجاة مرخصة", "طاقم كامل"],
      en: ["Luxury Nile lounges", "Expansive sun deck", "Authentic Nubian hospitality", "Certified lifejackets", "Full onboard crew"]
    },
    included: {
      ar: ["قبطان وطاقم ضيافة", "مشروبات ترحيبية", "تصاريح الإبحار"],
      en: ["Licensed Captain & Crew", "Welcome beverages", "Sailing permits"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-002",
    title: {
      ar: "سينما بحر — أسوان",
      en: "Cinema Ba7r — Aswan"
    },
    category: "special-occasions",
    typeLabel: { ar: "مناسبات", en: "Occasion" },
    destination: "aswan",
    price: 1200,
    priceUnit: "perPerson",
    capacity: 25,
    length: 16,
    cabins: 1,
    speed: 14,
    captain: true,
    crew: 3,
    rating: 4.9,
    reviewCount: 34,
    featured: true,
    badge: {
      ar: "سينما عائمة",
      en: "Occasion"
    },
    images: [
      MEDIA.activities.sunsetCruise,
      MEDIA.destinations.aswan
    ],
    description: {
      ar: "تجربة سينما عائمة فريدة في قلب نيل أسوان، مثالية للمناسبات الخاصة والتجمعات مع شاشة عرض كبيرة، جلسات مريحة، ومشروبات ووجبات خفيفة.",
      en: "A unique floating cinema experience on the Nile in Aswan, ideal for occasions and group gatherings with snacks, drinks, and cozy seating."
    },
    amenities: {
      ar: ["شاشة عرض وبروجيكتور", "نظام صوت محيطي", "جلسات عربية مريحة", "وجبات خفيفة ومشروبات"],
      en: ["Cinema projector screen", "Surround sound system", "Cozy lounge seating", "Snacks & Drinks"]
    },
    included: {
      ar: ["سناكس ومشروبات", "قبطان ومنسق حفلات", "إضاءة احتفالية"],
      en: ["Snacks & Drinks", "Captain & Event Host", "Ambient lighting"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-003",
    title: {
      ar: "رحلة سوشي بوت — أسوان",
      en: "Sushi Boat Trip — Aswan"
    },
    category: "water-sports",
    typeLabel: { ar: "أنشطة مائية", en: "Water Activities" },
    destination: "aswan",
    price: 75,
    priceUnit: "perHour",
    capacity: 27,
    length: 18,
    cabins: 1,
    speed: 15,
    captain: true,
    crew: 3,
    rating: 4.88,
    reviewCount: 42,
    featured: true,
    badge: {
      ar: "تجربة طعام نيلية",
      en: "Sushi Boat"
    },
    images: [
      MEDIA.destinations.aswan,
      MEDIA.activities.sunsetCruise
    ],
    description: {
      ar: "استمتع بوجبة سوشي طازجة مع الأصدقاء على متن مركب مجهز بطاولات طعام وسط أجواء نيل أسوان الساحرة.",
      en: "Enjoy a lively Sushi Boat Trip on the Nile in Aswan for up to 27 guests, combining fresh dining with scenic river cruising."
    },
    amenities: {
      ar: ["طاولات طعام عائلية", "جلسات مظللة", "موسيقى هادئة", "سترات نجاة"],
      en: ["Group dining tables", "Shaded deck", "Ambient music", "Lifejackets"]
    },
    included: {
      ar: ["طاقم الإبحار", "خدمة الضيافة على المتن"],
      en: ["Sailing crew", "Onboard dining setup"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-004",
    title: {
      ar: "الأميرة وعد — أسوان",
      en: "Princess Waad — Aswan"
    },
    category: "private-boats",
    typeLabel: { ar: "مركب موتور", en: "Motor Boat" },
    destination: "aswan",
    price: 400,
    priceUnit: "perHour",
    capacity: 15,
    length: 12,
    cabins: 0,
    speed: 22,
    captain: true,
    crew: 2,
    rating: 4.85,
    reviewCount: 19,
    featured: false,
    badge: {
      ar: "مركب موتور",
      en: "Motor Boat"
    },
    images: [
      MEDIA.fleet.speedboatHurghada,
      MEDIA.destinations.aswan
    ],
    description: {
      ar: "مركب موتور سريع ومريح في أسوان، مناسب للانتقال إلى معبد فيلة والقرية النوبية وجزيرة إلفنتين بسعر اقتصادي.",
      en: "Fast and comfortable motor boat in Aswan, ideal for transfers and sightseeing to Philae Temple, Nubian Village, and Elephantine Island."
    },
    amenities: {
      ar: ["مقاعد مبطنة", "مظلة شمسية", "سترات نجاة", "محرك حديث سريع"],
      en: ["Cushioned seating", "Sun canopy", "Lifejackets", "Modern outboard engine"]
    },
    included: {
      ar: ["قبطان محلي خبير", "الوقود"],
      en: ["Experienced local captain", "Fuel included"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-005",
    title: {
      ar: "كوين فرحة — أسوان",
      en: "Queen Farah — Aswan"
    },
    category: "private-boats",
    typeLabel: { ar: "مركب موتور", en: "Motor Boat" },
    destination: "aswan",
    price: 500,
    priceUnit: "perHour",
    capacity: 45,
    length: 20,
    cabins: 1,
    speed: 18,
    captain: true,
    crew: 3,
    rating: 4.3,
    reviewCount: 24,
    featured: true,
    badge: {
      ar: "سعة كبيرة",
      en: "Motor Boat"
    },
    images: [
      MEDIA.fleet.majestyCruiser,
      MEDIA.destinations.aswan
    ],
    description: {
      ar: "مركب كوين فرحة الواسع في أسوان يتسع حتى 45 ضيفاً بتجهيزات مريحة ومفروشات نوبية أنيقة للرحلات الجماعية والعائلية.",
      en: "Spacious Queen Farah motor boat in Aswan accommodating up to 45 guests with traditional Nubian lounge seating for group and family cruises."
    },
    amenities: {
      ar: ["سعة حتى 45 فرداً", "مجلس نوبي مريح", "نظام صوتي", "مظلة كاملة", "سترات نجاة"],
      en: ["Capacity up to 45 guests", "Nubian lounge seating", "Audio system", "Full canopy", "Lifejackets"]
    },
    included: {
      ar: ["قبطان وطاقم", "مشروبات ساخنة ترحيبية"],
      en: ["Captain & Crew", "Welcome hot beverages"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-006",
    title: {
      ar: "داك إنترتينمنت — أسوان",
      en: "DUCK Entertainment — Aswan"
    },
    category: "water-sports",
    typeLabel: { ar: "أنشطة مائية", en: "Water Activities" },
    destination: "aswan",
    price: 280,
    priceUnit: "perPerson",
    capacity: 20,
    length: 14,
    cabins: 0,
    speed: 20,
    captain: true,
    crew: 2,
    rating: 4.82,
    reviewCount: 21,
    featured: false,
    badge: {
      ar: "أنشطة وترفيه",
      en: "Photographer"
    },
    images: [
      MEDIA.activities.kiteSurfing,
      MEDIA.destinations.aswan
    ],
    description: {
      ar: "باقة أنشطة مائية وترفيهية مميزة في أسوان تشمل التصوير الفوتوغرافي والأنشطة التفاعلية لـ 20 ضيفاً.",
      en: "Curated water activities and entertainment package in Aswan for up to 20 guests with dedicated photography support."
    },
    amenities: {
      ar: ["مصور فوتوغرافي", "معدات ألعاب مائية", "سترات نجاة", "إشراف كامل"],
      en: ["Photographer included", "Water activity gear", "Lifejackets", "Full safety supervision"]
    },
    included: {
      ar: ["مصور محترف", "طاقم سلامة"],
      en: ["Photographer", "Safety crew"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-007",
    title: {
      ar: "مركب حمو للمناسبات — أسوان",
      en: "Hamo — Aswan"
    },
    category: "special-occasions",
    typeLabel: { ar: "مناسبات", en: "Occasion" },
    destination: "aswan",
    price: 800,
    priceUnit: "perHour",
    capacity: 26,
    length: 16,
    cabins: 1,
    speed: 16,
    captain: true,
    crew: 2,
    rating: 4.86,
    reviewCount: 17,
    featured: false,
    badge: {
      ar: "مناسبات خاصة",
      en: "Occasion"
    },
    images: [
      MEDIA.activities.sunsetCruise,
      MEDIA.fleet.majestyCruiser
    ],
    description: {
      ar: "مركب حمو في أسوان مجهز للاحتفالات وأعياد الميلاد والتجمعات الخاصة بسعة 26 ضيفاً وإضاءة دافئة على صفحة النيل.",
      en: "Hamo celebration boat in Aswan tailored for birthdays, private events, and gatherings up to 26 guests with warm riverfront ambiance."
    },
    amenities: {
      ar: ["جلسات مبطنة فاخرة", "طاولات ضيافة", "نظام صوتي", "مظلة وإضاءة مسائية"],
      en: ["Plush lounge seating", "Serving tables", "Sound system", "Evening lighting & canopy"]
    },
    included: {
      ar: ["قبطان ومساعد", "تجهيز الجلسات"],
      en: ["Captain & Assistant", "Lounge setup"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-008",
    title: {
      ar: "نهر الخير — أسوان",
      en: "Goodness River — Aswan"
    },
    category: "private-boats",
    typeLabel: { ar: "مركب موتور", en: "Motor Boat" },
    destination: "aswan",
    price: 500,
    priceUnit: "perHour",
    capacity: 45,
    length: 21,
    cabins: 1,
    speed: 17,
    captain: true,
    crew: 3,
    rating: 4.89,
    reviewCount: 22,
    featured: false,
    badge: {
      ar: "رحلات جماعية",
      en: "Motor Boat"
    },
    images: [
      MEDIA.fleet.majestyCruiser,
      MEDIA.destinations.aswan
    ],
    description: {
      ar: "مركب نهر الخير في أسوان مثالي للرحلات العائلية الكبيرة والمجموعات السياحية حتى 45 ضيفاً مع سطح رحب ومغطى.",
      en: "Goodness River motor boat in Aswan, ideal for large family outings and tour groups up to 45 guests with spacious shaded decking."
    },
    amenities: {
      ar: ["سعة 45 ضيفاً", "مقاعد مريحة", "مظلة شمسية كاملة", "سترات نجاة"],
      en: ["45 Guests capacity", "Comfortable seating", "Full sun shade", "Lifejackets"]
    },
    included: {
      ar: ["قبطان وطاقم", "الوقود وتصاريح النيل"],
      en: ["Captain & Crew", "Fuel & Nile permits"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-009",
    title: {
      ar: "أكوا رو للتجديف — الأقصر وأسوان",
      en: "Aqua Row — Luxor & Aswan"
    },
    category: "water-sports",
    typeLabel: { ar: "أنشطة مائية", en: "Water Activities" },
    destination: "luxor",
    price: 180,
    priceUnit: "perPerson",
    capacity: 12,
    length: 6,
    cabins: 0,
    speed: 10,
    captain: false,
    crew: 2,
    rating: 4.87,
    reviewCount: 25,
    featured: false,
    badge: {
      ar: "كاياك وتجديف",
      en: "Water Activities"
    },
    images: [
      MEDIA.activities.scubaCoral,
      MEDIA.activities.kiteSurfing
    ],
    description: {
      ar: "مغامرة تجديف وكاياك آمنة وممتعة في مياه النيل الهادئة برفقة مدربين متخصصين ومعدات أمان كاملة.",
      en: "Safe and invigorating kayaking and rowing adventure on tranquil Nile waters with trained instructors and full safety gear."
    },
    amenities: {
      ar: ["قوارب كاياك حديثة", "مجاديف احترافية", "سترات نجاة", "قارب متابعة"],
      en: ["Modern kayaks", "Pro paddles", "Lifejackets", "Safety escort"]
    },
    included: {
      ar: ["تدريب سريع قبل الانطلاق", "معدات التجديف الكاملة"],
      en: ["Pre-launch briefing", "Full rowing gear"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-010",
    title: {
      ar: "فلوكة بابل — أسوان",
      en: "Babylon Felucca — Aswan"
    },
    category: "sharing-trips",
    typeLabel: { ar: "فلوكة", en: "Felucca" },
    destination: "aswan",
    price: 6000,
    priceUnit: "perPerson",
    capacity: 12,
    length: 11,
    cabins: 0,
    speed: 8,
    captain: true,
    crew: 2,
    rating: 4.94,
    reviewCount: 31,
    featured: true,
    badge: {
      ar: "فلوكة أصيلة",
      en: "Felucca"
    },
    images: [
      MEDIA.destinations.aswan,
      MEDIA.activities.sunsetCruise
    ],
    description: {
      ar: "فلوكة بابل الشراعية الكلاسيكية في أسوان، تأخذك في رحلة نيلية هادئة حول جزيرة إلفنتين والحديقة النباتية مع ضيافة نوبية أصيلة.",
      en: "Classic Babylon Felucca in Aswan offering wind-powered Nile sailing around Elephantine Island and the Botanical Garden."
    },
    amenities: {
      ar: ["شراع تقليدي", "وسائد نوبية مريحة", "مظلة شمسية", "مشروبات نوبية"],
      en: ["Traditional sail", "Nubian cushions", "Sun canopy", "Nubian refreshments"]
    },
    included: {
      ar: ["ربان نوبي خبير", "ضيافة الشاي والكركديه"],
      en: ["Veteran Nubian skipper", "Hibiscus & mint tea"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-011",
    title: {
      ar: "نيو تيتانيك — الأقصر",
      en: "New Titanic — Luxor"
    },
    category: "private-boats",
    typeLabel: { ar: "مركب موتور", en: "Motor Boat" },
    destination: "luxor",
    price: 700,
    priceUnit: "perHour",
    capacity: 30,
    length: 18,
    cabins: 1,
    speed: 18,
    captain: true,
    crew: 3,
    rating: 4.9,
    reviewCount: 29,
    featured: true,
    badge: {
      ar: "الأقصر",
      en: "Motor Boat"
    },
    images: [
      MEDIA.destinations.luxor,
      MEDIA.fleet.majestyCruiser
    ],
    description: {
      ar: "مركب نيو تيتانيك المميز في الأقصر، يجمع بين الإطلالة المفتوحة على معبد الأقصر والكرنك مع جلسات مريحة ومجهزة للمجموعات والعائلات.",
      en: "New Titanic motor boat in Luxor offering open-air Nile views of Luxor and Karnak temples with festive deck seating for families and groups."
    },
    amenities: {
      ar: ["إطلالة بانورامية على معابد الأقصر", "جلسات ملونة مريحة", "نظام صوتي", "سترات نجاة"],
      en: ["Panoramic temple views", "Festive deck seating", "Sound system", "Lifejackets"]
    },
    included: {
      ar: ["قبطان وطاقم خدمة", "الوقود وتصاريح الإبحار"],
      en: ["Captain & Crew", "Fuel & sailing permits"]
    },
    services: DEFAULT_SERVICES
  },
  {
    id: "exp-012",
    title: {
      ar: "تايجر 3 — الأقصر",
      en: "Tiger 3 — Luxor"
    },
    category: "private-boats",
    typeLabel: { ar: "مركب موتور", en: "Motor Boat" },
    destination: "luxor",
    price: 700,
    priceUnit: "perHour",
    capacity: 30,
    length: 17,
    cabins: 1,
    speed: 20,
    captain: true,
    crew: 2,
    rating: 4.88,
    reviewCount: 23,
    featured: false,
    badge: {
      ar: "الأقصر",
      en: "Motor Boat"
    },
    images: [
      MEDIA.destinations.luxor,
      MEDIA.fleet.speedboatHurghada
    ],
    description: {
      ar: "مركب تايجر 3 في الأقصر لرحلات نيلية سريعة وممتعة بين البر الشرقي والبر الغربي مع إمكانية تخصيص المسار وقت الغروب.",
      en: "Tiger 3 motor boat in Luxor for smooth, scenic Nile crossings between the East and West Banks with customizable sunset routes."
    },
    amenities: {
      ar: ["تجهيز مريح للرحلات", "سترات نجاة", "مظلة شمسية", "إضاءة ليلية"],
      en: ["Comfortable tour layout", "Lifejackets", "Sun shade", "Evening lighting"]
    },
    included: {
      ar: ["قبطان من أهل الأقصر", "الوقود"],
      en: ["Local Luxor captain", "Fuel included"]
    },
    services: DEFAULT_SERVICES
  }
];

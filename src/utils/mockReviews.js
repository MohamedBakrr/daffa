/**
 * Generates deterministic mock reviews from a rating + reviewCount.
 * Uses a seeded pseudo-random so the same experience always gets the same reviews.
 */

const ARAB_NAMES = [
  'أحمد محمد', 'سارة علي', 'محمود حسن', 'نور الدين', 'فاطمة إبراهيم',
  'عمر خالد', 'ياسمين طارق', 'كريم عادل', 'هدى سامي', 'مصطفى رشدي',
  'ليلى أنور', 'حسام مجدي', 'رنا وليد', 'طارق سعيد', 'مريم حسين',
  'خالد ناصر', 'دينا فؤاد', 'يوسف عماد', 'نادية كمال', 'عبدالله شريف',
  'سلمى حمدي', 'رامي جمال', 'آية منصور', 'بلال عصام', 'جنى محسن',
  'إسلام وائل', 'روان عبدالرحمن', 'تامر هشام', 'لمياء صلاح', 'زياد حاتم',
  'شيماء رضا', 'وائل بدر', 'ميرنا أشرف', 'باسم نبيل', 'هبة الله',
  'عمرو ماهر', 'سمر فتحي', 'حازم غالي', 'ندى عاطف', 'ماجد سليم',
  'رقية بهاء', 'إياد حمزة', 'علا رفعت'
];

const EN_NAMES = [
  'Ahmed M.', 'Sarah A.', 'Mahmoud H.', 'Nour D.', 'Fatima I.',
  'Omar K.', 'Yasmine T.', 'Karim A.', 'Huda S.', 'Mustafa R.',
  'Layla A.', 'Hossam M.', 'Rana W.', 'Tarek S.', 'Mariam H.',
  'Khaled N.', 'Dina F.', 'Youssef E.', 'Nadia K.', 'Abdullah S.',
  'Salma H.', 'Ramy G.', 'Aya M.', 'Bilal E.', 'Jana M.',
  'Islam W.', 'Rawan A.', 'Tamer H.', 'Lamia S.', 'Ziad H.',
  'Shaima R.', 'Wael B.', 'Merna A.', 'Basem N.', 'Heba L.',
  'Amr M.', 'Samar F.', 'Hazem G.', 'Nada A.', 'Maged S.',
  'Roqaia B.', 'Eyad H.', 'Ola R.'
];

const COMMENTS_AR = [
  'تجربة رائعة ومنظمة جداً! الطاقم كان محترف وودود.',
  'استمتعنا بكل لحظة، المنظر من المركب خيالي.',
  'أحلى رحلة عملتها في أسوان، أنصح بيها جداً.',
  'خدمة ممتازة وأسعار مناسبة مقارنة بالجودة.',
  'المركب نضيف ومريح والكابتن عنده خبرة كبيرة.',
  'رحلة الغروب كانت لا تُنسى، الألوان على النيل مذهلة.',
  'تنظيم ممتاز من البداية للنهاية، شكراً دفة!',
  'عيالي فرحوا جداً بالرحلة، تجربة عائلية مميزة.',
  'الأكل اللي كان على المركب كان لذيذ جداً.',
  'حجزت لعيد ميلاد زوجتي وكانت مفاجأة مثالية.',
  'ثاني مرة أحجز معاهم، ودايماً مش بيخيبوا ظني.',
  'فريق محترف وبيهتموا بأدق التفاصيل.',
  'أفضل طريقة لاستكشاف النيل، تجربة مختلفة تماماً.',
  'كنت خايف من الحرارة بس المركب كان مكيّف ومريح.',
  'الصور اللي طلعت من الرحلة كلها حلوة بفضل المنظر.',
  'القيمة ممتازة مقابل السعر، مش هتندم.',
  'الكابتن كان بيشرح المعالم ونحن ماشيين، معلومات قيمة.',
  'رحلة هادية وريلاكس بعيد عن زحمة المدينة.',
  'خدمة عملاء سريعة في الرد والتأكيد.',
  'نفسي أرجع تاني وأجرب رحلة أطول.',
  'تجربة بتستاهل كل فلس، وأكتر كمان.',
  'الحجز كان سهل وبسيط من خلال الموقع.',
  'أنصح كل اللي جاي أسوان يجرب الرحلة دي.',
  'المعدات كلها جديدة ومعايير السلامة عالية.',
  'رحلة ممتعة ومليانة ضحك وتصوير.',
  'كل الطاقم كان مبتسم ومتعاون.',
  'أجمل إطلالة على معبد فيلة من المركب.',
  'الموسيقى والأجواء على المركب كانت تحفة.',
  'خدمة VIP بسعر معقول.',
  'تجربة بتفرق عن أي رحلة نيلية تانية.',
  'الوقت عدّى بسرعة من كتر ما كنا مبسوطين.',
  'سلامة ممتازة، سترات نجاة للكبار والصغار.',
  'شكراً على الاهتمام بالتفاصيل الصغيرة.',
  'حجزنا رحلة خاصة وكانت مثالية لمجموعتنا.',
  'المرشد السياحي كان ممتاز وعنده معلومات كتير.',
  'النيل من المركب بالليل شكل تاني خالص.',
  'أحسن هدية ممكن تديها لنفسك في الصعيد.',
  'سعيد إني لقيت الموقع ده، سهّل علينا كتير.',
  'الأطفال اتبسطوا بالرحلة واللعب على المركب.',
  'تعامل راقي واحترام للمواعيد.',
  'بجد تستاهل 5 نجوم بامتياز!',
  'تجربة حقيقية مش مجرد رحلة.',
  'شكراً لكل فرد في الفريق.'
];

const COMMENTS_EN = [
  'Amazing experience, very well organized! The crew was professional and friendly.',
  'We enjoyed every moment, the view from the boat was breathtaking.',
  'Best trip I\'ve had in Aswan, highly recommended.',
  'Excellent service and fair prices for the quality offered.',
  'The boat was clean and comfortable, and the captain was very experienced.',
  'The sunset trip was unforgettable, the colors on the Nile were stunning.',
  'Great organization from start to finish, thank you DAFFA!',
  'My kids loved the trip, a truly special family experience.',
  'The food served on board was absolutely delicious.',
  'Booked for my wife\'s birthday and it was the perfect surprise.',
  'Second time booking with them, and they never disappoint.',
  'Professional team that pays attention to every detail.',
  'Best way to explore the Nile, a completely different experience.',
  'I was worried about the heat but the boat was comfortable and well-equipped.',
  'All the photos from the trip turned out beautiful thanks to the scenery.',
  'Excellent value for money, no regrets at all.',
  'The captain explained landmarks as we sailed by, very informative.',
  'A peaceful and relaxing trip away from the city hustle.',
  'Customer service was quick to respond and confirm.',
  'I want to come back and try a longer trip next time.',
  'Worth every penny, and then some.',
  'Booking was easy and straightforward through the website.',
  'I recommend this to everyone visiting Aswan.',
  'All equipment was new and safety standards were high.',
  'Fun trip full of laughter and great photo opportunities.',
  'The entire crew was smiling and helpful.',
  'Most beautiful view of Philae Temple from the boat.',
  'The music and atmosphere on board were perfect.',
  'VIP service at a reasonable price.',
  'An experience that sets itself apart from any other Nile trip.',
  'Time flew by because we were having so much fun.',
  'Excellent safety measures, life jackets for adults and children.',
  'Thank you for the attention to small details.',
  'We booked a private trip and it was perfect for our group.',
  'The tour guide was excellent with lots of knowledge.',
  'The Nile at night from the boat is a whole different world.',
  'Best gift you can give yourself in Upper Egypt.',
  'Glad I found this website, made everything so much easier.',
  'The children enjoyed the trip and playing on the boat.',
  'Classy treatment and respect for schedules.',
  'Truly deserves 5 stars with honors!',
  'A real experience, not just a trip.',
  'Thank you to every member of the team.'
];

// Simple seeded pseudo-random
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

/**
 * Generate a star distribution that approximates the target average rating.
 */
function generateBreakdown(rating, count, rand) {
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    if (count <= 0) return breakdown;

    const targetSum = Math.round(rating * count);

    // Start with all reviews at 5 stars
    breakdown[5] = count;

    let currentSum = count * 5;

    // Distribute lower ratings while preserving the target average
    while (currentSum > targetSum) {
        const availableStars = [5, 4, 3, 2]
            .filter(star => breakdown[star] > 0);

        if (!availableStars.length) break;

        const star = availableStars[
            Math.floor(rand() * availableStars.length)
        ];

        breakdown[star]--;
        breakdown[star - 1]++;

        currentSum--;
    }

    return breakdown;
}

/**
 * Generate mock reviews for an experience.
 * @param {string} experienceId - Used as seed for deterministic output
 * @param {number} rating - Average rating (e.g. 4.95)
 * @param {number} reviewCount - Total number of reviews
 * @param {string} lang - 'ar' or 'en'
 * @returns {{ reviews: Array, breakdown: Object }}
 */
export function generateMockReviews(experienceId, rating, reviewCount, lang = 'en') {
  // Create a numeric seed from the experience ID
  const seed = experienceId.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 1), 0);
  const rand = seededRandom(seed);

  const breakdown = generateBreakdown(rating, reviewCount, rand);
  const names = lang === 'ar' ? ARAB_NAMES : EN_NAMES;
  const comments = lang === 'ar' ? COMMENTS_AR : COMMENTS_EN;

  // Build individual reviews from the breakdown
  const reviews = [];
  const starEntries = [];
  for (const [star, count] of Object.entries(breakdown)) {
    for (let i = 0; i < count; i++) {
      starEntries.push(Number(star));
    }
  }
  // Shuffle deterministically
  for (let i = starEntries.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [starEntries[i], starEntries[j]] = [starEntries[j], starEntries[i]];
  }

  for (let i = 0; i < starEntries.length; i++) {
    const nameIdx = Math.floor(rand() * names.length);
    const commentIdx = Math.floor(rand() * comments.length);
    reviews.push({
      author: names[nameIdx],
      rating: starEntries[i],
      comment: comments[commentIdx],
    });
  }

  return { reviews, breakdown };
}

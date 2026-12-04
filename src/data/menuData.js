export const MESS_INFO = {
  name: { en: 'A.N. MESS', ta: 'ஏ.என். மெஸ்' },
  tagline: { en: 'Authentic Home-Style Food', ta: 'சுவையான வீட்டு உணவு' },
  heroImage:
    'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1400&q=80',
  phones: [
    { display: '82202 02537', raw: '918220202537' },
    { display: '90030 61869', raw: '919003061869' },
  ],
  primaryWhatsapp: '918220202537',
};

export const UI_TEXT = {
  today: { en: 'Today', ta: 'இன்று' },
  weeklyMenu: { en: 'Weekly Menu', ta: 'வாராந்திர உணவுப் பட்டியல்' },
  upNext: { en: 'Up Next', ta: 'அடுத்த உணவு' },
  veg: { en: 'Veg', ta: 'சைவம்' },
  nonVeg: { en: 'Non-Veg', ta: 'அசைவம்' },
  breakfast: { en: 'Breakfast', ta: 'காலை உணவு' },
  lunch: { en: 'Lunch', ta: 'மதிய உணவு' },
  dinner: { en: 'Dinner', ta: 'இரவு உணவு' },
  freshDaily: { en: 'Freshly Prepared Daily', ta: 'தினமும் புதிதாக சமைக்கப்படுவது' },
  noticeTitle: { en: 'Kind Attention — Skip a Meal?', ta: 'கவனத்திற்கு — உணவு வேண்டாமா?' },
  noticeDesc: {
    en: 'Kindly inform us in advance if you do not require food for a specific meal or period.',
    ta: 'குறிப்பிட்ட வேளைக்கோ அல்லது நாட்களுக்கோ உணவு தேவையில்லை என்றால் முன்கூட்டியே தெரிவிக்கவும்.',
  },
  informWhatsapp: { en: 'Inform on WhatsApp', ta: 'WhatsApp-ல் தெரிவிக்க' },
  callNow: { en: 'Call Mess', ta: 'அழைக்க' },
  whatsapp: { en: 'WhatsApp', ta: 'வாட்ஸ்அப்' },
  cooperate: { en: 'Kindly Co-operate • Thank you', ta: 'ஒத்துழைப்புக்கு நன்றி' },
};

export const CANCELLATION_RULES = [
  {
    id: 'breakfast',
    meal: { en: 'Breakfast', ta: 'காலை உணவு' },
    cutoff: { en: 'Inform before night', ta: 'முந்தைய இரவே தெரிவிக்கவும்' },
    waMessage: {
      en: 'Hello A.N. Mess, I will not need Breakfast tomorrow. Please note.',
      ta: 'வணக்கம் ஏ.என். மெஸ், எனக்கு நாளை காலை உணவு தேவையில்லை. குறித்துக்கொள்ளவும்.',
    },
  },
  {
    id: 'lunch',
    meal: { en: 'Lunch', ta: 'மதிய உணவு' },
    cutoff: { en: 'Inform before 11:00 AM', ta: 'காலை 11:00 மணிக்கு முன் தெரிவிக்கவும்' },
    waMessage: {
      en: 'Hello A.N. Mess, I will not need Lunch today. Please note.',
      ta: 'வணக்கம் ஏ.என். மெஸ், எனக்கு இன்று மதிய உணவு தேவையில்லை. குறித்துக்கொள்ளவும்.',
    },
  },
  {
    id: 'dinner',
    meal: { en: 'Dinner', ta: 'இரவு உணவு' },
    cutoff: { en: 'Inform before 5:00 PM', ta: 'மாலை 5:00 மணிக்கு முன் தெரிவிக்கவும்' },
    waMessage: {
      en: 'Hello A.N. Mess, I will not need Dinner today. Please note.',
      ta: 'வணக்கம் ஏ.என். மெஸ், எனக்கு இன்று இரவு உணவு தேவையில்லை. குறித்துக்கொள்ளவும்.',
    },
  },
];

// Reusable food photos (replace with your own files in /public/images/ anytime)
const PHOTOS = {
  idly: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
  dosa: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=80',
  meals: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  chapati: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
  noodles: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
  poori: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  nonVeg: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
  rice: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
  pongal: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80',
};

export const WEEKLY_MENU = [
  {
    dayIndex: 1,
    short: { en: 'Mon', ta: 'திங்' },
    full: { en: 'Monday', ta: 'திங்கள்' },
    meals: {
      breakfast: {
        en: 'Idiyappam & Thengaipal (5)',
        ta: 'இடியாப்பம் & தேங்காய்ப்பால் (5)',
        isNonVeg: false,
        image: PHOTOS.idly,
      },
      lunch: {
        en: 'Rice, Sambar, Poriyal, Rasam & Buttermilk',
        ta: 'சாதம், சாம்பார், பொரியல், ரசம் & மோர்',
        isNonVeg: false,
        image: PHOTOS.meals,
      },
      dinner: {
        en: 'Idly (4), Chicken Kuruma, Chutney',
        ta: 'இட்லி (4), சிக்கன் குருமா, சட்னி',
        isNonVeg: true,
        image: PHOTOS.nonVeg,
      },
    },
  },
  {
    dayIndex: 2,
    short: { en: 'Tue', ta: 'செவ்' },
    full: { en: 'Tuesday', ta: 'செவ்வாய்' },
    meals: {
      breakfast: {
        en: 'Semiya Upma & Chutney',
        ta: 'சேமியா உப்புமா & சட்னி',
        isNonVeg: false,
        image: PHOTOS.pongal,
      },
      lunch: {
        en: 'Rice, Kara Kulambu, Koottu, Appalam, Rasam & Buttermilk',
        ta: 'சாதம், காரக்குழம்பு, கூட்டு, அப்பளம், ரசம் & மோர்',
        isNonVeg: false,
        image: PHOTOS.meals,
      },
      dinner: {
        en: 'Chapati (4), Channa Kuruma',
        ta: 'சப்பாத்தி (4), சென்னா குருமா',
        isNonVeg: false,
        image: PHOTOS.chapati,
      },
    },
  },
  {
    dayIndex: 3,
    short: { en: 'Wed', ta: 'புத' },
    full: { en: 'Wednesday', ta: 'புதன்' },
    meals: {
      breakfast: {
        en: 'Idly, Chicken Kuruma',
        ta: 'இட்லி, சிக்கன் குருமா',
        isNonVeg: true,
        image: PHOTOS.idly,
      },
      lunch: {
        en: 'Variety Rice, Poriyal, Appalam, Pickle',
        ta: 'கலவை சாதம், பொரியல், அப்பளம், ஊறுகாய்',
        isNonVeg: false,
        image: PHOTOS.rice,
      },
      dinner: {
        en: 'Dosai (4), Sambar, Chutney',
        ta: 'தோசை (4), சாம்பார், சட்னி',
        isNonVeg: false,
        image: PHOTOS.dosa,
      },
    },
  },
  {
    dayIndex: 4,
    short: { en: 'Thu', ta: 'வியா' },
    full: { en: 'Thursday', ta: 'வியாழன்' },
    meals: {
      breakfast: {
        en: 'Pongal, Vadai, Chutney, Sambar',
        ta: 'பொங்கல், வடை, சட்னி, சாம்பார்',
        isNonVeg: false,
        image: PHOTOS.pongal,
      },
      lunch: {
        en: 'Rice, Kara Kulambu, Poriyal, Appalam, Rasam & Buttermilk',
        ta: 'சாதம், காரக்குழம்பு, பொரியல், அப்பளம், ரசம் & மோர்',
        isNonVeg: false,
        image: PHOTOS.meals,
      },
      dinner: {
        en: 'Noodles, Tomato Sauce, Chilli Sauce',
        ta: 'நூடுல்ஸ், தக்காளி சாஸ், சில்லி சாஸ்',
        isNonVeg: false,
        image: PHOTOS.noodles,
      },
    },
  },
  {
    dayIndex: 5,
    short: { en: 'Fri', ta: 'வெள்' },
    full: { en: 'Friday', ta: 'வெள்ளி' },
    meals: {
      breakfast: {
        en: 'Ravai Kitchidi, Chutney',
        ta: 'ரவை கிச்சடி, சட்னி',
        isNonVeg: false,
        image: PHOTOS.pongal,
      },
      lunch: {
        en: 'Rice, Sambar, Poriyal, Rasam & Buttermilk',
        ta: 'சாதம், சாம்பார், பொரியல், ரசம் & மோர்',
        isNonVeg: false,
        image: PHOTOS.meals,
      },
      dinner: {
        en: 'Idly, Vadacurry, Chutney',
        ta: 'இட்லி, வடகறி, சட்னி',
        isNonVeg: false,
        image: PHOTOS.idly,
      },
    },
  },
  {
    dayIndex: 6,
    short: { en: 'Sat', ta: 'சனி' },
    full: { en: 'Saturday', ta: 'சனி' },
    meals: {
      breakfast: {
        en: 'Poori, Urulaikilangu Masala',
        ta: 'பூரி, உருளைக்கிழங்கு மசாலா',
        isNonVeg: false,
        image: PHOTOS.poori,
      },
      lunch: {
        en: 'Rice, Keerai Kulambu, Poriyal, Rasam & Buttermilk',
        ta: 'சாதம், கீரை குழம்பு, பொரியல், ரசம் & மோர்',
        isNonVeg: false,
        image: PHOTOS.meals,
      },
      dinner: {
        en: 'Veg. Rice, Raitha',
        ta: 'வெஜ் சாதம், ரைத்தா',
        isNonVeg: false,
        image: PHOTOS.rice,
      },
    },
  },
  {
    dayIndex: 0,
    short: { en: 'Sun', ta: 'ஞாயி' },
    full: { en: 'Sunday', ta: 'ஞாயிறு' },
    meals: {
      breakfast: {
        en: 'Idly, Chutney, Sambar',
        ta: 'இட்லி, சட்னி, சாம்பார்',
        isNonVeg: false,
        image: PHOTOS.idly,
      },
      lunch: {
        en: 'Non-Veg Special',
        ta: 'அசைவ உணவு (Non-Veg)',
        isNonVeg: true,
        image: PHOTOS.nonVeg,
      },
      dinner: {
        en: 'Dosa, Peanut Chutney',
        ta: 'தோசை, நிலக்கடலை சட்னி',
        isNonVeg: false,
        image: PHOTOS.dosa,
      },
    },
  },
];
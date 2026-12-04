export const MESS_INFO = {
  name: { en: 'A.N. MESS', ta: 'ஏ.என். மெஸ்' },
  tagline: { en: 'Authentic Home-Style Food', ta: 'சுவையான வீட்டு உணவு' },
  heroImage:
    'https://commons.wikimedia.org/wiki/Special:FilePath/South_indian_meals_24.jpg?width=1200',
  phones: [
    { label: { en: 'Primary', ta: 'முதன்மை' }, display: '82202 02537', raw: '918220202537' },
    { label: { en: 'Alternate', ta: 'மாற்று எண்' }, display: '90030 61869', raw: '919003061869' },
  ],
  primaryWhatsapp: '918220202537',
};

export const HIGHLIGHTS = [
  {
    id: 'home',
    title: { en: '100% Home Style', ta: 'வீட்டு முறை சமையல்' },
    sub: { en: 'Light & wholesome', ta: 'ஆரோக்கியமான சுவை' },
  },
  {
    id: 'fresh',
    title: { en: 'Cooked Fresh', ta: 'தினமும் புதிதாக' },
    sub: { en: 'Every single meal', ta: 'மூன்று வேளையும்' },
  },
  {
    id: 'menu',
    title: { en: '7-Day Variety', ta: '7 நாள் தனி மெனு' },
    sub: { en: 'Veg & Non-Veg', ta: 'சைவம் & அசைவம்' },
  },
];

export const UI_TEXT = {
  today: { en: 'Today', ta: 'இன்று' },
  dayView: { en: 'Day View', ta: 'தினசரி' },
  fullWeek: { en: 'Full Week', ta: 'முழு வாரம்' },
  all: { en: 'All', ta: 'அனைத்தும்' },
  veg: { en: 'Veg', ta: 'சைவம்' },
  nonVeg: { en: 'Non-Veg', ta: 'அசைவம்' },
  upNext: { en: 'Up Next', ta: 'அடுத்த உணவு' },
  breakfast: { en: 'Breakfast', ta: 'காலை உணவு' },
  lunch: { en: 'Lunch', ta: 'மதிய உணவு' },
  dinner: { en: 'Dinner', ta: 'இரவு உணவு' },
  freshDaily: { en: 'Fresh Home Food Daily', ta: 'தினமும் சுவையான வீட்டு உணவு' },
  share: { en: 'Share', ta: 'பகிர்' },
  copied: { en: 'Link Copied!', ta: 'இணைப்பு நகலெடுக்கப்பட்டது!' },
  skipMealCta: { en: 'Skip Meal', ta: 'உணவு ரத்து' },
  noMatch: {
    en: 'No meals match this filter for the selected day.',
    ta: 'இந்த நாளில் தேர்ந்தெடுத்த வகை உணவு இல்லை.',
  },
  noticeTitle: { en: 'Kind Attention — Skip a Meal?', ta: 'கவனத்திற்கு — உணவு வேண்டாமா?' },
  noticeDesc: {
    en: 'Inform us before the cutoff time if you do not need food for a meal or a specific period.',
    ta: 'குறிப்பிட்ட வேளைக்கோ அல்லது நாட்களுக்கோ உணவு தேவையில்லை என்றால் நேரத்திற்கு முன் தெரிவிக்கவும்.',
  },
  singleMealTab: { en: 'Single Meal', ta: 'ஒரு வேளை' },
  periodTab: { en: 'Multiple Days', ta: 'பல நாட்கள்' },
  yourName: { en: 'Your Name (Optional)', ta: 'உங்கள் பெயர் (விருப்பம்)' },
  namePlaceholder: { en: 'e.g. Karthik / Room 204', ta: 'எ.கா. கார்த்திக்' },
  fromDate: { en: 'From Date', ta: 'தொடங்கும் தேதி' },
  toDate: { en: 'To Date', ta: 'முடியும் தேதி' },
  openNow: { en: 'Open now', ta: 'நேரம் உள்ளது' },
  cutoffPassed: { en: 'Today cutoff passed', ta: 'இன்று நேரம் முடிந்தது' },
  forTomorrow: { en: 'For tomorrow', ta: 'நாளைக்கு' },
  informWhatsapp: { en: 'Send on WhatsApp', ta: 'WhatsApp-ல் அனுப்பு' },
  sendLeaveWhatsapp: { en: 'Send Leave Notice on WhatsApp', ta: 'விடுப்பு தகவலை WhatsApp-ல் அனுப்பு' },
  callNow: { en: 'Call', ta: 'அழைக்க' },
  chooseNumber: { en: 'Call A.N. Mess', ta: 'ஏ.என். மெஸ்ஸை அழைக்க' },
  whatsapp: { en: 'WhatsApp', ta: 'வாட்ஸ்அப்' },
  cooperate: { en: 'Kindly Co-operate • Thank you', ta: 'ஒத்துழைப்புக்கு நன்றி' },
};

export const CANCELLATION_RULES = [
  {
    id: 'breakfast',
    cutoffHour: null,
    meal: { en: 'Breakfast', ta: 'காலை உணவு' },
    cutoff: { en: 'Inform before night', ta: 'முந்தைய இரவே தெரிவிக்கவும்' },
    waTemplate: {
      en: (name) =>
        `Hello A.N. Mess${name ? ` (from ${name})` : ''}, I will not need Breakfast tomorrow. Please note.`,
      ta: (name) =>
        `வணக்கம் ஏ.என். மெஸ்${name ? ` (${name})` : ''}, எனக்கு நாளை காலை உணவு தேவையில்லை. குறித்துக்கொள்ளவும்.`,
    },
  },
  {
    id: 'lunch',
    cutoffHour: 11,
    meal: { en: 'Lunch', ta: 'மதிய உணவு' },
    cutoff: { en: 'Inform before 11:00 AM', ta: 'காலை 11:00 மணிக்கு முன்' },
    waTemplate: {
      en: (name) =>
        `Hello A.N. Mess${name ? ` (from ${name})` : ''}, I will not need Lunch today. Please note.`,
      ta: (name) =>
        `வணக்கம் ஏ.என். மெஸ்${name ? ` (${name})` : ''}, எனக்கு இன்று மதிய உணவு தேவையில்லை. குறித்துக்கொள்ளவும்.`,
    },
  },
  {
    id: 'dinner',
    cutoffHour: 17,
    meal: { en: 'Dinner', ta: 'இரவு உணவு' },
    cutoff: { en: 'Inform before 5:00 PM', ta: 'மாலை 5:00 மணிக்கு முன்' },
    waTemplate: {
      en: (name) =>
        `Hello A.N. Mess${name ? ` (from ${name})` : ''}, I will not need Dinner today. Please note.`,
      ta: (name) =>
        `வணக்கம் ஏ.என். மெஸ்${name ? ` (${name})` : ''}, எனக்கு இன்று இரவு உணவு தேவையில்லை. குறித்துக்கொள்ளவும்.`,
    },
  },
];

// Authentic South Indian dish photos from Wikimedia Commons
const PHOTOS = {
  idiyappam:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Thengapaal_Idiyappam.jpg?width=800',
  meals:
    'https://commons.wikimedia.org/wiki/Special:FilePath/South_indian_meals_24.jpg?width=800',
  idly:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Idli_with_sambar_and_chutney.jpg?width=800',
  dosa:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Dosa_Sambar_Chutney.jpg?width=800',
  semiya:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Semiya_Upma.jpg?width=800',
  kitchidi:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Rava_Upma_(Suji_or_Semolina_Upma).JPG?width=800',
  pongal:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Pongal_with_vadai.jpg?width=800',
  poori:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Poori_Masala_Tamil_Nadu.jpg?width=800',
  chapati:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Chapati_kuruma.jpg?width=800',
  chicken:
    'https://commons.wikimedia.org/wiki/Special:FilePath/South_Indian_Chicken_curry.jpg?width=800',
  varietyRice:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Lemon_rice.jpg?width=800',
  vegRice:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Indian_Veg_Pulao.jpg?width=800',
  noodles:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Veg_Hakka_Noodles.jpg?width=800',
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
        image: PHOTOS.idiyappam,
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
        image: PHOTOS.chicken,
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
        image: PHOTOS.semiya,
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
        image: PHOTOS.varietyRice,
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
        image: PHOTOS.kitchidi,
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
        image: PHOTOS.vegRice,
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
        image: PHOTOS.chicken,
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
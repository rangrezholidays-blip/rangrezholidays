// Central SEO metadata for every page on the site.
// Used by each page component via generateMetadata() to set a unique
// title, meta description and canonical URL instead of relying
// on the single static tags in index.html.

export const SITE_URL = 'https://www.rangrezholidays.com';

export interface SeoEntry {
  title: string;
  description: string;
  path: string; // path relative to SITE_URL, starting with /
  /** 5-8 search phrases for <meta name="keywords">; the first is the page's primary keyword. */
  keywords?: readonly string[];
  /** Keyword-led <h1> when the display title in the data file is not search-friendly. */
  h1?: string;
}

// ---- Static pages ----
export const STATIC_SEO: Record<string, SeoEntry> = {
  home: {
    title: 'Tour Packages from Delhi with Driver | Rangrez Holidays',
    description:
      'Private tour packages from Delhi with your own car and driver: Golden Triangle, same-day Taj Mahal, Rajasthan, Char Dham and Himachal. Get a free plan today.',
    path: '/',
    keywords: ['tour packages from delhi', 'private india tours', 'golden triangle tour', 'same day agra tour from delhi', 'taxi service delhi', 'india tour with driver', 'delhi se tour package'],
  },
  tours: {
    title: 'India Tour Packages from Delhi | Private Tours | Rangrez',
    description:
      'Private India tour packages from Delhi: Golden Triangle, Rajasthan, Jaisalmer, Udaipur, Char Dham, Rishikesh, Shimla Manali and Spiti. Get a free custom quote.',
    path: '/tours',
    keywords: ['india tour packages from delhi', 'private tour packages india', 'north india tour package', 'golden triangle tour package', 'rajasthan tour package', 'char dham yatra package', 'delhi se tour package'],
  },
  destinations: {
    title: 'North India Destinations & Travel Guides | Rangrez Holidays',
    description:
      'Plan trips to Delhi, Agra, Rajasthan, Uttarakhand and Himachal Pradesh: top sights, best time to visit and private tour options with a driver. Enquire now.',
    path: '/destinations',
    keywords: ['north india destinations', 'places to visit in north india', 'delhi agra jaipur tour', 'rajasthan uttarakhand himachal tours', 'india travel guide', 'north india ghumne ki jagah'],
  },
  taxi: {
    title: 'Taxi Service in Delhi & Outstation Cabs | Rangrez Holidays',
    description:
      'Taxi service in Delhi for airport transfers, local trips and outstation cabs to Agra, Jaipur, Haridwar, Shimla and Manali. Sedan, Innova, Tempo Traveller.',
    path: '/taxi',
    keywords: ['taxi service in delhi', 'outstation cab from delhi', 'delhi airport taxi', 'innova crysta on rent delhi', 'one way taxi delhi', 'delhi se outstation taxi', 'car rental with driver delhi'],
  },
  contact: {
    title: 'Contact Us — Plan Your Custom India Trip | Rangrez',
    description:
      'Contact Rangrez Holidays to plan a private India tour or book a taxi with driver from Delhi. Send your dates by form, call us, or enquire on WhatsApp today.',
    path: '/contact',
    keywords: ['contact rangrez holidays', 'india tour enquiry', 'plan india trip', 'delhi travel agent contact', 'taxi booking delhi whatsapp'],
  },
};

// ---- Tour detail pages (/tour/:tourId) ----
export const TOUR_SEO: Record<string, SeoEntry> = {
  'golden-triangle-classic': {
    title: "Golden Triangle Tour 6 Days (5 Nights): Private Package",
    description:
      "Golden Triangle tour package: 6 days, 5 nights covering Delhi, Agra's Taj Mahal and Jaipur by private car with driver and local guides. Get a custom quote.",
    path: '/tour/golden-triangle-classic',
    keywords: ['golden triangle tour 6 days', 'golden triangle tour package', 'delhi agra jaipur tour', 'golden triangle tour 5 nights 6 days', 'taj mahal sunrise tour', 'private golden triangle tour'],
    h1: 'Golden Triangle Tour 6 Days: Delhi, Agra & Jaipur',
  },
  'golden-triangle-tour-3-days': {
    title: 'Golden Triangle Tour 3 Days: Delhi, Agra, Jaipur | Rangrez',
    description:
      'Golden Triangle tour in 3 days and 2 nights: Delhi, the Taj Mahal and Agra Fort, and Jaipur’s Amber Fort by private car with driver and guides. Enquire now.',
    path: '/tour/golden-triangle-tour-3-days',
    keywords: ['golden triangle tour 3 days', 'delhi agra jaipur 3 days', 'golden triangle tour 2 nights 3 days', 'short golden triangle tour', 'delhi agra jaipur tour package'],
  },
  'golden-triangle-tour-4-days': {
    title: 'Golden Triangle Tour 4 Days (3 Nights) by Private Car',
    description:
      'A 4-day Golden Triangle tour: a night each in Delhi, Agra and Jaipur, Taj Mahal sunrise, Fatehpur Sikri and Amber Fort, with car, driver and guides. Enquire.',
    path: '/tour/golden-triangle-tour-4-days',
    keywords: ['golden triangle tour 4 days', 'golden triangle tour 3 nights 4 days', 'delhi agra jaipur 4 days', 'fatehpur sikri tour', 'private golden triangle tour'],
  },
  'golden-triangle-tour-4-nights-5-days': {
    title: 'Golden Triangle Tour 4 Nights 5 Days | Delhi Agra Jaipur',
    description:
      'Golden Triangle tour 4 nights 5 days: Delhi, a night in Agra for the Taj at sunrise and two nights in Jaipur, by private car with driver and guides. Enquire.',
    path: '/tour/golden-triangle-tour-4-nights-5-days',
    keywords: ['golden triangle tour 4 nights 5 days', 'golden triangle tour 5 days', 'delhi agra jaipur 5 days', 'golden triangle tour package', 'private car golden triangle'],
  },
  'rajasthan-royal-heritage': {
    title: "Rajasthan Tour Package from Delhi: 10 Days by Private Car",
    description:
      "Rajasthan tour from Delhi in 10 days: Jaipur, Pushkar, Jodhpur, Jaisalmer desert camp, Ranakpur and Udaipur by private car and driver. Get a custom quote.",
    path: '/tour/rajasthan-royal-heritage',
    keywords: ['rajasthan tour package from delhi', 'rajasthan tour 10 days', 'jaipur jodhpur jaisalmer udaipur tour', 'rajasthan trip by car', 'rajasthan ghumne ka package', 'private rajasthan tour'],
    h1: 'Rajasthan Tour Package from Delhi: 10 Days',
  },
  'char-dham-yatra-sacred': {
    title: "Char Dham Yatra Package from Delhi 2027 | 12 Days",
    description:
      "Char Dham Yatra 2027 from Delhi: 12 days to Yamunotri, Gangotri, Kedarnath and Badrinath by private vehicle, with registration and heli help. Enquire now.",
    path: '/tour/char-dham-yatra-sacred',
    keywords: ['char dham yatra package from delhi', 'char dham yatra 2027', 'char dham yatra 12 days', 'yamunotri gangotri kedarnath badrinath', 'char dham yatra delhi se', 'char dham taxi package'],
    h1: 'Char Dham Yatra Package from Delhi: 12 Days',
  },
  'same-day-agra-taj-mahal': {
    title: "Same Day Agra Tour from Delhi by Car | Taj Mahal Day Trip",
    description:
      "Taj Mahal day trip from Delhi by private car: Taj Mahal, Agra Fort and Mehtab Bagh with a guide, Delhi NCR pickup and drop. Closed Fridays. Enquire now.",
    path: '/tour/same-day-agra-taj-mahal',
    keywords: ['same day agra tour from delhi', 'taj mahal day trip from delhi', 'delhi to agra day tour by car', 'taj mahal tour by car', 'delhi se agra ek din ka tour', 'agra fort tour'],
    h1: 'Same Day Agra Tour from Delhi: Taj Mahal by Car',
  },
  'same-day-delhi-heritage': {
    title: "Delhi Darshan by Car: Private Delhi Sightseeing Tour",
    description:
      "Delhi sightseeing tour by private car: Old Delhi rickshaw ride, Jama Masjid, India Gate, Humayun’s Tomb and Qutub Minar in 8-9 hours. Get a custom quote.",
    path: '/tour/same-day-delhi-heritage',
    keywords: ['delhi darshan by car', 'delhi sightseeing tour', 'old delhi tour', 'private delhi city tour', 'delhi ghumne ki jagah', 'delhi full day tour'],
    h1: 'Delhi Darshan by Car: Same Day Delhi Sightseeing Tour',
  },
  'same-day-jaipur-pink-city': {
    title: "Jaipur Day Trip from Delhi by Car | Private Tour",
    description:
      "Jaipur day trip from Delhi by private car via the expressway: Amber Fort, Hawa Mahal, City Palace and Jal Mahal, back in Delhi the same night. Enquire now.",
    path: '/tour/same-day-jaipur-pink-city',
    keywords: ['jaipur day trip from delhi', 'delhi to jaipur same day tour', 'jaipur tour by car', 'amber fort tour', 'delhi se jaipur ek din'],
    h1: 'Jaipur Day Trip from Delhi by Private Car',
  },
  'same-day-mathura-vrindavan': {
    title: "Mathura Vrindavan Tour Package: One Day Trip from Delhi",
    description:
      "Mathura Vrindavan one day trip from Delhi by private car: Krishna Janmabhoomi, Dwarkadhish, Banke Bihari, ISKCON and Prem Mandir lighting. Get a custom quote.",
    path: '/tour/same-day-mathura-vrindavan',
    keywords: ['mathura vrindavan tour package', 'mathura vrindavan one day trip from delhi', 'vrindavan tour by car', 'banke bihari darshan', 'delhi se mathura vrindavan'],
    h1: 'Mathura Vrindavan Tour: One Day Trip from Delhi',
  },
  'himachal-shimla-manali-delight': {
    title: "Shimla Manali Tour Package from Delhi: 7 Days by Car",
    description:
      "Shimla Manali tour package from Delhi: 7 days with Kufri, Kullu, Solang Valley, Atal Tunnel and Sissu by private car and hill driver. Get a custom quote.",
    path: '/tour/himachal-shimla-manali-delight',
    keywords: ['shimla manali tour package from delhi', 'shimla manali 7 days', 'himachal tour by car', 'solang valley atal tunnel tour', 'shimla manali trip delhi se', 'manali tour package'],
    h1: 'Shimla Manali Tour Package from Delhi: 7 Days',
  },
  'himachal-spiti-valley-adventure': {
    title: "Spiti Valley Tour Package: 8-Day Shimla to Manali Trip",
    description:
      "Spiti Valley tour package: 8 days from Shimla via Kinnaur, Kaza, Key Monastery, Kunzum Pass and Chandratal to Manali by private SUV. Get a custom quote.",
    path: '/tour/himachal-spiti-valley-adventure',
    keywords: ['spiti valley tour package', 'spiti valley road trip', 'kaza chandratal tour', 'shimla to manali via spiti', 'spiti valley 8 days'],
    h1: 'Spiti Valley Tour Package: 8 Days, Shimla to Manali',
  },
  'jaisalmer-desert-safari': {
    title: "Jaisalmer Tour Package: 4 Days with Desert Camp",
    description:
      "Jaisalmer tour package, 4 days: Jaisalmer Fort, Patwon ki Haveli, Kuldhara and a night at a Sam or Khuri dune camp with camel ride. Get a custom quote.",
    path: '/tour/jaisalmer-desert-safari',
    keywords: ['jaisalmer tour package', 'jaisalmer desert camp', 'sam sand dunes camel safari', 'jaisalmer fort tour', 'jaisalmer 4 days'],
  },
  'udaipur-lake-city': {
    title: "Udaipur Tour Package & Honeymoon Trip: 4 Days",
    description:
      "Udaipur tour package and honeymoon trip: City Palace, Lake Pichola boat ride, Sajjangarh sunset and a Kumbhalgarh-Ranakpur day trip. Get a custom quote.",
    path: '/tour/udaipur-lake-city',
    keywords: ['udaipur tour package', 'udaipur honeymoon package', 'lake pichola boat ride', 'kumbhalgarh ranakpur day trip', 'udaipur 4 days'],
  },
  'haridwar-rishikesh-spiritual': {
    title: "Rishikesh Tour Package: Haridwar Rishikesh from Delhi",
    description:
      "Haridwar Rishikesh tour package from Delhi, 3 days by private car: Har Ki Pauri and Parmarth Ganga Aarti, Ram Jhula and optional rafting. Get a custom quote.",
    path: '/tour/haridwar-rishikesh-spiritual',
    keywords: ['haridwar rishikesh tour package', 'rishikesh tour package from delhi', 'ganga aarti haridwar', 'rishikesh rafting trip', 'haridwar rishikesh delhi se', 'rishikesh 3 days'],
  },
  'kedarnath-badrinath-do-dham': {
    title: "Do Dham Yatra Package: Kedarnath Badrinath 6 Days",
    description:
      "Do Dham yatra package: Kedarnath and Badrinath in 6 days from Haridwar or Delhi, trek or helicopter, Mana village and registration help. Enquire now.",
    path: '/tour/kedarnath-badrinath-do-dham',
    keywords: ['do dham yatra package', 'kedarnath badrinath yatra', 'kedarnath helicopter package', 'do dham yatra from haridwar', 'kedarnath badrinath delhi se', 'do dham 6 days'],
  },
  'manali-honeymoon': {
    title: "Manali Honeymoon Package from Delhi: 5 Days by Car",
    description:
      "Manali honeymoon package from Delhi: 5 days by private car with Solang Valley, Atal Tunnel, Sissu, Old Manali and candlelight dinner options. Get a quote.",
    path: '/tour/manali-honeymoon',
    keywords: ['manali honeymoon package from delhi', 'manali honeymoon 5 days', 'couple trip to manali', 'solang valley honeymoon', 'manali honeymoon package delhi se'],
  },
  'nainital-hill-escape': {
    title: "Nainital Tour Package from Delhi: 3 Days by Car",
    description:
      "Nainital tour package from Delhi, 3 days by private car: Naini Lake boat ride, Snow View Point, Bhimtal and Sattal, with Mukteshwar option. Enquire now.",
    path: '/tour/nainital-hill-escape',
    keywords: ['nainital tour package from delhi', 'nainital 3 days', 'nainital bhimtal trip', 'nainital trip by car', 'nainital ghumne ka package'],
  },
  'mussoorie-weekend': {
    title: "Mussoorie Tour Package from Delhi: 3-Day Weekend",
    description:
      "Mussoorie tour package from Delhi, 3 days by private car: Mall Road, Landour, Dhanaulti, Surkanda Devi, Kempty Falls and Dehradun stops. Get a custom quote.",
    path: '/tour/mussoorie-weekend',
    keywords: ['mussoorie tour package from delhi', 'mussoorie weekend trip', 'mussoorie dhanaulti landour', 'mussoorie trip by car', 'delhi se mussoorie trip'],
  },
};

// ---- Destination detail pages (/destination/:destinationId) ----
export const DESTINATION_SEO: Record<string, SeoEntry> = {
  delhi: {
    title: 'Delhi Tour Packages & Sightseeing Tours | Rangrez Holidays',
    description:
      "Delhi tour packages and private sightseeing by car: Red Fort, Qutub Minar, Humayun's Tomb, Old Delhi and India Gate, plus day trips to Agra. Enquire now.",
    path: '/destination/delhi',
    keywords: ['delhi tour packages', 'delhi sightseeing tour', 'delhi city tour by car', 'old delhi tour', 'delhi ghumne ki jagah', 'delhi agra day trip'],
  },
  agra: {
    title: 'Agra Tour Package & Taj Mahal Tours from Delhi | Rangrez',
    description:
      'Agra tour packages from Delhi: Taj Mahal at sunrise, Agra Fort and Fatehpur Sikri by private car, as a same-day trip or overnight. Get a free custom quote.',
    path: '/destination/agra',
    keywords: ['agra tour package', 'taj mahal tour from delhi', 'agra sightseeing', 'fatehpur sikri tour', 'agra ghumne ki jagah', 'taj mahal sunrise tour'],
  },
  rajasthan: {
    title: 'Rajasthan Tour Package | Private Trips from Delhi | Rangrez',
    description:
      'Private Rajasthan tour packages from Delhi: Jaipur, Jodhpur, Jaisalmer desert camps, Udaipur lakes and Pushkar, with your own car and driver. Get a free quote.',
    path: '/destination/rajasthan',
    keywords: ['rajasthan tour packages from delhi', 'rajasthan trip by car', 'jaipur udaipur jodhpur jaisalmer tour', 'rajasthan holiday package', 'rajasthan ghumne ka plan', 'private rajasthan tour'],
  },
  uttarakhand: {
    title: 'Uttarakhand Tour Packages: Char Dham, Rishikesh & Nainital',
    description:
      'Uttarakhand tour packages from Delhi: Char Dham and Do Dham Yatra, Haridwar, Rishikesh, Nainital and Mussoorie, by private car or Tempo Traveller. Enquire now.',
    path: '/destination/uttarakhand',
    keywords: ['uttarakhand tour packages', 'char dham yatra from delhi', 'haridwar rishikesh tour', 'nainital mussoorie trip', 'uttarakhand trip delhi se', 'do dham yatra'],
  },
  himachal: {
    title: 'Himachal Tour Package: Shimla, Manali & Spiti | Rangrez',
    description:
      'Himachal tour packages from Delhi: Shimla Manali, Manali honeymoon trips and Spiti Valley road trips with experienced mountain drivers. Get a free custom quote.',
    path: '/destination/himachal',
    keywords: ['himachal tour packages from delhi', 'shimla manali tour', 'spiti valley tour', 'manali honeymoon trip', 'himachal trip delhi se', 'himachal by car'],
  },
};

// ---- Travel style detail pages (/travel-style/:styleId) ----
export const TRAVEL_STYLE_SEO: Record<string, SeoEntry> = {
  family: {
    title: 'Family Tour Packages from Delhi | Rangrez Holidays',
    description:
      'Family tour packages from Delhi by private car: child seats on request, senior-friendly pacing, family rooms and stops when you need them. Enquire on WhatsApp.',
    path: '/travel-style/family',
    keywords: ['family tour packages from delhi', 'family holiday india', 'family trip by car india', 'senior citizen tour india', 'family ke saath tour package'],
  },
  honeymoon: {
    title: 'Honeymoon Packages from Delhi | Rangrez Holidays',
    description:
      'Honeymoon packages from Delhi with a private car and driver: Udaipur boat rides, candlelight dinners, Taj Mahal at sunrise and Manali snow. Enquire on WhatsApp.',
    path: '/travel-style/honeymoon',
    keywords: ['honeymoon packages from delhi', 'honeymoon packages india', 'udaipur honeymoon', 'manali honeymoon package', 'couple tour package delhi se'],
  },
  friends: {
    title: 'Friends & Adventure Road Trips India | Rangrez',
    description:
      'Private group road trips for friends: Thar Desert dune drives, Rishikesh rafting, highway food trails and custom routes from Delhi. Enquire on WhatsApp today.',
    path: '/travel-style/friends',
    keywords: ['friends road trip india', 'group trip from delhi', 'rishikesh rafting trip', 'jaisalmer desert trip', 'dosto ke saath trip'],
  },
  solo: {
    title: 'Solo Travel Packages from Delhi | Rangrez Holidays',
    description:
      'Solo travel packages from Delhi with a private car and a trusted driver: flexible plans, hotels you choose and help on WhatsApp throughout. Enquire on WhatsApp.',
    path: '/travel-style/solo',
    keywords: ['solo travel packages from delhi', 'solo trip india', 'solo female travel india with driver', 'private driver india solo', 'solo trip delhi se'],
  },
  corporate: {
    title: 'Corporate Tour Packages from Delhi | Rangrez Holidays',
    description:
      'Corporate tour packages from Delhi: offsites, team trips and MICE transport with sedans, Innovas and Tempo Travellers, planned around your agenda. Enquire now.',
    path: '/travel-style/corporate',
    keywords: ['corporate tour packages from delhi', 'corporate offsite india', 'mice travel delhi', 'team outing from delhi', 'corporate cab service delhi'],
  },
};

export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
// ---- Keywords for pages whose title/description live elsewhere ----
// One primary keyword first, then close variants (Hinglish where Indian travellers search that way).
export const PAGE_KEYWORDS = {
  goldenTriangle: [
    'golden triangle tour packages',
    'golden triangle tour from delhi',
    'delhi agra jaipur tour package',
    'golden triangle tour 5 days',
    'golden triangle tour 3 days',
    'private golden triangle tour with driver',
  ],
  ukLanding: [
    'india tours from uk',
    'india holidays from uk',
    'private india tour for british travellers',
    'golden triangle tour from uk',
    'india e-visa uk citizens tour',
    'tailor made india tours uk',
  ],
  tempoTraveller: [
    'tempo traveller on rent in delhi',
    'tempo traveller hire delhi',
    '12 seater tempo traveller delhi',
    '17 seater tempo traveller',
    'tempo traveller for char dham yatra',
    'delhi me tempo traveller kiraye par',
  ],
} as const satisfies Record<string, readonly string[]>;

/** Keywords per outstation taxi route (/taxi/:routeId), keyed by route id. */
export const TAXI_ROUTE_KEYWORDS: Record<string, string[]> = {
  'delhi-to-agra': ['delhi to agra taxi', 'delhi to agra cab', 'delhi to agra one way taxi', 'same day agra trip by car', 'delhi se agra taxi', 'delhi agra distance by road'],
  'delhi-to-jaipur': ['delhi to jaipur taxi', 'delhi to jaipur cab', 'delhi to jaipur one way taxi', 'delhi jaipur round trip car', 'delhi se jaipur taxi', 'delhi to jaipur distance by road'],
  'delhi-to-haridwar': ['delhi to haridwar taxi', 'delhi to haridwar cab', 'haridwar one way taxi from delhi', 'ganga aarti trip by car', 'delhi se haridwar taxi', 'delhi to haridwar distance'],
  'delhi-to-rishikesh': ['delhi to rishikesh taxi', 'delhi to rishikesh cab', 'rishikesh one way taxi from delhi', 'rishikesh weekend trip by car', 'delhi se rishikesh taxi', 'delhi to rishikesh distance'],
  'delhi-to-chandigarh': ['delhi to chandigarh taxi', 'delhi to chandigarh cab', 'delhi chandigarh one way taxi', 'chandigarh round trip car', 'delhi se chandigarh taxi', 'delhi to chandigarh distance'],
  'delhi-to-shimla': ['delhi to shimla taxi', 'delhi to shimla cab', 'shimla one way taxi from delhi', 'shimla kufri trip by car', 'delhi se shimla taxi', 'delhi to shimla distance by road'],
  'delhi-to-manali': ['delhi to manali taxi', 'delhi to manali cab', 'manali innova from delhi', 'tempo traveller delhi to manali', 'delhi se manali taxi', 'delhi to manali distance by road'],
  'delhi-to-mussoorie': ['delhi to mussoorie taxi', 'delhi to mussoorie cab', 'mussoorie weekend trip by car', 'delhi dehradun expressway taxi', 'delhi se mussoorie taxi', 'delhi to mussoorie distance'],
  'delhi-to-nainital': ['delhi to nainital taxi', 'delhi to nainital cab', 'nainital one way taxi from delhi', 'kainchi dham taxi from delhi', 'delhi se nainital taxi', 'delhi to nainital distance by road'],
  'delhi-to-amritsar': ['delhi to amritsar taxi', 'delhi to amritsar cab', 'golden temple trip by car', 'wagah border taxi', 'delhi se amritsar taxi', 'delhi to amritsar distance by road'],
  'delhi-to-vrindavan': ['delhi to vrindavan taxi', 'delhi to mathura vrindavan cab', 'vrindavan same day trip by car', 'banke bihari darshan taxi', 'delhi se vrindavan taxi', 'delhi to vrindavan distance'],
  'delhi-to-kedarnath': ['delhi to kedarnath distance', 'delhi to kedarnath taxi', 'kedarnath yatra taxi from delhi', 'delhi to sonprayag cab', 'delhi se kedarnath taxi', 'kedarnath tempo traveller'],
};

/** Keywords for the German, French and Spanish pages, in each page's own language. */
export const LOCALE_KEYWORDS: Record<'de' | 'fr' | 'es', { home: string[]; tours: Record<string, string[]> }> = {
  de: {
    home: ['indien rundreise mit privatem fahrer', 'indien rundreise individuell', 'nordindien reise', 'taj mahal reise', 'rajasthan rundreise', 'indien mit fahrer'],
    tours: {
      'golden-triangle-classic': ['goldenes dreieck indien', 'goldenes dreieck rundreise', 'delhi agra jaipur reise', 'goldenes dreieck mit fahrer', 'indien rundreise 6 tage'],
      'rajasthan-royal-heritage': ['rajasthan rundreise', 'rajasthan rundreise 10 tage', 'rajasthan mit fahrer', 'jaipur jodhpur udaipur reise', 'rajasthan privatreise'],
      'same-day-agra-taj-mahal': ['taj mahal tagesausflug ab delhi', 'agra tagesausflug', 'taj mahal ausflug mit fahrer', 'delhi agra tagestour', 'taj mahal privattour'],
      'same-day-delhi-heritage': ['delhi stadtrundfahrt', 'delhi sehenswürdigkeiten', 'alt-delhi tour', 'delhi tagestour mit fahrer', 'delhi privattour'],
      'haridwar-rishikesh-spiritual': ['rishikesh reise', 'haridwar rishikesh ab delhi', 'ganga aarti haridwar', 'rishikesh yoga reise', 'rishikesh 3 tage'],
      'himachal-shimla-manali-delight': ['shimla manali rundreise', 'himachal rundreise', 'manali reise ab delhi', 'shimla manali mit fahrer', 'himalaya rundreise indien'],
    },
  },
  fr: {
    home: ['circuit inde avec chauffeur', 'voyage inde sur mesure', 'circuit inde du nord', 'voyage taj mahal', 'circuit rajasthan', 'inde chauffeur privé'],
    tours: {
      'golden-triangle-classic': ['triangle d\'or inde', 'circuit triangle d\'or', 'delhi agra jaipur circuit', 'triangle d\'or avec chauffeur', 'circuit inde 6 jours'],
      'rajasthan-royal-heritage': ['circuit rajasthan', 'circuit rajasthan 10 jours', 'voyage rajasthan avec chauffeur', 'jaipur jodhpur udaipur circuit', 'rajasthan sur mesure'],
      'same-day-agra-taj-mahal': ['excursion taj mahal depuis delhi', 'excursion agra une journée', 'taj mahal avec chauffeur', 'visite taj mahal depuis delhi', 'agra en voiture privée'],
      'same-day-delhi-heritage': ['visite de delhi', 'delhi en une journée', 'vieux delhi visite', 'delhi avec chauffeur privé', 'visite guidée delhi'],
      'haridwar-rishikesh-spiritual': ['voyage rishikesh', 'haridwar rishikesh depuis delhi', 'ganga aarti haridwar', 'rishikesh yoga voyage', 'rishikesh 3 jours'],
      'himachal-shimla-manali-delight': ['circuit shimla manali', 'voyage himachal pradesh', 'manali depuis delhi', 'shimla manali avec chauffeur', 'circuit himalaya inde'],
    },
  },
  es: {
    home: ['viaje a india con chófer privado', 'viaje a india a medida', 'circuito norte de india', 'viaje taj mahal', 'viaje rajastán', 'india con conductor'],
    tours: {
      'golden-triangle-classic': ['triángulo de oro india', 'circuito triángulo de oro', 'delhi agra jaipur viaje', 'triángulo de oro con chófer', 'viaje india 6 días'],
      'rajasthan-royal-heritage': ['viaje a rajastán', 'rajastán 10 días', 'rajastán con chófer', 'jaipur jodhpur udaipur viaje', 'circuito rajastán privado'],
      'same-day-agra-taj-mahal': ['excursión taj mahal desde delhi', 'excursión agra un día', 'taj mahal con chófer', 'visita taj mahal desde delhi', 'agra en coche privado'],
      'same-day-delhi-heritage': ['tour por delhi', 'delhi en un día', 'vieja delhi tour', 'delhi con chófer privado', 'visita guiada delhi'],
      'haridwar-rishikesh-spiritual': ['viaje a rishikesh', 'rishikesh y haridwar desde delhi', 'ganga aarti haridwar', 'rishikesh yoga viaje', 'rishikesh 3 días'],
      'himachal-shimla-manali-delight': ['viaje shimla manali', 'viaje himachal pradesh', 'manali desde delhi', 'shimla manali con chófer', 'circuito himalaya india'],
    },
  },
};

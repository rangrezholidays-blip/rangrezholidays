// Central SEO metadata for every page on the site.
// Used by each page component via generateMetadata() to set a unique
// title, meta description and canonical URL instead of relying
// on the single static tags in index.html.

export const SITE_URL = 'https://www.rangrezholidays.com';

export interface SeoEntry {
  title: string;
  description: string;
  path: string; // path relative to SITE_URL, starting with /
}

// ---- Static pages ----
export const STATIC_SEO: Record<string, SeoEntry> = {
  home: {
    title: 'Private India Tours & Delhi Taxi Service | Rangrez Holidays',
    description:
      'Golden Triangle, Rajasthan, Himachal and Char Dham private tours from Delhi with your own driver, plus outstation taxis and Tempo Travellers. Enquire now.',
    path: '/',
  },
  tours: {
    title: 'India Tour Packages from Delhi | Private Tours | Rangrez',
    description:
      'Private India tour packages from Delhi: Golden Triangle, Rajasthan, Jaisalmer, Udaipur, Char Dham, Rishikesh, Shimla Manali and Spiti. Get a free custom quote.',
    path: '/tours',
  },
  destinations: {
    title: 'North India Destinations & Travel Guides | Rangrez Holidays',
    description:
      'Plan trips to Delhi, Agra, Rajasthan, Uttarakhand and Himachal Pradesh: top sights, best time to visit and private tour options with a driver. Enquire now.',
    path: '/destinations',
  },
  taxi: {
    title: 'Taxi Service in Delhi & Outstation Cabs | Rangrez Holidays',
    description:
      'Taxi service in Delhi for airport transfers, local trips and outstation cabs to Agra, Jaipur, Haridwar, Shimla and Manali. Sedan, Innova, Tempo Traveller.',
    path: '/taxi',
  },
  reviews: {
    title: 'Customer Reviews & Traveler Stories | Rangrez Holidays',
    description:
      'Read real traveler experiences with Rangrez Holidays — private India tours, chauffeur service and Char Dham Yatra reviews from recent guests.',
    path: '/reviews',
  },
  contact: {
    title: 'Contact Us — Plan Your Custom India Trip | Rangrez',
    description:
      'Get in touch with Rangrez Holidays to plan a custom India tour or chauffeur taxi booking. Fast response via form, WhatsApp or phone.',
    path: '/contact',
  },
  travelStyles: {
    title: 'Tours by Travel Style — Family, Honeymoon & More | Rangrez',
    description:
      "Find the right India trip for your travel style: family holidays, honeymoons, friends' road trips, solo travel, and corporate retreats.",
    path: '/travel-styles',
  },
};

// ---- Tour detail pages (/tour/:tourId) ----
export const TOUR_SEO: Record<string, SeoEntry> = {
  'golden-triangle-classic': {
    title: "Golden Triangle Tour 6 Days (5 Nights): Private Package",
    description:
      "Golden Triangle tour package: 6 days, 5 nights covering Delhi, Agra's Taj Mahal and Jaipur by private car with driver and local guides. Get a custom quote.",
    path: '/tour/golden-triangle-classic',
  },
  'golden-triangle-tour-3-days': {
    title: 'Golden Triangle Tour 3 Days: Delhi, Agra, Jaipur | Rangrez',
    description:
      'Golden Triangle tour in 3 days and 2 nights: Delhi, the Taj Mahal and Agra Fort, and Jaipur’s Amber Fort by private car with driver and guides. Enquire now.',
    path: '/tour/golden-triangle-tour-3-days',
  },
  'golden-triangle-tour-4-days': {
    title: 'Golden Triangle Tour 4 Days (3 Nights) by Private Car',
    description:
      'A 4-day Golden Triangle tour: a night each in Delhi, Agra and Jaipur, Taj Mahal sunrise, Fatehpur Sikri and Amber Fort, with car, driver and guides. Enquire now.',
    path: '/tour/golden-triangle-tour-4-days',
  },
  'golden-triangle-tour-4-nights-5-days': {
    title: 'Golden Triangle Tour 4 Nights 5 Days | Delhi Agra Jaipur',
    description:
      'Golden Triangle tour 4 nights 5 days: Delhi, a night in Agra for the Taj at sunrise, and two nights in Jaipur, by private car with driver and guides. Enquire now.',
    path: '/tour/golden-triangle-tour-4-nights-5-days',
  },
  'rajasthan-royal-heritage': {
    title: "Rajasthan Tour Package from Delhi: 10 Days by Private Car",
    description:
      "Rajasthan tour from Delhi in 10 days: Jaipur, Pushkar, Jodhpur, Jaisalmer desert camp, Ranakpur and Udaipur by private car and driver. Get a custom quote.",
    path: '/tour/rajasthan-royal-heritage',
  },
  'char-dham-yatra-sacred': {
    title: "Char Dham Yatra Package from Delhi 2027 | 12 Days",
    description:
      "Char Dham Yatra 2027 from Delhi: 12 days to Yamunotri, Gangotri, Kedarnath and Badrinath by private vehicle, with registration and heli help. Enquire now.",
    path: '/tour/char-dham-yatra-sacred',
  },
  'same-day-agra-taj-mahal': {
    title: "Same Day Agra Tour from Delhi by Car | Taj Mahal Day Trip",
    description:
      "Taj Mahal day trip from Delhi by private car: Taj Mahal, Agra Fort and Mehtab Bagh with a guide, Delhi NCR pickup and drop. Closed Fridays. Enquire now.",
    path: '/tour/same-day-agra-taj-mahal',
  },
  'same-day-delhi-heritage': {
    title: "Delhi Darshan by Car: Private Delhi Sightseeing Tour",
    description:
      "Delhi sightseeing tour by private car: Old Delhi rickshaw ride, Jama Masjid, India Gate, Humayun’s Tomb and Qutub Minar in 8-9 hours. Get a custom quote.",
    path: '/tour/same-day-delhi-heritage',
  },
  'same-day-jaipur-pink-city': {
    title: "Jaipur Day Trip from Delhi by Car | Private Tour",
    description:
      "Jaipur day trip from Delhi by private car via the expressway: Amber Fort, Hawa Mahal, City Palace and Jal Mahal, back in Delhi the same night. Enquire now.",
    path: '/tour/same-day-jaipur-pink-city',
  },
  'same-day-mathura-vrindavan': {
    title: "Mathura Vrindavan Tour Package: One Day Trip from Delhi",
    description:
      "Mathura Vrindavan one day trip from Delhi by private car: Krishna Janmabhoomi, Dwarkadhish, Banke Bihari, ISKCON and Prem Mandir lighting. Get a custom quote.",
    path: '/tour/same-day-mathura-vrindavan',
  },
  'himachal-shimla-manali-delight': {
    title: "Shimla Manali Tour Package from Delhi: 7 Days by Car",
    description:
      "Shimla Manali tour package from Delhi: 7 days with Kufri, Kullu, Solang Valley, Atal Tunnel and Sissu by private car and hill driver. Get a custom quote.",
    path: '/tour/himachal-shimla-manali-delight',
  },
  'himachal-spiti-valley-adventure': {
    title: "Spiti Valley Tour Package: 8-Day Shimla to Manali Trip",
    description:
      "Spiti Valley tour package: 8 days from Shimla via Kinnaur, Kaza, Key Monastery, Kunzum Pass and Chandratal to Manali by private SUV. Get a custom quote.",
    path: '/tour/himachal-spiti-valley-adventure',
  },
  'jaisalmer-desert-safari': {
    title: "Jaisalmer Tour Package: 4 Days with Desert Camp",
    description:
      "Jaisalmer tour package, 4 days: Jaisalmer Fort, Patwon ki Haveli, Kuldhara and a night at a Sam or Khuri dune camp with camel ride. Get a custom quote.",
    path: '/tour/jaisalmer-desert-safari',
  },
  'udaipur-lake-city': {
    title: "Udaipur Tour Package & Honeymoon Trip: 4 Days",
    description:
      "Udaipur tour package and honeymoon trip: City Palace, Lake Pichola boat ride, Sajjangarh sunset and a Kumbhalgarh-Ranakpur day trip. Get a custom quote.",
    path: '/tour/udaipur-lake-city',
  },
  'haridwar-rishikesh-spiritual': {
    title: "Rishikesh Tour Package: Haridwar Rishikesh from Delhi",
    description:
      "Haridwar Rishikesh tour package from Delhi, 3 days by private car: Har Ki Pauri and Parmarth Ganga Aarti, Ram Jhula and optional rafting. Get a custom quote.",
    path: '/tour/haridwar-rishikesh-spiritual',
  },
  'kedarnath-badrinath-do-dham': {
    title: "Do Dham Yatra Package: Kedarnath Badrinath 6 Days",
    description:
      "Do Dham yatra package: Kedarnath and Badrinath in 6 days from Haridwar or Delhi, trek or helicopter, Mana village and registration help. Enquire now.",
    path: '/tour/kedarnath-badrinath-do-dham',
  },
  'manali-honeymoon': {
    title: "Manali Honeymoon Package from Delhi: 5 Days by Car",
    description:
      "Manali honeymoon package from Delhi: 5 days by private car with Solang Valley, Atal Tunnel, Sissu, Old Manali and candlelight dinner options. Get a quote.",
    path: '/tour/manali-honeymoon',
  },
  'nainital-hill-escape': {
    title: "Nainital Tour Package from Delhi: 3 Days by Car",
    description:
      "Nainital tour package from Delhi, 3 days by private car: Naini Lake boat ride, Snow View Point, Bhimtal and Sattal, with Mukteshwar option. Enquire now.",
    path: '/tour/nainital-hill-escape',
  },
  'mussoorie-weekend': {
    title: "Mussoorie Tour Package from Delhi: 3-Day Weekend",
    description:
      "Mussoorie tour package from Delhi, 3 days by private car: Mall Road, Landour, Dhanaulti, Surkanda Devi, Kempty Falls and Dehradun stops. Get a custom quote.",
    path: '/tour/mussoorie-weekend',
  },
};

// ---- Destination detail pages (/destination/:destinationId) ----
export const DESTINATION_SEO: Record<string, SeoEntry> = {
  delhi: {
    title: 'Delhi Tour Packages & Sightseeing Tours | Rangrez Holidays',
    description:
      "Delhi tour packages and private sightseeing by car: Red Fort, Qutub Minar, Humayun's Tomb, Old Delhi and India Gate, plus day trips to Agra. Enquire now.",
    path: '/destination/delhi',
  },
  agra: {
    title: 'Agra Tour Package & Taj Mahal Tours from Delhi | Rangrez',
    description:
      'Agra tour packages from Delhi: Taj Mahal at sunrise, Agra Fort and Fatehpur Sikri by private car, as a same-day trip or overnight. Get a free custom quote.',
    path: '/destination/agra',
  },
  rajasthan: {
    title: 'Rajasthan Tour Package | Private Trips from Delhi | Rangrez',
    description:
      'Private Rajasthan tour packages from Delhi: Jaipur, Jodhpur, Jaisalmer desert camps, Udaipur lakes and Pushkar, with your own car and driver. Get a free quote.',
    path: '/destination/rajasthan',
  },
  uttarakhand: {
    title: 'Uttarakhand Tour Packages: Char Dham, Rishikesh & Nainital',
    description:
      'Uttarakhand tour packages from Delhi: Char Dham and Do Dham Yatra, Haridwar, Rishikesh, Nainital and Mussoorie, by private car or Tempo Traveller. Enquire now.',
    path: '/destination/uttarakhand',
  },
  himachal: {
    title: 'Himachal Tour Package: Shimla, Manali & Spiti | Rangrez',
    description:
      'Himachal tour packages from Delhi: Shimla Manali, Manali honeymoon trips and Spiti Valley road trips with experienced mountain drivers. Get a free custom quote.',
    path: '/destination/himachal',
  },
};

// ---- Travel style detail pages (/travel-style/:styleId) ----
export const TRAVEL_STYLE_SEO: Record<string, SeoEntry> = {
  family: {
    title: 'Family Holiday Packages in India | Rangrez Holidays',
    description:
      'Family-friendly private India tours with child safety seats, senior citizen care, interconnected rooms and flexible, spontaneous stops.',
    path: '/travel-style/family',
  },
  honeymoon: {
    title: 'Honeymoon Packages India | Romantic Tours | Rangrez',
    description:
      "Romantic private honeymoon tours in India — sunset boat cruises, candlelight dinners, VIP sunrise Taj Mahal access, luxury suite upgrades.",
    path: '/travel-style/honeymoon',
  },
  friends: {
    title: 'Friends & Adventure Road Trips India | Rangrez',
    description:
      'Private group road trips for friends — Thar Desert dune bashing, Rishikesh rafting, cliff jumping, highway food trails, custom routes.',
    path: '/travel-style/friends',
  },
  solo: {
    title: 'Solo Travel Packages India | Rangrez Holidays',
    description:
      'Safe, private solo travel tours across India with a trusted chauffeur, flexible itineraries, and personalized attention throughout.',
    path: '/travel-style/solo',
  },
  corporate: {
    title: 'Corporate Travel & MICE Packages | Rangrez Holidays',
    description:
      'Corporate travel, offsites and MICE packages in India — reliable chauffeur fleet, group logistics, and tailored itineraries for teams.',
    path: '/travel-style/corporate',
  },
};

export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
import type { TourPackage } from '../types';

// Shorter Golden Triangle variants (the 6-day tour is `golden-triangle-classic` in toursData).
// No prices or ratings: quotes are sent per enquiry.

const IMG = (id: string, w = 1000) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;
const TAJ = '1564507592333-c60657eea523';
const TAJ_ARCH = '1548013146-72479768bada';
const TAJ_POOL = '1524492412937-b28074a5d7da';
const AMBER = '1599661046289-e31897846e41';
const HAWA = '1477587458883-47145ed94245';
const INDIA_GATE = '1587474260584-136574528ed5';

const SHARED = {
  category: 'golden-triangle' as const,
  tourType: 'Private Chauffeur' as const,
  groupSize: 'Private: couples, families and groups',
  travelStyles: ['family', 'friends', 'solo', 'corporate'] as TourPackage['travelStyles'],
  bestTimeToVisit: 'October to March (avoid Fridays for the Taj Mahal)',
  destinations: ['New Delhi', 'Agra', 'Jaipur'],
  inclusions: [
    'Private AC car (sedan, SUV or Innova Crysta) with driver for the whole tour',
    'Delhi airport, station or hotel pickup and drop',
    'Fuel, tolls, parking, state taxes and driver allowance',
    'Licensed local guides at the main monuments in Delhi, Agra and Jaipur',
    'Hotels of your chosen category with breakfast',
    'Bottled water in the car',
  ],
  exclusions: [
    'Monument entry tickets (we can book them for you)',
    'Lunch and dinner unless added to your plan',
    'Flights, personal expenses and tips',
  ],
};

const gallery = [IMG(TAJ, 1200), IMG(AMBER, 1200), IMG(INDIA_GATE, 1200), IMG(HAWA, 1200)];

export const GOLDEN_TRIANGLE_VARIANTS: TourPackage[] = [
  {
    ...SHARED,
    id: 'golden-triangle-tour-3-days',
    title: 'Golden Triangle Tour 3 Days (2 Nights)',
    duration: '2 Nights / 3 Days',
    tagline: 'Delhi, Agra and Jaipur in 3 days by private car with driver',
    heroImage: IMG(TAJ_POOL, 1600),
    gallery,
    overview:
      'A fast but complete Golden Triangle tour in 3 days and 2 nights: Delhi sightseeing on day 1, the Taj Mahal and Agra Fort on day 2, and Jaipur’s Amber Fort and Hawa Mahal on day 3 before driving back to Delhi. Ideal if you have a long weekend or a short stopover in India. Drives are long, so we start early and keep the plan tight.',
    highlights: [
      'Taj Mahal and Agra Fort with a licensed guide',
      'Amber Fort, Hawa Mahal and City Palace in Jaipur',
      'Humayun’s Tomb, Qutub Minar and India Gate in Delhi',
      'One private car and driver for all three days',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Delhi sightseeing, then drive to Agra',
        description:
          'Pickup from the airport or your Delhi hotel. See Humayun’s Tomb, Qutub Minar and India Gate, then drive about 3.5 hours on the Yamuna Expressway to Agra.',
        activities: ['Humayun’s Tomb', 'Qutub Minar', 'Drive past India Gate', 'Drive to Agra'],
        overnight: 'Agra',
        image: IMG(INDIA_GATE),
        imageCaption: 'India Gate in New Delhi',
      },
      {
        day: 2,
        title: 'Taj Mahal at sunrise, Agra Fort, drive to Jaipur',
        description:
          'See the Taj Mahal at sunrise with your guide, then Agra Fort after breakfast. Drive about 4.5–5 hours to Jaipur, with an optional stop at Fatehpur Sikri.',
        activities: ['Taj Mahal sunrise visit', 'Agra Fort', 'Optional Fatehpur Sikri', 'Drive to Jaipur'],
        overnight: 'Jaipur',
        image: IMG(TAJ_ARCH),
        imageCaption: 'The Taj Mahal seen through a carved gateway',
      },
      {
        day: 3,
        title: 'Amber Fort, Hawa Mahal and return to Delhi',
        description:
          'Morning at Amber Fort, photo stop at Hawa Mahal, and City Palace. Drive about 5–6 hours back to Delhi for a hotel or airport drop.',
        activities: ['Amber Fort', 'Hawa Mahal photo stop', 'City Palace', 'Drive to Delhi'],
        overnight: 'Departure',
        image: IMG(AMBER),
        imageCaption: 'Amber Fort ramparts in Jaipur',
      },
    ],
    faq: [
      { question: 'Is 3 days enough for the Golden Triangle?', answer: 'Yes, for the main sights: Delhi, the Taj Mahal and Agra Fort, and Amber Fort in Jaipur. The drives are long, so it is a busy trip. With 4 or 5 days you get a more relaxed pace.' },
      { question: 'Which day is the Taj Mahal closed?', answer: 'Every Friday. We arrange the order of the cities so your Agra day is not a Friday.' },
      { question: 'Can the tour start in Jaipur or Agra?', answer: 'Yes. We can start or end in any of the three cities, or at Delhi airport.' },
      { question: 'How much does a 3-day Golden Triangle tour cost?', answer: 'It depends on your dates, hotel category, vehicle and group size. Send us your dates on WhatsApp and we reply with a quote.' },
    ],
  },
  {
    ...SHARED,
    id: 'golden-triangle-tour-4-days',
    title: 'Golden Triangle Tour 4 Days (3 Nights)',
    duration: '3 Nights / 4 Days',
    tagline: 'A relaxed 4-day Delhi, Agra and Jaipur tour with a night in each city',
    heroImage: IMG(AMBER, 1600),
    gallery,
    destinations: ['New Delhi', 'Agra', 'Fatehpur Sikri', 'Jaipur'],
    overview:
      'A 4-day, 3-night Golden Triangle tour with one night each in Delhi, Agra and Jaipur. You get a full day of Delhi sightseeing, a sunrise visit to the Taj Mahal, Fatehpur Sikri on the way to Jaipur, and a full morning at Amber Fort before returning to Delhi.',
    highlights: [
      'Old and New Delhi with a local guide',
      'Taj Mahal at sunrise and Agra Fort',
      'Fatehpur Sikri on the drive to Jaipur',
      'Amber Fort, City Palace and Hawa Mahal',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Delhi: Old and New Delhi',
        description: 'Airport pickup. Jama Masjid and a rickshaw ride in Chandni Chowk, then Humayun’s Tomb, Qutub Minar and India Gate.',
        activities: ['Airport pickup', 'Chandni Chowk rickshaw ride', 'Humayun’s Tomb', 'Qutub Minar'],
        overnight: 'Delhi',
        image: IMG(INDIA_GATE),
        imageCaption: 'India Gate in New Delhi',
      },
      {
        day: 2,
        title: 'Delhi to Agra: Agra Fort and Mehtab Bagh',
        description: 'Drive about 3.5 hours to Agra. Visit Agra Fort and see the Taj Mahal at sunset from Mehtab Bagh across the river.',
        activities: ['Yamuna Expressway drive', 'Agra Fort', 'Mehtab Bagh sunset view'],
        overnight: 'Agra',
        image: IMG(TAJ_POOL),
        imageCaption: 'The Taj Mahal and its reflecting pool',
      },
      {
        day: 3,
        title: 'Taj Mahal sunrise, Fatehpur Sikri, Jaipur',
        description: 'Taj Mahal at sunrise with your guide. After breakfast drive to Jaipur, stopping at Fatehpur Sikri.',
        activities: ['Taj Mahal sunrise', 'Fatehpur Sikri', 'Drive to Jaipur'],
        overnight: 'Jaipur',
        image: IMG(TAJ_ARCH),
        imageCaption: 'The Taj Mahal through a carved gateway',
      },
      {
        day: 4,
        title: 'Amber Fort and return to Delhi',
        description: 'Amber Fort, Hawa Mahal and City Palace, then drive about 5–6 hours to Delhi for your hotel or airport drop.',
        activities: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Drive to Delhi'],
        overnight: 'Departure',
        image: IMG(AMBER),
        imageCaption: 'Amber Fort in Jaipur',
      },
    ],
    faq: [
      { question: 'What is the difference between the 3-day and 4-day tour?', answer: 'The 4-day tour adds a full day in Delhi, a sunset view of the Taj from Mehtab Bagh and a stop at Fatehpur Sikri, with less time in the car each day.' },
      { question: 'Can I add Ranthambore or Varanasi?', answer: 'Yes. Ranthambore fits between Agra and Jaipur, and Varanasi is a short flight from Delhi. Ask us for an extended plan.' },
      { question: 'How much does the 4-day Golden Triangle tour cost?', answer: 'It depends on your dates, hotels, vehicle and group size. Send your dates and we reply with a quote.' },
    ],
  },
  {
    ...SHARED,
    id: 'golden-triangle-tour-4-nights-5-days',
    title: 'Golden Triangle Tour 4 Nights 5 Days',
    duration: '4 Nights / 5 Days',
    tagline: 'Delhi, Agra and Jaipur in 5 days with two nights in Jaipur',
    heroImage: IMG(HAWA, 1600),
    gallery,
    destinations: ['New Delhi', 'Agra', 'Fatehpur Sikri', 'Jaipur'],
    overview:
      'The most popular length for a first visit: 4 nights and 5 days covering Delhi, Agra and Jaipur by private car. One night in Delhi, one in Agra for a sunrise Taj Mahal visit, and two in Jaipur so you can enjoy the forts, bazaars and food without rushing.',
    highlights: [
      'Taj Mahal at sunrise with a night in Agra',
      'Two nights in Jaipur: Amber Fort, City Palace, Jantar Mantar, bazaars',
      'Fatehpur Sikri on the way from Agra to Jaipur',
      'Old Delhi rickshaw ride and New Delhi monuments',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Delhi: city sightseeing',
        description: 'Airport pickup. See Jama Masjid, Chandni Chowk, Humayun’s Tomb, Qutub Minar and India Gate.',
        activities: ['Airport pickup', 'Old Delhi', 'Humayun’s Tomb', 'Qutub Minar'],
        overnight: 'Delhi',
        image: IMG(INDIA_GATE),
        imageCaption: 'India Gate in New Delhi',
      },
      {
        day: 2,
        title: 'Delhi to Agra: Agra Fort and sunset at Mehtab Bagh',
        description: 'Drive about 3.5 hours to Agra. Visit Agra Fort and the Baby Taj, then watch sunset over the Taj from Mehtab Bagh.',
        activities: ['Drive to Agra', 'Agra Fort', 'Itimad-ud-Daulah', 'Mehtab Bagh sunset'],
        overnight: 'Agra',
        image: IMG(TAJ_POOL),
        imageCaption: 'The Taj Mahal and its reflecting pool',
      },
      {
        day: 3,
        title: 'Taj Mahal sunrise, Fatehpur Sikri, Jaipur',
        description: 'Sunrise at the Taj Mahal, breakfast, then drive to Jaipur via Fatehpur Sikri.',
        activities: ['Taj Mahal sunrise', 'Fatehpur Sikri', 'Drive to Jaipur'],
        overnight: 'Jaipur',
        image: IMG(TAJ_ARCH),
        imageCaption: 'The Taj Mahal through a carved gateway',
      },
      {
        day: 4,
        title: 'Jaipur: Amber Fort, City Palace, Jantar Mantar',
        description: 'Full day in the Pink City: Amber Fort, Hawa Mahal, City Palace and Jantar Mantar, with time for the bazaars in the evening.',
        activities: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Bazaars'],
        overnight: 'Jaipur',
        image: IMG(AMBER),
        imageCaption: 'Amber Fort in Jaipur',
      },
      {
        day: 5,
        title: 'Jaipur to Delhi and departure',
        description: 'Morning at leisure or a visit to Jal Mahal, then drive about 5–6 hours to Delhi for your hotel or airport drop.',
        activities: ['Jal Mahal photo stop', 'Drive to Delhi', 'Airport drop'],
        overnight: 'Departure',
        image: IMG(HAWA),
        imageCaption: 'Hawa Mahal in Jaipur',
      },
    ],
    faq: [
      { question: 'Is 4 nights and 5 days enough for the Golden Triangle?', answer: 'Yes. It is the most popular length: enough for all the main sights of Delhi, Agra and Jaipur without rushing.' },
      { question: 'Do we stay overnight in Agra?', answer: 'Yes, one night, so you can see the Taj Mahal at sunrise when it is quietest.' },
      { question: 'How much does the 4 nights 5 days Golden Triangle tour cost?', answer: 'It depends on your dates, hotel category, vehicle and group size. Send your dates on WhatsApp and we reply with a quote.' },
    ],
  },
];

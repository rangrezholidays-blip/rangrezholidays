// Homepage content. Primary keyword: "tour packages from delhi" (8,100/mo IN), with
// "delhi tour packages", "north india tour packages", "india tour packages" and "taxi service from delhi" in support.
// The FAQ answers are written answer-first so search engines and AI assistants can quote them as they are.

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: 'What tour packages from Delhi do you offer?',
    a: 'Private tours that start and end in Delhi: the Golden Triangle (Delhi, Agra and Jaipur) in 3 to 6 days, same-day Taj Mahal trips by car, Rajasthan tours of up to 10 days, Char Dham and Do Dham yatra, Haridwar and Rishikesh, Shimla and Manali, Spiti Valley, Nainital and Mussoorie. Every tour is private, with your own car and driver and a plan built around your dates.',
  },
  {
    q: 'How do I book a private tour from Delhi?',
    a: 'Send your dates, the number of travellers and the trip you have in mind using the form on this page, on WhatsApp or by phone. We reply with a day-by-day plan and a quote, usually the same day. Nothing is booked until you confirm the plan.',
  },
  {
    q: 'How many days do I need for the Golden Triangle tour?',
    a: 'Three days covers Delhi, the Taj Mahal and Jaipur at a quick pace. Four or five days gives you a night in each city and time for Fatehpur Sikri and Amber Fort without rushing. Six days is the relaxed version, with a full day each for Delhi and Jaipur.',
  },
  {
    q: 'Can I visit the Taj Mahal in one day from Delhi?',
    a: 'Yes. Agra is about 230 km from Delhi, roughly 3 to 4 hours each way on the Yamuna Expressway. A same-day trip leaves Delhi early, covers the Taj Mahal and Agra Fort, and brings you back the same night. The Taj Mahal is closed on Fridays.',
  },
  {
    q: 'Can I book only a taxi from Delhi, without a tour?',
    a: 'Yes. We run outstation cabs with a driver from Delhi to Agra, Jaipur, Haridwar, Rishikesh, Shimla, Manali, Nainital and more, plus Delhi airport transfers and Tempo Travellers for groups.',
  },
  {
    q: 'Do you plan trips for travellers from outside India?',
    a: 'Yes. Guests from the UK, USA and Europe usually plan with us on WhatsApp or email before they fly. We can meet you at Delhi airport, arrange hotels and guides, and stay in touch on WhatsApp for the whole trip.',
  },
];

/** Tours grouped the way people search for them. `label` is the keyword-led name shown on the homepage. */
export const HOME_TOUR_GROUPS: {
  region: string;
  href: string;
  tours: { id: string; label: string }[];
}[] = [
  {
    region: 'Rajasthan',
    href: '/destination/rajasthan',
    tours: [
      { id: 'rajasthan-royal-heritage', label: 'Rajasthan tour package' },
      { id: 'udaipur-lake-city', label: 'Udaipur tour package' },
      { id: 'jaisalmer-desert-safari', label: 'Jaisalmer and desert camp' },
      { id: 'same-day-jaipur-pink-city', label: 'Same-day Jaipur trip' },
    ],
  },
  {
    region: 'Uttarakhand',
    href: '/destination/uttarakhand',
    tours: [
      { id: 'char-dham-yatra-sacred', label: 'Char Dham Yatra package' },
      { id: 'kedarnath-badrinath-do-dham', label: 'Do Dham Yatra: Kedarnath and Badrinath' },
      { id: 'haridwar-rishikesh-spiritual', label: 'Haridwar and Rishikesh tour' },
      { id: 'nainital-hill-escape', label: 'Nainital tour package' },
      { id: 'mussoorie-weekend', label: 'Mussoorie tour package' },
    ],
  },
  {
    region: 'Himachal',
    href: '/destination/himachal',
    tours: [
      { id: 'himachal-shimla-manali-delight', label: 'Shimla Manali tour package' },
      { id: 'manali-honeymoon', label: 'Manali honeymoon package' },
      { id: 'himachal-spiti-valley-adventure', label: 'Spiti Valley road trip' },
    ],
  },
  {
    region: 'Day trips from Delhi',
    href: '/tours',
    tours: [
      { id: 'same-day-delhi-heritage', label: 'Delhi sightseeing tour' },
      { id: 'same-day-mathura-vrindavan', label: 'Mathura and Vrindavan day trip' },
    ],
  },
];

export const HOME_TAXI_ROUTES = [
  'delhi-to-agra',
  'delhi-to-jaipur',
  'delhi-to-haridwar',
  'delhi-to-rishikesh',
  'delhi-to-shimla',
  'delhi-to-manali',
  'delhi-to-nainital',
  'delhi-to-chandigarh',
];

// Offers approved by the owner (2 Dec 2026). Do not add amounts or terms that the owner has not given.
// Each offer has its own page at /offers/<id> targeting one search phrase.

export type OfferInclusion = 'transfers' | 'hotel' | 'taxi' | 'guide' | 'entries';

export const OFFER_PACKAGE_INCLUSIONS: { id: OfferInclusion; title: string; text: string }[] = [
  { id: 'transfers', title: 'Arrival and departure by car', text: 'Pickup when you land and drop for your flight or train, in a private AC car.' },
  { id: 'hotel', title: 'Hotel with meals', text: 'Hand-picked hotels with breakfast and the meals agreed in your plan.' },
  { id: 'taxi', title: 'Taxi for the whole trip', text: 'Your own car and driver for sightseeing and every city-to-city drive.' },
  { id: 'guide', title: 'Guide and escort', text: 'Licensed local guides at the main sights and a team member on call throughout.' },
  { id: 'entries', title: 'Monument entry tickets', text: 'Entry tickets for the monuments in your itinerary, booked in advance.' },
];

export interface Offer {
  id: string;
  /** Short name used on cards and in the menu. */
  name: string;
  /** The headline benefit, shown big. */
  headline: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  keyword: string;
  image: string;
  imageAlt: string;
  secondImage: string;
  secondImageAlt: string;
  intro: string;
  /** Plain-language facts: who, when, what. */
  facts: { label: string; value: string }[];
  details: string[];
  tours: string[]; // tour ids from toursData
  extraLinks: { href: string; label: string }[];
  terms: string[];
  faq: { q: string; a: string }[];
  /** Shown as a date-limited offer. */
  expires?: string;
}

const IMG = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const OFFERS: Offer[] = [
  {
    id: 'new-year-tour-offer',
    name: 'New Year offer',
    headline: '25% off',
    seoTitle: 'New Year Tour Packages 2027: 25% Off Tours & Taxi | Rangrez',
    metaDescription:
      'New Year tour packages 2027 with 25% off all tours and taxi from Delhi. Book by 31 December 2026. Car transfers, hotel with meals, guide and monument tickets.',
    h1: 'New Year Tour Packages 2027: 25% Off All Tours and Taxi',
    keyword: 'new year tour packages',
    image: IMG('1477587458883-47145ed94245'),
    imageAlt: 'Decorated horses outside Hawa Mahal in Jaipur',
    secondImage: IMG('1626621341517-bbf3d9990a23', 1200),
    secondImageAlt: 'Trekkers on a snowy Himalayan ridge',
    intro:
      'Celebrate New Year 2027 in Rajasthan, Agra or the snow of Himachal and Uttarakhand. Book any tour package or taxi with us by 31 December 2026 and get 25% off.',
    facts: [
      { label: 'Discount', value: '25% off all tour packages and taxi bookings' },
      { label: 'Book by', value: '31 December 2026' },
      { label: 'Travel dates', value: '20 December 2026 to 15 January 2027' },
      { label: 'Starts from', value: 'Delhi, or pickup at Delhi airport' },
    ],
    details: [
      'Applies to every tour package on our site, from same-day trips to 12-day circuits.',
      'Applies to taxi bookings too: outstation cabs, airport transfers and Tempo Travellers.',
      'Combine it with free airport pickup on multi-day tours.',
      'Note: 1 January 2027 is a Friday, when the Taj Mahal is closed. We plan your Agra day around it.',
    ],
    tours: ['golden-triangle-classic', 'rajasthan-royal-heritage', 'jaisalmer-desert-safari', 'udaipur-lake-city', 'manali-honeymoon', 'himachal-shimla-manali-delight'],
    extraLinks: [
      { href: '/blog/new-year-in-india-2027', label: 'Where to celebrate New Year 2027 in India' },
      { href: '/taxi', label: 'Taxi service from Delhi' },
      { href: '/tempo-traveller-on-rent-delhi', label: 'Tempo Traveller on rent' },
    ],
    terms: [
      'Book and confirm by 31 December 2026 for travel between 20 December 2026 and 15 January 2027.',
      'The 25% discount is applied to your quote and shown in writing before you pay.',
      'Subject to availability of hotels and vehicles over the New Year period.',
    ],
    faq: [
      { q: 'What is included in the New Year offer?', a: 'You get 25% off any tour package or taxi booking. Offer packages include arrival and departure by car, hotel with meals, a taxi for the whole trip, a guide and escort, and monument entry tickets.' },
      { q: 'Does the 25% discount apply to taxi bookings?', a: 'Yes. It applies to all tour packages and to taxi bookings, including outstation cabs, airport transfers and Tempo Travellers.' },
      { q: 'What is the last date to book?', a: 'Book and confirm by 31 December 2026, for travel between 20 December 2026 and 15 January 2027.' },
      { q: 'Is the Taj Mahal open on 1 January 2027?', a: 'No. 1 January 2027 is a Friday and the Taj Mahal is closed every Friday. We plan your Agra visit for another day.' },
    ],
    expires: '2026-12-31',
  },
  {
    id: 'group-tour-packages-from-delhi',
    name: 'Group and family deal',
    headline: 'Group rates',
    seoTitle: 'Group Tour Packages from Delhi: Family & Group Deals | Rangrez',
    metaDescription:
      'Group tour packages from Delhi for families, friends and office groups: special group rates, one Tempo Traveller for everyone, hotels, guide and monument tickets.',
    h1: 'Group Tour Packages from Delhi: Family and Group Deals',
    keyword: 'group tour packages from delhi',
    image: IMG('1599661046289-e31897846e41'),
    imageAlt: 'Amber Fort ramparts and walkways in Jaipur',
    secondImage: IMG('1564507592333-c60657eea523', 1200),
    secondImageAlt: 'The Taj Mahal and its reflecting pool',
    intro:
      'Travelling with family, friends or colleagues? Groups get special group rates on tours and vehicles, and everyone travels together in one Tempo Traveller or Urbania.',
    facts: [
      { label: 'Who', value: 'Families, friends, wedding parties and office groups' },
      { label: 'Vehicles', value: '12, 17 and 26-seat Tempo Travellers, Urbania, or several cars' },
      { label: 'Trips', value: 'Golden Triangle, Rajasthan, Char Dham, hill stations, day trips' },
      { label: 'Starts from', value: 'Delhi, Noida, Gurugram or Delhi airport' },
    ],
    details: [
      'One vehicle for the whole group, so nobody is split across cars.',
      'Group rates on hotels and vehicles, confirmed on your quote.',
      'Plans that suit grandparents and children: shorter drives and rest stops.',
    ],
    tours: ['golden-triangle-classic', 'char-dham-yatra-sacred', 'haridwar-rishikesh-spiritual', 'same-day-agra-taj-mahal', 'mussoorie-weekend', 'nainital-hill-escape'],
    extraLinks: [
      { href: '/tempo-traveller-on-rent-delhi', label: 'Tempo Traveller on rent in Delhi' },
      { href: '/travel-style/family', label: 'Family holidays' },
      { href: '/travel-style/friends', label: 'Trips with friends' },
    ],
    terms: ['Group rates depend on group size, dates and vehicle and are confirmed in writing on your quote.'],
    faq: [
      { q: 'Who can get the group rate?', a: 'Families and groups travelling together. Tell us your group size and dates, and we suggest the right vehicle and hotels and confirm the group rate on your quote.' },
      { q: 'Which vehicle suits my group?', a: 'An Innova Crysta seats up to 6 to 7, and Tempo Travellers come in 12, 17 and 26-seat versions. Large groups can use more than one vehicle.' },
      { q: 'Do group packages include hotels?', a: 'Yes. Offer packages include hotel with meals, arrival and departure by car, the vehicle for the whole trip, a guide and escort, and monument entry tickets.' },
    ],
  },
  {
    id: 'free-delhi-airport-pickup',
    name: 'Free airport pickup',
    headline: 'Free pickup',
    seoTitle: 'Free Delhi Airport Pickup with Multi-Day Tours | Rangrez',
    metaDescription:
      'Free Delhi airport pickup with any multi-day tour: driver with a name board at arrivals, private AC car to your hotel, flight tracking for delays.',
    h1: 'Free Delhi Airport Pickup with Any Multi-Day Tour',
    keyword: 'delhi airport pickup',
    image: IMG('1587474260584-136574528ed5'),
    imageAlt: 'India Gate in New Delhi at dusk',
    secondImage: IMG('1599661046289-e31897846e41', 1200),
    secondImageAlt: 'Amber Fort in Jaipur',
    intro:
      'Book any tour of two days or more and your arrival transfer from Delhi airport is on us. Your driver meets you at arrivals with a name board and takes you to your hotel.',
    facts: [
      { label: 'Who', value: 'Anyone booking a tour of 2 days or more' },
      { label: 'Where', value: 'Delhi IGI Airport, any terminal' },
      { label: 'When', value: 'Any hour, including late-night international arrivals' },
      { label: 'Vehicle', value: 'Private AC car, larger vehicles for groups' },
    ],
    details: [
      'We track your flight, so a delay does not mean a missed pickup.',
      'Bottled water in the car for the drive to your hotel.',
      'Your departure drop can be added to the same booking.',
    ],
    tours: ['golden-triangle-classic', 'rajasthan-royal-heritage', 'char-dham-yatra-sacred', 'himachal-shimla-manali-delight'],
    extraLinks: [
      { href: '/india-tours-from-uk', label: 'India tours from the UK' },
      { href: '/blog/taj-mahal-tour-from-delhi-airport-layover', label: 'Taj Mahal on a Delhi layover' },
    ],
    terms: ['Free arrival transfer applies to tour packages of 2 days or more booked with us.'],
    faq: [
      { q: 'How will I find my driver?', a: 'Your driver waits at the arrivals exit with a name board. You also get the driver’s name and phone number on WhatsApp before you land.' },
      { q: 'What if my flight is late?', a: 'We track your flight and adjust the pickup time. There is no extra charge for flight delays.' },
    ],
  },
  {
    id: 'early-bird-tour-offer',
    name: 'Early-bird saving',
    headline: 'Book early, save',
    seoTitle: 'Early Bird Tour Offer: Char Dham, Rajasthan & Golden Triangle',
    metaDescription:
      'Early-bird saving on Char Dham Yatra, Rajasthan and Golden Triangle tours booked well ahead, while the best hotels and helicopter slots are still available.',
    h1: 'Early-Bird Offer on Char Dham, Rajasthan and Golden Triangle Tours',
    keyword: 'early bird tour offer',
    image: IMG('1524492412937-b28074a5d7da'),
    imageAlt: 'The Taj Mahal and its long reflecting pool in Agra',
    secondImage: IMG('1626621341517-bbf3d9990a23', 1200),
    secondImageAlt: 'Snowy Himalayan ridge in Uttarakhand',
    intro:
      'Plan early and save. Book your Char Dham Yatra, Rajasthan tour or Golden Triangle trip well ahead of your dates and we add an early-bird saving to your quote.',
    facts: [
      { label: 'Best for', value: 'Char Dham 2027 season, Rajasthan in peak season, Golden Triangle' },
      { label: 'Why early', value: 'Better hotels, helicopter slots and vehicles still available' },
    ],
    details: [
      'Char Dham temples open in late April or May; good hotels near the shrines fill up early.',
      'October to March is peak season in Rajasthan and Agra.',
      'The saving is shown on your quote before you confirm.',
    ],
    tours: ['char-dham-yatra-sacred', 'kedarnath-badrinath-do-dham', 'rajasthan-royal-heritage', 'golden-triangle-classic'],
    extraLinks: [{ href: '/blog/char-dham-yatra-registration-2027', label: 'Char Dham Yatra registration 2027' }],
    terms: ['The early-bird saving depends on how far ahead you book and is confirmed in writing on your quote.'],
    faq: [{ q: 'How early is early?', a: 'The earlier the better. For Char Dham, booking a few months before the season gives the best choice of hotels and helicopter slots.' }],
  },
  {
    id: 'honeymoon-package-offer',
    name: 'Honeymoon add-ons',
    headline: 'Free romantic extra',
    seoTitle: 'Honeymoon Package Offer: Free Room Decoration or Dinner | Rangrez',
    metaDescription:
      'Honeymoon package offer: book a Manali, Udaipur or Shimla honeymoon and get free room decoration or a candlelight dinner, plus transfers, hotel and meals.',
    h1: 'Honeymoon Package Offer: Free Room Decoration or Candlelight Dinner',
    keyword: 'honeymoon package offer',
    image: IMG('1615836245337-f5b9b2303f10'),
    imageAlt: 'City Palace on Lake Pichola in Udaipur, with a boat on the lake',
    secondImage: IMG('1605649487212-47bdab064df7', 1200),
    secondImageAlt: 'Pine-covered mountains in Himachal Pradesh',
    intro:
      'Book a honeymoon package and we add a complimentary romantic touch: room decoration on arrival or a candlelight dinner, arranged with your hotel.',
    facts: [
      { label: 'Free extra', value: 'Room decoration or a candlelight dinner' },
      { label: 'Popular trips', value: 'Manali, Udaipur, Shimla and Manali' },
    ],
    details: [
      'Private car and driver, so you travel at your own pace.',
      'Hotels chosen for couples: views, quiet rooms and good food.',
    ],
    tours: ['manali-honeymoon', 'udaipur-lake-city', 'himachal-shimla-manali-delight'],
    extraLinks: [{ href: '/travel-style/honeymoon', label: 'Honeymoon trips' }],
    terms: ['The free add-on is arranged with your hotel and confirmed on your quote.'],
    faq: [{ q: 'Can we choose both add-ons?', a: 'The offer includes one: room decoration or a candlelight dinner. Ask us if you would like both and we will include it in your quote.' }],
  },
];

export const getOffer = (id: string) => OFFERS.find((o) => o.id === id);

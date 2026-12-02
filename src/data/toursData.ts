import { TourPackage } from '../types';
import { GOLDEN_TRIANGLE_VARIANTS } from './goldenTriangleTours';

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'golden-triangle-classic',
    title: 'The Royal Golden Triangle Tour',
    category: 'golden-triangle',
    duration: '5 Nights / 6 Days',
    tagline: 'Delhi, Agra & Jaipur in 6 Days by Private Car with Driver',
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1600&auto=format&fit=crop', // Taj Mahal
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop', // Taj Mahal
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop', // Hawa Mahal Jaipur
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop', // India Gate Delhi
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop', // Amber Fort
    ],
    destinations: ['New Delhi', 'Agra', 'Fatehpur Sikri', 'Jaipur'],
    overview:
      'A 5-night, 6-day private Golden Triangle tour of Delhi, Agra and Jaipur by air-conditioned car with your own driver. See the Taj Mahal at sunrise, Agra Fort and Fatehpur Sikri, Old and New Delhi, and Jaipur’s Amber Fort, City Palace and Hawa Mahal, with licensed local guides at the main monuments. Starts and ends in Delhi, with airport pickup and drop.',
    highlights: [
      'Sunrise visit to the Taj Mahal, when crowds are lightest',
      'Elephant or Jeep ascent to the grand ramparts of Amber Fort in Jaipur',
      'Rickshaw culinary & heritage safari through the vibrant alleys of Old Delhi',
      'Ghost city exploration of Fatehpur Sikri and Buland Darwaza',
      'Exclusive high tea overlooking the Pink City skyline at a royal rooftop',
    ],
    bestTimeToVisit: 'October to March (Pleasant heritage season)',
    tourType: 'Private Chauffeur',
    groupSize: 'Private / Custom Family Departures',
    travelStyles: ['family', 'friends', 'solo', 'corporate'],
    rating: 4.92,
    reviewsCount: 342,
    startingPrice: '₹14,999 / person',
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Capital New Delhi & Colonial Heritage',
        description:
          'Warm traditional welcome at Delhi International Airport. Check-in to your luxury hotel. Afternoon visit to Humayun’s Tomb, Qutub Minar, and a drive past the illuminated India Gate and Rashtrapati Bhavan.',
        activities: ['Airport luxury transfer', 'Humayun’s Tomb UNESCO site', 'Evening drive past India Gate'],
        overnight: 'New Delhi Luxury Hotel',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Humayun’s Tomb & India Gate ceremonial boulevards in New Delhi',
      },
      {
        day: 2,
        title: 'Old Delhi Historical Immersion & Drive to Agra',
        description:
          'Morning rickshaw ride through bustling Chandni Chowk and Jama Masjid. Post lunch, journey along the Yamuna Expressway in your air-conditioned private sedan/SUV to the imperial city of Agra.',
        activities: ['Jama Masjid & Spice Market', 'Expressway scenic drive', 'Sunset view of Taj Mahal from Mehtab Bagh across the river'],
        overnight: 'Agra Luxury Heritage Resort',
        image: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Old Delhi Jama Masjid & Yamuna Expressway sunset approach',
      },
      {
        day: 3,
        title: 'Taj Mahal Sunrise, Agra Fort & The Royal City of Jaipur',
        description:
          'Experience the ethereal dawn light casting pink and golden reflections on the Taj Mahal. Return for breakfast, explore Agra Fort’s royal chambers, and drive to Jaipur via the preserved Mughal capital of Fatehpur Sikri.',
        activities: ['Taj Mahal dawn guided visit', 'Agra Fort palatial tour', 'En-route stop at Fatehpur Sikri & Abhaneri Stepwell'],
        overnight: 'Jaipur Palace Hotel',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Sunrise reflection over the ivory marble domes of the Taj Mahal',
      },
      {
        day: 4,
        title: 'Amber Fort, City Palace & Jaipur’s Astronomical Wonders',
        description:
          'Morning ascent to Amber Fort with panoramic views of Maota Lake. Explore Sheesh Mahal (Mirror Palace), Hawa Mahal (Palace of Winds), and the royal astronomical observatory Jantar Mantar.',
        activities: ['Amber Fort exploration', 'Hawa Mahal photo stop', 'City Palace museum private walk', 'Local gem and block-printing artisan trail'],
        overnight: 'Jaipur Palace Hotel',
        image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Amber Fort fortified bastions and Hawa Mahal lattice facade',
      },
      {
        day: 5,
        title: 'Jaipur Cultural Leisure & Return to Delhi',
        description:
          'Visit the peaceful water palace of Jal Mahal. Savor an authentic Rajasthani royal lunch before relaxing on a smooth highway return journey to Delhi.',
        activities: ['Jal Mahal scenic vantage', 'Royal Thali experience', 'Chauffeur highway drive to Delhi'],
        overnight: 'New Delhi Aerocity',
        image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Jal Mahal water palace reflecting against the Aravalli hills',
      },
      {
        day: 6,
        title: 'Delhi Departure',
        description:
          'Enjoy breakfast at leisure. Seamless private airport drop aligned with your flight timings.',
        activities: ['Leisure morning', 'Dedicated airport concierge transfer'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Private chauffeur farewell and Delhi Airport departure transfer',
      },
    ],
    inclusions: [
      'Dedicated AC Sedan / Innova Crysta / Tempo Traveller throughout the tour',
      'All interstate road taxes, toll charges, fuel, parking, and driver allowances',
      'Govt-approved English/Multi-lingual tour guides at each historical monument',
      'Traditional garland & aarti welcome at arrival',
      'Bottled mineral water and refreshments inside the vehicle throughout the journey',
      'Rickshaw safari in Old Delhi & Jeep ride at Amber Fort',
      '24x7 Rangrez Concierge and on-road emergency response team',
    ],
    exclusions: [
      'Monument entrance tickets (concierge can pre-book fast-track passes upon request)',
      'Personal expenses, laundry, and camera fee if applicable',
      'International / Domestic airfare',
    ],
    faq: [
      {
        question: "How many days do I need for the Golden Triangle tour?",
        answer:
          "This tour is 5 nights and 6 days, which gives a relaxed pace: Delhi, a night in Agra for a sunrise Taj Mahal visit, two nights in Jaipur and a last night near Delhi airport. A shorter 4-night version is possible, and you can add Ranthambore, Udaipur or Varanasi.",
      },
      {
        question: "Is the Taj Mahal open every day?",
        answer:
          "No. The Taj Mahal is closed to visitors every Friday. We plan the Agra day so that you visit on any other day of the week; tell us your arrival date and we will set the order of the cities around it.",
      },
      {
        question: "Where does the tour start and end?",
        answer:
          "It starts and ends in Delhi. We pick you up at Delhi airport, a railway station or your hotel on day 1, and drop you at the airport on day 6, timed to your flight.",
      },
      {
        question: "What hotel categories can I choose?",
        answer:
          "You can choose 3-star, 4-star or 5-star hotels, or heritage properties in Jaipur. The itinerary stays the same; only the hotels change. Tell us your preference and we quote for that category.",
      },
      {
        question: "What is included in the Golden Triangle tour package?",
        answer:
          "A private air-conditioned car with driver for the whole trip, fuel, tolls, parking and driver allowance, licensed local guides at the main monuments, a rickshaw ride in Old Delhi and a jeep ride at Amber Fort. Monument tickets and flights are not included.",
      },
      {
        question: "How much does the Golden Triangle tour cost?",
        answer:
          "The cost depends on your travel dates, hotel category, vehicle and group size. Send us your dates and number of travellers on WhatsApp and we will share a custom quote.",
      },
    ],
  },
  ...GOLDEN_TRIANGLE_VARIANTS,
  {
    id: 'rajasthan-royal-heritage',
    title: 'Grand Rajasthan Royalty & Desert Haveli Expedition',
    category: 'rajasthan',
    duration: '9 Nights / 10 Days',
    tagline: 'Jaipur, Jodhpur, Jaisalmer, Udaipur & Pushkar — The Land of Maharajas',
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1600&auto=format&fit=crop', // Jodhpur Mehrangarh Fort
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop', // Jodhpur
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop', // Jaipur
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop', // Jaisalmer Desert Dunes
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1200&auto=format&fit=crop', // Udaipur Lake Pichola
    ],
    destinations: ['Jaipur', 'Pushkar', 'Jodhpur', 'Jaisalmer (Thar Desert)', 'Ranakpur', 'Udaipur'],
    overview:
      'A 9-night, 10-day private Rajasthan tour with pickup in Delhi or Jaipur, travelling through Pushkar, Jodhpur, Jaisalmer and Ranakpur to Udaipur. Visit Amber Fort and City Palace in Jaipur, Mehrangarh Fort in Jodhpur, the lived-in fort and carved havelis of Jaisalmer with a night in a desert camp at Sam, the Ranakpur Jain temple, and the lakes and palaces of Udaipur — all by private car with the same driver.',
    highlights: [
      'Private sunset boat cruise on Lake Pichola with views of Lake Palace and Jag Mandir',
      'Luxury Swiss tent stay under the starlit canopy of the Thar Desert with camel safari',
      'Private walk through the 500-year-old carved sandstone Havelis of Patwon and Salim Singh',
      'Guided tour of Mehrangarh Fort perched 400 feet above the indigo-hued Blue City',
      'En-route worship and architectural wonder at the 1,444-pillar Ranakpur Jain Temple',
    ],
    bestTimeToVisit: 'October to April (Ideal desert weather & cultural festivals)',
    tourType: 'Luxury Guided',
    groupSize: 'Private Couple, Family & Luxury Group Charters',
    travelStyles: ['honeymoon', 'family', 'friends', 'corporate'],
    rating: 4.96,
    reviewsCount: 428,
    startingPrice: '₹28,500 / person',
    itinerary: [
      {
        day: 1,
        title: 'Royal Welcome in the Pink City (Jaipur)',
        description: 'Pickup from your hotel or the airport in Delhi (about 5 hours to Jaipur by road) or from Jaipur airport or railway station. Evening visit to Birla Temple and Chokhi Dhani for Rajasthani food, folk music and dance.',
        activities: ['Airport welcome', 'Evening cultural showcase', 'Rajasthani folk music and dance'],
        overnight: 'Jaipur Heritage Haveli',
        image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Pink City welcome & traditional illuminated haveli gates',
      },
      {
        day: 2,
        title: 'Citadels & Palaces of Jaipur',
        description: 'Full-day tour of Amber Fort, Jaigarh Fort, City Palace, and Jantar Mantar.',
        activities: ['Amber Fort private ascent', 'City Palace private quarters', 'Royal photography tour'],
        overnight: 'Jaipur Heritage Haveli',
        image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Amber Fort ramparts overlooking the Maota lake',
      },
      {
        day: 3,
        title: 'Holy Pushkar & The Blue City of Jodhpur',
        description: 'Drive to the sacred lake of Pushkar and the only Brahma Temple in the world. Continue across the desert plains to Jodhpur.',
        activities: ['Pushkar holy lake & ghats walk', 'Brahma Temple darshan', 'Drive to Jodhpur'],
        overnight: 'Jodhpur Palatial Hotel',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Pushkar holy ghats and desert caravan roads to Marwar',
      },
      {
        day: 4,
        title: 'Mehrangarh Fort, Jaswant Thada & Blue City Lanes',
        description: 'Explore the impregnable Mehrangarh Fort and the white marble memorial of Jaswant Thada. Stroll through the labyrinthine blue-painted alleys of Navchokiya.',
        activities: ['Mehrangarh Fort audio/curator tour', 'Jaswant Thada', 'Clock Tower & Sadar Market'],
        overnight: 'Jodhpur Palatial Hotel',
        image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Mehrangarh Fort towering above the blue houses of Jodhpur',
      },
      {
        day: 5,
        title: 'Jodhpur to the Golden Fort of Jaisalmer',
        description: 'Scenic desert highway drive towards Jaisalmer. Evening stroll through the bustling golden limestone markets.',
        activities: ['Desert drive via Pokhran', 'Sunset over the Golden Fort ramparts'],
        overnight: 'Jaisalmer Boutique Hotel',
        image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Sonar Qila golden sandstone fortress glowing at sunset',
      },
      {
        day: 6,
        title: 'Living Fort of Jaisalmer & Sam Sand Dunes Luxury Camping',
        description: 'Explore the UNESCO Golden Fort and sculpted Jain temples. Afternoon transfer to the Sam Sand Dunes for an exhilarating camel safari and luxury glamping.',
        activities: ['Sonar Qila walk', 'Patwon Ki Haveli visit', 'Thar Desert camel safari', 'Kalbelia folk dance & campfire gala'],
        overnight: 'Luxury Thar Desert Camp',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Sunset camel safari across the rolling Thar sand dunes',
      },
      {
        day: 7,
        title: 'Desert Sunrise & Journey to Ranakpur & Udaipur',
        description: 'Witness sunrise over the rippling dunes. Scenic drive through the Aravalli hills with a stop at the marble marvel of Ranakpur.',
        activities: ['Desert sunrise tea', 'Ranakpur 1,444 marble pillars visit', 'Scenic Aravalli mountain pass'],
        overnight: 'Udaipur Lakeside Palace Resort',
        image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Intricate marble carvings of Ranakpur Jain Temple',
      },
      {
        day: 8,
        title: 'City of Lakes — Udaipur City Palace & Saheliyon Ki Bari',
        description: 'Tour the grand City Palace complex overlooking Lake Pichola, visit Jagdish Temple, and relax in the royal garden of fountains at Saheliyon Ki Bari.',
        activities: ['City Palace museum', 'Jagdish Temple', 'Saheliyon Ki Bari royal garden'],
        overnight: 'Udaipur Lakeside Palace Resort',
        image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Udaipur City Palace overlooking shimmering Lake Pichola',
      },
      {
        day: 9,
        title: 'Lake Pichola Royal Boat Cruise & Sajjangarh Monsoon Palace',
        description: 'Private chartered boat ride across Lake Pichola visiting Jagmandir Island Palace. Afternoon drive to Sajjangarh Monsoon Palace for a 360-degree sunset panorama.',
        activities: ['Lake Pichola private boat cruise', 'Jagmandir Palace visit', 'Monsoon Palace sunset overlook'],
        overnight: 'Udaipur Lakeside Palace Resort',
        image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Romantic boat cruise on Lake Pichola past Jag Mandir Island',
      },
      {
        day: 10,
        title: 'Udaipur Farewell & Airport Departure',
        description: 'Breakfast with palace views. Smooth chauffeur transfer to Udaipur Maharana Pratap Airport.',
        activities: ['Leisure breakfast', 'Dedicated airport chauffeur drop'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Farewell Udaipur royal hospitality and airport transfer',
      },
    ],
    inclusions: [
      'All 10 days in private dedicated luxury AC vehicle (Innova Crysta or Executive Sedan)',
      'All toll taxes, state permits, parking fees, and chauffeur allowances',
      'Overnight luxury Swiss desert tent stay with gala dinner & cultural dance',
      'Private sunset boat cruise on Lake Pichola in Udaipur',
      'Camel safari across the Sam Sand Dunes of Jaisalmer',
      'Certified local English/Multi-lingual tour escorts at all major monuments',
      '24x7 Rangrez concierge assistance throughout Rajasthan',
    ],
    exclusions: ['Monument entry tickets', 'Personal laundry, beverages, and tips'],
    faq: [
      {
        question: "Can this Rajasthan tour start from Delhi?",
        answer:
          "Yes. We pick you up in Delhi on day 1 and drive to Jaipur, about 5 hours on the expressway. If you are already in Jaipur, we start there instead.",
      },
      {
        question: "Where does the tour end, and how do I get back to Delhi?",
        answer:
          "The tour ends in Udaipur on day 10. Most travellers fly or take an overnight train from Udaipur to Delhi or Mumbai. If you prefer to return by road, we can add a night on the way, for example at Pushkar or Jaipur.",
      },
      {
        question: "Is the desert camp night included?",
        answer:
          "Yes. One night is in a tented desert camp at the Sam dunes near Jaisalmer, with a camel ride, folk music and dinner. Tents have attached bathrooms; you can choose a standard or luxury camp.",
      },
      {
        question: "What is the best time for a Rajasthan tour?",
        answer:
          "October to March is the most comfortable. April to June is very hot, especially in Jaisalmer and Jodhpur. The monsoon (July to September) is quieter and good for Udaipur, but the desert camps are mostly closed.",
      },
      {
        question: "Can I shorten or change the route?",
        answer:
          "Yes. It is a private tour, so you can drop Pushkar, add Ranthambore, Bikaner or Mount Abu, or make it a 7-day Jaipur–Jodhpur–Udaipur route. We also have separate Jaisalmer and Udaipur packages.",
      },
      {
        question: "How much does a 10-day Rajasthan tour from Delhi cost?",
        answer:
          "It depends on your dates, hotel category (standard, 4-star, 5-star or heritage palaces), vehicle and group size. Message us on WhatsApp with your dates for a custom quote.",
      },
    ],
  },
  {
    id: 'char-dham-yatra-sacred',
    title: 'Sacred Char Dham Yatra Pilgrimage',
    category: 'char-dham',
    duration: '11 Nights / 12 Days',
    tagline: 'Yamunotri, Gangotri, Kedarnath & Badrinath — 12 Days by Private Vehicle from Delhi or Haridwar',
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1600&auto=format&fit=crop', // Himalayan Temple / Kedarnath vibe
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Kedarnath Himalayan peak
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Ganga Aarti Haridwar
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Scenic Himalayas
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop', // Mountain river
    ],
    destinations: ['Haridwar', 'Barkot (Yamunotri)', 'Uttarkashi (Gangotri)', 'Guptkashi', 'Kedarnath Dham', 'Badrinath Dham', 'Rishikesh'],
    overview:
      'An 11-night, 12-day Char Dham Yatra by private vehicle from Delhi, Dehradun or Haridwar, visiting Yamunotri, Gangotri, Kedarnath and Badrinath in the traditional order. Drivers are experienced on Garhwal mountain roads, vehicles carry a first-aid kit and emergency oxygen, and we help with the mandatory Uttarakhand yatra registration and with Kedarnath helicopter bookings (sold only on the IRCTC HeliYatra portal) or pony and palki arrangements.',
    highlights: [
      'Helicopter ticket assistance or pony/palki coordination for Kedarnath Dham',
      'Evening Ganga Aarti at Har Ki Pauri, Haridwar',
      'Darshan at the holy shrine of Badrinath, Mana Village (India’s first village) & Vyas Gufa',
      'Scenic halts at Devprayag, Rudraprayag, and Karnaprayag sangams (holy river confluences)',
      'Expert mountain chauffeurs trained in Himalayan road safety and high-altitude comfort',
    ],
    bestTimeToVisit: 'May to June & September to November (Kapat open period)',
    tourType: 'Pilgrimage Special',
    groupSize: 'Family Pilgrimage, Senior Citizen Friendly & Dedicated Yatra Groups',
    travelStyles: ['family', 'solo'],
    rating: 4.91,
    reviewsCount: 512,
    startingPrice: '₹24,999 / person',
    itinerary: [
      {
        day: 1,
        title: 'Delhi / Dehradun to Holy Haridwar',
        description: 'Chauffeur pickup from Delhi or Dehradun. Drive along the scenic Shivalik foothills to Haridwar. Evening witness the mesmerizing Ganga Aarti at Har Ki Pauri.',
        activities: ['Chauffeur pickup', 'Hotel check-in', 'Har Ki Pauri Ganga Aarti'],
        overnight: 'Haridwar Riverfront Hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Har Ki Pauri evening Ganga Aarti lights and floating diyas',
      },
      {
        day: 2,
        title: 'Haridwar to Barkot via Mussoorie & Kempty Falls',
        description: 'Ascend into the Himalayan mist. Scenic drive through Mussoorie and Yamuna valley to reach the base town of Barkot.',
        activities: ['Scenic mountain drive', 'Kempty Falls viewpoint', 'Acclimatization in Barkot'],
        overnight: 'Barkot Mountain Camp / Hotel',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Ascent to Mussoorie and pristine Yamuna valley river canyon',
      },
      {
        day: 3,
        title: 'Yamunotri Dham Darshan & Holy Surya Kund',
        description: 'Early morning drive to Janki Chatti. Trek/Pony ride to the first Dham: Yamunotri Temple. Take bath in Jamunabai Kund and cook rice in the boiling Surya Kund.',
        activities: ['Yamunotri Dham Darshan', 'Surya Kund Prashad preparation', 'Return to Barkot'],
        overnight: 'Barkot Mountain Camp / Hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'First Dham of Yamunotri situated amidst high Garhwal peaks',
      },
      {
        day: 4,
        title: 'Barkot to the Temple Town of Uttarkashi',
        description: 'Drive along the Bhagirathi river to Uttarkashi. Visit the ancient Kashi Vishwanath Temple and Shakti Temple.',
        activities: ['Bhagirathi river valley drive', 'Kashi Vishwanath Temple evening puja'],
        overnight: 'Uttarkashi Hotel',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Scenic Bhagirathi river flowing past ancient Uttarkashi ghats',
      },
      {
        day: 5,
        title: 'Gangotri Dham Darshan & Return to Uttarkashi',
        description: 'Excursion through the breathtaking Harsil Valley to the sacred Gangotri Temple, origin of the holy River Ganga. Perform ritual bath and prayer.',
        activities: ['Harsil apple orchards drive', 'Gangotri Temple sacred darshan', 'Bhagirath Shila prayer'],
        overnight: 'Uttarkashi Hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Harsil cedar valley and sacred white shrine of Gangotri Dham',
      },
      {
        day: 6,
        title: 'Uttarkashi to Guptkashi / Phata (Kedarnath Base)',
        description: 'Scenic journey through the Mandakini valley to Guptkashi / Phata in preparation for the Kedarnath flight or trek.',
        activities: ['Mountain pass drive', 'Ardh Narishwar Temple visit', 'Kedarnath briefing'],
        overnight: 'Guptkashi / Phata Resort',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Guptkashi mountain ridge overlooking the Mandakini valley',
      },
      {
        day: 7,
        title: 'Kedarnath Dham Darshan (By Helicopter or Scenic Trek)',
        description: 'Board the helicopter from Phata/Sirsi/Guptkashi or trek to Kedarnath Dham. Witness the ancient stone temple nestled under the snow-capped Kedar Dome. Evening Aarti.',
        activities: ['Helicopter transfer or guided trek', 'Kedarnath Temple evening Aarti & Darshan', 'Spiritual meditation'],
        overnight: 'Kedarnath GMVN / Guptkashi Base',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Lord Shiva’s sacred Kedarnath temple under snow-capped peaks',
      },
      {
        day: 8,
        title: 'Kedarnath Morning Darshan & Travel to Pipalkoti',
        description: 'Early morning Maha Abhishek darshan of Lord Shiva. Return to helipad / base camp and drive through Chopta to Pipalkoti.',
        activities: ['Morning Kedarnath Darshan', 'Chopta alpine meadow drive', 'Ukhimath Omkareshwar temple'],
        overnight: 'Pipalkoti Scenic Resort',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Chopta alpine meadows known as the Switzerland of India',
      },
      {
        day: 9,
        title: 'Pipalkoti to Sacred Badrinath Dham',
        description: 'Drive via Joshimath to Badrinath Dham. Take holy dip in Tapt Kund (natural hot water spring) and attend the grand Badrivishal Darshan.',
        activities: ['Tapt Kund holy bath', 'Badrinath Temple evening Aarti', 'Brahma Kapal darshan'],
        overnight: 'Badrinath Dham Hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'The vibrant colored facade of Shri Badrinath Temple',
      },
      {
        day: 10,
        title: 'Mana Village Exploration & Drive to Rudraprayag',
        description: 'Visit Mana (the first Indian village on Tibet border), Bhim Pul, Vyas Gufa, and Saraswati River origin. Drive towards Rudraprayag confluence.',
        activities: ['Mana Village tour', 'Vyas Gufa visit', 'Confluence of Alaknanda and Mandakini'],
        overnight: 'Rudraprayag Riverside Resort',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Mana Village border outpost and the roaring Saraswati river gorge',
      },
      {
        day: 11,
        title: 'Rudraprayag to Rishikesh (Yoga Capital of the World)',
        description: 'Drive along the Ganga river valley via Devprayag (where Bhagirathi and Alaknanda merge to form the Ganga). Arrive in Rishikesh. Visit Ram Jhula and Lakshman Jhula.',
        activities: ['Devprayag sangam viewpoint', 'Rishikesh Ram Jhula walk', 'Triveni Ghat Ganga Aarti'],
        overnight: 'Rishikesh Wellness Resort',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Holy confluence at Devprayag forming the sacred River Ganga',
      },
      {
        day: 12,
        title: 'Rishikesh to Delhi / Dehradun Departure',
        description: 'Morning yoga or riverside meditation. Smooth transfer to Dehradun Jolly Grant Airport or Delhi International Airport.',
        activities: ['Riverside breakfast', 'Airport transfer with blessed Prasad'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Peaceful dawn prayer bells along the Rishikesh river ghats',
      },
    ],
    inclusions: [
      'Dedicated mountain-specialized vehicle (Innova Crysta, Force Urbania, or Tempo Traveller)',
      'Experienced Himalayan chauffeurs with safe mountain driving certification',
      'All interstate hill permits, toll charges, green cess, and parking fees',
      'Assistance with mandatory Uttarakhand Government biometric Yatra registration',
      'Helicopter ticket coordination support for Kedarnath Dham',
      'First-aid medical kit and vehicle emergency oxygen canister support',
      '24x7 control room monitoring along the entire Garhwal route',
    ],
    exclusions: ['Helicopter tickets, pony/doli charges', 'Personal puja/daan expenses'],
    faq: [
      {
        question: "Is registration compulsory for the Char Dham Yatra?",
        answer:
          "Yes. Every pilgrim must register with the Uttarakhand government before travelling, online at registrationandtouristcare.uk.gov.in or through the Tourist Care Uttarakhand app. Registration is free and is checked along the route. We help you complete it once your dates are fixed.",
      },
      {
        question: "When does the Char Dham Yatra 2027 start?",
        answer:
          "The temples usually open around Akshaya Tritiya in late April or early May and close around Diwali in October or November. The exact 2027 dates are announced early in the year by the temple committees, and we will confirm them when you enquire.",
      },
      {
        question: "How do I book a helicopter for Kedarnath?",
        answer:
          "Kedarnath helicopter tickets are sold only on the IRCTC HeliYatra portal and need your yatra registration first. Flights run from Phata, Sersi and Guptkashi. Seats sell out quickly, so we plan around the booking windows and keep the trek or pony as a backup.",
      },
      {
        question: "Is the Char Dham Yatra suitable for senior citizens?",
        answer:
          "Yes, with planning. Yamunotri and Kedarnath involve treks of about 6 km and 16–18 km one way, but ponies, palkis and porters are available, and Kedarnath can be done by helicopter. Gangotri and Badrinath are reached by road. We recommend a medical check-up before travelling.",
      },
      {
        question: "Which months should I avoid?",
        answer:
          "July and August bring heavy monsoon rain and frequent landslides, so we advise against travelling then. May–June and September–October are the best months.",
      },
      {
        question: "What is the cost of the Char Dham Yatra package from Delhi?",
        answer:
          "It depends on your dates, hotel category, vehicle (sedan, Innova Crysta or Tempo Traveller), group size, and whether you take the helicopter for Kedarnath. Send us your dates on WhatsApp for a custom quote.",
      },
    ],
  },
  {
    id: 'same-day-agra-taj-mahal',
    title: 'Same Day Taj Mahal & Agra Heritage Tour',
    category: 'same-day',
    duration: 'Same Day (12 to 14 Hours)',
    tagline: 'Taj Mahal, Agra Fort & Mehtab Bagh by Private Car from Delhi (Gatimaan Express Option)',
    heroImage: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?q=80&w=1600&auto=format&fit=crop', // Taj Mahal reflection
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?q=80&w=1200&auto=format&fit=crop',
    ],
    destinations: ['Delhi NCR Pickup', 'Taj Mahal', 'Agra Fort', 'Mehtab Bagh', 'Delhi Drop'],
    overview:
      'A private same-day Agra tour from Delhi by car. Leave Delhi, Noida or Gurugram around 6 am, drive about 3.5 hours on the Yamuna Expressway, tour the Taj Mahal and Agra Fort with a licensed guide, see the Taj from Mehtab Bagh across the river, and be back in Delhi by about 9 pm. The Taj Mahal is closed on Fridays, so pick any other day.',
    highlights: [
      'Doorstep early morning pickup from anywhere in Delhi, Noida, or Gurugram',
      'Help booking Taj Mahal tickets online in advance to avoid the ticket queue',
      'In-depth exploration of Diwan-i-Khas and Jahangir Palace inside Agra Fort',
      'Buffet 5-star lunch or authentic Agra Petha and Mughlai culinary stop',
      'Comfortable return drop at your hotel or Delhi Airport before nightfall',
    ],
    bestTimeToVisit: 'Year-round (Taj Mahal closed on Fridays)',
    tourType: 'Express Day Tour',
    groupSize: 'Solo, Couples, Families & Executive Delegations',
    travelStyles: ['family', 'honeymoon', 'solo', 'corporate', 'friends'],
    rating: 4.89,
    reviewsCount: 680,
    startingPrice: '₹4,499 / car',
    itinerary: [
      {
        day: 1,
        title: 'Same Day Delhi to Agra & Return Itinerary',
        description:
          '06:00 AM: Doorstep pickup in private AC Sedan/Innova. 09:30 AM: Arrive in Agra and meet your private guide. 10:00 AM: Guided tour of the magnificent Taj Mahal. 01:00 PM: Delicious lunch at a premier restaurant. 02:30 PM: Explore the red sandstone Agra Fort. 04:30 PM: View the Taj Mahal across the Yamuna River from Mehtab Bagh. 05:30 PM: Smooth expressway journey back to Delhi. 09:00 PM: Drop-off at your residence or airport.',
        activities: [
          'Doorstep pickup in Delhi NCR',
          'Yamuna Expressway cruise',
          'Taj Mahal guided tour',
          'Agra Fort palatial rooms',
          'Mehtab Bagh sunset photo vantage',
          'Return doorstep drop',
        ],
        overnight: 'Same Day Return',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'The majestic Taj Mahal bathed in morning light on the banks of Yamuna',
      },
    ],
    inclusions: [
      'Roundtrip private AC vehicle (Sedan or Innova Crysta) with chauffeur',
      'All toll taxes, parking fees, and Yamuna Expressway charges',
      'Govt-approved English/Multi-lingual tour guide in Agra',
      'Chilled mineral water bottles and wet wipes inside the car',
      'Doorstep pickup and drop in Delhi, Gurgaon, or Noida',
    ],
    exclusions: ['Monument entrance passes', 'Lunch and personal expenses'],
    faq: [
      {
        question: "Can I visit the Taj Mahal on a Friday?",
        answer:
          "No. The Taj Mahal is closed to visitors every Friday. Agra Fort and other monuments are open, but we recommend booking this tour on any other day.",
      },
      {
        question: "How long is the drive from Delhi to Agra?",
        answer:
          "About 3 to 3.5 hours each way on the Yamuna Expressway, depending on your pickup point and traffic. That is why we start around 6 am and return to Delhi by about 9 pm.",
      },
      {
        question: "Can I go by train instead of car?",
        answer:
          "Yes. The Gatimaan Express from Hazrat Nizamuddin reaches Agra Cantt in under two hours. We can arrange the train tickets on request, and our car and guide meet you at Agra station for the sightseeing.",
      },
      {
        question: "Where can you pick me up?",
        answer:
          "Anywhere in Delhi, Noida, Gurugram or Faridabad, or at Delhi Airport if you have a long layover. The car drops you back at the same place or anywhere else in Delhi NCR.",
      },
      {
        question: "Are monument tickets and the guide included?",
        answer:
          "A licensed English-speaking guide in Agra is included (other languages on request). Monument tickets are not included because foreign and Indian visitors pay different prices; we help you buy them online in advance.",
      },
      {
        question: "How much does a same day Agra tour from Delhi cost?",
        answer:
          "It depends on the vehicle (sedan or Innova Crysta), group size, guide language and whether you go by car or train. Send us your date on WhatsApp and we will quote you.",
      },
    ],
  },
  {
    id: 'same-day-delhi-heritage',
    title: 'Same Day Delhi Imperial & Mughal Heritage Tour',
    category: 'same-day',
    duration: 'Same Day (8 to 9 Hours)',
    tagline: 'Old Delhi Bazaars, Qutub Minar, Humayun’s Tomb & India Gate',
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1600&auto=format&fit=crop', // India Gate
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop',
    ],
    destinations: ['Red Fort (Exterior)', 'Jama Masjid', 'Chandni Chowk', 'India Gate', 'Humayun’s Tomb', 'Qutub Minar', 'Lotus Temple'],
    overview:
      'An 8–9 hour private Delhi sightseeing tour by car. Take a cycle rickshaw through the lanes of Old Delhi around Jama Masjid and Chandni Chowk, drive past the Red Fort, India Gate and Rashtrapati Bhavan, and visit Humayun’s Tomb and the 12th-century Qutub Minar — both UNESCO World Heritage sites. Pickup and drop at your hotel, home or the airport.',
    highlights: [
      'Cycle rickshaw safari through Asia’s largest spice market (Khari Baoli)',
      'UNESCO World Heritage sites: Qutub Minar & Humayun’s Tomb',
      'Scenic drive through Lutyens’ Delhi, Parliament House & Rashtrapati Bhavan',
      'Peaceful meditation stop at the Baháʼí Lotus Temple',
    ],
    bestTimeToVisit: 'Year-round (October - March is ideal)',
    tourType: 'Express Day Tour',
    groupSize: 'Private Chauffeur Tour',
    travelStyles: ['family', 'solo', 'friends', 'corporate'],
    rating: 4.86,
    reviewsCount: 290,
    startingPrice: '₹3,299 / car',
    itinerary: [
      {
        day: 1,
        title: 'Comprehensive 8-Hour Capital Discovery',
        description:
          '09:00 AM: Hotel pickup. 09:30 AM: Jama Masjid & Chandni Chowk rickshaw ride. 11:30 AM: Drive past Red Fort and Raj Ghat. 01:00 PM: Lunch at authentic Delhi restaurant. 02:00 PM: India Gate & President House ceremonial drive. 03:00 PM: Humayun’s Tomb. 04:30 PM: Qutub Minar complex. 06:00 PM: Drop at hotel.',
        activities: ['Old Delhi rickshaw ride', 'Lutyens colonial landmarks', 'Humayun’s Tomb', 'Qutub Minar'],
        overnight: 'Same Day Return',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'The grand war memorial arch of India Gate on Rajpath boulevard',
      },
    ],
    inclusions: [
      'Dedicated AC Sedan / MPV with professional chauffeur for 8 hours / 80 km',
      'Tolls, parking, and driver allowances included',
      'Old Delhi cycle rickshaw ride',
      'Chilled bottled water',
    ],
    exclusions: ['Monument entrance tickets', 'Food and beverages'],
    faq: [
      {
        question: "Which Delhi monuments are closed on Mondays?",
        answer:
          "The Red Fort and the Lotus Temple are closed on Mondays. On a Monday we still drive past the Red Fort and adjust the order of the other stops. Jama Masjid closes to visitors during prayer times.",
      },
      {
        question: "How long is the Delhi sightseeing tour?",
        answer:
          "About 8–9 hours, with up to 80 km of driving, from 9 am to around 6 pm. Extra hours can be added if you want to include Akshardham or shopping.",
      },
      {
        question: "Can you pick me up from Delhi Airport during a layover?",
        answer:
          "Yes, if your layover is long enough (we suggest at least 10–12 hours and an Indian visa or e-visa if you are a foreign national). We pick you up at the terminal and drop you back in time for your flight.",
      },
      {
        question: "Is a guide included?",
        answer:
          "The tour includes a private car with driver and the Old Delhi rickshaw ride. A licensed English-speaking guide can be added on request, and other languages are available with notice.",
      },
      {
        question: "Can I change the places on the itinerary?",
        answer:
          "Yes. It is a private tour, so you can swap stops, for example Akshardham, Raj Ghat, Gurudwara Bangla Sahib or Lodhi Garden. Tell the driver or tell us in advance.",
      },
      {
        question: "How much does Delhi darshan by car cost?",
        answer:
          "It depends on the vehicle, number of hours and whether you add a guide. Send us your date and group size on WhatsApp for a quote.",
      },
    ],
  },
  {
    id: 'same-day-jaipur-pink-city',
    title: 'Same Day Jaipur Pink City Excursion from Delhi',
    category: 'same-day',
    duration: 'Same Day (14 to 16 Hours)',
    tagline: 'Amber Fort, Jal Mahal, Hawa Mahal & City Palace Express Tour',
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1600&auto=format&fit=crop', // Hawa Mahal
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop',
    ],
    destinations: ['Delhi Pickup', 'Amber Fort', 'Jal Mahal', 'Hawa Mahal', 'City Palace', 'Delhi Drop'],
    overview:
      'A private same-day Jaipur trip from Delhi by car, using the Delhi–Mumbai Expressway for most of the way. Leave Delhi at about 5:30 am, visit Amber Fort, Hawa Mahal, City Palace and the Jal Mahal viewpoint, and get back to Delhi at about 10 pm. It is a long day; if you can spare a night, ask us about a 2-day version.',
    highlights: [
      'Express highway journey cutting travel time between Delhi and Jaipur',
      'Elephant or Jeep ride up the ramparts of Amber Fort',
      'Photo stop at Jal Mahal in the middle of Man Sagar Lake',
      'Authentic Rajasthani Laal Maas or Dal Baati Churma lunch',
    ],
    bestTimeToVisit: 'September to April',
    tourType: 'Express Day Tour',
    groupSize: 'Private Group / Family',
    travelStyles: ['family', 'friends', 'corporate', 'honeymoon'],
    rating: 4.88,
    reviewsCount: 310,
    startingPrice: '₹6,499 / car',
    itinerary: [
      {
        day: 1,
        title: 'Delhi to Jaipur Same Day Royal Expedition',
        description:
          '05:30 AM: Departure from Delhi. 09:30 AM: Arrive Jaipur and visit Amber Fort. 01:00 PM: Traditional lunch. 02:00 PM: Hawa Mahal & City Palace. 04:30 PM: Jal Mahal sunset view. 05:30 PM: Return drive to Delhi. 10:00 PM: Hotel drop.',
        activities: ['Amber Fort Jeep ride', 'Hawa Mahal photo stop', 'City Palace', 'Highway return drop'],
        overnight: 'Same Day Return',
        image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Hawa Mahal (Palace of Winds) pink sandstone facade with 953 jharokhas',
      },
    ],
    inclusions: ['Private AC Sedan / Innova Crysta', 'All expressway tolls & state permits', 'Jeep ride at Amber Fort', 'Mineral water'],
    exclusions: ['Monument tickets', 'Meals'],
    faq: [
      {
        question: "Is a day trip from Delhi to Jaipur worth it?",
        answer:
          "It is a long day, about 14–16 hours, with roughly 4.5–5.5 hours of driving each way. It works if you only have one day. If you can spare a night, a 2-day trip lets you see Jaipur at a slower pace.",
      },
      {
        question: "What time does the Jaipur day trip start?",
        answer:
          "We leave Delhi at about 5:30 am to reach Amber Fort soon after it opens, and return to Delhi at around 10 pm.",
      },
      {
        question: "Which places do we visit in Jaipur?",
        answer:
          "Amber Fort (with a jeep ride up), the Jal Mahal viewpoint, Hawa Mahal and City Palace. Jantar Mantar can be added if time allows.",
      },
      {
        question: "Is a guide included?",
        answer:
          "A licensed local guide in Jaipur can be included on request. Monument tickets are not included because foreign and Indian visitors pay different prices.",
      },
      {
        question: "Where do you pick up in Delhi?",
        answer:
          "From any hotel, home or the airport in Delhi, Noida or Gurugram. Gurugram pickups save some driving time because the expressway starts nearby.",
      },
      {
        question: "How much does a Jaipur day trip from Delhi cost?",
        answer:
          "It depends on the vehicle, group size and whether you add a guide. Message us on WhatsApp with your date for a custom quote.",
      },
    ],
  },
  {
    id: 'same-day-mathura-vrindavan',
    title: 'Same Day Mathura & Vrindavan Krishna Darshan',
    category: 'same-day',
    duration: 'Same Day (10 to 12 Hours)',
    tagline: 'Shri Krishna Janmabhoomi, Banke Bihari & Prem Mandir Light Show',
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1600&auto=format&fit=crop',
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
    ],
    destinations: ['Delhi Pickup', 'Mathura Janmabhoomi', 'Dwarkadhish Temple', 'Banke Bihari Ji', 'Prem Mandir', 'Delhi Drop'],
    overview:
      'A private one-day Mathura Vrindavan trip from Delhi by car. Visit Shri Krishna Janmabhoomi and Dwarkadhish Temple in Mathura, then Banke Bihari, ISKCON and Prem Mandir in Vrindavan, staying for the evening lighting at Prem Mandir before driving back to Delhi. The schedule is planned around temple opening hours, which close in the afternoon.',
    highlights: [
      'Special darshan assistance at Shri Krishna Janmabhoomi Temple complex',
      'Darshan at Banke Bihari Temple and a stop for Mathura pedas',
      'Evening lighting at the white marble Prem Mandir',
      'Comfortable AC expressway travel with experienced devotional drivers',
    ],
    bestTimeToVisit: 'Year-round (Holi & Janmashtami are magical)',
    tourType: 'Express Day Tour',
    groupSize: 'Spiritual Family & Senior Citizen Pilgrimage',
    travelStyles: ['family', 'solo'],
    rating: 4.93,
    reviewsCount: 450,
    startingPrice: '₹4,999 / car',
    itinerary: [
      {
        day: 1,
        title: 'Braj Bhoomi Spiritual Day Itinerary',
        description:
          '07:00 AM: Delhi pickup. 10:00 AM: Mathura Janmabhoomi & Dwarkadhish Temple. 01:00 PM: Satvik lunch. 03:30 PM: Vrindavan Banke Bihari Ji & ISKCON. 06:30 PM: Prem Mandir evening light show. 08:00 PM: Highway return drive. 10:30 PM: Delhi drop.',
        activities: ['Krishna Janmabhoomi Darshan', 'Banke Bihari Ji Temple', 'Prem Mandir light show'],
        overnight: 'Same Day Return',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Prem Mandir white marble temple illuminated in evening lights',
      },
    ],
    inclusions: ['AC Sedan / Innova Crysta with chauffeur', 'Expressway tolls & parking', 'Mineral water bottles'],
    exclusions: ['VIP entry fee if chosen', 'Food and personal daan'],
    faq: [
      {
        question: "Can Mathura and Vrindavan be covered in one day from Delhi?",
        answer:
          "Yes. Mathura is about 3 hours from Delhi by road and Vrindavan is about 15 km further. This one-day trip covers the main temples in both towns and returns to Delhi by about 10:30 pm.",
      },
      {
        question: "What are the temple timings?",
        answer:
          "Most Vrindavan temples, including Banke Bihari, close for a few hours in the afternoon and reopen in the evening, and timings change between summer and winter. We plan the order of visits around the timings for your date.",
      },
      {
        question: "Can I carry my phone into Krishna Janmabhoomi?",
        answer:
          "No. Mobile phones, cameras and bags are not allowed inside the Krishna Janmabhoomi complex. Lockers are available outside, or you can leave items in the car with the driver.",
      },
      {
        question: "Is it crowded during Holi and Janmashtami?",
        answer:
          "Yes, very. Holi and Janmashtami draw huge crowds, traffic is restricted, and temples can take hours. We can still arrange the trip, but expect longer waits and plan for an earlier start.",
      },
      {
        question: "Can I add Govardhan, Barsana or Nandgaon?",
        answer:
          "Yes. Govardhan can be added to the same day with an earlier start. Barsana and Nandgaon are better as a 2-day trip with a night in Vrindavan.",
      },
      {
        question: "How much is the Mathura Vrindavan tour package from Delhi?",
        answer:
          "It depends on the vehicle, group size and any add-ons. Send us your date on WhatsApp for a custom quote.",
      },
    ],
  },
  {
    id: 'himachal-shimla-manali-delight',
    title: 'Shimla, Kullu & Manali Alpine Himalayan Escape',
    category: 'himachal',
    duration: '6 Nights / 7 Days',
    tagline: 'Colonial Hill Charm, Pine Valleys, Snow Adventures & Atal Tunnel',
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600&auto=format&fit=crop',
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop',
    ],
    destinations: ['Delhi Pickup', 'Shimla (2N)', 'Kullu Valley', 'Manali (3N)', 'Solang Valley & Atal Tunnel', 'Chandigarh / Delhi Drop'],
    overview:
      'A 6-night, 7-day private Shimla and Manali tour from Delhi or Chandigarh by car. Two nights in Shimla for the Ridge, Mall Road and Kufri; three nights in Manali for Hadimba Temple, Vashisht, Old Manali, Solang Valley and a drive through the Atal Tunnel to Sissu; and a last night in Chandigarh to break the drive back to Delhi.',
    highlights: [
      'Stroll along the historic Ridge and Christ Church in Shimla',
      'Kufri excursion with panoramic Himalayan snow view points',
      'White water river rafting and authentic Kullu Shawl weaving centers',
      'Snow sports and cable car ropeway at Solang Valley',
      'Crossing the world-famous Atal Tunnel (10,000+ ft) to mystical Sissu waterfall',
      'Hadimba Devi ancient deodar temple and vibrant Old Manali cafe culture',
    ],
    bestTimeToVisit: 'March to June (Summer flowers) & October to February (Crisp snow season)',
    tourType: 'Himalayan Explorer',
    groupSize: 'Couples, Families & Private Small Groups',
    travelStyles: ['honeymoon', 'friends', 'family', 'corporate'],
    rating: 4.95,
    reviewsCount: 388,
    startingPrice: '₹19,800 / person',
    itinerary: [
      {
        day: 1,
        title: 'Delhi / Chandigarh to Shimla — The British Summer Capital',
        description: 'Chauffeur pickup from Delhi or Chandigarh. Ascend through the scenic Shivalik mountain gradients to Shimla. Check into your mountain resort and spend the evening enjoying Mall Road.',
        activities: ['Scenic hill highway drive', 'Shimla Ridge & Mall Road walk', 'Lakkar Bazaar exploration'],
        overnight: 'Shimla Luxury Mountain Resort',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'The historic Ridge and Christ Church in colonial Shimla',
      },
      {
        day: 2,
        title: 'Shimla & Kufri Himalayan Nature Excursion',
        description: 'Morning drive to Kufri for horse riding and panoramic views of the great Himalayan range. Afternoon visit to the neo-Gothic Christ Church and Jakhu Temple.',
        activities: ['Kufri snow view point', 'Jakhu Temple ropeway', 'Christ Church heritage visit'],
        overnight: 'Shimla Luxury Mountain Resort',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Snow-clad pine forests of Kufri and panoramic Himalayan ranges',
      },
      {
        day: 3,
        title: 'Shimla to Manali via Kullu Valley & Pandoh Dam',
        description: 'A breathtaking drive along the winding Beas river. Stop at Pandoh Dam and Kullu Shawl weaving ateliers. Arrive in Manali surrounded by deodar pine forests.',
        activities: ['Scenic Beas river drive', 'Pandoh Dam halt', 'Kullu River Rafting optional stop'],
        overnight: 'Manali Riverside Chalet',
        image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Rushing waters of River Beas through Kullu pine valley',
      },
      {
        day: 4,
        title: 'Manali Local Heritage & Old Manali Vibe',
        description: 'Visit the 450-year-old wooden pagoda Hadimba Devi Temple, Manu Temple, Vashisht Hot Sulfur Springs, and Tibetan Monastery.',
        activities: ['Hadimba Temple cedar walk', 'Vashisht hot spring bath', 'Old Manali cafes and handicrafts'],
        overnight: 'Manali Riverside Chalet',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Ancient wooden pagoda of Hadimba Temple amidst cedar forest',
      },
      {
        day: 5,
        title: 'Solang Valley Snow Adventure & Atal Tunnel to Sissu',
        description: 'Experience exhilarating adventure at Solang Valley (zorbing, paragliding, snow scooter). Traverse the engineering wonder of Atal Tunnel to Sissu waterfall in Lahaul Valley.',
        activities: ['Solang snow activities', 'Atal Tunnel engineering marvel drive', 'Sissu waterfall & Lahaul photography'],
        overnight: 'Manali Riverside Chalet',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'High-altitude snow adventure at Solang Valley and Atal Tunnel',
      },
      {
        day: 6,
        title: 'Manali to Chandigarh / Foothill Transition',
        description: 'After a leisurely breakfast, journey down through the scenic valleys toward the planned garden city of Chandigarh. Evening visit to Sukhna Lake or Rock Garden.',
        activities: ['Valley descent drive', 'Evening relaxation in Chandigarh', 'Authentic Punjabi dinner'],
        overnight: 'Chandigarh Premier Hotel',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Foothill descent into Chandigarh garden promenades',
      },
      {
        day: 7,
        title: 'Chandigarh to Delhi Departure',
        description: 'Comfortable morning drive via the smooth National Highway back to Delhi airport or your residence.',
        activities: ['Smooth highway transfer', 'Airport drop aligned with flight timing'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Safe return highway chauffeur transfer to Delhi Airport',
      },
    ],
    inclusions: [
      'Dedicated AC & Hill-Spec vehicle (Toyota Innova Crysta / Dzire Sedan) with chauffeur',
      'All toll taxes, state permits, green cess, and mountain parking fees',
      'Experienced mountain driver with deep knowledge of Himalayan terrains',
      'Local sightseeing as per itinerary',
      'Bottled mineral water throughout the road trip',
      '24x7 Rangrez travel coordinator assistance',
    ],
    exclusions: ['Adventure activities (paragliding, rafting)', 'Rohtang Pass special green permit if opted', 'Personal meals and beverages'],
    faq: [
      {
        question: "How many days are enough for Shimla and Manali?",
        answer:
          "This tour is 6 nights and 7 days: 2 nights in Shimla, 3 in Manali and 1 in Chandigarh. A 5-day version is possible but involves long drives every other day.",
      },
      {
        question: "Do I need a permit for Rohtang Pass?",
        answer:
          "Yes. Rohtang Pass needs an online vehicle permit from the Himachal government with a daily cap, and it is usually open from about May until snow closes it. This tour goes through the Atal Tunnel to Sissu instead, which does not need the Rohtang permit. We can apply for Rohtang if you want to add it.",
      },
      {
        question: "When will I see snow?",
        answer:
          "Snow is most likely from December to February at Kufri, Solang Valley and beyond the Atal Tunnel. From March to June you can usually find snow higher up, at Rohtang or around Sissu.",
      },
      {
        question: "Can the tour start from Chandigarh?",
        answer:
          "Yes. We can pick you up at Chandigarh airport or railway station on day 1, which saves about 5 hours of driving compared with starting in Delhi.",
      },
      {
        question: "What hotel categories can I choose?",
        answer:
          "You can choose 3-star, 4-star, 5-star or boutique cottages in Shimla and Manali. Valley-view rooms are available in most categories.",
      },
      {
        question: "How much does a Shimla Manali tour package from Delhi cost?",
        answer:
          "It depends on your dates, hotel category, vehicle and group size. Share your dates on WhatsApp for a custom quote.",
      },
    ],
  },
  {
    id: 'himachal-spiti-valley-adventure',
    title: 'Exotic Spiti Valley 4x4 High-Altitude Road Expedition',
    category: 'himachal',
    duration: '7 Nights / 8 Days',
    tagline: 'Kinnaur, Kaza, Key Monastery, Kunzum Pass & Chandratal — Shimla to Manali in 8 Days',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
    videoUrl: 'https://cdn.pixabay.com/video/2020/05/25/40149-424754746_large.mp4',
    videoPoster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop',
    ],
    destinations: ['Shimla', 'Kalpa (Kinnaur)', 'Nako Lake', 'Kaza', 'Key Monastery & Kibber', 'Chandratal Lake', 'Manali Drop'],
    overview:
      'A 7-night, 8-day Spiti Valley road trip by private SUV, entering from Shimla through Kinnaur and leaving over Kunzum Pass and the Atal Tunnel to Manali. The route climbs gradually for acclimatisation, with stops at Sarahan, Sangla and Chitkul, Kalpa and Nako before three nights in Kaza for Key Monastery, Kibber, Hikkim, Komic and Langza, and a night in tents near Chandratal Lake.',
    highlights: [
      'Overland drive from Shimla through Kinnaur into Spiti, leaving via Kunzum Pass and the Atal Tunnel',
      'Send a postcard from Hikkim, one of the highest post offices in the world (about 14,500 ft)',
      'Key Monastery, the largest monastery in Spiti, on a hill above the Spiti river',
      'Fossil hunting in the ancient ocean bed of Langza under Buddha statue gaze',
      'Camping near the crescent-shaped sacred Chandratal Lake at 14,100 ft',
    ],
    bestTimeToVisit: 'June to mid-October (When high mountain passes Kunzum & Rohtang remain snow-clear)',
    tourType: 'Himalayan Explorer',
    groupSize: 'Adventure Lovers, Photographers & Small Groups',
    travelStyles: ['friends', 'solo'],
    rating: 4.97,
    reviewsCount: 215,
    startingPrice: '₹26,400 / person',
    itinerary: [
      {
        day: 1,
        title: 'Shimla to Sarahan via Narkanda Apple Country',
        description: 'Start the ascent into Kinnaur. Pass through fragrant apple orchards of Narkanda and reach Sarahan, home to the centuries-old wooden Bhimakali Temple.',
        activities: ['Himalayan highway drive', 'Bhimakali Temple Darshan', 'Sunset over Shrikhand Mahadev peak'],
        overnight: 'Sarahan Heritage Guesthouse',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Kinnaur mountain trails and Sarahan Bhimakali Temple',
      },
      {
        day: 2,
        title: 'Sarahan to Sangla Valley & Chitkul (Last Indian Village)',
        description: 'Enter the enchanting Sangla Valley. Drive to Chitkul, the last inhabited village on the Indo-Tibetan border on the banks of Baspa river.',
        activities: ['Chitkul border village walk', 'Baspa river stone skipping', 'Wooden Kinnauri houses'],
        overnight: 'Sangla Alpine Camp',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Chitkul — the last Indian village along the Baspa river',
      },
      {
        day: 3,
        title: 'Sangla to Kalpa & Golden Apple Orchards',
        description: 'Drive to Kalpa facing the sacred 6,050m Kinner Kailash peak. Witness sunset hues turning the snowy massif into glowing crimson.',
        activities: ['Roghi village suicide point viewpoint', 'Kinner Kailash sunset panorama', 'Kalpa village stroll'],
        overnight: 'Kalpa Mountain Hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Glowing crimson peaks of Kinner Kailash above Kalpa',
      },
      {
        day: 4,
        title: 'Kalpa to Kaza via Nako Lake & Gue Mummy',
        description: 'Cross into Spiti district. Stop at Nako Lake and the 500-year-old naturally preserved mummy of a meditating Buddhist monk at Gue village before reaching Kaza.',
        activities: ['Nako high-altitude lake', 'Gue Mummy visit', 'Spiti river confluence'],
        overnight: 'Kaza Boutique Stay',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Turquoise high-altitude waters of Nako Lake',
      },
      {
        day: 5,
        title: 'Key Monastery, Kibber, Chicham Bridge & Highest Villages',
        description: 'Explore Key Monastery, the largest center of Buddhist learning in Spiti. Drive across Chicham Bridge (Asia’s highest suspension bridge) and visit Kibber village.',
        activities: ['Key Monastery butter lamp meditation', 'Chicham Bridge thrill walk', 'Kibber wildlife sanctuary drive'],
        overnight: 'Kaza Boutique Stay',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Key Monastery perched atop a conical trans-Himalayan hill',
      },
      {
        day: 6,
        title: 'Hikkim, Komic, Langza & Astronomical Stargazing',
        description: 'Visit Hikkim to post letters home from 14,567 ft. Journey to Komic, the highest village with a motorable road, and Langza with its giant Buddha statue.',
        activities: ['Hikkim world highest post office', 'Komic monastery darshan', 'Langza marine fossil hunting', 'Milky Way night astrophotography'],
        overnight: 'Kaza Boutique Stay',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Golden Buddha statue watching over Langza village and snow peaks',
      },
      {
        day: 7,
        title: 'Kaza to Chandratal Lake across Kunzum Pass (15,060 ft)',
        description: 'Conquer the rugged Kunzum Pass with traditional circumambulation of the Kunzum shrine. Descend to the mystical turquoise waters of Chandratal Lake.',
        activities: ['Kunzum Pass prayer flags photo', 'Trek along Chandratal lake shore', 'Starlit luxury camping in tents'],
        overnight: 'Chandratal Luxury Alpine Tent Camp',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'The crescent blue mirror waters of sacred Chandratal Lake',
      },
      {
        day: 8,
        title: 'Chandratal to Manali via Batal, Gramphu & Atal Tunnel',
        description: 'Negotiate the adventurous river-bed roads of Batal. Pass through Gramphu and emerge through the Atal Tunnel into lush green Manali for departure.',
        activities: ['Adventurous Batal mountain drive', 'Atal Tunnel crossing', 'Manali arrival & farewell'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Emerging from the Atal Tunnel back into lush pine valleys of Manali',
      },
    ],
    inclusions: [
      'Customized 4x4 High-Clearance Expedition Vehicle (Innova Crysta or Scorpio-N 4x4) with specialized mountain driver',
      'All inner line permits, environmental fees, fuel, tolls, and driver mountain allowance',
      'Swiss tent glamping at Chandratal Lake with hot meals',
      'Emergency high-altitude oxygen cylinder and comprehensive first-aid kit',
      '24x7 satellite/telecom route coordination support',
    ],
    exclusions: ['Personal adventure gear', 'Lunch and personal expenses'],
    faq: [
      {
        question: "Do I need a permit for Spiti Valley?",
        answer:
          "Indian citizens do not need a permit for this route. Foreign nationals need an Inner Line Permit for the stretch between Kinnaur and Spiti near the border; we arrange it with your passport and visa copies. Rohtang permits are not needed because we return through the Atal Tunnel.",
      },
      {
        question: "When is the best time to visit Spiti Valley?",
        answer:
          "June to mid-October. Kunzum Pass, which this route crosses on day 7, usually opens in June and closes with the first heavy snow in October or November. In winter the Kinnaur side stays open but Kunzum is closed.",
      },
      {
        question: "How do you handle altitude sickness?",
        answer:
          "The route enters from Shimla and climbs gradually through Kinnaur, which helps the body adjust. We carry oxygen and a first-aid kit, keep the first day in Kaza light, and advise you to drink plenty of water. Consult your doctor if you have heart or lung conditions.",
      },
      {
        question: "What vehicle is used in Spiti?",
        answer:
          "An Innova Crysta or a 4x4 SUV such as the Scorpio-N, with a driver experienced on Spiti roads, river crossings and high passes.",
      },
      {
        question: "Can the route be reversed to start from Manali?",
        answer:
          "Yes, but we recommend starting from Shimla because the climb is more gradual. Starting from Manali takes you over Kunzum Pass (about 15,000 ft) on the second day.",
      },
      {
        question: "How much does the Spiti Valley tour package cost?",
        answer:
          "It depends on your dates, stay category (homestays, hotels or camps), vehicle and group size. Message us on WhatsApp with your dates for a custom quote.",
      },
    ],
  },
  {
    id: 'jaisalmer-desert-safari',
    title: 'Jaisalmer Tour Package: Golden Fort & Desert Camp',
    category: 'rajasthan',
    duration: '3 Nights / 4 Days',
    tagline: 'Jaisalmer Fort, Patwon ki Haveli, Kuldhara & a Night in a Sam or Khuri Dune Camp',
    heroImage: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1600&auto=format&fit=crop', // Thar desert dunes
    gallery: [
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop', // Thar desert dunes
      'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=1200&auto=format&fit=crop', // Jaisalmer Fort at sunset
    ],
    destinations: ['Jaisalmer', 'Jaisalmer Fort (Sonar Qila)', 'Patwon ki Haveli', 'Gadisar Lake', 'Kuldhara', 'Sam / Khuri Sand Dunes'],
    overview:
      'A 3-night, 4-day private Jaisalmer tour with two nights in the city and one night in a desert camp. You walk through Jaisalmer Fort, one of the few forts in India where people still live, see the carved sandstone havelis of Patwon, Salim Singh and Nathmal, visit the abandoned Paliwal village of Kuldhara, and spend an evening on the Sam or Khuri dunes with a camel ride, folk music and dinner. A private car and driver are with you from arrival to departure.',
    highlights: [
      'Guided walk inside Jaisalmer Fort (Sonar Qila), including its Jain temples',
      'Patwon ki Haveli — a cluster of five carved sandstone mansions — plus Salim Singh and Nathmal havelis',
      'Sunset at Gadisar Lake and Vyas Chhatri',
      'Kuldhara, the abandoned 13th-century Paliwal village about 19 km from the city',
      'Camel ride or jeep safari on the Sam or Khuri dunes, with folk music and dinner at a desert camp',
      'Sunrise over the dunes before the drive back',
    ],
    bestTimeToVisit: 'October to March (cool days, cold desert nights; most dune camps operate in this season)',
    tourType: 'Private Chauffeur',
    groupSize: 'Private tour for couples, families and small groups',
    travelStyles: ['family', 'honeymoon', 'friends', 'solo'],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Jaisalmer, Gadisar Lake & Sunset at Vyas Chhatri',
        description:
          'Pickup from Jaisalmer railway station, airport or bus stand (or a drive from Jodhpur, about 5 hours, if you are coming from there). Check in and rest. Late afternoon visit to Gadisar Lake, the old water reservoir lined with small temples and ghats, then sunset over the fort from the sandstone cenotaphs of Vyas Chhatri.',
        activities: ['Arrival pickup', 'Gadisar Lake', 'Sunset at Vyas Chhatri'],
        overnight: 'Jaisalmer hotel',
        image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Jaisalmer Fort in late afternoon light',
      },
      {
        day: 2,
        title: 'Jaisalmer Fort, Jain Temples & the Havelis',
        description:
          'Morning guided walk inside Jaisalmer Fort: the Raj Mahal palace museum, the carved Jain temples, and the lanes where families still live. After lunch, visit Patwon ki Haveli, Salim Singh ki Haveli and Nathmal ki Haveli in the old town. Evening free for the markets around the fort.',
        activities: ['Jaisalmer Fort guided walk', 'Jain temples inside the fort', 'Patwon ki Haveli', 'Salim Singh & Nathmal havelis'],
        overnight: 'Jaisalmer hotel',
        image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Golden sandstone walls of Jaisalmer Fort',
      },
      {
        day: 3,
        title: 'Kuldhara Village & Overnight Desert Camp at Sam or Khuri',
        description:
          'After breakfast, check out and drive to Kuldhara, the village abandoned by the Paliwal Brahmins in the 19th century. Continue to your desert camp at Sam (about 40–45 km from Jaisalmer) or the quieter Khuri dunes (about 45–50 km). Late afternoon camel ride or jeep safari to watch the sunset over the dunes, followed by Rajasthani folk music, dance and dinner at the camp.',
        activities: ['Kuldhara abandoned village', 'Camel ride or jeep safari on the dunes', 'Folk music and dinner at camp'],
        overnight: 'Desert camp (Sam or Khuri)',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Sand dunes of the Thar Desert near Jaisalmer',
      },
      {
        day: 4,
        title: 'Sunrise on the Dunes & Departure',
        description:
          'Watch the sunrise over the dunes, have breakfast at the camp, and drive back to Jaisalmer for your train or flight. If you are continuing to Jodhpur or Udaipur, the car can take you onward.',
        activities: ['Desert sunrise', 'Breakfast at camp', 'Drop at station / airport or onward drive'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Morning light on the dunes',
      },
    ],
    inclusions: [
      'Private AC car (sedan or SUV) with driver for all transfers and sightseeing',
      'Fuel, tolls, parking and driver allowance',
      '2 nights in a Jaisalmer hotel and 1 night in a desert camp (tent with attached bathroom) — hotel category of your choice',
      'Daily breakfast; dinner and folk music evening at the desert camp',
      'Camel ride or jeep safari at the dunes',
      'Local guide for Jaisalmer Fort and the havelis',
    ],
    exclusions: [
      'Monument and museum entry tickets, camera fees',
      'Train or flight to and from Jaisalmer',
      'Lunches, drinks and personal expenses',
      'Optional add-ons such as a Tanot / Longewala day trip or parasailing at the dunes',
    ],
    faq: [
      {
        question: 'How do I get to Jaisalmer from Delhi?',
        answer:
          'Most travellers take an overnight train from Delhi to Jaisalmer. Flights to Jaisalmer run on a limited, seasonal schedule, so we check current options when you enquire. Another common route is to fly to Jodhpur and drive about 5 hours to Jaisalmer with our car. We can also combine this tour with Jodhpur and Udaipur.',
      },
      {
        question: 'Should I choose Sam or Khuri for the desert camp?',
        answer:
          'Sam is closer to the city (about 40–45 km) and has more camps, music and activity in the evening. Khuri (about 45–50 km) is quieter and less crowded. Both offer camel rides and dinner with folk performances. Tell us which you prefer and we book accordingly.',
      },
      {
        question: 'What is the best time to do a Jaisalmer desert safari?',
        answer:
          'October to March. Days are comfortable and nights in the desert are cold, especially in December and January, so bring a warm layer. From April to June daytime temperatures often cross 40°C and many dune camps close.',
      },
      {
        question: 'What kind of tents and hotels are used?',
        answer:
          'Desert camps range from standard Swiss tents to larger luxury tents; all the camps we use have attached bathrooms. In Jaisalmer you can choose a budget hotel, a 3-star or 4-star hotel, or a heritage haveli. Tell us your preference and we quote for that category.',
      },
      {
        question: 'Can I add Tanot Mata, Longewala or Jodhpur to this tour?',
        answer:
          'Yes. Tanot Mata temple and the Longewala war memorial near the India-Pakistan border make a full-day trip from Jaisalmer, and Jodhpur or Udaipur can be added before or after. The tour is private, so days and stops can be changed.',
      },
      {
        question: 'How much does the Jaisalmer tour package cost?',
        answer:
          'The cost depends on your travel dates, hotel and camp category, vehicle and group size. Send us your dates and number of travellers on WhatsApp and we will reply with a custom quote.',
      },
    ],
  },
  {
    id: 'udaipur-lake-city',
    title: 'Udaipur Tour Package: Lakes, Palaces & Kumbhalgarh',
    category: 'rajasthan',
    duration: '3 Nights / 4 Days',
    tagline: 'City Palace, Lake Pichola Boat Ride, Sajjangarh Sunset and a Kumbhalgarh & Ranakpur Day Trip',
    heroImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1600&auto=format&fit=crop', // Lake Pichola, Udaipur
    gallery: [
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1200&auto=format&fit=crop', // Lake Pichola
      'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200&auto=format&fit=crop', // City Palace Udaipur
    ],
    destinations: ['Udaipur', 'City Palace', 'Lake Pichola', 'Sajjangarh (Monsoon Palace)', 'Kumbhalgarh Fort', 'Ranakpur Jain Temple'],
    overview:
      'A 3-night, 4-day private Udaipur tour that works equally well for families and honeymoon couples. You see the City Palace and Jagdish Temple, take a boat ride on Lake Pichola, watch the sunset from Sajjangarh (the Monsoon Palace), catch the evening folk dance show at Bagore ki Haveli, and spend a full day at Kumbhalgarh Fort and the marble Jain temple at Ranakpur. Couples can add a private boat ride or a lakeside candlelight dinner.',
    highlights: [
      'Guided visit to the City Palace complex on the shore of Lake Pichola',
      'Boat ride on Lake Pichola with views of the Lake Palace and Jag Mandir',
      'Sunset over the lakes from Sajjangarh Monsoon Palace',
      'Day trip to Kumbhalgarh Fort, a UNESCO World Heritage site known for its long perimeter wall',
      'The marble Jain temple at Ranakpur with its hundreds of carved pillars',
      'For honeymooners: private boat ride and lakeside candlelight dinner on request',
    ],
    bestTimeToVisit: 'September to March (pleasant weather; lakes are fullest after the monsoon)',
    tourType: 'Private Chauffeur',
    groupSize: 'Private tour for couples, families and small groups',
    travelStyles: ['honeymoon', 'family', 'friends', 'solo'],
    itinerary: [
      {
        day: 1,
        title: 'Arrive in Udaipur & Sunset at Sajjangarh Monsoon Palace',
        description:
          'Pickup from Udaipur airport or railway station and check in. In the late afternoon, drive up to Sajjangarh, the hilltop Monsoon Palace, for sunset views over the city and lakes. Evening walk at Fateh Sagar Lake.',
        activities: ['Arrival pickup', 'Sajjangarh Monsoon Palace sunset', 'Fateh Sagar Lake promenade'],
        overnight: 'Udaipur hotel',
        image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Udaipur lakes at dusk',
      },
      {
        day: 2,
        title: 'City Palace, Jagdish Temple, Lake Pichola Boat Ride & Bagore ki Haveli',
        description:
          'Morning guided tour of the City Palace museum and the nearby Jagdish Temple. Afternoon visit to Saheliyon ki Bari garden. Late afternoon boat ride on Lake Pichola, past the Lake Palace and Jag Mandir. Evening Dharohar folk dance show at Bagore ki Haveli on Gangaur Ghat.',
        activities: ['City Palace guided tour', 'Jagdish Temple', 'Saheliyon ki Bari', 'Lake Pichola boat ride', 'Bagore ki Haveli folk dance show'],
        overnight: 'Udaipur hotel',
        image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'City Palace on the shore of Lake Pichola',
      },
      {
        day: 3,
        title: 'Day Trip to Kumbhalgarh Fort & Ranakpur Jain Temple',
        description:
          'Full-day excursion. Drive about 84 km (around 2.5 hours) through the Aravalli hills to Kumbhalgarh Fort and walk its ramparts. Continue about 50 km to the Ranakpur Jain temple, carved from white marble, and return to Udaipur in the evening.',
        activities: ['Kumbhalgarh Fort and ramparts', 'Ranakpur Jain temple', 'Aravalli countryside drive'],
        overnight: 'Udaipur hotel',
        image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Aravalli hills on the road to Kumbhalgarh',
      },
      {
        day: 4,
        title: 'Old City Walk & Departure',
        description:
          'Morning at leisure or a short walk through the old city lanes and Hathi Pol market for miniature paintings and textiles. Drop at Udaipur airport or railway station.',
        activities: ['Old city and Hathi Pol market', 'Airport / station drop'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Udaipur old city',
      },
    ],
    inclusions: [
      'Private AC car (sedan or SUV) with driver for all transfers and sightseeing',
      'Fuel, tolls, parking and driver allowance',
      '3 nights in Udaipur — budget, 3-star, 4-star, 5-star or lake-view heritage hotel as you choose',
      'Daily breakfast',
      'Local guide for the City Palace',
      'Arrival and departure transfers',
    ],
    exclusions: [
      'Monument entry tickets, boat ride tickets and show tickets',
      'Flights or trains to and from Udaipur',
      'Lunches, dinners and personal expenses',
      'Honeymoon extras (private boat, candlelight dinner, room decoration) unless added to your quote',
    ],
    faq: [
      {
        question: 'Is this Udaipur package suitable for a honeymoon?',
        answer:
          'Yes. Udaipur is one of the most popular honeymoon cities in Rajasthan. We can book a lake-view room, decorate the room, and arrange a private boat ride on Lake Pichola or a candlelight dinner by the lake. Tell us which extras you want and we include them in your quote.',
      },
      {
        question: 'How many days are enough for Udaipur?',
        answer:
          'Two full days cover the City Palace, Lake Pichola, Sajjangarh and the old city. A third day lets you visit Kumbhalgarh Fort and Ranakpur, which is why this package is 3 nights and 4 days. You can also add Chittorgarh or Mount Abu.',
      },
      {
        question: 'How far are Kumbhalgarh and Ranakpur from Udaipur?',
        answer:
          'Kumbhalgarh is about 84 km from Udaipur, roughly 2.5 hours by road. Ranakpur is about 50 km further, around an hour from Kumbhalgarh. The full loop back to Udaipur is a long but comfortable day by private car.',
      },
      {
        question: 'Can I start the Udaipur tour from Delhi?',
        answer:
          'Most travellers fly or take an overnight train from Delhi to Udaipur, and our car meets you on arrival. If you prefer to travel by road, we can plan a longer Rajasthan route via Jaipur, or combine Udaipur with Jodhpur and Jaisalmer.',
      },
      {
        question: 'When is the best time to visit Udaipur?',
        answer:
          'September to March. After the monsoon the lakes are full and the weather is pleasant. April to June is hot. Udaipur is also busy during Diwali and the Christmas–New Year period, so book early for those dates.',
      },
      {
        question: 'What is the price of the Udaipur tour package?',
        answer:
          'The price depends on your dates, hotel category (lake-view rooms cost more), vehicle and group size, and any honeymoon extras. Message us on WhatsApp with your dates for a custom quote.',
      },
    ],
  },
  {
    id: 'haridwar-rishikesh-spiritual',
    title: 'Haridwar Rishikesh Tour Package from Delhi',
    category: 'uttarakhand',
    duration: '2 Nights / 3 Days',
    tagline: 'Ganga Aarti at Har Ki Pauri and Parmarth Niketan, Rishikesh Ghats & Optional River Rafting',
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1600&auto=format&fit=crop', // Ganga Aarti
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Ganga Aarti
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop', // Mountain river
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Himalayan foothills
    ],
    destinations: ['Delhi Pickup', 'Haridwar', 'Har Ki Pauri', 'Rishikesh', 'Laxman Jhula & Ram Jhula area', 'Parmarth Niketan', 'Delhi Drop'],
    overview:
      'A 2-night, 3-day private Haridwar and Rishikesh tour from Delhi by car. You see the evening Ganga Aarti at Har Ki Pauri in Haridwar, ride the ropeway to Mansa Devi temple, then move to Rishikesh for the ashrams and ghats around Ram Jhula and Laxman Jhula, the Beatles Ashram, and the aarti at Parmarth Niketan. On the last morning you can raft on the Ganga, join a yoga class, or simply sit at Triveni Ghat before the drive back to Delhi.',
    highlights: [
      'Evening Ganga Aarti at Har Ki Pauri, Haridwar',
      'Ropeway ride to Mansa Devi temple above Haridwar',
      'Walk across the Ganga and through the ashram area around Ram Jhula and Laxman Jhula',
      'Beatles Ashram (Chaurasi Kutia) in Rajaji forest',
      'Evening aarti at Parmarth Niketan, Rishikesh',
      'Optional white-water rafting from Shivpuri, or a morning yoga class',
    ],
    bestTimeToVisit: 'September to June (rafting usually runs from about mid-September to June and stops in the monsoon)',
    tourType: 'Pilgrimage Special',
    groupSize: 'Private tour for families, couples, senior citizens and friends',
    travelStyles: ['family', 'friends', 'solo', 'corporate'],
    itinerary: [
      {
        day: 1,
        title: 'Delhi to Haridwar & Ganga Aarti at Har Ki Pauri',
        description:
          'Early morning pickup from your home, hotel or the airport in Delhi NCR. Drive about 220–240 km (5–6 hours, depending on traffic) to Haridwar. Check in, rest, and walk to Har Ki Pauri in time to find a spot for the evening Ganga Aarti.',
        activities: ['Delhi NCR pickup', 'Drive to Haridwar', 'Har Ki Pauri Ganga Aarti'],
        overnight: 'Haridwar hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Evening Ganga Aarti at Har Ki Pauri',
      },
      {
        day: 2,
        title: 'Mansa Devi Ropeway, Drive to Rishikesh & Parmarth Niketan Aarti',
        description:
          'Morning ropeway ride to Mansa Devi temple (Chandi Devi can be added). Check out and drive about 25 km to Rishikesh. Afternoon walk across Ram Jhula through the ashram area, see the Laxman Jhula area (the old suspension bridge has been closed to the public since 2019 and a new bridge is being built beside it), and visit the Beatles Ashram. Evening aarti at Parmarth Niketan.',
        activities: ['Mansa Devi ropeway', 'Ram Jhula and Laxman Jhula area', 'Beatles Ashram', 'Parmarth Niketan Ganga Aarti'],
        overnight: 'Rishikesh hotel',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'The Ganga flowing through Rishikesh',
      },
      {
        day: 3,
        title: 'Rafting or Yoga in Rishikesh & Return to Delhi',
        description:
          'Choose a morning activity: white-water rafting from Shivpuri to Rishikesh (seasonal), a drop-in yoga class, or a quiet hour at Triveni Ghat. After lunch, drive back to Delhi (about 6–7 hours) and drop at your home, hotel or the airport.',
        activities: ['Optional river rafting', 'Optional yoga class', 'Triveni Ghat', 'Return drive to Delhi'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Foothills above Rishikesh',
      },
    ],
    inclusions: [
      'Private AC car (sedan, SUV or Tempo Traveller) with driver from Delhi and back',
      'Fuel, tolls, parking, state entry tax and driver allowance',
      '1 night in Haridwar and 1 night in Rishikesh — hotel category of your choice',
      'Daily breakfast',
      'Pickup and drop anywhere in Delhi, Noida, Gurugram or Delhi Airport',
    ],
    exclusions: [
      'Ropeway tickets, temple offerings and puja charges',
      'River rafting and yoga class fees (booked on request)',
      'Lunches, dinners and personal expenses',
    ],
    faq: [
      {
        question: 'How far is Haridwar from Delhi and how long is the drive?',
        answer:
          'Haridwar is about 220–240 km from central Delhi, which usually takes 5–6 hours by car depending on traffic and your pickup point. Rishikesh is another 25 km, about 45 minutes, beyond Haridwar.',
      },
      {
        question: 'What time is the Ganga Aarti at Har Ki Pauri and Parmarth Niketan?',
        answer:
          'Both are held around sunset, so the time shifts through the year — roughly 6 pm in winter and closer to 7 pm in summer. Har Ki Pauri gets very crowded, so our driver drops you early enough to find a good spot.',
      },
      {
        question: 'Is river rafting included and when is it available?',
        answer:
          'Rafting is optional and paid separately. It usually runs from about mid-September to June and is stopped during the monsoon. The common stretch is Shivpuri to Rishikesh. We book a licensed operator for you on request.',
      },
      {
        question: 'Can this tour be done in 2 days or extended?',
        answer:
          'Yes. A 1-night version covers Haridwar aarti and the main Rishikesh sights in a tight schedule. You can also add nights for a yoga retreat, a visit to Neelkanth Mahadev temple, or continue to Mussoorie, Kedarnath or Badrinath.',
      },
      {
        question: 'Is this tour suitable for senior citizens?',
        answer:
          'Yes. The route is on good roads, there is no trekking, and the car stays with you throughout. We pick hotels close to the ghats to reduce walking. Mansa Devi can be reached by ropeway instead of the stairs.',
      },
      {
        question: 'How much does a Haridwar Rishikesh tour from Delhi cost?',
        answer:
          'It depends on your dates, hotel category, vehicle (sedan, SUV or Tempo Traveller) and the number of travellers. Send your dates and group size on WhatsApp and we will share a custom quote.',
      },
    ],
  },
  {
    id: 'kedarnath-badrinath-do-dham',
    title: 'Do Dham Yatra Package: Kedarnath & Badrinath',
    category: 'char-dham',
    duration: '5 Nights / 6 Days',
    tagline: 'Kedarnath by Trek or Helicopter, Badrinath Darshan & Mana Village — from Haridwar or Delhi',
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1600&auto=format&fit=crop', // Kedarnath valley
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Kedarnath valley
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Snowy Himalayan peaks
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop', // Mountain river
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Ganga Aarti
    ],
    destinations: ['Haridwar / Rishikesh', 'Guptkashi / Sitapur', 'Kedarnath Dham', 'Joshimath', 'Badrinath Dham', 'Mana Village', 'Rudraprayag'],
    overview:
      'A 5-night, 6-day Kedarnath and Badrinath yatra by private vehicle, starting and ending at Haridwar (Delhi pickup and drop can be added). You stay at Guptkashi or Sitapur before Kedarnath, reach the temple by the 16–18 km trek from Gaurikund, by pony or palki, or by helicopter from the Phata, Sersi or Guptkashi helipads, then cross to Badrinath via Rudraprayag and Joshimath and visit Mana village. We help with the mandatory Uttarakhand yatra registration and with booking helicopter tickets on the official IRCTC HeliYatra portal.',
    highlights: [
      'Darshan at Kedarnath, one of the twelve Jyotirlingas, with an overnight stay near the temple',
      'Choice of trek, pony, palki or helicopter for Kedarnath',
      'Darshan at Badrinath and a dip in the Tapt Kund hot spring',
      'Mana village near the Tibet border: Vyas Gufa, Ganesh Gufa and Bhim Pul',
      'Drive past the river confluences at Devprayag and Rudraprayag',
      'Help with yatra registration and HeliYatra bookings',
    ],
    bestTimeToVisit: 'May to June and September to October (temples open around late April / early May and close around Diwali; avoid July–August for landslide risk)',
    tourType: 'Pilgrimage Special',
    groupSize: 'Private yatra for families, senior citizens and small groups',
    travelStyles: ['family', 'solo', 'friends'],
    itinerary: [
      {
        day: 1,
        title: 'Haridwar to Guptkashi / Sitapur via Devprayag & Rudraprayag',
        description:
          'Early morning pickup in Haridwar or Rishikesh (or the previous day from Delhi). Drive about 200–220 km, usually 8–9 hours, along the Ganga and Alaknanda valleys with stops at Devprayag, where the Bhagirathi and Alaknanda meet, and Rudraprayag. Overnight at Guptkashi or Sitapur, close to the Kedarnath trailhead and helipads.',
        activities: ['Haridwar pickup', 'Devprayag confluence', 'Rudraprayag', 'Yatra registration check'],
        overnight: 'Guptkashi / Sitapur hotel',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Mountain river valley on the way to Guptkashi',
      },
      {
        day: 2,
        title: 'Kedarnath Dham by Trek, Pony or Helicopter',
        description:
          'Early start to Sonprayag, then a shared local jeep to Gaurikund. Trek about 16–18 km to Kedarnath (6–8 hours for most people), or ride a pony or palki. If you have helicopter tickets, the driver takes you to your helipad (Phata, Sersi or Guptkashi) instead. Evening aarti at Kedarnath temple and overnight near the temple.',
        activities: ['Sonprayag to Gaurikund shuttle', 'Kedarnath trek or helicopter', 'Evening aarti at Kedarnath'],
        overnight: 'Kedarnath (basic guesthouse / tent) or Guptkashi for helicopter guests',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'The Kedarnath valley below the snow peaks',
      },
      {
        day: 3,
        title: 'Morning Darshan at Kedarnath & Return to Guptkashi',
        description:
          'Early morning darshan at Kedarnath temple and a visit to Bhairavnath temple above it. Trek or ride back down to Gaurikund, take the shuttle to Sonprayag, and drive back to Guptkashi or Sitapur to rest.',
        activities: ['Morning darshan', 'Bhairavnath temple', 'Descent to Gaurikund', 'Drive to Guptkashi'],
        overnight: 'Guptkashi / Sitapur hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Morning at Kedarnath',
      },
      {
        day: 4,
        title: 'Guptkashi to Badrinath via Joshimath',
        description:
          'Drive about 190–220 km (8–9 hours) to Badrinath, either via Ukhimath and Chopta or via Rudraprayag and Karnaprayag, depending on road conditions on the day. Pass through Chamoli and Joshimath. Take a dip in the Tapt Kund hot spring and attend the evening aarti at Badrinath temple.',
        activities: ['Scenic drive via Joshimath', 'Tapt Kund', 'Evening aarti at Badrinath'],
        overnight: 'Badrinath hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Snow peaks around Badrinath',
      },
      {
        day: 5,
        title: 'Badrinath Darshan, Mana Village & Drive to Rudraprayag',
        description:
          'Early morning darshan at Badrinath and Brahma Kapal. Visit Mana village, about 4 km away: Vyas Gufa, Ganesh Gufa and Bhim Pul over the Saraswati river. After lunch, drive down to Rudraprayag or Srinagar (Garhwal) for the night.',
        activities: ['Badrinath morning darshan', 'Brahma Kapal', 'Mana village, Vyas Gufa and Bhim Pul', 'Drive to Rudraprayag'],
        overnight: 'Rudraprayag / Srinagar hotel',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Alaknanda valley below Badrinath',
      },
      {
        day: 6,
        title: 'Rudraprayag to Haridwar / Rishikesh — Yatra Ends',
        description:
          'Drive back along the Alaknanda and Ganga via Devprayag to Rishikesh and Haridwar. Drop at your hotel, Haridwar railway station or Dehradun airport. A Delhi drop can be added (about 5–6 hours more).',
        activities: ['Devprayag sangam', 'Drop at Haridwar / Rishikesh / Dehradun airport'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Back on the banks of the Ganga',
      },
    ],
    inclusions: [
      'Private vehicle (sedan, Innova Crysta or Tempo Traveller) with a hill-experienced driver',
      'Fuel, tolls, parking, state entry tax, green cess and driver allowance',
      '5 nights accommodation: Guptkashi / Sitapur, Kedarnath (basic), Badrinath and Rudraprayag — category of your choice where available',
      'Daily breakfast and dinner at hotels (Kedarnath stays are basic)',
      'Help with Uttarakhand Char Dham yatra registration',
      'Help with Kedarnath helicopter booking on the IRCTC HeliYatra portal',
    ],
    exclusions: [
      'Helicopter tickets, pony, palki and porter charges',
      'Sonprayag–Gaurikund shuttle fare',
      'Puja, special darshan and donation charges',
      'Delhi pickup / drop (available as an add-on)',
      'Lunches and personal expenses',
    ],
    faq: [
      {
        question: 'Is yatra registration compulsory for Kedarnath and Badrinath?',
        answer:
          'Yes. Every pilgrim must register with the Uttarakhand government before the yatra, online at registrationandtouristcare.uk.gov.in or through the Tourist Care Uttarakhand app. Registration is free and is checked on the route. We help you complete it once your dates are fixed.',
      },
      {
        question: 'How do I book a helicopter for Kedarnath?',
        answer:
          'Kedarnath helicopter tickets are sold only on the IRCTC HeliYatra portal, and you need your yatra registration first. Flights run from the Phata, Sersi and Guptkashi helipads. Seats sell out within minutes when booking windows open, so we plan the trip around the release dates and keep the trek or pony as a backup.',
      },
      {
        question: 'How long is the Kedarnath trek and is it difficult?',
        answer:
          'The trek from Gaurikund to Kedarnath is about 16–18 km one way and climbs steadily to around 3,580 m. Most people take 6–8 hours to go up. Ponies, palkis (dolis) and porters are available. If you have heart, lung or blood-pressure problems, consult your doctor before booking.',
      },
      {
        question: 'When do Kedarnath and Badrinath open in 2027?',
        answer:
          'The temples usually open in late April or early May and close around Diwali in October or November. The exact 2027 opening dates are announced by the temple committee early in the year, and we will confirm them when you enquire. May–June and September–October are the best months to go.',
      },
      {
        question: 'Can I start this Do Dham yatra from Delhi?',
        answer:
          'Yes. We pick you up in Delhi the evening before or early on day 1 and drive to Haridwar (about 5–6 hours), adding one day each way if needed. You can also fly into Dehradun and start from there.',
      },
      {
        question: 'What is the cost of the Kedarnath Badrinath yatra package?',
        answer:
          'It depends on your dates, hotel category, vehicle, group size, and whether you choose the trek, pony or helicopter. Send us your dates and number of pilgrims on WhatsApp for a custom quote.',
      },
    ],
  },
  {
    id: 'manali-honeymoon',
    title: 'Manali Honeymoon Package from Delhi',
    category: 'himachal',
    duration: '4 Nights / 5 Days',
    tagline: 'Private Car from Delhi, Solang Valley, Atal Tunnel & Sissu, Old Manali Cafés and Time for Two',
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1600&auto=format&fit=crop', // Himachal snow peaks
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Snowy pine mountains
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop', // Himachal hills
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop', // Mountain river
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Himalayan valley
    ],
    destinations: ['Delhi Pickup', 'Manali', 'Old Manali', 'Solang Valley', 'Atal Tunnel', 'Sissu (Lahaul)', 'Naggar', 'Delhi Drop'],
    overview:
      'A 4-night, 5-day Manali honeymoon package by private car from Delhi, planned for couples. You stay four nights in Manali, so there is only one hotel check-in. The days cover Hadimba Temple, Vashisht and the cafés of Old Manali, Solang Valley, a drive through the Atal Tunnel to Sissu in Lahaul, and Naggar Castle. Couples can add room decoration, a candlelight dinner, a cake, or a private photo session.',
    highlights: [
      'One hotel for all four nights — no daily packing',
      'Solang Valley for snow in winter, and paragliding and the ropeway in season',
      'Drive through the Atal Tunnel (about 9 km long) to Sissu in Lahaul',
      'Hadimba Temple in the cedar forest, Vashisht hot springs and Old Manali cafés',
      'Naggar Castle and the Nicholas Roerich art gallery',
      'Honeymoon extras on request: room decoration, candlelight dinner, cake, photo session',
    ],
    bestTimeToVisit: 'October to June (December to February for snow; March to June for green valleys)',
    tourType: 'Himalayan Explorer',
    groupSize: 'Private tour for couples',
    travelStyles: ['honeymoon'],
    itinerary: [
      {
        day: 1,
        title: 'Delhi to Manali by Private Car',
        description:
          'Early morning pickup from your home or hotel in Delhi NCR. Drive about 540 km via Chandigarh, Mandi and Kullu, usually 12–14 hours with meal and photo stops. Late evening check-in at your Manali hotel. (Prefer to fly? Take a flight to Bhuntar near Kullu, about 50 km from Manali, and we pick you up there.)',
        activities: ['Delhi NCR pickup', 'Drive via Chandigarh and the Beas valley', 'Hotel check-in in Manali'],
        overnight: 'Manali hotel',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Hill road into the Kullu valley',
      },
      {
        day: 2,
        title: 'Hadimba Temple, Vashisht & Old Manali',
        description:
          'Slow morning. Visit Hadimba Devi Temple in the cedar forest, the Manu Temple, and the hot springs and old houses of Vashisht village. Afternoon in Old Manali for cafés and riverside walks, and the Mall Road in the evening. A candlelight dinner can be arranged tonight.',
        activities: ['Hadimba Devi Temple', 'Vashisht hot springs', 'Old Manali cafés', 'Mall Road'],
        overnight: 'Manali hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Cedar forest around Hadimba Temple',
      },
      {
        day: 3,
        title: 'Solang Valley, Atal Tunnel & Sissu',
        description:
          'Drive about 13 km to Solang Valley for snow play in winter or paragliding, zorbing and the ropeway in season. Continue through the Atal Tunnel to Sissu in the Lahaul valley for the waterfall and views of the Chandra river. Back to Manali by evening. Roads beyond Solang can close after heavy snowfall; the driver will follow the local police advisory on the day.',
        activities: ['Solang Valley', 'Atal Tunnel drive', 'Sissu waterfall and Chandra river views'],
        overnight: 'Manali hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Snow slopes near Solang Valley',
      },
      {
        day: 4,
        title: 'Naggar Castle, Jana Falls & Kullu Valley',
        description:
          'A gentle day along the left bank of the Beas. Visit Naggar Castle and the Roerich art gallery, have a local Himachali lunch near Jana waterfall, and stop at a shawl-weaving unit on the way back. Optional river rafting near Kullu in season.',
        activities: ['Naggar Castle', 'Roerich art gallery', 'Jana waterfall', 'Optional Beas river rafting'],
        overnight: 'Manali hotel',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'River Beas in the Kullu valley',
      },
      {
        day: 5,
        title: 'Manali to Delhi',
        description:
          'Breakfast and check out. Drive back to Delhi (12–14 hours) with stops on the way, and drop at your home, hotel or Delhi Airport late in the evening. If you flew in, we drop you at Bhuntar airport instead.',
        activities: ['Check-out', 'Return drive to Delhi', 'Drop at home / hotel / airport'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Last views of the Himalaya on the way down',
      },
    ],
    inclusions: [
      'Private AC car (sedan or SUV) with a hill-experienced driver from Delhi and back',
      'Fuel, tolls, parking, state entry tax, green tax and driver allowance',
      '4 nights in one Manali hotel — 3-star, 4-star, 5-star or boutique cottage as you choose',
      'Daily breakfast and dinner',
      'All sightseeing in the itinerary by the same private car',
    ],
    exclusions: [
      'Honeymoon extras (room decoration, candlelight dinner, cake, photo session) unless added to your quote',
      'Adventure activities: paragliding, snow scooter, ropeway, rafting',
      'Snow clothing and boots rental',
      'Rohtang Pass permit and visit (optional, subject to permit availability)',
      'Lunches and personal expenses',
    ],
    faq: [
      {
        question: 'Is the drive from Delhi to Manali too long for a honeymoon?',
        answer:
          'The road trip is about 540 km and takes 12–14 hours each way. Many couples like the private car because they can stop when they want. If you prefer a shorter journey, fly from Delhi to Bhuntar (Kullu), about 50 km from Manali, and we meet you there with the same car.',
      },
      {
        question: 'Will we see snow in Manali?',
        answer:
          'Snow is most likely from December to February at Solang Valley and beyond the Atal Tunnel. In March and in early winter there may be snow higher up but not in town. From April to June the valleys are green, and you may still find snow around Rohtang and Sissu.',
      },
      {
        question: 'Do we need a permit for Rohtang Pass or the Atal Tunnel?',
        answer:
          'Rohtang Pass needs an online vehicle permit from the Himachal government, with a daily limit, and is usually open from about May until snow closes it. The Atal Tunnel and Sissu do not need the Rohtang permit, though police may close the road after heavy snowfall. We apply for the Rohtang permit on your behalf if you want to go.',
      },
      {
        question: 'What special honeymoon arrangements can you add?',
        answer:
          'Room decoration with flowers, a cake on arrival, a candlelight dinner, a private photo session in Old Manali or Solang, or an upgrade to a cottage or valley-view room. Tell us what you want and we include it in your quote.',
      },
      {
        question: 'Can we add Shimla or Kasol to this package?',
        answer:
          'Yes. Shimla adds 2 nights on the way up, and Kasol in the Parvati valley adds 1–2 nights. You can also see our 7-day Shimla Kullu Manali tour if you want both hill stations.',
      },
      {
        question: 'How much does the Manali honeymoon package cost?',
        answer:
          'The cost depends on your travel dates, hotel category, vehicle, and which honeymoon extras you choose. Share your dates on WhatsApp and we will send you a custom quote.',
      },
    ],
  },
  {
    id: 'nainital-hill-escape',
    title: 'Nainital Tour Package from Delhi',
    category: 'uttarakhand',
    duration: '2 Nights / 3 Days',
    tagline: 'Naini Lake Boat Ride, Snow View Point Cable Car, Bhimtal & Sattal Lakes — Mukteshwar Optional',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop', // Mountain lake
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop', // Mountain lake
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Snowy pine mountains
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop', // Hill town
    ],
    destinations: ['Delhi Pickup', 'Nainital', 'Naini Lake', 'Snow View Point', 'Bhimtal', 'Sattal', 'Naukuchiatal', 'Delhi Drop'],
    overview:
      'A 2-night, 3-day private Nainital tour from Delhi by car. You take a boat on Naini Lake, visit Naina Devi Temple, ride the cable car to Snow View Point for Himalayan views on clear days, and spend a day at the nearby lakes of Bhimtal, Sattal and Naukuchiatal. Instead of the lakes you can drive to Mukteshwar for orchards and views of Nanda Devi. A stop at Kainchi Dham can be added on the way back.',
    highlights: [
      'Boat ride on Naini Lake and an evening on the Mall Road',
      'Naina Devi Temple on the northern shore of the lake',
      'Cable car to Snow View Point for views of the high Himalaya on clear days',
      'Bhimtal, Sattal and Naukuchiatal — three quieter lakes within an hour of Nainital',
      'Optional Mukteshwar day: orchards, Chauli ki Jali and Mukteshwar Dham temple',
      'Optional stop at Kainchi Dham, the Neem Karoli Baba ashram',
    ],
    bestTimeToVisit: 'March to June and October to February (December–January for a chance of snow; July–August has heavy rain)',
    tourType: 'Private Chauffeur',
    groupSize: 'Private tour for families, couples and friends',
    travelStyles: ['family', 'honeymoon', 'friends', 'solo'],
    itinerary: [
      {
        day: 1,
        title: 'Delhi to Nainital, Naini Lake & Mall Road',
        description:
          'Early morning pickup from Delhi NCR. Drive about 300–320 km (7–8 hours) via Moradabad and Haldwani, then up the hills past Kathgodam. Check in, then visit Naina Devi Temple and take a boat on Naini Lake before an evening walk on the Mall Road.',
        activities: ['Delhi NCR pickup', 'Drive to Nainital', 'Naina Devi Temple', 'Naini Lake boat ride', 'Mall Road'],
        overnight: 'Nainital hotel',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'A hill lake at dusk',
      },
      {
        day: 2,
        title: 'Snow View Point, Tiffin Top & the Lake District (or Mukteshwar)',
        description:
          'Morning cable car to Snow View Point and a short trip to Tiffin Top or Eco Cave Gardens. After lunch, drive to Bhimtal (about 22 km) for a boat ride, then Naukuchiatal and Sattal. Alternative: spend the day at Mukteshwar (about 46 km) for orchards, Chauli ki Jali cliffs and the Mukteshwar Dham temple.',
        activities: ['Snow View Point cable car', 'Tiffin Top or Eco Cave Gardens', 'Bhimtal, Naukuchiatal & Sattal', 'Mukteshwar option'],
        overnight: 'Nainital hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Forested Kumaon hills',
      },
      {
        day: 3,
        title: 'Kainchi Dham (Optional) & Return to Delhi',
        description:
          'Breakfast and check out. Optional stop at Kainchi Dham, the Neem Karoli Baba ashram near Bhowali, before driving back to Delhi (7–8 hours). Drop at your home, hotel or the airport in the evening.',
        activities: ['Optional Kainchi Dham visit', 'Return drive to Delhi', 'Drop at home / hotel / airport'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Hill roads of Kumaon',
      },
    ],
    inclusions: [
      'Private AC car (sedan, SUV or Tempo Traveller) with driver from Delhi and back',
      'Fuel, tolls, parking, state entry tax and driver allowance',
      '2 nights in Nainital — lake-view or standard rooms, hotel category of your choice',
      'Daily breakfast',
      'All sightseeing in the itinerary by the same private car',
    ],
    exclusions: [
      'Boat ride, cable car and entry tickets',
      'Lunches, dinners and personal expenses',
      'Local taxi charges where private cars are not allowed (e.g. some viewpoints in peak season)',
    ],
    faq: [
      {
        question: 'How far is Nainital from Delhi and how long does it take?',
        answer:
          'Nainital is about 300–320 km from Delhi by road, which usually takes 7–8 hours depending on traffic. If you prefer the train, Kathgodam is the nearest railway station, about 35 km below Nainital, and our car can meet you there.',
      },
      {
        question: 'Is 2 nights enough for Nainital?',
        answer:
          'Two nights cover Naini Lake, Snow View Point and either the nearby lakes or Mukteshwar. With a third night you can do both, or add Ranikhet, Almora or Jim Corbett.',
      },
      {
        question: 'When can I see snow in Nainital?',
        answer:
          'Snowfall in Nainital is not guaranteed but is most likely in late December, January and early February. Mukteshwar, which is higher, gets snow more often. The views of the Himalayan peaks are clearest from October to February.',
      },
      {
        question: 'Can private cars go everywhere in Nainital?',
        answer:
          'During peak weekends and holidays the police restrict traffic on the Mall Road and some routes, and entry to the town can be slow. Our drivers know the parking and timing rules, and where needed you may take a short local taxi or walk.',
      },
      {
        question: 'Can I visit Kainchi Dham on this tour?',
        answer:
          'Yes. Kainchi Dham is near Bhowali on the road towards Almora and is an easy stop on the way back to Delhi or as a half-day trip. It gets very crowded around the June foundation-day fair, so expect slower traffic then.',
      },
      {
        question: 'How much does a Nainital tour package from Delhi cost?',
        answer:
          'The cost depends on your dates (weekends and holidays are busier), hotel category, vehicle and group size. Message us on WhatsApp with your dates for a custom quote.',
      },
    ],
  },
  {
    id: 'mussoorie-weekend',
    title: 'Mussoorie Tour Package from Delhi',
    category: 'uttarakhand',
    duration: '2 Nights / 3 Days',
    tagline: 'Mall Road, Landour, Dhanaulti & Surkanda Devi, Kempty Falls and Dehradun Stops',
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600&auto=format&fit=crop', // Hill town
    gallery: [
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop', // Hill town
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop', // Snowy pine mountains
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop', // Mountain river
    ],
    destinations: ['Delhi Pickup', 'Dehradun', 'Mussoorie', 'Landour', 'Dhanaulti', 'Kempty Falls', 'Delhi Drop'],
    overview:
      'A 2-night, 3-day private Mussoorie tour from Delhi by car — a good long-weekend trip. You walk the Mall Road and ride the Gun Hill ropeway, spend a morning in Dhanaulti and at Surkanda Devi temple, wander the quiet lanes of Landour (Char Dukan, Lal Tibba, Sisters’ Bazaar), and stop at Kempty Falls and Dehradun’s Robbers Cave or Sahastradhara on the way home.',
    highlights: [
      'Mall Road and the Gun Hill ropeway',
      'Landour: Char Dukan, Lal Tibba viewpoint, St Paul’s Church and Sisters’ Bazaar',
      'Dhanaulti’s deodar forests and Eco Park',
      'Surkanda Devi temple by ropeway or a short trek',
      'Kempty Falls on the Chakrata road',
      'Robbers Cave or Sahastradhara in Dehradun on the drive back',
    ],
    bestTimeToVisit: 'March to June and September to February (December–January for a chance of snow at Dhanaulti; July–August has heavy rain)',
    tourType: 'Private Chauffeur',
    groupSize: 'Private tour for families, couples and friends',
    travelStyles: ['family', 'honeymoon', 'friends', 'solo', 'corporate'],
    itinerary: [
      {
        day: 1,
        title: 'Delhi to Mussoorie & Mall Road',
        description:
          'Early morning pickup from Delhi NCR. Drive about 280–300 km (6–8 hours, depending on traffic) via Meerut and Dehradun, then up the hill road to Mussoorie. Check in, ride the Gun Hill ropeway if time permits, and spend the evening on the Mall Road and Camel’s Back Road.',
        activities: ['Delhi NCR pickup', 'Drive via Dehradun', 'Gun Hill ropeway', 'Mall Road evening'],
        overnight: 'Mussoorie hotel',
        image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Hill station ridge at dusk',
      },
      {
        day: 2,
        title: 'Dhanaulti, Surkanda Devi & Landour',
        description:
          'Morning drive about 25–30 km to Dhanaulti for the deodar forest and Eco Park, and visit Surkanda Devi temple by ropeway or a short trek. On the way back, spend the afternoon in Landour: Char Dukan, Lal Tibba, St Paul’s Church and Sisters’ Bazaar.',
        activities: ['Dhanaulti Eco Park', 'Surkanda Devi temple', 'Landour walk: Char Dukan & Lal Tibba'],
        overnight: 'Mussoorie hotel',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Deodar forests around Dhanaulti',
      },
      {
        day: 3,
        title: 'Kempty Falls, Dehradun & Return to Delhi',
        description:
          'Check out and drive about 15 km to Kempty Falls. Then head down to Dehradun for a stop at Robbers Cave (Guchhupani) or Sahastradhara, followed by lunch and the drive back to Delhi. Drop at your home, hotel or the airport in the evening.',
        activities: ['Kempty Falls', 'Robbers Cave or Sahastradhara', 'Return drive to Delhi'],
        overnight: 'Departure',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
        imageCaption: 'Mountain stream in the Doon valley',
      },
    ],
    inclusions: [
      'Private AC car (sedan, SUV or Tempo Traveller) with driver from Delhi and back',
      'Fuel, tolls, parking, state entry tax and driver allowance',
      '2 nights in Mussoorie — hotel category of your choice',
      'Daily breakfast',
      'All sightseeing in the itinerary by the same private car',
    ],
    exclusions: [
      'Ropeway, park and entry tickets',
      'Lunches, dinners and personal expenses',
      'Local taxi charges where private cars are restricted on peak days',
    ],
    faq: [
      {
        question: 'How far is Mussoorie from Delhi?',
        answer:
          'Mussoorie is about 280–300 km from Delhi by road, which takes 6–8 hours depending on traffic and your pickup point. Dehradun railway station is about 35 km below Mussoorie and Jolly Grant airport about 60 km, so you can also take a train or flight and use our car from there.',
      },
      {
        question: 'Is 2 nights enough for a Mussoorie trip?',
        answer:
          'Yes for the main sights: Mall Road, Landour, Dhanaulti, Kempty Falls and a Dehradun stop. Add a night if you want to include Rishikesh, Haridwar or Chakrata.',
      },
      {
        question: 'Does it snow in Mussoorie?',
        answer:
          'Light snowfall happens in some years, usually between late December and February. Dhanaulti and Surkanda Devi, which are higher, get snow more often than Mussoorie town.',
      },
      {
        question: 'Can we go to Landour by car?',
        answer:
          'Yes, the car can go up to Landour, though parking near Char Dukan is limited and the lanes are narrow. Most visitors are dropped near the top and walk the loop, which takes an hour or two.',
      },
      {
        question: 'Can this be done as a weekend trip from Delhi?',
        answer:
          'Yes. Leave Delhi early on Friday or Saturday and return on Sunday or Monday evening. Weekend traffic on the Mussoorie hill road and Mall Road can be heavy, so an early start helps.',
      },
      {
        question: 'How much does the Mussoorie tour package cost?',
        answer:
          'The cost depends on your dates, hotel category, vehicle and group size. Send us your dates and number of travellers on WhatsApp for a custom quote.',
      },
    ],
  },
];

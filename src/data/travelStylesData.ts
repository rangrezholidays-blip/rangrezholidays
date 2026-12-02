import { TravelStyle } from '../types';

export const TRAVEL_STYLES_DATA: TravelStyle[] = [
  {
    id: 'family',
    title: 'Family Holidays & Multi-Gen Vacations',
    navLabel: 'Family Holidays',
    badge: 'Most Popular for Families',
    icon: '👨‍👩‍👧‍👦',
    tagline: 'Gentle pacing, elder-friendly assistance, child safety & spacious Toyota Innova highway comfort',
    heroImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1600&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1200&auto=format&fit=crop',
    ],
    overview:
      'Traveling with grandparents, toddlers, and teenagers requires meticulous planning and thoughtful flexibility. Our Family Holidays are crafted with generous rest pauses, baby-food and sanitized washroom halts, interconnected hotel rooms, and respectful chauffeurs who double as patient local facilitators. From puppet shows in Jaipur havelis to sunrise boat rides in Udaipur, we ensure three generations create joyful memories without anyone feeling rushed.',
    whyChooseUs: [
      'Zero-rush itineraries designed with maximum 3–4 hours of comfortable daily driving',
      'Handpicked family resorts with clean swimming pools, play lawns, and kid-friendly buffet options',
      'Battery golf carts and priority darshan coordination at major forts and shrines for senior citizens',
      'Sanitized, non-smoking Toyota Innova Crysta / Hycross with rear AC vents and mobile charging ports',
      'Support on WhatsApp for the whole trip, including road updates and meal stops',
    ],
    tailoredPerks: [
      {
        title: 'Child Safety & Booster Seats',
        description: 'Child safety seats can be arranged on request; ask when you book.',
      },
      {
        title: 'Senior Citizen Care & Golf Carts',
        description: 'Wheelchair reservations & battery carts at Taj Mahal, Amber Fort, and Delhi Akshardham.',
      },
      {
        title: 'Interconnected Family Rooms',
        description: 'Priority requests for adjoining or interconnected rooms in curated 4-star & 5-star properties.',
      },
      {
        title: 'Flexible Spontaneous Halts',
        description: 'Stops for clean highway restrooms, tender coconut water, ice creams, and medical emergencies.',
      },
    ],
    recommendedVehicleIds: ['innova-crysta', 'force-urbania'],
    vehicleRecommendation:
      'Toyota Innova Crysta with plush captain seats and individual armrests is the undisputed gold standard for family highway comfort in North India.',
    idealDestinations: ['Jaipur', 'Agra', 'Udaipur', 'Shimla', 'Manali', 'Delhi'],
    matchingTourIds: [
      'golden-triangle-classic',
      'rajasthan-royal-heritage',
      'himachal-shimla-manali-delight',
      'same-day-agra-taj-mahal',
      'nainital-hill-escape',
      'haridwar-rishikesh-spiritual',
    ],
    travelPacing: 'Relaxed & Unhurried (Late morning starts, midday downtime & sunset monument visits)',
    bestMonths: 'October to March for plains/desert; April to June for Himachal hills',
    stats: {
      avgTripDays: '5 - 7 Days',
    },
    faqs: [
      {
        question: 'Can you accommodate senior citizens with limited walking mobility?',
        answer:
          'Yes! We arrange battery golf carts, wheelchairs, and gentle access points at major monuments including the Taj Mahal, Amber Fort (via Jeep), and City Palace courtyards.',
      },
      {
        question: 'Do the vehicles have enough luggage room for family strollers and bags?',
        answer:
          'Our Toyota Innova and Force Urbania models come with dedicated luggage boot space, and roof carriers can be installed if needed for large multi-generational family baggage.',
      },
      {
        question: 'Can the driver stop for baby food warm-ups or clean washrooms?',
        answer:
          'Absolutely. All our chauffeurs are instructed to stop only at verified premium expressway food-courts and heritage restaurants with sanitized family washrooms.',
      },
    ],
  },
  {
    id: 'honeymoon',
    title: 'Honeymoon & Romantic Couples',
    navLabel: 'Honeymoon & Couples',
    badge: 'Couples & Romantic Getaways',
    icon: '💍',
    tagline: 'Royal palace suites, private sunset cruises, candlelight dinners & secret desert stargazing',
    heroImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1600&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop',
    ],
    overview:
      'Begin your new chapter amidst ethereal palace courtyards, glistening lake waters, and golden desert sunsets. Our Romantic Journeys blend secluded luxury with unforgettable moments: private Shikara boat charters on Lake Pichola, crowd-free sunrise views of the Taj Mahal with expert historians, candlelit poolside dinners under starry skies, and discrete private chauffeurs who prioritize your privacy.',
    whyChooseUs: [
      'Romantic heritage hotels and havelis chosen with you, including palace stays on request',
      'Honeymoon touches such as room decoration or a celebration cake, arranged on request',
      'Private chartered sunset boat ride on Lake Pichola with private musical serenade on request',
      'Chauffeurs trained in discretion, courtesy, and local photography spot guidance',
      'Flexible late checkout & leisurely candlelit evenings without early morning alarms',
    ],
    tailoredPerks: [
      {
        title: 'Celebration touches on request',
        description: 'Fresh rose petal decor, welcome fruit baskets, and a celebratory anniversary/honeymoon cake.',
      },
      {
        title: 'Private Sunset Pichola Boat Cruise',
        description: 'Exclusive private boat on Lake Pichola cruising past Jag Mandir Island at golden hour.',
      },
      {
        title: 'Candlelight Courtyard Dinners',
        description: 'Specially reserved tables with live Rajasthani Santoor/Flute melodies and gourmet regional dining.',
      },
      {
        title: 'Sunrise visit to the Taj Mahal',
        description: 'Reach the gates at opening time, before the crowds, for quieter couple photos.',
      },
    ],
    recommendedVehicleIds: ['executive-sedan', 'innova-crysta', 'luxury-mercedes'],
    vehicleRecommendation:
      'Executive Sedan or Toyota Innova Crysta with privacy glass, soft leather seating, and discrete chauffeurs.',
    idealDestinations: ['Udaipur', 'Agra', 'Jaisalmer Dunes', 'Jaipur', 'Manali Chalets'],
    matchingTourIds: [
      'rajasthan-royal-heritage',
      'golden-triangle-classic',
      'himachal-shimla-manali-delight',
      'same-day-agra-taj-mahal',
      'manali-honeymoon',
      'udaipur-lake-city',
    ],
    travelPacing: 'Slow, Romantic & Pampering (Private transfers, late mornings & leisurely evenings)',
    bestMonths: 'October to March (Pleasant evenings & starlit desert skies)',
    stats: {
      avgTripDays: '6 - 9 Days',
    },
    faqs: [
      {
        question: 'Can you arrange special surprise dinners or room floral decorations?',
        answer:
          'Yes! We coordinate directly with boutique palace hotels to set up rose-petal bed decorations, candlelight dinners, and customized cakes on your arrival night.',
      },
      {
        question: 'Will our chauffeur respect our privacy during the tour?',
        answer:
          'Yes. Our chauffeurs are highly trained in professional etiquette, confidentiality, and discreet service, providing space for you to enjoy your intimate moments.',
      },
      {
        question: 'Can we add a professional photographer for a Taj Mahal or Udaipur shoot?',
        answer:
          'Yes, we can arrange a local photographer on request, who knows good angles for timeless couple portraits without crowds in the background.',
      },
    ],
  },
  {
    id: 'friends',
    title: 'Friends & Adventure Road Trips',
    navLabel: 'Friends & Groups',
    badge: 'Adventure & Group Fun',
    icon: '🎒',
    tagline: 'Thar Desert dune bashing, Rishikesh white-water rafting, campfire music & Spiti expeditions',
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop',
    ],
    overview:
      'Nothing beats the thrill of a highway road trip with your closest circle. Sing along to your favorite road-trip playlists over high-output Bluetooth audio in our spacious 12-16 seater Maharaja Tempo Travellers and Urbania vans. From drifting across 4x4 Thar Desert dunes in Jaisalmer to navigating Class IV river rapids in Rishikesh and traversing trans-Himalayan high passes in Spiti, our group itineraries are packed with adrenaline, campfires, and vibrant stories.',
    whyChooseUs: [
      'Spacious Maharaja Tempo Travellers & Urbania with pushback reclining seats and individual AC vents',
      'High-power sound system with AUX/Bluetooth connectivity for non-stop group entertainment',
      'Curated adventure activities: dune bashing, camel safaris, river rafting, and alpine high-altitude hikes',
      'Exciting desert glamping with Kalbelia folk dance, live DJ, and bonfire barbecue nights',
      'Zero fuel or toll disputes — all parking, interstate permits, and driver allowances included upfront',
    ],
    tailoredPerks: [
      {
        title: 'Music-Ready Luxury Fleet',
        description: 'Equipped with Bluetooth audio systems, smartphone charging jacks at every row, and LED mood lights.',
      },
      {
        title: 'Thar Desert Dune Bashing & Safari',
        description: 'Adrenaline-packed 4x4 open jeep safari across Sam Sand Dunes followed by campfire dinner under the stars.',
      },
      {
        title: 'Rishikesh Grade-IV Rafting & Cliff Jump',
        description: '16km whitewater river rafting from Shivpuri with certified instructors and cliff-jumping pitstops.',
      },
      {
        title: 'Highway Dhaba Food Trails',
        description: 'Authentic halts at iconic dhabas like Murthal (Amrik Sukhdev) for steaming stuffed parathas and chai.',
      },
    ],
    recommendedVehicleIds: ['tempo-traveller', 'force-urbania', 'innova-crysta'],
    vehicleRecommendation:
      'Maharaja Tempo Traveller or 10-seater Force Urbania — allowing the entire crew to travel together in air-conditioned luxury without splitting into multiple cabs.',
    idealDestinations: ['Spiti Valley', 'Manali & Atal Tunnel', 'Jaisalmer Thar Desert', 'Rishikesh', 'Jodhpur'],
    matchingTourIds: [
      'himachal-spiti-valley-adventure',
      'himachal-shimla-manali-delight',
      'rajasthan-royal-heritage',
      'same-day-jaipur-pink-city',
      'jaisalmer-desert-safari',
      'haridwar-rishikesh-spiritual',
    ],
    travelPacing: 'High-Energy & Experiential (Active adventures, evening campfires & spontaneous highway detours)',
    bestMonths: 'Year-round depending on route (June-Oct for Spiti; Oct-March for Rajasthan; March-June for Rishikesh)',
    stats: {
      avgTripDays: '5 - 8 Days',
    },
    faqs: [
      {
        question: 'Can our group plug our own music into the vehicle during the drive?',
        answer:
          'Yes! All our Tempo Travellers and Urbania coaches feature Bluetooth and auxiliary connectivity so you can stream your road-trip playlists seamlessly.',
      },
      {
        question: 'What if we want to change our pace or make unscheduled halts at dhabas?',
        answer:
          'Private tours are flexible. Want to halt for photography at Atal Tunnel or hot tea at a mountain dhaba? Your chauffeur gladly accommodates your group pace.',
      },
      {
        question: 'Can you handle adventure permits and camping equipment?',
        answer:
          'Yes, we manage all inner-line permits, river rafting safety gear, desert luxury Swiss tents, and bonfire setup.',
      },
    ],
  },
  {
    id: 'solo',
    title: 'Solo Discovery & Cultural Seekers',
    navLabel: 'Solo Travel',
    badge: 'Safe & Verified Solo Travel',
    icon: '🧭',
    tagline: 'Your own car and driver, boutique havelis, photography walks and the freedom to set your pace',
    heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1600&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1200&auto=format&fit=crop',
    ],
    overview:
      'Traveling solo through India should be liberating, deeply cultural, and completely secure. Whether you are an avid street photographer seeking the blue lanes of Jodhpur, a spiritual seeker finding quiet contemplation on the Ganga ghats of Rishikesh, or an architectural enthusiast exploring Delhi’s Mughal monuments, we provide verified chauffeurs who serve as respectful guardians, trusted navigators, and local cultural insiders.',
    whyChooseUs: [
      'Experienced, background-checked drivers',
      'Support on WhatsApp throughout your trip',
      'Handpicked heritage homestays and boutique hotels vetted for solo traveler safety and comfort',
      'Freedom to spend hours sketching, photographing, or journaling at monuments without feeling hurried',
      'Local culinary insider tips: secret lassi spots, organic tea houses, and safe artisan markets',
    ],
    tailoredPerks: [
      {
        title: 'Verified Chauffeur & Guardian',
        description: 'Vetted drivers who help with luggage, assist with local haggling, and ensure your safety in markets.',
      },
      {
        title: 'WhatsApp support throughout the trip',
        description: 'Real-time vehicle telemetry shareable with family back home for absolute peace of mind.',
      },
      {
        title: 'Curated Heritage Homestays',
        description: 'Stay with warm local host families and boutique hotel owners with stellar verified solo reviews.',
      },
      {
        title: 'Hidden Photography Trails',
        description: 'Secret viewpoints in Old Delhi, Blue City Jodhpur, and Udaipur for breathtaking crowd-free shots.',
      },
    ],
    recommendedVehicleIds: ['executive-sedan', 'innova-crysta'],
    vehicleRecommendation:
      'Executive Sedan (Dzire / Etios) — economical, nimble through heritage city gates, and highly comfortable for solo travelers.',
    idealDestinations: ['Rishikesh & Haridwar', 'Udaipur', 'Jodhpur Blue City', 'Delhi Heritage', 'Spiti'],
    matchingTourIds: [
      'same-day-delhi-heritage',
      'char-dham-yatra-sacred',
      'rajasthan-royal-heritage',
      'himachal-spiti-valley-adventure',
      'haridwar-rishikesh-spiritual',
      'kedarnath-badrinath-do-dham',
    ],
    travelPacing: 'Introspective & Self-Directed (Set your own hours, linger at galleries & sacred ghats)',
    bestMonths: 'September to April (Ideal for walking tours and outdoor contemplation)',
    stats: {
      avgTripDays: '4 - 7 Days',
    },
    faqs: [
      {
        question: 'Is it safe for solo female travelers?',
        answer:
          'Yes, safety is our highest priority. We use experienced, background-checked drivers, hotels with 24-hour reception, and stay in touch on WhatsApp throughout your trip.',
      },
      {
        question: 'Can my family track my cab location in real-time?',
        answer:
          'Yes! We provide a secure live tracking link that you can share with loved ones so they can see your route, driver details, and real-time highway location.',
      },
      {
        question: 'Can I change my daily schedule if I want to stay longer at a cafe or museum?',
        answer:
          'Completely. The car and chauffeur are at your personal disposal for the tour duration. You control the pace entirely.',
      },
    ],
  },
  {
    id: 'corporate',
    title: 'Corporate Offsites & Executive Retreats',
    navLabel: 'Corporate Offsites',
    badge: 'Executive & Business Mobility',
    icon: '💼',
    tagline: 'Luxury convoy logistics, executive heritage hotels, GST invoicing & dedicated ground concierges',
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1600&auto=format&fit=crop',
    cardImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop',
    ],
    overview:
      'Reward your leadership team or host high-impact team retreats in India’s finest royal venues. From annual leadership summits in Udaipur palace resorts to adventure team-building in Rishikesh riverside retreats and executive day-trips to the Taj Mahal, Rangrez Holidays handles complete end-to-end ground logistics with seamless professionalism, uniformed chauffeurs, airport transfers and GST invoices.',
    whyChooseUs: [
      'Official GST tax invoicing with transparent input tax credit for seamless corporate accounting',
      'Coordinated cars and coaches (Urbania, Innova Hycross and sedans) for your delegates',
      'A coordinator for your group throughout the event',
      'Coordination of AV-equipped conference halls, banquet gala dinners, and private cocktail setups',
      'Punctual airport transfers with flight tracking and customized company name-boards',
    ],
    tailoredPerks: [
      {
        title: 'GST Tax Invoices & Corporate Rates',
        description: 'Proper B2B tax invoice with company GSTIN and itemized corporate discount rates.',
      },
      {
        title: 'Flight tracking and name boards at arrivals',
        description: 'Delegates greeted at Delhi/Jaipur airport arrival gates with professional corporate signage.',
      },
      {
        title: 'Executive Fleet with PA/Mic Systems',
        description: 'Force Urbania and Luxury coaches equipped with microphones for on-board team announcements.',
      },
      {
        title: 'Gala Dinner & Event Planning',
        description: 'Royal fort courtyard cocktail receptions, traditional Rajasthani welcome, and keynote staging.',
      },
    ],
    recommendedVehicleIds: ['force-urbania', 'tempo-traveller', 'innova-crysta'],
    vehicleRecommendation:
      'Force Urbania Luxury Van & Toyota Innova Hycross — world-class ergonomics, reclining seats, and executive road presence.',
    idealDestinations: ['Jaipur Palace Resorts', 'Agra Taj Day Out', 'Udaipur Lakeside Resorts', 'Rishikesh Retreats'],
    matchingTourIds: [
      'golden-triangle-classic',
      'same-day-agra-taj-mahal',
      'rajasthan-royal-heritage',
      'same-day-jaipur-pink-city',
      'mussoorie-weekend',
      'udaipur-lake-city',
    ],
    travelPacing: 'Punctual & Executive (Precise conference timings, seamless logistics & gala entertainment)',
    bestMonths: 'September to April (Ideal for outdoor team retreats and golf events)',
    stats: {
      avgTripDays: '3 - 5 Days',
    },
    faqs: [
      {
        question: 'Do you provide proper GST tax invoices for corporate input credit?',
        answer:
          'Yes, we provide GST B2B tax invoices with your company name, GSTIN, and official corporate registration codes.',
      },
      {
        question: 'Can you handle simultaneous airport pickups across different flight schedules?',
        answer:
          'Yes, our fleet management team monitors real-time flight arrivals and deploys individual or group vehicles with company name-boards accordingly.',
      },
      {
        question: 'Can we customize the itinerary with dedicated meeting hours and evening team dinners?',
        answer:
          'Absolutely. We design the schedule around your keynote sessions, strategy workshops, and evening social celebrations.',
      },
    ],
  },
];

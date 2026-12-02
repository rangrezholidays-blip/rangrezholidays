// Taxi route landing pages (/taxi/[id]) and the Tempo Traveller service landing page.
// Owner rule: NO prices, fares or per-km rates anywhere in this file.
// Distances/drive times are approximate road values (checked against map/route sources, Dec 2026).

export interface TaxiRouteFaq {
  question: string;
  answer: string;
}

export interface TaxiRoute {
  id: string;
  from: string;
  to: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  seoTitle: string;
  metaDescription: string;
  h1: string;
  answerSummary: string;
  distanceKm: string;
  driveTime: string;
  routeVia: string;
  intro: string[];
  stopsEnRoute: { name: string; description: string }[];
  sightseeingAtDestination: { name: string; description: string }[];
  tripTypes: { name: string; description: string }[];
  recommendedVehicles: string[];
  travelTips: string[];
  bestTimeToTravel: string;
  hinglish: { heading: string; body: string };
  faqs: TaxiRouteFaq[];
  relatedTours: string[];
  relatedRoutes: string[];
  relatedBlogs: string[];
  heroImage: string;
}

export interface ServiceLanding {
  id: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  seoTitle: string;
  metaDescription: string;
  h1: string;
  answerSummary: string;
  intro: string[];
  sections: { heading: string; body: string; bullets?: string[] }[];
  tripTypes: { name: string; description: string }[];
  recommendedVehicles: string[];
  travelTips: string[];
  hinglish: { heading: string; body: string };
  faqs: TaxiRouteFaq[];
  relatedTours: string[];
  relatedRoutes: string[];
  relatedBlogs: string[];
  heroImage: string;
}

const QUOTE_LINE = 'Send your dates on WhatsApp for a quote, usually the same day.';

export const TAXI_ROUTES: TaxiRoute[] = [
  // ─────────────────────────────────────────────── DELHI → AGRA
  {
    id: 'delhi-to-agra',
    from: 'Delhi',
    to: 'Agra',
    primaryKeyword: 'delhi to agra cab',
    secondaryKeywords: [
      'delhi to agra taxi',
      'delhi to agra distance',
      'delhi airport to agra taxi',
      'same day agra tour by car',
      'delhi se agra taxi',
      'delhi to agra cab one way',
      'delhi to agra round trip taxi',
    ],
    seoTitle: 'Delhi to Agra Cab & Taxi Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Agra cab with a private chauffeur: ≈ 233 km on the Yamuna Expressway, 3.5–4 hours. Same-day Taj trips, one-way and airport pickups. Enquire now.',
    h1: 'Delhi to Agra Cab & Taxi Service with Private Chauffeur',
    answerSummary:
      'Delhi to Agra is about 233 km by road and takes 3.5–4 hours on the Yamuna Expressway via Noida and Greater Noida. Most travellers book a same-day round trip to see the Taj Mahal and Agra Fort, but one-way drops, Delhi Airport pickups and overnight trips with Fatehpur Sikri are also common.',
    distanceKm: '≈ 233 km',
    driveTime: '3.5–4 hours',
    routeVia: 'Yamuna Expressway via Noida and Greater Noida',
    intro: [
      'The Delhi to Agra drive is one of the easiest long-distance road trips in India. Once you clear Noida, the six-lane Yamuna Expressway runs straight to the edge of Agra with only three toll plazas, so a car leaving South or Central Delhi at 6 am usually reaches the Taj Mahal East Gate parking by about 9:30 am.',
      'Our chauffeurs do this run several times a week. They know which gate has the shorter queue, where the electric shuttle to the Taj starts (petrol and diesel vehicles cannot go within 500 m of the monument), and how to time Agra Fort and lunch so you are back on the expressway before the evening rush.',
      'You can book a one-way cab to Agra, a same-day return, or a two-day trip that adds Fatehpur Sikri, Mehtab Bagh at sunset or a stop at Mathura–Vrindavan on the way back. Tell us your pickup point, date and group size and we will suggest the right car.',
    ],
    stopsEnRoute: [
      {
        name: 'Yamuna Expressway food plazas',
        description:
          'Fuel stations with clean washrooms, tea and quick snacks on both carriageways, roughly halfway between Greater Noida and Agra. Ideal for a 15-minute break.',
      },
      {
        name: 'Mathura and Vrindavan (short detour)',
        description:
          'The Mathura exit is about 2 hours from Delhi. On a two-day plan you can see Krishna Janmabhoomi, Banke Bihari Temple and the evening lights at Prem Mandir.',
      },
      {
        name: 'Akbar’s Tomb, Sikandra',
        description:
          'Right on the way into Agra from the expressway end, this red sandstone tomb is quiet, uncrowded and takes about 45 minutes.',
      },
      {
        name: 'Gurudwara Guru Ka Taal',
        description:
          'A Sikh shrine on the Agra–Mathura road near Sikandra with a langar; a calm stop if you are arriving around lunch.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Taj Mahal',
        description:
          'Arrive at sunrise for softer light and smaller crowds. The Taj is closed every Friday. Your chauffeur drops you at the East or West Gate shuttle point.',
      },
      {
        name: 'Agra Fort',
        description:
          'A UNESCO-listed red sandstone fort 2.5 km from the Taj, with views of the Taj from Musamman Burj where Shah Jahan was confined.',
      },
      {
        name: 'Mehtab Bagh',
        description:
          'The garden across the Yamuna from the Taj. The best sunset view of the monument, and it stays open on Fridays.',
      },
      {
        name: 'Itmad-ud-Daulah (Baby Taj)',
        description:
          'A small marble tomb with fine inlay work, often skipped by crowds. Worth 40 minutes if you have the time.',
      },
      {
        name: 'Fatehpur Sikri',
        description:
          'Akbar’s abandoned capital, about 37 km west of Agra. Buland Darwaza and Salim Chishti’s dargah are the highlights; add it to an overnight trip.',
      },
      {
        name: 'Kinari Bazaar and Sadar Bazaar',
        description:
          'For petha sweets, marble inlay souvenirs and leather goods. Your chauffeur can wait while you shop.',
      },
    ],
    tripTypes: [
      {
        name: 'Same-day Agra tour by car',
        description:
          'Early morning pickup from anywhere in Delhi NCR, Taj Mahal, Agra Fort and lunch, back in Delhi by late evening. Roughly 13–14 hours door to door.',
      },
      {
        name: 'One-way Delhi to Agra cab',
        description: 'Drop at your Agra hotel or railway station, useful if you are continuing to Jaipur or by train.',
      },
      {
        name: 'Delhi Airport to Agra taxi',
        description:
          'Pickup at IGI Terminal 1, 2 or 3 with a name board, straight to Agra. Good for travellers landing on early morning international flights.',
      },
      {
        name: 'Two-day Agra trip',
        description:
          'Sunset at Mehtab Bagh on day one, Taj at sunrise and Fatehpur Sikri on day two. The car and chauffeur stay with you overnight.',
      },
      {
        name: 'Agra as part of the Golden Triangle',
        description: 'Continue from Agra to Jaipur via Fatehpur Sikri and Abhaneri stepwell, then back to Delhi.',
      },
    ],
    recommendedVehicles: ['executive-sedan', 'innova-crysta', 'force-urbania', 'tempo-traveller', 'luxury-mercedes'],
    travelTips: [
      'The Taj Mahal is closed on Fridays. Agra Fort, Mehtab Bagh and Fatehpur Sikri stay open, so plan a Friday trip around those.',
      'Leave Delhi by 6 am. You reach the Taj before the tour buses and avoid the afternoon heat in summer.',
      'The Yamuna Expressway has three toll plazas (near Jewar, Mathura and Agra). Tolls and Uttar Pradesh state tax for Delhi-registered taxis are part of your quote.',
      'Speed limits on the expressway are strictly camera-enforced, and our chauffeurs stick to them. Budget 3.5–4 hours, not less.',
      'In December and January dense fog can close sections of the expressway early in the morning. We may shift your start time by an hour for safety.',
      'Only a small bag, phone, camera and water bottle are allowed inside the Taj. Leave the rest in the locked car.',
      'Buy Taj tickets online in advance to skip the ticket queue; your guide or chauffeur can help with the ASI website.',
    ],
    bestTimeToTravel:
      'October to March is the most comfortable time for a Delhi to Agra trip, with clear mornings and mild afternoons. Expect fog delays from mid-December to January. April to June is very hot, so start at dawn and finish sightseeing by noon. Monsoon (July–September) brings green gardens and fewer visitors.',
    hinglish: {
      heading: 'Delhi se Agra taxi kaise book karein?',
      body:
        'Delhi se Agra taxi book karna bahut aasaan hai. Bas WhatsApp par apni date, pickup location (ghar, hotel ya Delhi Airport), kitne log hain aur one-way chahiye ya same-day return, yeh bhej dijiye. Hum aapko sahi gaadi suggest karte hain, jaise 4 logon ke liye sedan, family ke liye Innova Crysta, ya bade group ke liye Tempo Traveller. Yamuna Expressway se Agra lagbhag 233 km hai aur 3.5 se 4 ghante lagte hain. Subah 6 baje nikalenge toh Taj Mahal ki bheed se pehle pahunch jayenge. Yaad rakhein, Taj Mahal Friday ko band rehta hai.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Agra distance by road?',
        answer:
          'Delhi to Agra is about 233 km by road via the Yamuna Expressway, measured from central Delhi. From Noida it is closer to 200 km, and from Gurugram or Delhi Airport about 240–250 km.',
      },
      {
        question: 'How long does a Delhi to Agra cab take?',
        answer:
          'Usually 3.5 to 4 hours one way. Getting out of Delhi traffic takes most of the variable time; the expressway itself is about 2.5–3 hours.',
      },
      {
        question: 'Can I do a same-day Agra tour by car from Delhi?',
        answer:
          'Yes. With a 6 am pickup you can see the Taj Mahal, Agra Fort and have lunch in Agra, and be back in Delhi by 8–9 pm. Avoid Fridays, when the Taj is closed.',
      },
      {
        question: 'Do you offer a Delhi Airport to Agra taxi?',
        answer:
          'Yes. The chauffeur tracks your flight, meets you at arrivals with a name board and drives straight to Agra. Share your flight number when you enquire.',
      },
      {
        question: 'How much does a Delhi to Agra taxi cost?',
        answer:
          'The fare depends on the vehicle (sedan, SUV or Tempo Traveller), one-way versus same-day return, how many days you keep the car, tolls and UP state tax, and any night driving. ' +
          QUOTE_LINE,
      },
      {
        question: 'Is a one-way Delhi to Agra cab available?',
        answer:
          'Yes, we do one-way drops to Agra hotels, Agra Cantt railway station or onwards to Jaipur. Tell us your exact drop point for the right quote.',
      },
    ],
    relatedTours: ['same-day-agra-taj-mahal', 'golden-triangle-classic', 'same-day-mathura-vrindavan'],
    relatedRoutes: ['delhi-to-jaipur', 'delhi-to-vrindavan'],
    relatedBlogs: [
      'same-day-agra-taj-mahal-tour-from-delhi',
      'taj-mahal-tickets-timings',
      'agra-me-ghumne-ki-jagah',
      'taj-mahal-tour-package',
    ],
    heroImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1600&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → JAIPUR
  {
    id: 'delhi-to-jaipur',
    from: 'Delhi',
    to: 'Jaipur',
    primaryKeyword: 'delhi to jaipur taxi',
    secondaryKeywords: [
      'delhi to jaipur distance',
      'delhi to jaipur cab',
      'delhi se jaipur taxi',
      'delhi to jaipur by road',
      'delhi to jaipur one way taxi',
      'delhi to jaipur expressway',
    ],
    seoTitle: 'Delhi to Jaipur Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Jaipur taxi with a private driver: ≈ 270–280 km, 4.5–5.5 hours via NH-48 or the Delhi–Mumbai Expressway. One-way and round trips. Enquire now.',
    h1: 'Delhi to Jaipur Taxi Service – One Way & Round Trip',
    answerSummary:
      'The Delhi to Jaipur distance is about 270–280 km by road. The drive takes 4.5–5.5 hours on NH-48 via Gurugram, Neemrana and Kotputli, or roughly 4 hours on the Delhi–Mumbai Expressway with the Bandikui–Jaipur spur. Options include one-way drops, round trips and multi-day Rajasthan tours.',
    distanceKm: '≈ 270–280 km',
    driveTime: '4.5–5.5 hours',
    routeVia: 'NH-48 via Gurugram, Neemrana and Kotputli, or Delhi–Mumbai Expressway via Sohna and the Bandikui spur',
    intro: [
      'There are now two good roads from Delhi to Jaipur. The classic NH-48 runs through Gurugram, Manesar, Neemrana, Behror and Kotputli, with plenty of dhabas and fuel stops. The newer Delhi–Mumbai Expressway leaves from Sohna, and the 67 km Bandikui–Jaipur spur takes you into the east side of Jaipur near Agra Road with far fewer trucks.',
      'Which road is better depends on where you start. From South Delhi, Gurugram or the airport, NH-48 is often quicker to join; from East Delhi or Faridabad, the expressway via Sohna usually wins. Our chauffeurs check live traffic on the morning of the trip and choose accordingly.',
      'Many guests book a one-way taxi from Delhi to Jaipur and continue by car to Jodhpur, Udaipur or Jaisalmer. Others keep the car for two or three days to see Amber Fort, the old city and Nahargarh without worrying about local cabs.',
    ],
    stopsEnRoute: [
      {
        name: 'Neemrana Fort-Palace',
        description:
          'A 15th-century fort turned heritage hotel just off NH-48, about 2 hours from Delhi. Day visitors can book lunch or the zip line.',
      },
      {
        name: 'Behror and Kotputli highway dhabas',
        description:
          'The traditional breakfast stop on NH-48 for parathas and chai; large parking areas and clean washrooms at the bigger midway restaurants.',
      },
      {
        name: 'Chand Baori, Abhaneri',
        description:
          'One of India’s deepest stepwells, about 30 minutes off the Delhi–Mumbai Expressway near Bandikui. A great 45-minute detour on the expressway route.',
      },
      {
        name: 'Bhangarh Fort (optional detour)',
        description:
          'The ruined fort famous for ghost stories, near Sariska. It adds about 2 hours, so it fits better on a slow day.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Amber Fort',
        description:
          'The hilltop fort 11 km from the city with the Sheesh Mahal mirror palace. Go early, before 9:30 am, to beat crowds and heat.',
      },
      {
        name: 'Hawa Mahal',
        description:
          'The pink honeycomb façade of the Palace of Winds. Photograph it from the cafés opposite in the morning light.',
      },
      {
        name: 'City Palace and Jantar Mantar',
        description:
          'Next to each other in the old city: the royal residence and museum, and the UNESCO-listed 18th-century astronomical observatory.',
      },
      {
        name: 'Nahargarh Fort',
        description:
          'On the ridge above Jaipur, with the best sunset view over the city. Your car can drive up to the fort.',
      },
      {
        name: 'Jal Mahal',
        description: 'The palace in Man Sagar Lake on the Amber road; a quick photo stop on the way to the fort.',
      },
      {
        name: 'Albert Hall Museum and Patrika Gate',
        description: 'The Indo-Saracenic museum lit up at night, and the colourful gateway at Jawahar Circle.',
      },
      {
        name: 'Johari and Bapu Bazaar',
        description: 'For block-print textiles, mojari shoes, lac bangles and gemstone jewellery.',
      },
    ],
    tripTypes: [
      {
        name: 'One-way Delhi to Jaipur taxi',
        description: 'Drop at your Jaipur hotel, Jaipur Junction or Jaipur Airport. Useful before flights or onward trains.',
      },
      {
        name: 'Round trip with Jaipur sightseeing',
        description: 'Two or three days with the same car and chauffeur, covering Amber Fort, the old city and Nahargarh.',
      },
      {
        name: 'Same-day Jaipur trip',
        description:
          'Possible on the expressway with a 5:30 am start, covering Amber Fort, Hawa Mahal and City Palace. It is a long day, so we suggest an overnight stay if you can.',
      },
      {
        name: 'Delhi Airport to Jaipur',
        description: 'Direct pickup from IGI arrivals to Jaipur; NH-48 is very convenient from the airport.',
      },
      {
        name: 'Multi-day Rajasthan tour',
        description: 'Continue to Pushkar, Jodhpur, Udaipur or Jaisalmer, returning to Delhi or dropping at any city.',
      },
    ],
    recommendedVehicles: ['executive-sedan', 'innova-crysta', 'force-urbania', 'tempo-traveller'],
    travelTips: [
      'Rajasthan collects a border/state tax from Delhi-registered tourist taxis; it is included in your quote, so there is nothing to pay on the way.',
      'If you leave Delhi after 7:30 am on a weekday, Gurugram and Manesar traffic can add an hour on NH-48. Starting before 6:30 am makes a big difference.',
      'The Delhi–Mumbai Expressway has fewer roadside dhabas than NH-48, so carry water and snacks or plan to stop at the expressway amenities.',
      'Amber Fort opens at 8 am. Reach early and climb up by car or jeep; elephant rides are restricted.',
      'A composite ticket covers Amber Fort, Nahargarh, Hawa Mahal, Jantar Mantar and Albert Hall, and is valid for two days.',
      'Summer afternoons (April–June) in Jaipur can cross 44°C. Plan indoor museums for midday.',
    ],
    bestTimeToTravel:
      'October to March is the best time for a Delhi to Jaipur road trip, with pleasant days for fort visits. Winter nights get cold in January. The monsoon (July–September) is green and quieter, while April–June is very hot, best handled with early starts.',
    hinglish: {
      heading: 'Delhi se Jaipur taxi: kaunsa route lein aur kaise book karein?',
      body:
        'Delhi se Jaipur taxi ke liye do achhe raaste hain: purana NH-48 Gurugram, Neemrana aur Kotputli se, ya naya Delhi–Mumbai Expressway Sohna aur Bandikui se. Doori lagbhag 270–280 km hai aur 4.5 se 5.5 ghante lagte hain. Hamare driver subah traffic dekh kar sabse tez raasta chunte hain. Booking ke liye WhatsApp par date, pickup jagah, logon ki ginti aur one-way ya round trip batayein. Rajasthan ka state tax aur toll quote mein shaamil hota hai, raste mein alag se kuch nahi dena padta.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Jaipur distance by road?',
        answer:
          'About 270–280 km depending on your starting point and route. NH-48 via Gurugram and Kotputli is around 280 km from central Delhi; the Delhi–Mumbai Expressway via the Bandikui spur is similar in distance but has fewer slow sections.',
      },
      {
        question: 'How long does it take to reach Jaipur from Delhi by taxi?',
        answer:
          'Plan on 4.5–5.5 hours on NH-48. On the expressway it can be closer to 4 hours, depending on how quickly you get out of Delhi.',
      },
      {
        question: 'Which is better: NH-48 or the Delhi–Mumbai Expressway?',
        answer:
          'The expressway is smoother and has fewer trucks, and passes close to Abhaneri stepwell. NH-48 has more food stops and is easier from the airport and Gurugram. Your chauffeur will pick the faster one on the day.',
      },
      {
        question: 'Can I book a one-way taxi from Delhi to Jaipur?',
        answer: 'Yes, we offer one-way drops to any Jaipur hotel, the railway station or the airport.',
      },
      {
        question: 'What decides the Delhi to Jaipur taxi fare?',
        answer:
          'The vehicle type, one-way or round trip, number of days, tolls, Rajasthan state tax and whether any driving happens late at night. ' +
          QUOTE_LINE,
      },
      {
        question: 'Can I combine Agra and Jaipur in one taxi trip?',
        answer:
          'Yes. The Golden Triangle (Delhi–Agra–Jaipur–Delhi) is our most booked circuit, usually 3–5 days with the same car and chauffeur throughout.',
      },
    ],
    relatedTours: ['same-day-jaipur-pink-city', 'golden-triangle-classic', 'rajasthan-royal-heritage', 'udaipur-lake-city'],
    relatedRoutes: ['delhi-to-agra', 'delhi-to-amritsar'],
    relatedBlogs: [
      'jaipur-tour-package',
      'things-to-do-in-jaipur',
      'jaipur-me-ghumne-ki-jagah',
      'best-time-to-visit-rajasthan',
      'rajasthan-tour-packages',
    ],
    heroImage: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1600&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → HARIDWAR
  {
    id: 'delhi-to-haridwar',
    from: 'Delhi',
    to: 'Haridwar',
    primaryKeyword: 'delhi to haridwar taxi',
    secondaryKeywords: [
      'delhi to haridwar cab',
      'delhi to haridwar distance',
      'delhi se haridwar taxi',
      'delhi to haridwar one way taxi',
      'delhi to haridwar rishikesh taxi',
    ],
    seoTitle: 'Delhi to Haridwar Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Haridwar taxi with a private chauffeur: ≈ 215 km, about 4–5 hours via Meerut–Roorkee or the new expressway. Ganga Aarti trips. Enquire now.',
    h1: 'Delhi to Haridwar Taxi Service for Ganga Aarti & Pilgrimage',
    answerSummary:
      'Delhi to Haridwar is about 215 km by road and takes around 4–5 hours. The usual route is the Delhi–Meerut Expressway and NH-334 via Muzaffarnagar and Roorkee; the Delhi–Dehradun Expressway via Baghpat and Saharanpur is a newer option. Most people book a round trip for the evening Ganga Aarti at Har Ki Pauri.',
    distanceKm: '≈ 215 km',
    driveTime: '4–5 hours',
    routeVia: 'Delhi–Meerut Expressway and NH-334 via Muzaffarnagar and Roorkee',
    intro: [
      'Haridwar is the closest of the big Ganga pilgrimage towns to Delhi, and the drive is mostly on wide highway. The standard route takes the Delhi–Meerut Expressway, then NH-334 past Khatauli, Muzaffarnagar and Roorkee. The Delhi–Dehradun Expressway, fully opened in 2026, is an alternative via Baghpat and Shamli; your chauffeur will pick whichever is quicker from your pickup point.',
      'Timing matters on this route. The Ganga Aarti at Har Ki Pauri starts around sunset, and on weekends and festival days the ghats fill up an hour early. We plan departures so that you reach, check in and walk to the ghat without rushing.',
      'Haridwar also works as the first stop on longer trips: Rishikesh is only 25 km further, Dehradun and Mussoorie are close, and Char Dham and Do Dham yatras start from here.',
    ],
    stopsEnRoute: [
      {
        name: 'Cheetal Grand, Khatauli',
        description:
          'The best-known highway stop on the Delhi–Haridwar road, with a large vegetarian restaurant, sweets counter, clean washrooms and parking. About 2 hours from Delhi.',
      },
      {
        name: 'Muzaffarnagar bypass dhabas',
        description: 'Plenty of vegetarian dhabas along NH-334 for tea and parathas if Cheetal Grand is crowded.',
      },
      {
        name: 'Piran Kaliyar Sharif, Roorkee',
        description:
          'The dargah of Sabir Pak, a revered Sufi shrine about 20 minutes off the highway near Roorkee, visited by people of all faiths.',
      },
      {
        name: 'Upper Ganga Canal, Roorkee',
        description: 'The 19th-century canal and its lion statues near IIT Roorkee; a quick look while passing through.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Har Ki Pauri and the Ganga Aarti',
        description:
          'The main ghat where the evening aarti is performed with large brass lamps. Reach 45 minutes early to get a spot on the steps.',
      },
      {
        name: 'Mansa Devi Temple',
        description: 'Hilltop temple on Bilwa Parvat, reached by ropeway or a steep footpath, with views over the town.',
      },
      {
        name: 'Chandi Devi Temple',
        description: 'On Neel Parvat across the river, also with a ropeway. A combined ticket covers both ropeways.',
      },
      {
        name: 'Daksha Mahadev Temple, Kankhal',
        description: 'An old Shiva temple in the quiet Kankhal area linked to the story of Sati.',
      },
      {
        name: 'Bharat Mata Mandir',
        description: 'An eight-storey temple dedicated to Mother India, with floors on saints, heroes and deities.',
      },
      {
        name: 'Shantikunj and Patanjali Yogpeeth',
        description: 'Spiritual and ayurveda centres on the Rishikesh and Delhi sides of town, often visited by families.',
      },
    ],
    tripTypes: [
      {
        name: 'Weekend round trip',
        description: 'Leave Saturday morning, Ganga Aarti in the evening, Mansa Devi and Rishikesh on Sunday, back by night.',
      },
      {
        name: 'One-way Delhi to Haridwar taxi',
        description: 'Drop at your ashram, hotel or Haridwar railway station.',
      },
      {
        name: 'Haridwar + Rishikesh combo',
        description: 'Two to three days covering both towns, Neelkanth Mahadev and rafting in Rishikesh.',
      },
      {
        name: 'Asthi visarjan and rituals',
        description:
          'Families travelling for asthi visarjan or pind daan at Kushavarta or Har Ki Pauri; we keep the schedule flexible around the pandit’s timing.',
      },
      {
        name: 'Start of Char Dham / Do Dham yatra',
        description: 'Haridwar is the base for Kedarnath, Badrinath, Gangotri and Yamunotri trips by SUV or Tempo Traveller.',
      },
    ],
    recommendedVehicles: ['executive-sedan', 'innova-crysta', 'tempo-traveller', 'force-urbania'],
    travelTips: [
      'Uttarakhand collects state tax from out-of-state tourist taxis at the border; it is included in our quote.',
      'Avoid the Kanwar Yatra period in Shravan (usually July–August). NH-334 is diverted or closed to cars for days, and we will suggest alternative dates or routes.',
      'On Ganga Dussehra, Kumbh/Ardh Kumbh bathing dates and Somvati Amavasya, vehicles are stopped outside Haridwar; expect to walk or use e-rickshaws.',
      'Har Ki Pauri area is pedestrian only. Your chauffeur will drop you at the nearest parking and wait.',
      'Carry a change of clothes if you plan a holy dip; the current is strong, so hold the chains at the ghats.',
      'Fog between Meerut and Muzaffarnagar is common in December and January mornings.',
    ],
    bestTimeToTravel:
      'October to April is the most comfortable time for a Delhi to Haridwar taxi trip. Summer (May–June) is hot but busy with Char Dham pilgrims. Avoid the Kanwar Yatra weeks in July–August, and expect heavy crowds on major bathing festivals.',
    hinglish: {
      heading: 'Delhi se Haridwar taxi kaise book karein?',
      body:
        'Delhi se Haridwar taxi lagbhag 215 km ka safar hai aur 4 se 5 ghante lagte hain. Raaste mein Khatauli ka Cheetal Grand nashte ke liye sabse popular stop hai. Agar aap Har Ki Pauri ki Ganga Aarti dekhna chahte hain, toh dopahar tak Haridwar pahunchna achha rehta hai. Booking ke liye WhatsApp par date, pickup address, logon ki ginti aur trip ka plan bhejiye, jaise sirf Haridwar, ya Haridwar ke saath Rishikesh bhi. Uttarakhand ka state tax aur toll hamare quote mein shaamil hain. Kanwar Yatra ke dinon mein highway band ho sakta hai, toh date pehle confirm kar lein.',
    },
    faqs: [
      {
        question: 'What is the distance from Delhi to Haridwar by taxi?',
        answer:
          'About 215 km from central Delhi via the Delhi–Meerut Expressway and NH-334. From Noida or Ghaziabad it is a little shorter, and from Gurugram a little longer.',
      },
      {
        question: 'How long is the drive from Delhi to Haridwar?',
        answer:
          'Usually 4–5 hours including a short breakfast stop. Weekend evenings and festival days can add an hour or more near Haridwar.',
      },
      {
        question: 'Does the new Delhi–Dehradun Expressway help for Haridwar?',
        answer:
          'It can, especially from East Delhi. The expressway runs via Baghpat, Shamli and Saharanpur; from there the car continues to Haridwar via Roorkee. Your chauffeur will compare it with the Meerut route on the day.',
      },
      {
        question: 'Can I see the Ganga Aarti and return to Delhi the same day?',
        answer:
          'It is possible, but you would reach Delhi after midnight. Most guests stay one night and add Rishikesh or Mansa Devi the next morning.',
      },
      {
        question: 'What affects the Delhi to Haridwar taxi fare?',
        answer:
          'The car you choose, one-way or round trip, number of days, tolls, Uttarakhand state tax and any late-night driving. ' + QUOTE_LINE,
      },
      {
        question: 'Can you arrange a vehicle for a family going for asthi visarjan?',
        answer:
          'Yes. We send a clean SUV or Tempo Traveller, keep timings flexible around the rituals and can suggest where to stay near the ghats.',
      },
    ],
    relatedTours: ['haridwar-rishikesh-spiritual', 'char-dham-yatra-sacred', 'kedarnath-badrinath-do-dham'],
    relatedRoutes: ['delhi-to-rishikesh', 'delhi-to-mussoorie', 'delhi-to-kedarnath'],
    relatedBlogs: ['rishikesh-travel-guide', 'char-dham-yatra-registration-2027', 'do-dham-yatra-kedarnath-badrinath'],
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1600&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → RISHIKESH
  {
    id: 'delhi-to-rishikesh',
    from: 'Delhi',
    to: 'Rishikesh',
    primaryKeyword: 'delhi to rishikesh taxi',
    secondaryKeywords: [
      'delhi to rishikesh cab',
      'delhi to rishikesh distance',
      'delhi se rishikesh taxi',
      'delhi to rishikesh one way cab',
      'delhi airport to rishikesh taxi',
    ],
    seoTitle: 'Delhi to Rishikesh Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Rishikesh taxi with a private driver: ≈ 240 km, 5–6 hours via Haridwar. Rafting weekends, yoga retreats and one-way drops. Enquire now on WhatsApp.',
    h1: 'Delhi to Rishikesh Taxi Service – Rafting, Yoga & Weekend Trips',
    answerSummary:
      'Delhi to Rishikesh is about 240 km by road, a 5–6 hour drive via the Delhi–Meerut Expressway, Roorkee and Haridwar. Travellers book one-way drops to ashrams and yoga schools, weekend round trips for rafting at Shivpuri, or longer trips that add Haridwar, Neelkanth Mahadev and the Char Dham route.',
    distanceKm: '≈ 240 km',
    driveTime: '5–6 hours',
    routeVia: 'Delhi–Meerut Expressway and NH-334 via Roorkee and Haridwar',
    intro: [
      'Rishikesh sits where the Ganga leaves the hills, about 25 km beyond Haridwar. The taxi route follows the Delhi–Haridwar highway and then the Haridwar–Rishikesh road along the edge of Rajaji National Park. If you are staying in Tapovan or near Laxman Jhula, the last few kilometres are narrow and slow, so we time arrivals to avoid the evening jam.',
      'Most of our Rishikesh bookings are one of three kinds: a two-day rafting and camping weekend for friends, a one-way drop for someone joining a yoga teacher training, or a family pilgrimage that pairs Rishikesh with Haridwar. Each needs a different car and pace, and we plan accordingly.',
      'If you land at Delhi Airport and head straight to a retreat, we can pick you up at arrivals. For guests flying into Dehradun’s Jolly Grant Airport, Rishikesh is only about 35 minutes away.',
    ],
    stopsEnRoute: [
      {
        name: 'Cheetal Grand, Khatauli',
        description: 'The usual breakfast and washroom break on NH-334, about 2 hours out of Delhi.',
      },
      {
        name: 'Haridwar',
        description: 'A natural stop for Har Ki Pauri or lunch before the last 45 minutes to Rishikesh.',
      },
      {
        name: 'Rajaji National Park edge',
        description: 'The Haridwar–Rishikesh road runs alongside the park; deer and elephants are sometimes seen near Motichur.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Ram Jhula and the ghats',
        description: 'The suspension bridge linking Swargashram and Sivananda Nagar, with cafés and ashrams on both banks.',
      },
      {
        name: 'Parmarth Niketan and Triveni Ghat aarti',
        description: 'Two evening Ganga Aartis: the organised one at Parmarth Niketan and the more local one at Triveni Ghat.',
      },
      {
        name: 'Beatles Ashram (Chaurasi Kutia)',
        description: 'The former Maharishi Mahesh Yogi ashram where the Beatles stayed in 1968, now covered in murals.',
      },
      {
        name: 'River rafting at Shivpuri',
        description:
          'Stretches from Shivpuri or Marine Drive to Rishikesh, usually 16–26 km. Rafting runs roughly from September to June and pauses in the monsoon.',
      },
      {
        name: 'Neelkanth Mahadev Temple',
        description: 'A Shiva temple about 32 km away in the forested hills; the drive itself is scenic.',
      },
      {
        name: 'Kunjapuri Devi sunrise',
        description: 'A hilltop temple with a sunrise view of Himalayan peaks; leave around 5 am.',
      },
      {
        name: 'Vashishta Gufa',
        description: 'A quiet meditation cave by the river on the Badrinath road, about 25 km upstream.',
      },
    ],
    tripTypes: [
      {
        name: 'Rafting weekend',
        description: 'Friday night or Saturday morning departure, rafting and camp, back on Sunday evening.',
      },
      {
        name: 'One-way drop to ashram or yoga school',
        description: 'Door-to-door drop with luggage space for long stays.',
      },
      {
        name: 'Delhi Airport to Rishikesh taxi',
        description: 'Pickup from IGI arrivals straight to your retreat, useful for international yoga students.',
      },
      {
        name: 'Haridwar–Rishikesh family trip',
        description: 'Two or three days with Ganga Aarti, Neelkanth Mahadev and Kunjapuri.',
      },
      {
        name: 'Gateway to Char Dham',
        description: 'Rishikesh is the start of the Badrinath and Kedarnath highways; continue with the same car.',
      },
    ],
    recommendedVehicles: ['innova-crysta', 'executive-sedan', 'tempo-traveller', 'force-urbania'],
    travelTips: [
      'Laxman Jhula has been closed to pedestrians for safety; your chauffeur can drop you near Ram Jhula or Tapovan instead.',
      'Rafting is suspended in the monsoon (roughly July–August) and resumes in September when the river is safe.',
      'Rishikesh is officially vegetarian and alcohol-free in the main ashram area; plan accordingly.',
      'Tapovan and Laxman Jhula roads are narrow and get jammed on weekend evenings. Arrive before 4 pm if you can.',
      'Uttarakhand state tax and tolls are included in the quote. Kanwar Yatra in July–August can close the highway.',
      'Carry a light jacket even in summer if you are camping by the river; nights are cooler.',
    ],
    bestTimeToTravel:
      'September to November and February to May are best for rafting, camping and sightseeing. December–January is quiet and cold, good for yoga retreats. Avoid July–August for rafting and because of the Kanwar Yatra.',
    hinglish: {
      heading: 'Delhi se Rishikesh taxi ka plan kaise banayein?',
      body:
        'Delhi se Rishikesh taxi ka safar lagbhag 240 km ka hai aur 5 se 6 ghante lagte hain, Haridwar ke raaste. Agar rafting karni hai toh September se June ke beech jaayein, kyunki monsoon mein rafting band rehti hai. Doston ke group ke liye Tempo Traveller ya Innova Crysta achhi rehti hai, aur akele yoga course ke liye sedan kaafi hai. WhatsApp par apni date, pickup jagah aur Rishikesh mein kahan rukna hai (Tapovan, Ram Jhula ya camp) batayein. Hum toll aur Uttarakhand state tax ke saath poora quote turant bhej denge.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Rishikesh distance by taxi?',
        answer: 'About 240 km from central Delhi via Roorkee and Haridwar. Tapovan is a few kilometres beyond the main town.',
      },
      {
        question: 'How many hours does a Delhi to Rishikesh cab take?',
        answer: 'Usually 5–6 hours with one breakfast stop. Weekend traffic near Haridwar and Tapovan can add time.',
      },
      {
        question: 'Can you pick me up at Delhi Airport and drop me in Rishikesh?',
        answer: 'Yes. Share your flight number; the chauffeur will meet you at arrivals and drive straight to your ashram or hotel.',
      },
      {
        question: 'Is rafting open all year?',
        answer: 'No. Rafting usually runs from September to June and stops during the monsoon for safety.',
      },
      {
        question: 'How is the Delhi to Rishikesh taxi fare calculated?',
        answer:
          'It depends on the vehicle, one-way or return, number of days, tolls, Uttarakhand state tax and any night driving. ' + QUOTE_LINE,
      },
      {
        question: 'Can I continue from Rishikesh to Kedarnath or Badrinath?',
        answer:
          'Yes. Rishikesh is where the hill roads to Kedarnath and Badrinath begin. We recommend an SUV or Tempo Traveller with a hill-experienced chauffeur.',
      },
    ],
    relatedTours: ['haridwar-rishikesh-spiritual', 'char-dham-yatra-sacred', 'kedarnath-badrinath-do-dham'],
    relatedRoutes: ['delhi-to-haridwar', 'delhi-to-kedarnath', 'delhi-to-mussoorie'],
    relatedBlogs: ['rishikesh-travel-guide', 'do-dham-yatra-kedarnath-badrinath', 'char-dham-yatra-registration-2027'],
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → CHANDIGARH
  {
    id: 'delhi-to-chandigarh',
    from: 'Delhi',
    to: 'Chandigarh',
    primaryKeyword: 'delhi to chandigarh taxi',
    secondaryKeywords: [
      'delhi to chandigarh cab',
      'delhi to chandigarh distance',
      'delhi se chandigarh taxi',
      'delhi to chandigarh one way taxi',
      'delhi airport to chandigarh taxi',
    ],
    seoTitle: 'Delhi to Chandigarh Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Chandigarh taxi with a private chauffeur: ≈ 250 km on NH-44 via Murthal and Karnal, 4.5–5 hours. One-way, round trip and onward hills. Enquire now.',
    h1: 'Delhi to Chandigarh Taxi Service on NH-44',
    answerSummary:
      'Delhi to Chandigarh is about 250 km by road on NH-44 (GT Road) via Murthal, Panipat, Karnal and Ambala, and takes 4.5–5 hours. Travellers book one-way drops for work or family visits, round trips, and onward journeys from Chandigarh to Shimla, Kasauli, Manali or Amritsar.',
    distanceKm: '≈ 250 km',
    driveTime: '4.5–5 hours',
    routeVia: 'NH-44 (GT Road) via Murthal, Panipat, Karnal and Ambala',
    intro: [
      'The Delhi to Chandigarh road is a fast, wide highway almost all the way. NH-44 leaves Delhi at Singhu border, passes the Murthal dhaba strip, then runs through Panipat, Karnal, Kurukshetra and Ambala before you enter Chandigarh through Zirakpur.',
      'Many of our Chandigarh trips are business travel: an early drop for meetings in the sectors or at the High Court, then a return the same evening. Families often use Chandigarh as the first stop before Shimla, Kasauli or Manali, keeping the same car for the hills.',
      'Because the road is mostly flat and straight, a comfortable sedan works well for two to four people. For hill extensions we suggest an Innova Crysta.',
    ],
    stopsEnRoute: [
      {
        name: 'Murthal paratha dhabas',
        description:
          'About an hour from Delhi, the famous strip of dhabas (Amrik Sukhdev, Gulshan and others) serving butter-loaded parathas around the clock.',
      },
      {
        name: 'Karnal (Karna Lake area)',
        description: 'Halfway point with highway restaurants and clean facilities, popular for a lunch or tea break.',
      },
      {
        name: 'Kurukshetra – Brahma Sarovar',
        description: 'A short detour from Pipli to the large sacred tank linked to the Mahabharata; allow about an hour.',
      },
      {
        name: 'Ambala Cantt',
        description: 'Last big town before Chandigarh; a good place to stop if you are travelling at night.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Rock Garden',
        description: 'Nek Chand’s sculpture garden built from broken ceramics and recycled material, spread over 40 acres.',
      },
      {
        name: 'Sukhna Lake',
        description: 'The lake at the foot of the Shivaliks for morning walks, boating and sunset.',
      },
      {
        name: 'Capitol Complex',
        description: 'Le Corbusier’s UNESCO-listed government buildings and the Open Hand Monument; guided tours run on weekdays.',
      },
      {
        name: 'Zakir Hussain Rose Garden',
        description: 'One of Asia’s largest rose gardens, best from February to March.',
      },
      {
        name: 'Sector 17 Plaza',
        description: 'The city’s original pedestrian shopping and food district.',
      },
      {
        name: 'Pinjore Gardens',
        description: 'Mughal-style terraced gardens 20 km away on the Shimla road.',
      },
    ],
    tripTypes: [
      { name: 'One-way Delhi to Chandigarh taxi', description: 'Drop anywhere in Chandigarh, Mohali, Panchkula or Zirakpur.' },
      {
        name: 'Same-day business round trip',
        description: 'Early morning departure, waiting time for meetings, return to Delhi the same night.',
      },
      {
        name: 'Delhi Airport to Chandigarh',
        description: 'Pickup at IGI arrivals and straight up NH-44, handy for NRI families flying into Delhi.',
      },
      {
        name: 'Chandigarh + hills',
        description: 'Continue to Kasauli, Shimla or Manali with the same chauffeur.',
      },
    ],
    recommendedVehicles: ['executive-sedan', 'innova-crysta', 'luxury-mercedes', 'tempo-traveller'],
    travelTips: [
      'Leave Delhi before 7 am or after 10 am to avoid the Singhu–Kundli border traffic.',
      'NH-44 has several toll plazas between Delhi and Chandigarh; tolls are included in our quote.',
      'Dense fog is common on NH-44 in December and January nights and mornings. We avoid late-night driving in fog.',
      'If you plan to stop at Murthal on the way back, weekend evenings are very crowded; go before 6 pm.',
      'Capitol Complex visits need photo ID; tours are usually not run on weekends and public holidays.',
    ],
    bestTimeToTravel:
      'October to March is the most pleasant time for a Delhi to Chandigarh trip. February–March is ideal for the Rose Garden. Summers are hot but the road is good year-round; fog is the main concern in winter.',
    hinglish: {
      heading: 'Delhi se Chandigarh taxi kitne ghante mein pahunchati hai?',
      body:
        'Delhi se Chandigarh taxi NH-44 se lagbhag 250 km chalti hai aur aam taur par 4.5 se 5 ghante lagte hain. Raaste mein Murthal ke paranthe toh banta hai! Office meeting ke liye same-day return, ya family ke saath Chandigarh ke baad Shimla aur Kasauli, dono ho sakte hain. WhatsApp par apni date, pickup jagah, kitne log hain aur kahan tak jaana hai bata dijiye. Hum aapko sedan, Innova ya Tempo Traveller mein se sahi gaadi aur poora quote bhej denge, toll ke saath.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Chandigarh distance by road?',
        answer: 'About 250 km on NH-44 from central Delhi. From Gurugram or the airport it is closer to 270 km.',
      },
      {
        question: 'How long does a Delhi to Chandigarh taxi take?',
        answer: 'Usually 4.5–5 hours, including a short break at Murthal or Karnal.',
      },
      {
        question: 'Can I book a same-day return to Chandigarh?',
        answer: 'Yes. Many business travellers do a morning drop and evening return with the chauffeur waiting.',
      },
      {
        question: 'Do you provide one-way taxis to Mohali and Panchkula?',
        answer: 'Yes, one-way drops cover Chandigarh, Mohali, Panchkula, Zirakpur and Kharar.',
      },
      {
        question: 'What affects the Delhi to Chandigarh taxi fare?',
        answer: 'The vehicle, one-way versus round trip, waiting hours, number of days, tolls and night driving. ' + QUOTE_LINE,
      },
      {
        question: 'Can I continue to Shimla or Manali from Chandigarh?',
        answer: 'Yes. Shimla is about 3 hours and Manali about 7–8 hours beyond Chandigarh; we will plan the stops.',
      },
    ],
    relatedTours: ['himachal-shimla-manali-delight', 'manali-honeymoon'],
    relatedRoutes: ['delhi-to-shimla', 'delhi-to-manali', 'delhi-to-amritsar'],
    relatedBlogs: ['manali-me-ghumne-ki-jagah', 'delhi-me-ghumne-ki-jagah'],
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1600&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → SHIMLA
  {
    id: 'delhi-to-shimla',
    from: 'Delhi',
    to: 'Shimla',
    primaryKeyword: 'delhi to shimla taxi',
    secondaryKeywords: [
      'delhi to shimla cab',
      'delhi to shimla distance',
      'delhi se shimla taxi',
      'delhi to shimla by road',
      'delhi to shimla round trip taxi',
    ],
    seoTitle: 'Delhi to Shimla Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Shimla taxi with a hill-experienced chauffeur: ≈ 345 km via NH-44 and NH-5, 7–8 hours. Kufri, snowfall trips and Manali add-ons. Enquire now.',
    h1: 'Delhi to Shimla Taxi with Hill-Experienced Chauffeurs',
    answerSummary:
      'Delhi to Shimla is about 345 km by road and takes 7–8 hours. The route follows NH-44 via Murthal and Ambala to Zirakpur, then NH-5 through Pinjore, Parwanoo and Solan into the hills. Most travellers book a 3–5 day round trip covering Shimla, Kufri and Narkanda, or continue to Manali.',
    distanceKm: '≈ 345 km',
    driveTime: '7–8 hours',
    routeVia: 'NH-44 to Zirakpur, then NH-5 via Pinjore, Parwanoo and Solan',
    intro: [
      'The drive to Shimla has two halves. The first 250 km is flat highway on NH-44 to Zirakpur near Chandigarh. After Pinjore and the Himachal border at Parwanoo, NH-5 climbs through Dharampur and Solan to about 2,200 m. The four-laned stretch has cut the climb time, but the last hour into Shimla is still a winding hill road.',
      'Our chauffeurs for Shimla trips regularly drive in the hills, know where to park near the Mall (private vehicles are restricted on the Mall Road and Ridge), and are used to snow chains and early starts for Kufri and Narkanda in winter.',
      'Shimla works for families, honeymooners and office groups. Many guests combine it with Manali in a 6–7 day loop, or with Kasauli and Chail for a slower weekend.',
    ],
    stopsEnRoute: [
      {
        name: 'Murthal',
        description: 'Breakfast stop for parathas about an hour out of Delhi on NH-44.',
      },
      {
        name: 'Pinjore Gardens',
        description: 'Terraced Mughal gardens just before the hills; a short stretch break.',
      },
      {
        name: 'Timber Trail, Parwanoo',
        description: 'A cable car ride over the valley right after the Himachal border.',
      },
      {
        name: 'Dharampur dhabas',
        description: 'Popular highway eateries on the climb, including the well-known Giani da Dhaba.',
      },
      {
        name: 'Barog and Solan',
        description: 'Barog’s railway tunnel and pine views, and Solan, a good tea stop before the last hour.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'The Ridge and Mall Road',
        description: 'Shimla’s pedestrian heart with Christ Church, Scandal Point and colonial buildings.',
      },
      {
        name: 'Jakhu Temple',
        description: 'Hanuman temple on Shimla’s highest point with a large statue; reach it by ropeway or a steep walk.',
      },
      {
        name: 'Kufri',
        description: 'About 16 km away, with pony rides, snow in winter and views toward the higher ranges.',
      },
      {
        name: 'Viceregal Lodge (Indian Institute of Advanced Study)',
        description: 'The 1888 residence of British viceroys, with guided tours of the main halls and gardens.',
      },
      {
        name: 'Mashobra and Naldehra',
        description: 'Quiet pine forests and a golf course just outside the city.',
      },
      {
        name: 'Narkanda',
        description: 'About 60 km beyond Shimla, with apple orchards, Hatu Peak and winter skiing slopes.',
      },
      {
        name: 'Chadwick Falls',
        description: 'A forest waterfall best seen right after the monsoon.',
      },
    ],
    tripTypes: [
      {
        name: 'Shimla round trip (3–4 days)',
        description: 'Shimla, Kufri and Mashobra with the same car and chauffeur.',
      },
      {
        name: 'Shimla–Manali circuit',
        description: 'Shimla, Kullu and Manali in 6–7 days, returning via the Kiratpur four-lane.',
      },
      {
        name: 'Snowfall trip',
        description: 'Short-notice trips when snow is forecast, with chains in the car and flexible plans.',
      },
      {
        name: 'One-way Delhi to Shimla cab',
        description: 'Drop at your hotel or the nearest point the car can reach.',
      },
      {
        name: 'Kasauli and Chail weekend',
        description: 'A slower two-night plan near Solan that avoids Shimla’s weekend crowds.',
      },
    ],
    recommendedVehicles: ['innova-crysta', 'executive-sedan', 'tempo-traveller', 'force-urbania'],
    travelTips: [
      'Himachal Pradesh collects entry tax and green tax from out-of-state vehicles at the Parwanoo barrier; it is part of your quote.',
      'Private vehicles cannot drive onto the Mall Road or the Ridge. Hotels in the central area may need a short walk or porter.',
      'After heavy snowfall, roads beyond Kufri and to Narkanda can close for a day or two; keep a flexible day in your plan.',
      'Weekend traffic between Solan and Shimla is heavy. Leaving Delhi by 5 am on Friday or Saturday saves hours.',
      'Carry motion sickness tablets for children; the last 60 km has many bends.',
      'Hill roads are best driven in daylight. We plan arrivals before dark, especially in winter.',
    ],
    bestTimeToTravel:
      'March to June is ideal for pleasant weather and sightseeing. December to February brings snow and cold, great for snowfall trips but with occasional road closures. July–August is the monsoon, when landslides can slow the route. September–November is clear and quieter.',
    hinglish: {
      heading: 'Delhi se Shimla taxi: kitni doori aur kaunsi gaadi lein?',
      body:
        'Delhi se Shimla taxi lagbhag 345 km chalti hai aur 7 se 8 ghante lagte hain. Pehle NH-44 par Murthal aur Ambala, phir Parwanoo se pahadi raasta Solan hote hue Shimla. Pahadon mein family ke liye Innova Crysta sabse comfortable hai, aur bade group ke liye Tempo Traveller. Snowfall dekhna hai toh December se February ka plan banayein, lekin ek din extra rakhein kyunki barf mein raaste band ho sakte hain. WhatsApp par date, pickup aur kitne din ka trip hai bataiye, hum Himachal entry tax aur toll ke saath quote bhejenge.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Shimla distance by road?',
        answer: 'About 345 km from central Delhi via NH-44 and NH-5. Roughly 250 km is plain highway and the rest is hill road from Parwanoo.',
      },
      {
        question: 'How long does a Delhi to Shimla taxi take?',
        answer: 'Usually 7–8 hours with breakfast and lunch stops. Weekend and snowfall traffic can add 2 hours or more.',
      },
      {
        question: 'Can your taxi drive up to my hotel on Mall Road?',
        answer:
          'No private vehicle can drive on the Mall or the Ridge. Your chauffeur will drop you at the nearest permitted point or lift, and porters are available.',
      },
      {
        question: 'Is it safe to visit Shimla in snowfall by taxi?',
        answer:
          'Yes, with an experienced hill driver and a flexible plan. We carry chains when snow is expected and avoid roads the police have closed.',
      },
      {
        question: 'What decides the Delhi to Shimla taxi fare?',
        answer:
          'The vehicle, number of days, local sightseeing distance, tolls, Himachal entry and green tax, and night driving. ' + QUOTE_LINE,
      },
      {
        question: 'Can I combine Shimla and Manali in one trip?',
        answer: 'Yes. A 6–7 day Shimla–Kullu–Manali loop with the same Innova or Tempo Traveller is one of our most popular hill trips.',
      },
    ],
    relatedTours: ['himachal-shimla-manali-delight', 'manali-honeymoon', 'himachal-spiti-valley-adventure'],
    relatedRoutes: ['delhi-to-manali', 'delhi-to-chandigarh'],
    relatedBlogs: ['manali-me-ghumne-ki-jagah', 'best-time-to-visit-manali'],
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1600&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → MANALI
  {
    id: 'delhi-to-manali',
    from: 'Delhi',
    to: 'Manali',
    primaryKeyword: 'delhi to manali taxi',
    secondaryKeywords: [
      'delhi to manali distance',
      'delhi to manali cab',
      'delhi se manali taxi',
      'delhi to manali by road',
      'delhi to manali tempo traveller',
    ],
    seoTitle: 'Delhi to Manali Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Manali taxi: ≈ 530 km via Chandigarh, Kiratpur, Mandi and Kullu, about 10–12 hours. Innova and Tempo Traveller for families and groups. Enquire now.',
    h1: 'Delhi to Manali Taxi Service by Road',
    answerSummary:
      'The Delhi to Manali distance is about 530 km by road and the drive takes 10–12 hours. The route runs on NH-44 to Kharar, then via Ropar, Kiratpur Sahib, the Kiratpur–Ner Chowk four-lane, Mandi and Kullu. Most travellers book a 5–7 day round trip with Solang Valley, Atal Tunnel and Sissu.',
    distanceKm: '≈ 530 km',
    driveTime: '10–12 hours',
    routeVia: 'NH-44 to Kharar, then Kiratpur–Ner Chowk four-lane, Mandi and Kullu',
    intro: [
      'Manali is a long day’s drive from Delhi, and the route has improved a lot. The Kiratpur–Ner Chowk four-lane, with its tunnels and bridges past Bilaspur, now bypasses the old slow climb through Swarghat, and the stretch from Mandi to Kullu along the Beas has new tunnels near Aut. In practice, a car leaving Delhi at 5 am reaches Manali in the early evening.',
      'For families we recommend an Innova Crysta, and for groups of 8 or more a Tempo Traveller. Both carry luggage for cold-weather clothes and handle the climb comfortably. Our chauffeurs plan a break every two to three hours and avoid driving the hill section after dark.',
      'Once in Manali, keep the car for Solang Valley, Atal Tunnel and Sissu, and Naggar. Note that Rohtang Pass needs a separate online permit, and some sightseeing points are served by local Manali taxis; we will tell you what your car can cover before you book.',
    ],
    stopsEnRoute: [
      {
        name: 'Murthal',
        description: 'The classic first stop for parathas, about an hour from Delhi.',
      },
      {
        name: 'Anandpur Sahib and Kiratpur Sahib',
        description: 'Important Sikh gurudwaras close to the highway where the hill road begins.',
      },
      {
        name: 'Gobind Sagar Lake, Bilaspur',
        description: 'The reservoir of the Bhakra Dam, visible from the four-lane bridges.',
      },
      {
        name: 'Sundernagar and Mandi',
        description: 'Sundernagar’s lake and Mandi’s old temples by the Beas; Mandi is the usual lunch stop.',
      },
      {
        name: 'Pandoh Dam and Kullu',
        description: 'The dam on the Beas before the Aut tunnel, and Kullu for shawls and riverside rafting.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Hadimba Devi Temple',
        description: 'A 16th-century wooden temple in a cedar forest in Old Manali.',
      },
      {
        name: 'Old Manali and Mall Road',
        description: 'Cafés and guesthouses on one side, and the busy market and Tibetan monastery on the other.',
      },
      {
        name: 'Vashisht hot springs',
        description: 'Natural hot water baths at the Vashisht temple, 3 km from town.',
      },
      {
        name: 'Solang Valley',
        description: 'Paragliding, ropeway and zorbing in summer; snow activities and skiing in winter.',
      },
      {
        name: 'Atal Tunnel and Sissu',
        description: 'The 9 km tunnel under Rohtang to the Lahaul side, with the Sissu waterfall and snow views just beyond.',
      },
      {
        name: 'Rohtang Pass',
        description: 'Open roughly May to November and only with an online permit; vehicle numbers are capped daily.',
      },
      {
        name: 'Naggar Castle',
        description: 'A stone-and-wood castle above the Beas with the Roerich Art Gallery nearby.',
      },
    ],
    tripTypes: [
      {
        name: 'Manali round trip (5–7 days)',
        description: 'Two travel days plus three to five days of sightseeing in Manali and Kullu.',
      },
      {
        name: 'Shimla–Manali loop',
        description: 'Go via Shimla and Kullu, return via the Kiratpur four-lane.',
      },
      {
        name: 'Honeymoon trip',
        description: 'Relaxed pace, private car throughout, with an optional Kasol or Jibhi extension.',
      },
      {
        name: 'Group trip by Tempo Traveller',
        description: 'For college groups, families and office trips of 9–26 people.',
      },
      {
        name: 'One-way Delhi to Manali cab',
        description: 'For long stays, workations or trekkers starting from Manali.',
      },
    ],
    recommendedVehicles: ['innova-crysta', 'tempo-traveller', 'force-urbania'],
    travelTips: [
      'Himachal entry tax and green tax for out-of-state vehicles are collected at the border near Kiratpur; they are included in your quote.',
      'Rohtang Pass needs an online permit issued per vehicle per day, and the pass is closed in winter. Atal Tunnel and Sissu are usually reachable much longer.',
      'In heavy snow, police may stop vehicles at Solang or before Atal Tunnel; carry warm clothes and keep plans flexible.',
      'The monsoon (July–August) can bring landslides between Mandi and Manali. Check updates before departure.',
      'Start from Delhi by 5 am so the hill section after Kiratpur is driven in daylight.',
      'Altitude in Manali is about 2,050 m; Rohtang is about 3,980 m. Stay hydrated and go slow on the first day.',
    ],
    bestTimeToTravel:
      'March to June is the most popular season with pleasant weather and Rohtang usually open from May. December to February brings snow in Solang and around Manali. September to November is clear and quieter. July–August is the monsoon, with landslide risk on the Mandi–Kullu stretch.',
    hinglish: {
      heading: 'Delhi se Manali taxi se kitna time lagta hai?',
      body:
        'Delhi se Manali ki doori lagbhag 530 km hai aur taxi se 10 se 12 ghante lagte hain. Raasta Chandigarh, Kiratpur, Mandi aur Kullu se jaata hai, aur naye four-lane aur tunnels ki wajah se safar pehle se kaafi aasaan ho gaya hai. Subah 5 baje nikalna best hai taaki pahadi raasta din ki roshni mein ho. Family ke liye Innova Crysta aur 8 se zyada logon ke liye Tempo Traveller lein. Rohtang ke liye alag permit lagta hai. WhatsApp par date aur logon ki ginti bhejiye, hum poora plan aur quote bhej denge.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Manali distance by road?',
        answer:
          'About 530 km from central Delhi via Chandigarh, Kiratpur, Mandi and Kullu. Going via Shimla adds roughly 30–40 km and more hill driving.',
      },
      {
        question: 'How many hours does a Delhi to Manali taxi take?',
        answer:
          'Around 10–12 hours with meal breaks, thanks to the Kiratpur–Ner Chowk four-lane and new tunnels. Snow, landslides or holiday traffic can add several hours.',
      },
      {
        question: 'Should I travel overnight to Manali?',
        answer:
          'We recommend a daytime drive so the mountain section is done in daylight and you can see the Beas valley. If needed, we split the trip with a night in Mandi.',
      },
      {
        question: 'Can your taxi go to Rohtang Pass?',
        answer:
          'Only with a valid Rohtang permit for that vehicle and date, which is limited each day. Atal Tunnel and Sissu do not need the Rohtang permit. We will advise on the current rules when you book.',
      },
      {
        question: 'What affects the Delhi to Manali taxi fare?',
        answer:
          'The vehicle, number of days, local sightseeing, tolls, Himachal entry and green tax, permits and any night driving. ' + QUOTE_LINE,
      },
      {
        question: 'Which vehicle is best for Delhi to Manali?',
        answer:
          'Innova Crysta for up to 6–7 people, Force Urbania or Tempo Traveller for larger groups. Small sedans are not ideal for snow and steep roads.',
      },
    ],
    relatedTours: ['himachal-shimla-manali-delight', 'manali-honeymoon', 'himachal-spiti-valley-adventure'],
    relatedRoutes: ['delhi-to-shimla', 'delhi-to-chandigarh'],
    relatedBlogs: ['manali-me-ghumne-ki-jagah', 'best-time-to-visit-manali'],
    heroImage: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → MUSSOORIE
  {
    id: 'delhi-to-mussoorie',
    from: 'Delhi',
    to: 'Mussoorie',
    primaryKeyword: 'delhi to mussoorie taxi',
    secondaryKeywords: [
      'delhi to mussoorie cab',
      'delhi to mussoorie distance',
      'delhi se mussoorie taxi',
      'delhi to mussoorie by road',
      'delhi dehradun expressway mussoorie',
    ],
    seoTitle: 'Delhi to Mussoorie Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Mussoorie taxi: ≈ 260–280 km via the new Delhi–Dehradun Expressway, about 4.5–5.5 hours. Weekend trips, Dhanaulti and Landour. Enquire now.',
    h1: 'Delhi to Mussoorie Taxi via the Delhi–Dehradun Expressway',
    answerSummary:
      'Delhi to Mussoorie is about 260–280 km by road. With the Delhi–Dehradun Expressway (opened April 2026) via Baghpat, Saharanpur and the Rajaji wildlife corridor, the drive takes roughly 4.5–5.5 hours, including the 35 km climb from Dehradun. Weekend round trips and Mussoorie–Dhanaulti combos are most popular.',
    distanceKm: '≈ 260–280 km',
    driveTime: '4.5–5.5 hours',
    routeVia: 'Delhi–Dehradun Expressway via Baghpat, Shamli and Saharanpur, then Dehradun–Mussoorie road',
    intro: [
      'Mussoorie has become a much easier weekend trip since the Delhi–Dehradun Expressway opened fully in April 2026. The access-controlled road starts near Akshardham, crosses Baghpat, Shamli and Saharanpur, and enters Uttarakhand on a long elevated wildlife corridor through Rajaji forest before reaching Dehradun. From there it is a 35 km, roughly one-hour climb to Mussoorie.',
      'The quickest part of the trip is now the expressway; the slowest is getting through Dehradun and up to Kincraig and the Mall. Our chauffeurs time arrivals to avoid the Friday evening and Sunday afternoon jams on the Mussoorie road.',
      'Mussoorie suits couples and families who want a short, cool break. Add Landour for quiet walks, Dhanaulti for snow in winter, or Rishikesh and Haridwar for a longer loop.',
    ],
    stopsEnRoute: [
      {
        name: 'Expressway wayside amenities',
        description: 'Fuel, food and washrooms on the new expressway; there are fewer dhabas than on old highways, so plan stops.',
      },
      {
        name: 'Rajaji elevated wildlife corridor',
        description: 'A long elevated stretch through forest near Mohand, built so animals can pass underneath. No stopping on the corridor itself.',
      },
      {
        name: 'Daat Kali Temple',
        description: 'A temple at the Dehradun end of the hill section where many travellers stop for blessings before the city.',
      },
      {
        name: 'Robber’s Cave and Sahastradhara, Dehradun',
        description: 'Easy side trips in Dehradun if you have time before or after Mussoorie.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Mall Road and Camel’s Back Road',
        description: 'The main promenade with cafés and shops, and a quieter walking road with valley views.',
      },
      {
        name: 'Gun Hill',
        description: 'Reached by ropeway from the Mall; views of the Himalayan peaks on a clear morning.',
      },
      {
        name: 'Kempty Falls',
        description: 'A popular waterfall about 15 km away; busy on weekends and best visited early.',
      },
      {
        name: 'Landour and Char Dukan',
        description: 'Old cantonment area above Mussoorie with pine walks, Lal Tibba viewpoint and small cafés.',
      },
      {
        name: 'George Everest’s House',
        description: 'The restored home and lab of the Surveyor General, with wide views of the Doon valley and Aglar.',
      },
      {
        name: 'Company Garden',
        description: 'A landscaped garden with a small lake, good for families with children.',
      },
      {
        name: 'Dhanaulti',
        description: 'A quieter hill station 25 km away with eco parks and frequent winter snow.',
      },
    ],
    tripTypes: [
      { name: 'Weekend round trip', description: 'Leave Saturday at dawn, back Sunday night, with the car for local sightseeing.' },
      { name: 'Mussoorie + Dhanaulti', description: 'Three days including Dhanaulti and Surkanda Devi.' },
      {
        name: 'Mussoorie + Rishikesh + Haridwar',
        description: 'A 4–5 day loop through Dehradun, Rishikesh and Haridwar.',
      },
      { name: 'One-way cab to Mussoorie or Dehradun', description: 'For boarding school drops, long stays and workations.' },
    ],
    recommendedVehicles: ['innova-crysta', 'executive-sedan', 'tempo-traveller'],
    travelTips: [
      'The Delhi–Dehradun Expressway is tolled; tolls and Uttarakhand state tax for out-of-state taxis are included in our quote.',
      'Mussoorie’s Mall Road is restricted for vehicles at peak hours. Hotels on the Mall may need a short walk from the parking.',
      'On long weekends, police sometimes stop vehicles at Kolhukhet or Kincraig and run shuttles. Leave Delhi early to get ahead of it.',
      'Kempty Falls gets very crowded after 11 am; visit early or late.',
      'Expect snow on Dhanaulti and Landour roads in January–February; carry warm layers.',
      'The new expressway has a speed limit and cameras; our chauffeurs drive within it.',
    ],
    bestTimeToTravel:
      'March to June offers pleasant weather, and October to November gives the clearest Himalayan views. December to February is cold with occasional snow, especially at Dhanaulti. The monsoon (July–September) brings mist and landslide risk on hill roads.',
    hinglish: {
      heading: 'Delhi se Mussoorie taxi naye expressway se kitni jaldi pahunchti hai?',
      body:
        'Naya Delhi–Dehradun Expressway khulne ke baad Delhi se Mussoorie taxi lagbhag 4.5 se 5.5 ghante mein pahunch jaati hai. Doori 260 se 280 km hai, jismein aakhri 35 km Dehradun se pahadi chadhai hai. Weekend par Mussoorie road par bahut jam lagta hai, isliye subah jaldi nikalna achha hai. Couple ke liye sedan aur family ke liye Innova Crysta sahi rehti hai. WhatsApp par date, pickup aur kitne din rukna hai bataiye, hum Dhanaulti ya Landour ke saath poora plan aur quote bhej denge.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Mussoorie distance by road?',
        answer:
          'About 260–280 km depending on where you start in Delhi. The expressway to Dehradun is about 210 km, and the climb from Dehradun to Mussoorie adds about 35 km.',
      },
      {
        question: 'How long does a Delhi to Mussoorie taxi take now?',
        answer:
          'Roughly 4.5–5.5 hours using the Delhi–Dehradun Expressway, including the hill section and city traffic in Dehradun. Long weekends can add time near Mussoorie.',
      },
      {
        question: 'Is the Delhi–Dehradun Expressway open?',
        answer: 'Yes, the full corridor was opened in April 2026, running from near Akshardham via Baghpat and Saharanpur to Dehradun.',
      },
      {
        question: 'Can the taxi drive on Mussoorie Mall Road?',
        answer: 'Vehicle entry is restricted at busy times. Your chauffeur will use the nearest parking and you can walk to the Mall.',
      },
      {
        question: 'What decides the Delhi to Mussoorie taxi fare?',
        answer:
          'The vehicle, one-way or round trip, number of days, tolls, Uttarakhand state tax and any night driving. ' + QUOTE_LINE,
      },
      {
        question: 'Can I combine Mussoorie with Nainital?',
        answer:
          'You can, but they are in different parts of Uttarakhand and the cross-drive is long. We usually suggest Mussoorie with Rishikesh, and Nainital as a separate trip.',
      },
    ],
    relatedTours: ['mussoorie-weekend', 'haridwar-rishikesh-spiritual'],
    relatedRoutes: ['delhi-to-rishikesh', 'delhi-to-haridwar', 'delhi-to-nainital'],
    relatedBlogs: ['nainital-mussoorie-trip-from-delhi', 'rishikesh-travel-guide'],
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → NAINITAL
  {
    id: 'delhi-to-nainital',
    from: 'Delhi',
    to: 'Nainital',
    primaryKeyword: 'delhi to nainital taxi',
    secondaryKeywords: [
      'delhi to nainital cab',
      'delhi to nainital distance',
      'delhi se nainital taxi',
      'delhi to nainital by road',
      'delhi to kainchi dham taxi',
    ],
    seoTitle: 'Delhi to Nainital Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Nainital taxi: ≈ 310 km via NH-9, Moradabad, Rampur and Haldwani, about 7–8 hours. Add Bhimtal and Kainchi Dham. Enquire now on WhatsApp today.',
    h1: 'Delhi to Nainital Taxi Service – Lakes, Kainchi Dham & Kumaon',
    answerSummary:
      'Delhi to Nainital is about 310 km by road and takes 7–8 hours. The route follows NH-9 via Hapur, Garhmukteshwar, Moradabad and Rampur, then Rudrapur and Haldwani to Kathgodam, where the hill climb starts. Most guests book 3–4 day round trips covering Nainital, Bhimtal and Kainchi Dham.',
    distanceKm: '≈ 310 km',
    driveTime: '7–8 hours',
    routeVia: 'NH-9 via Hapur, Moradabad and Rampur, then Rudrapur, Haldwani and Kathgodam',
    intro: [
      'The road to Nainital is mostly flat until Kathgodam. NH-9 takes you across the Ganga at Garhmukteshwar and on to Moradabad and Rampur, after which the car turns north through Rudrapur and Haldwani. From Kathgodam the last 35 km climbs through Jeolikote to the lake at about 2,000 m.',
      'Nainital is the base for the whole Kumaon lake district. With a car you can see Bhimtal, Sattal and Naukuchiatal in one day, visit Kainchi Dham (Neem Karoli Baba’s ashram) on the Almora road, and go on to Mukteshwar or Ranikhet without depending on local taxis.',
      'Parking in Nainital is limited and the Mall Road has vehicle restrictions in peak season. Our chauffeurs know the parking rules and will plan drop points with your hotel.',
    ],
    stopsEnRoute: [
      {
        name: 'Garhmukteshwar (Brajghat)',
        description: 'Ganga ghats right off NH-9, about 1.5 hours from Delhi; a peaceful break.',
      },
      {
        name: 'Gajraula highway restaurants',
        description: 'A string of large dhabas and food courts used as the main breakfast stop on this route.',
      },
      {
        name: 'Moradabad',
        description: 'Known as the brass city; a short stop for brassware if you are interested.',
      },
      {
        name: 'Kathgodam',
        description: 'The railway terminus at the foot of the hills; the last easy stop before the climb.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Naini Lake and Naina Devi Temple',
        description: 'Boating on the lake and the Shakti Peeth temple at its northern end.',
      },
      {
        name: 'Mall Road',
        description: 'The lakeside promenade between Mallital and Tallital, with shops and cafés.',
      },
      {
        name: 'Snow View Point',
        description: 'Ropeway from the Mall to a viewpoint facing Nanda Devi and Trishul on clear days.',
      },
      {
        name: 'Tiffin Top and Land’s End',
        description: 'Short hikes or pony rides to viewpoints over the valley.',
      },
      {
        name: 'Bhimtal, Sattal and Naukuchiatal',
        description: 'Three quieter lakes within 25 km; Sattal is good for birdwatching.',
      },
      {
        name: 'Kainchi Dham',
        description: 'Neem Karoli Baba’s ashram about 17 km away on the Almora road, very busy around the June foundation day.',
      },
      {
        name: 'Mukteshwar',
        description: 'About 50 km away, with orchards, the cliffside Chauli ki Jali and a Shiva temple.',
      },
    ],
    tripTypes: [
      { name: 'Nainital round trip (3–4 days)', description: 'Nainital, the lakes and Kainchi Dham with the same car.' },
      { name: 'Kainchi Dham darshan trip', description: 'Focused trip to the ashram with a night in Nainital or Bhimtal.' },
      { name: 'Kumaon circuit', description: 'Add Mukteshwar, Ranikhet, Almora or Jim Corbett for a 5–7 day loop.' },
      { name: 'One-way cab to Nainital or Kathgodam', description: 'For long stays, school visits or onward trains.' },
    ],
    recommendedVehicles: ['innova-crysta', 'executive-sedan', 'tempo-traveller'],
    travelTips: [
      'Uttarakhand state tax for Delhi-registered taxis is included in our quote, along with NH-9 tolls.',
      'In peak season and on long weekends, the town may hold outside vehicles at outer parking areas and run shuttles. Confirm parking with your hotel.',
      'The Mall Road has time-based vehicle restrictions; walking is often faster.',
      'Leave Delhi by 5:30 am to beat traffic near Hapur and reach before afternoon hill traffic.',
      'Kainchi Dham is extremely crowded around 15 June; plan a weekday visit at other times.',
      'Carry warm clothes from October to March; nights at the lake are cold.',
    ],
    bestTimeToTravel:
      'March to June is the main season with pleasant days. October and November are clear and quieter. December to February is cold with occasional snow on higher points. July–August is the monsoon, when hill roads can be slippery.',
    hinglish: {
      heading: 'Delhi se Nainital taxi ka raasta aur samay',
      body:
        'Delhi se Nainital taxi NH-9 se Moradabad aur Rampur hote hue Haldwani aur Kathgodam pahunchti hai, phir 35 km ki pahadi chadhai. Kul doori lagbhag 310 km hai aur 7 se 8 ghante lagte hain. Bahut log Nainital ke saath Bhimtal, Sattal aur Kainchi Dham bhi dekhte hain, isliye 3 se 4 din ka plan achha rehta hai. Peak season mein parking kam hoti hai, toh hotel se parking pehle confirm kar lein. WhatsApp par date, pickup aur logon ki ginti bhejiye, hum quote turant bhejenge.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Nainital distance by road?',
        answer: 'About 310 km from central Delhi via NH-9, Moradabad, Rampur, Haldwani and Kathgodam.',
      },
      {
        question: 'How long does a Delhi to Nainital taxi take?',
        answer: 'Usually 7–8 hours with two short breaks. The final climb from Kathgodam takes around an hour.',
      },
      {
        question: 'Can I visit Kainchi Dham on the same trip?',
        answer: 'Yes. Kainchi Dham is about 17 km from Nainital; it fits easily into a half day with your car.',
      },
      {
        question: 'Is parking a problem in Nainital?',
        answer:
          'It can be in peak season. Choose a hotel with parking where possible; otherwise the chauffeur uses authorised parking and you take a short walk or shuttle.',
      },
      {
        question: 'What affects the Delhi to Nainital taxi fare?',
        answer:
          'The vehicle, number of days, sightseeing around the lakes, tolls, Uttarakhand state tax and night driving. ' + QUOTE_LINE,
      },
      {
        question: 'Can I add Jim Corbett to a Nainital trip?',
        answer: 'Yes. Corbett (Ramnagar) is about 2 hours from Nainital; many families add a night there on the way back to Delhi.',
      },
    ],
    relatedTours: ['nainital-hill-escape'],
    relatedRoutes: ['delhi-to-mussoorie', 'delhi-to-haridwar'],
    relatedBlogs: ['nainital-mussoorie-trip-from-delhi'],
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → AMRITSAR
  {
    id: 'delhi-to-amritsar',
    from: 'Delhi',
    to: 'Amritsar',
    primaryKeyword: 'delhi to amritsar taxi',
    secondaryKeywords: [
      'delhi to amritsar cab',
      'delhi to amritsar distance',
      'delhi se amritsar taxi',
      'delhi to amritsar by road',
      'delhi to golden temple taxi',
    ],
    seoTitle: 'Delhi to Amritsar Taxi & Cab Service | Rangrez Holidays',
    metaDescription:
      'Delhi to Amritsar taxi: ≈ 450 km on NH-44 via Karnal, Ambala, Ludhiana and Jalandhar, 7.5–9 hours. Golden Temple and Wagah Border trips. Enquire now.',
    h1: 'Delhi to Amritsar Taxi for the Golden Temple & Wagah Border',
    answerSummary:
      'Delhi to Amritsar is about 450 km by road on NH-44 (GT Road) via Panipat, Karnal, Ambala, Ludhiana and Jalandhar, and takes 7.5–9 hours. Most travellers book a 2–3 day round trip to see the Golden Temple, Jallianwala Bagh and the Attari–Wagah Border Beating Retreat ceremony.',
    distanceKm: '≈ 450 km',
    driveTime: '7.5–9 hours',
    routeVia: 'NH-44 (GT Road) via Panipat, Karnal, Ambala, Ludhiana and Jalandhar',
    intro: [
      'The drive to Amritsar follows the historic Grand Trunk Road, now NH-44, across Haryana and Punjab. It is a straight, mostly six-lane highway with large dhabas all along, so the day is long but easy. Leave Delhi early and you can reach Amritsar by mid-afternoon, in time to rest before an evening visit to the Golden Temple.',
      'The Golden Temple is most beautiful at night and in the early morning palki ceremony. The Wagah Border ceremony happens in the late afternoon, about 30 km from the city, and needs an early arrival for seats. With your own car and chauffeur, it is easy to fit both into one full day.',
      'Families from Delhi often combine Amritsar with Chandigarh on the way, or continue to Dharamshala and Dalhousie for a longer trip.',
    ],
    stopsEnRoute: [
      { name: 'Murthal', description: 'Parathas and chai about an hour out of Delhi.' },
      {
        name: 'Karnal and Kurukshetra',
        description: 'Highway restaurants near Karnal, and Brahma Sarovar a short detour from Pipli.',
      },
      {
        name: 'Ambala and Rajpura',
        description: 'The Haryana–Punjab border area; Rajpura is where the Chandigarh road splits off.',
      },
      {
        name: 'Ludhiana',
        description: 'Punjab’s largest city, with plenty of food options if you want a proper lunch.',
      },
      {
        name: 'Jalandhar and Beas',
        description: 'Large highway restaurants at Jalandhar, and the Radha Soami Satsang Beas campus near the Beas river.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Golden Temple (Harmandir Sahib)',
        description: 'Visit at night and again at dawn, and eat at the langar, which serves free meals to thousands every day.',
      },
      {
        name: 'Jallianwala Bagh',
        description: 'The memorial garden of the 1919 massacre, a short walk from the Golden Temple.',
      },
      {
        name: 'Attari–Wagah Border ceremony',
        description: 'The Beating Retreat ceremony at the India–Pakistan border, held every evening; arrive 1.5–2 hours early.',
      },
      {
        name: 'Partition Museum',
        description: 'In the Town Hall, with personal stories and archives from 1947.',
      },
      {
        name: 'Gobindgarh Fort',
        description: 'A restored 18th-century fort with evening light and sound shows.',
      },
      {
        name: 'Durgiana Temple',
        description: 'A Hindu temple built in the style of the Golden Temple, set in a sacred tank.',
      },
      {
        name: 'Heritage Street food',
        description: 'Amritsari kulcha, lassi and the famous dhabas in the old city around the temple.',
      },
    ],
    tripTypes: [
      { name: 'Amritsar round trip (2–3 days)', description: 'Golden Temple, Wagah Border and the old city with the same car.' },
      { name: 'One-way Delhi to Amritsar taxi', description: 'Drop at your hotel, Amritsar station or airport.' },
      { name: 'Chandigarh + Amritsar', description: 'Break the journey in Chandigarh, then continue to Amritsar.' },
      {
        name: 'Amritsar + Dharamshala / Dalhousie',
        description: 'Continue into the Himachal hills for a 5–7 day trip.',
      },
    ],
    recommendedVehicles: ['executive-sedan', 'innova-crysta', 'tempo-traveller', 'luxury-mercedes'],
    travelTips: [
      'Punjab state tax for Delhi-registered taxis and all NH-44 tolls are included in our quote.',
      'Cover your head and remove shoes at the Golden Temple; scarves are available at the entrance.',
      'Reach Attari–Wagah by 3:30–4 pm in winter and earlier in summer; carry ID and keep bags minimal.',
      'Vehicles are not allowed in the lanes around the Golden Temple. The chauffeur drops you near the plaza or a parking point.',
      'Fog on NH-44 in December–January can slow the drive; we avoid night driving in heavy fog.',
      'Start by 5 am to reach Amritsar with enough daylight to rest before an evening temple visit.',
    ],
    bestTimeToTravel:
      'October to March is ideal, with cool days for walking the old city and comfortable Wagah ceremonies. Gurpurab and Diwali (Bandi Chhor Divas) see beautiful illuminations and big crowds. April to June is very hot; plan outdoor visits for the early morning and evening.',
    hinglish: {
      heading: 'Delhi se Amritsar taxi: Golden Temple aur Wagah Border ek trip mein',
      body:
        'Delhi se Amritsar taxi NH-44 ke raaste Karnal, Ambala, Ludhiana aur Jalandhar se hoti hui jaati hai. Doori lagbhag 450 km hai aur 7.5 se 9 ghante lagte hain. Subah 5 baje niklenge toh dopahar tak pahunch kar raat ko Golden Temple ke darshan aaram se kar sakte hain. Agle din shaam ko Wagah Border ki ceremony dekhein. Family ke liye Innova ya sedan, aur bade group ke liye Tempo Traveller. WhatsApp par date aur logon ki ginti bhejiye, Punjab tax aur toll ke saath poora quote milega.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Amritsar distance by road?',
        answer: 'About 450 km from central Delhi on NH-44 via Panipat, Karnal, Ambala, Ludhiana and Jalandhar.',
      },
      {
        question: 'How long does a Delhi to Amritsar taxi take?',
        answer: 'Usually 7.5–9 hours with breakfast and lunch stops. An early start avoids the Delhi exit traffic.',
      },
      {
        question: 'Can I see the Golden Temple and Wagah Border in one day?',
        answer: 'Yes. Visit the temple in the morning, have lunch, and leave for Attari–Wagah by about 2:30 pm. Your chauffeur waits at the border parking.',
      },
      {
        question: 'Is a one-way Delhi to Amritsar taxi available?',
        answer: 'Yes, we do one-way drops to Amritsar hotels, the railway station and Sri Guru Ram Dass Jee International Airport.',
      },
      {
        question: 'What affects the Delhi to Amritsar taxi fare?',
        answer:
          'The vehicle, one-way or round trip, number of days, tolls, Punjab state tax and any night driving. ' + QUOTE_LINE,
      },
      {
        question: 'Can I stop in Chandigarh on the way?',
        answer: 'Yes. Chandigarh is a short detour from Rajpura; many families stay a night there to split the drive.',
      },
    ],
    relatedTours: ['golden-triangle-classic'],
    relatedRoutes: ['delhi-to-chandigarh', 'delhi-to-shimla', 'delhi-to-jaipur'],
    relatedBlogs: ['delhi-me-ghumne-ki-jagah'],
    heroImage: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → VRINDAVAN
  {
    id: 'delhi-to-vrindavan',
    from: 'Delhi',
    to: 'Vrindavan',
    primaryKeyword: 'delhi to vrindavan taxi',
    secondaryKeywords: [
      'delhi to mathura vrindavan taxi',
      'delhi to vrindavan cab',
      'delhi to vrindavan distance',
      'delhi se vrindavan taxi',
      'delhi to mathura taxi',
      'mathura vrindavan same day trip',
    ],
    seoTitle: 'Delhi to Vrindavan Taxi & Mathura Cab | Rangrez Holidays',
    metaDescription:
      'Delhi to Vrindavan taxi with Mathura darshan: ≈ 165 km on the Yamuna Expressway, about 3–3.5 hours. Same-day Banke Bihari and Prem Mandir trips. Enquire now.',
    h1: 'Delhi to Vrindavan & Mathura Taxi Service',
    answerSummary:
      'Delhi to Vrindavan is about 165 km by road and takes 3–3.5 hours via the Yamuna Expressway, exiting at the Mathura–Vrindavan interchange. Most families book a same-day trip covering Banke Bihari, ISKCON, Prem Mandir and Krishna Janmabhoomi in Mathura, or stay overnight to add Govardhan and Barsana.',
    distanceKm: '≈ 165 km',
    driveTime: '3–3.5 hours',
    routeVia: 'Yamuna Expressway via Noida and Greater Noida, exit at Mathura–Vrindavan',
    intro: [
      'Vrindavan and Mathura are the closest major pilgrimage towns to Delhi. You take the Yamuna Expressway from Noida, leave it near the Mathura–Vrindavan interchange, and reach Vrindavan’s temple area in about three hours. Mathura city is only 12 km further.',
      'A day trip needs careful timing because the main temples close in the afternoon. Banke Bihari opens in the morning and again in the evening, while Prem Mandir is best after dark when it is lit up. Our chauffeurs plan the order so you are not waiting outside closed gates.',
      'For Holi, Janmashtami and Radhashtami, the towns are extremely crowded and vehicles are restricted. We plan parking points and walking routes in advance for festival trips.',
    ],
    stopsEnRoute: [
      {
        name: 'Yamuna Expressway food plazas',
        description: 'Clean fuel and food stops along the expressway; ideal for tea on the way out of Delhi.',
      },
      {
        name: 'Jewar area',
        description: 'Near the new Noida International Airport; a reference point about an hour from Delhi.',
      },
      {
        name: 'Krishna Janmabhoomi, Mathura',
        description: 'If you start with Mathura, the birthplace temple is a short drive from the expressway exit.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Banke Bihari Temple',
        description: 'The most visited temple in Vrindavan. Expect large crowds and plan for the morning or evening darshan window.',
      },
      {
        name: 'ISKCON Krishna Balaram Mandir',
        description: 'A large, calm temple complex with kirtans and a vegetarian restaurant.',
      },
      {
        name: 'Prem Mandir',
        description: 'White marble temple with Krishna-leela tableaux and a coloured light show after sunset.',
      },
      {
        name: 'Nidhivan and Seva Kunj',
        description: 'Sacred groves linked to the Raas Leela legends, closed to visitors after evening.',
      },
      {
        name: 'Radha Raman Temple',
        description: 'One of Vrindavan’s oldest temples, known for its peaceful aarti.',
      },
      {
        name: 'Shri Krishna Janmabhoomi, Mathura',
        description: 'The birthplace complex; phones and bags must be deposited before entry.',
      },
      {
        name: 'Vishram Ghat aarti, Mathura',
        description: 'Evening Yamuna aarti at the main ghat in Mathura.',
      },
      {
        name: 'Govardhan and Barsana',
        description: 'Govardhan Parikrama about 22 km from Mathura, and Barsana’s Radha Rani temple, famous for Lathmar Holi.',
      },
    ],
    tripTypes: [
      {
        name: 'Same-day Mathura–Vrindavan trip',
        description: 'Morning start from Delhi NCR, Vrindavan and Mathura temples, Prem Mandir lights, back by late night.',
      },
      { name: 'One-way drop to Vrindavan', description: 'For ashram stays, long darshan visits or relatives settling in Vrindavan.' },
      {
        name: 'Two-day Braj darshan',
        description: 'Add Govardhan Parikrama, Barsana and Nandgaon to Mathura and Vrindavan.',
      },
      {
        name: 'Vrindavan + Agra',
        description: 'Combine with the Taj Mahal and Agra Fort over two days.',
      },
      { name: 'Festival trips', description: 'Holi, Janmashtami and Radhashtami trips with planned parking and timings.' },
    ],
    recommendedVehicles: ['executive-sedan', 'innova-crysta', 'tempo-traveller', 'force-urbania'],
    travelTips: [
      'Banke Bihari and many Vrindavan temples close for a few hours in the afternoon. Plan Mathura or lunch for that gap.',
      'Monkeys in Vrindavan snatch glasses, phones and bags. Keep spectacles in a pocket and hold phones firmly.',
      'Mobile phones, cameras and bags are not allowed inside Krishna Janmabhoomi; leave them in the car.',
      'Yamuna Expressway tolls and UP state tax for Delhi taxis are included in our quote.',
      'Lanes around Banke Bihari are narrow and closed to cars; walk or take an e-rickshaw from the parking.',
      'Winter fog on the expressway can delay early-morning starts from mid-December to January.',
    ],
    bestTimeToTravel:
      'October to March is the most comfortable time. Holi (February–March) and Janmashtami (August–September) are spectacular but very crowded. Summer afternoons are hot, so visit temples in the morning and evening.',
    hinglish: {
      heading: 'Delhi se Vrindavan taxi: ek din mein Mathura–Vrindavan darshan',
      body:
        'Delhi se Vrindavan taxi Yamuna Expressway se lagbhag 165 km aur 3 se 3.5 ghante ka safar hai. Ek hi din mein Banke Bihari, ISKCON, Prem Mandir aur Mathura ki Krishna Janmabhoomi aaram se ho jaati hai, agar subah jaldi niklein. Dopahar mein Banke Bihari band rehta hai, toh us samay Mathura ya lunch plan karein. Bandaron se apna chashma aur phone sambhal kar rakhein. WhatsApp par date, pickup aur logon ki ginti bhejiye, hum sahi gaadi aur quote bhej denge.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Vrindavan distance by road?',
        answer: 'About 165 km from central Delhi via the Yamuna Expressway. Mathura city is about 12 km beyond Vrindavan.',
      },
      {
        question: 'How long does a Delhi to Vrindavan taxi take?',
        answer: 'Around 3–3.5 hours one way. Festival days and weekend evenings near the temples can add time.',
      },
      {
        question: 'Can I do Mathura and Vrindavan in one day from Delhi?',
        answer:
          'Yes. Start by 6–7 am, cover Vrindavan temples in the morning, Mathura in the afternoon, and Prem Mandir lights after sunset, returning to Delhi by late night.',
      },
      {
        question: 'What are Banke Bihari Temple timings?',
        answer:
          'The temple opens in the morning and again in the evening, with an afternoon break; timings change between summer and winter. Your chauffeur will plan around the current schedule.',
      },
      {
        question: 'What affects the Delhi to Vrindavan taxi fare?',
        answer:
          'The vehicle, same-day or overnight, number of places covered, tolls, UP state tax and late-night return driving. ' + QUOTE_LINE,
      },
      {
        question: 'Can I combine Vrindavan with Agra?',
        answer: 'Yes. Agra is about an hour further on the expressway; a two-day Vrindavan–Agra trip is very popular.',
      },
    ],
    relatedTours: ['same-day-mathura-vrindavan', 'same-day-agra-taj-mahal', 'golden-triangle-classic'],
    relatedRoutes: ['delhi-to-agra', 'delhi-to-jaipur'],
    relatedBlogs: ['mathura-vrindavan-me-ghumne-ki-jagah', 'same-day-agra-taj-mahal-tour-from-delhi'],
    heroImage: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop',
  },

  // ─────────────────────────────────────────────── DELHI → KEDARNATH
  {
    id: 'delhi-to-kedarnath',
    from: 'Delhi',
    to: 'Kedarnath',
    primaryKeyword: 'delhi to kedarnath distance',
    secondaryKeywords: [
      'delhi to kedarnath taxi',
      'delhi to kedarnath by road',
      'delhi to sonprayag taxi',
      'delhi to kedarnath tempo traveller',
      'delhi se kedarnath kaise jaye',
      'kedarnath yatra by car from delhi',
    ],
    seoTitle: 'Delhi to Kedarnath Distance & Taxi | Rangrez Holidays',
    metaDescription:
      'Delhi to Kedarnath: ≈ 460 km by road to Sonprayag/Gaurikund (11–13 hours), then a 16 km trek or helicopter. SUV and Tempo Traveller yatra taxis. Enquire now.',
    h1: 'Delhi to Kedarnath Distance, Route & Yatra Taxi',
    answerSummary:
      'Delhi to Kedarnath is about 460 km by road to Sonprayag and Gaurikund, the last motorable points, which takes 11–13 hours of driving via Haridwar, Rishikesh, Devprayag, Rudraprayag and Guptkashi. From Gaurikund it is a 16 km trek, or a helicopter from Phata, Sersi or Guptkashi. Most pilgrims take 4–5 days.',
    distanceKm: '≈ 460 km by road (to Sonprayag/Gaurikund) + 16 km trek',
    driveTime: '11–13 hours of driving (usually split over 2 days)',
    routeVia: 'Haridwar, Rishikesh, Devprayag, Srinagar, Rudraprayag and Guptkashi (NH-7 and NH-107)',
    intro: [
      'There is no road all the way to Kedarnath. Cars go as far as Sonprayag, where yatra vehicles are parked; a local shuttle runs the last 5 km to Gaurikund, and from there pilgrims walk the 16 km trail, ride a pony or palki, or fly by helicopter from Phata, Sersi or Guptkashi. So the useful number for planning is the road distance to Sonprayag: about 455–460 km from Delhi.',
      'We never plan this as a single drive. A typical schedule is Delhi to Rishikesh or Srinagar (Garhwal) on day one, Guptkashi or Sitapur on day two, the trek on day three, and the return over the next two days. Night driving on Uttarakhand hill roads is restricted, and the Alaknanda and Mandakini valleys are best seen in daylight anyway.',
      'For families we send an Innova Crysta with a chauffeur experienced on the Char Dham roads. For groups, the 12 or 17 seater Tempo Traveller is the most practical choice, with space for luggage and rain gear.',
    ],
    stopsEnRoute: [
      {
        name: 'Haridwar and Rishikesh',
        description: 'The gateway towns. Many pilgrims attend Ganga Aarti before starting the hill journey.',
      },
      {
        name: 'Devprayag',
        description: 'The confluence of the Bhagirathi and Alaknanda, where the river becomes the Ganga. A viewpoint is right on the highway.',
      },
      {
        name: 'Dhari Devi Temple, near Srinagar',
        description: 'A revered temple on the Alaknanda, considered the guardian of the Char Dham.',
      },
      {
        name: 'Rudraprayag',
        description: 'Confluence of the Alaknanda and Mandakini, where the Kedarnath road branches off from the Badrinath road.',
      },
      {
        name: 'Guptkashi',
        description: 'Main overnight base with the Vishwanath temple, close to the helipads at Phata and Sersi.',
      },
    ],
    sightseeingAtDestination: [
      {
        name: 'Kedarnath Temple',
        description: 'One of the 12 Jyotirlingas, at about 3,583 m, surrounded by snow peaks. Morning and evening aarti are special.',
      },
      {
        name: 'Bhairavnath Temple',
        description: 'A short climb above Kedarnath with views over the temple and the valley.',
      },
      {
        name: 'Adi Shankaracharya Samadhi',
        description: 'The rebuilt memorial and statue behind the temple.',
      },
      {
        name: 'Bhim Shila',
        description: 'The large boulder behind the temple credited with protecting it during the 2013 floods.',
      },
      {
        name: 'Gandhi Sarovar (Chorabari Tal)',
        description: 'A glacial lake about 3 km above Kedarnath, for those with extra time and energy.',
      },
      {
        name: 'Triyuginarayan Temple',
        description: 'Near Sonprayag, believed to be where Shiva and Parvati were married; a popular stop on the way back.',
      },
      {
        name: 'Omkareshwar Temple, Ukhimath',
        description: 'The winter seat of Lord Kedarnath, where worship continues while the main temple is closed.',
      },
    ],
    tripTypes: [
      {
        name: 'Kedarnath yatra by taxi (4–5 days)',
        description: 'Delhi pickup, overnight halts at Rishikesh/Srinagar and Guptkashi, trek day, and return.',
      },
      {
        name: 'Do Dham (Kedarnath + Badrinath)',
        description: 'Add Badrinath via Chopta or Rudraprayag; usually 7–8 days from Delhi.',
      },
      {
        name: 'Char Dham yatra',
        description: 'Yamunotri, Gangotri, Kedarnath and Badrinath in 10–12 days with one vehicle throughout.',
      },
      {
        name: 'Helicopter-linked trip',
        description: 'We drop you at the Phata, Sersi or Guptkashi helipad on time and wait for your return.',
      },
      {
        name: 'Group yatra by Tempo Traveller',
        description: '12, 17 or 26 seater vehicles for families, satsang groups and societies.',
      },
    ],
    recommendedVehicles: ['innova-crysta', 'tempo-traveller', 'force-urbania'],
    travelTips: [
      'Registration with the Uttarakhand Tourism Char Dham portal is mandatory for every pilgrim. Carry the printed or digital registration and photo ID.',
      'The Kedarnath temple is closed in winter, usually from Bhai Dooj (October/November) until late April or May. The 2027 opening date is announced on Mahashivratri.',
      'Helicopter tickets are sold only through the official IRCTC Heli Yatra portal. Avoid agents selling helicopter tickets on social media.',
      'Night driving on hill roads is restricted; your chauffeur will plan halts so the hill sections are done in daylight.',
      'Uttarakhand state tax for out-of-state vehicles is included in our quote. Parking at Sonprayag is managed by local authorities.',
      'Carry rain gear, warm layers and comfortable trekking shoes even in summer; weather at 3,500 m changes quickly.',
      'Avoid the peak monsoon (mid-July to August) when landslides frequently block the Rudraprayag–Sonprayag road.',
    ],
    bestTimeToTravel:
      'May–June and September–October are the best windows for Kedarnath. The opening weeks in May are very crowded. July–August brings heavy rain and landslide risk. The temple is closed from around Bhai Dooj (October/November) until the following summer, so winter trips can only reach Ukhimath.',
    hinglish: {
      heading: 'Delhi se Kedarnath kaise jaye? Doori aur taxi plan',
      body:
        'Delhi se Kedarnath ki doori sadak se lagbhag 460 km hai, Sonprayag ya Gaurikund tak. Uske aage gaadi nahi jaati, 16 km paidal trek, ghoda, palki ya Phata aur Guptkashi se helicopter lena padta hai. Hum ise ek din mein nahi chalate, raat ko Rishikesh ya Srinagar aur phir Guptkashi rukte hain. Family ke liye Innova Crysta aur group ke liye Tempo Traveller sabse sahi hai. Yatra registration zaroori hai. WhatsApp par date aur logon ki ginti bhejiye, hum poora yatra plan aur quote bhej denge.',
    },
    faqs: [
      {
        question: 'What is the Delhi to Kedarnath distance?',
        answer:
          'About 460 km by road from Delhi to Sonprayag/Gaurikund, plus a 16 km trek from Gaurikund to the temple. There is no motorable road to Kedarnath itself.',
      },
      {
        question: 'How many days do I need for Kedarnath from Delhi by taxi?',
        answer:
          'Plan 4–5 days: two days to reach Guptkashi or Sitapur, one day for the trek and darshan (or two if you stay up at Kedarnath), and the return drive.',
      },
      {
        question: 'Can the taxi go to Gaurikund?',
        answer:
          'Outside vehicles usually stop at Sonprayag parking. A local shuttle takes you the last 5 km to Gaurikund, where the trek begins.',
      },
      {
        question: 'Which vehicle is best for a Kedarnath yatra from Delhi?',
        answer:
          'Innova Crysta for up to 6–7 people. For bigger families and groups, a 12 or 17 seater Tempo Traveller is more comfortable and keeps everyone together.',
      },
      {
        question: 'What decides the cost of a Delhi to Kedarnath taxi?',
        answer:
          'The vehicle, total days including waiting during the trek, tolls, Uttarakhand state tax, night halts and whether you add Badrinath or other dhams. ' +
          QUOTE_LINE,
      },
      {
        question: 'When does Kedarnath open in 2027?',
        answer:
          'The opening date is announced on Mahashivratri, and the temple usually opens in late April or May. Registration opens before that; we will help you plan once dates are out.',
      },
    ],
    relatedTours: ['kedarnath-badrinath-do-dham', 'char-dham-yatra-sacred', 'haridwar-rishikesh-spiritual'],
    relatedRoutes: ['delhi-to-haridwar', 'delhi-to-rishikesh'],
    relatedBlogs: ['best-time-to-visit-kedarnath', 'char-dham-yatra-registration-2027', 'do-dham-yatra-kedarnath-badrinath'],
    heroImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1600&auto=format&fit=crop',
  },
];

export const getTaxiRoute = (id: string) => TAXI_ROUTES.find((r) => r.id === id);

// ─────────────────────────────────────────────── TEMPO TRAVELLER SERVICE PAGE
export const TEMPO_TRAVELLER_PAGE: ServiceLanding = {
  id: 'tempo-traveller-on-rent-delhi',
  primaryKeyword: 'tempo traveller on rent in delhi',
  secondaryKeywords: [
    'tempo traveller hire delhi',
    '12 seater tempo traveller delhi',
    '17 seater tempo traveller',
    '26 seater tempo traveller',
    'tempo traveller for char dham yatra',
    'tempo traveller for wedding delhi',
    'delhi me tempo traveller kiraye par',
  ],
  seoTitle: 'Tempo Traveller on Rent in Delhi | Rangrez Holidays',
  metaDescription:
    'Tempo Traveller on rent in Delhi: 12, 17 and 26 seaters with experienced drivers for Char Dham, weddings, hill trips and family tours. Enquire now on WhatsApp.',
  h1: 'Tempo Traveller on Rent in Delhi – 12, 17 & 26 Seater',
  answerSummary:
    'Rangrez Holidays rents Tempo Travellers in Delhi in 12, 17 and 26 seater options with experienced drivers, all-India tourist permits and pushback seats. They are used for Char Dham and Do Dham yatras, weddings, family trips to Agra, Jaipur, Shimla and Manali, and corporate offsites across North India.',
  intro: [
    'A Tempo Traveller keeps a big group together in one vehicle, with one driver, one plan and one set of luggage. For families of 8 or more, wedding guests, pilgrimage groups and office teams, it is usually more comfortable and easier to coordinate than two or three separate cars.',
    'We offer 12, 17 and 26 seater Tempo Travellers from Delhi NCR, with pickup anywhere in Delhi, Noida, Gurugram, Ghaziabad, Faridabad or at Delhi Airport. Our drivers regularly cover hill routes to Uttarakhand and Himachal as well as the plains routes to Agra, Jaipur and Amritsar.',
    'Tell us your group size, dates and route, and we will suggest the right seating layout and send a clear quote with tolls and state taxes accounted for.',
  ],
  sections: [
    {
      heading: 'Which Tempo Traveller size do you need?',
      body:
        'Choose a size with a few spare seats so everyone has room for hand luggage and long journeys are comfortable.',
      bullets: [
        '12 seater (9+1 or 12+1 layouts): families of 8–11, short hill trips, airport groups.',
        '17 seater: extended families, Char Dham groups, college trips of 13–16 people.',
        '26 seater: wedding baraats, satsang and society groups, corporate offsites.',
        'For 4–7 people, an Innova Crysta is usually the better choice; for premium groups of 10–13, the Force Urbania.',
      ],
    },
    {
      heading: 'Tempo Traveller for Char Dham and Do Dham yatra',
      body:
        'Our most common long trip. Drivers know the Rishikesh–Rudraprayag–Guptkashi and Badrinath roads, the halt points and the parking at Sonprayag, Barkot and Uttarkashi. We plan daytime driving on hill sections and keep spare days for landslides.',
      bullets: [
        'Kedarnath + Badrinath (Do Dham): about 7–8 days from Delhi',
        'Full Char Dham: about 10–12 days from Delhi or Haridwar',
        'Help with mandatory yatra registration and halt planning',
      ],
    },
    {
      heading: 'Tempo Traveller for weddings in Delhi NCR',
      body:
        'For baraat movements, guest transfers between hotels and venues, and airport pickups for out-of-town relatives. We can coordinate multiple vehicles on a fixed schedule with a single point of contact on the wedding day.',
    },
    {
      heading: 'Popular routes from Delhi',
      body: 'Group trips we run most often by Tempo Traveller:',
      bullets: [
        'Delhi–Agra same-day and Golden Triangle (Agra–Jaipur)',
        'Delhi–Haridwar–Rishikesh weekend',
        'Delhi–Shimla–Manali hill loop',
        'Delhi–Mathura–Vrindavan darshan',
        'Delhi–Amritsar Golden Temple and Wagah Border',
        'Delhi–Kedarnath and Char Dham yatra',
      ],
    },
    {
      heading: 'What is included with every booking',
      body:
        'Every vehicle comes with an experienced, background-checked driver, an all-India tourist permit, AC, pushback seats, a music system, charging points and a roof carrier for luggage.',
      bullets: [
        'Driver allowance and night halt planned into the quote',
        'Tolls, parking and state entry taxes explained upfront',
        'A single coordinator on WhatsApp throughout the trip',
      ],
    },
    {
      heading: 'What affects the Tempo Traveller rental cost',
      body:
        'We do not publish fixed rates because the cost changes with the trip. The main factors are the seating size, the number of days, total distance, whether the route crosses state borders (each state charges its own tourist vehicle tax), tolls, hill driving and any late-night driving. ' +
        QUOTE_LINE,
    },
  ],
  tripTypes: [
    { name: 'Local Delhi NCR use', description: 'Full-day city tours, wedding transfers and corporate movements within Delhi NCR.' },
    { name: 'Outstation round trip', description: 'Multi-day trips to the hills, Rajasthan or pilgrimage sites with the same driver.' },
    { name: 'Airport group transfers', description: 'Pickups and drops at IGI Terminal 1, 2 and 3 for groups with heavy luggage.' },
    { name: 'Pilgrimage yatras', description: 'Char Dham, Do Dham, Vaishno Devi, Mathura–Vrindavan and Haridwar groups.' },
    { name: 'Corporate offsites', description: 'Team trips to resorts in Rishikesh, Jim Corbett, Neemrana or Shimla.' },
  ],
  recommendedVehicles: ['tempo-traveller', 'force-urbania', 'innova-crysta'],
  travelTips: [
    'Book 2–3 weeks ahead for weekends, long holidays, wedding season (November–February) and Char Dham season (May–June).',
    'Share the exact number of passengers including children, plus the number of large suitcases, so we can pick the right layout.',
    'Hill states such as Uttarakhand and Himachal charge entry tax per vehicle at the border; we include it in the quote.',
    'Large vehicles have restricted entry in some hill towns (for example parts of Mussoorie and Nainital); we plan parking and shuttles in advance.',
    'For Char Dham trips, keep one buffer day for landslides or weather.',
    'Collect a WhatsApp group with your driver’s contact before departure for easy coordination.',
  ],
  hinglish: {
    heading: 'Delhi me tempo traveller kiraye par kaise lein?',
    body:
      'Delhi me tempo traveller kiraye par lena bahut simple hai. WhatsApp par hume batayein kitne log hain, kab jaana hai, kahan jaana hai aur kitne din ka trip hai. 8 se 11 logon ke liye 12 seater, 12 se 16 logon ke liye 17 seater, aur shaadi ya bade group ke liye 26 seater sahi rehta hai. Char Dham yatra, Shimla–Manali, Haridwar–Rishikesh ya Agra–Jaipur, sab routes par hamare experienced driver jaate hain. Toll, state tax aur driver ka kharcha quote mein saaf-saaf likha hota hai. Date bhejiye, quote kuch hi minute mein mil jayega.',
  },
  faqs: [
    {
      question: 'Which Tempo Traveller sizes are available on rent in Delhi?',
      answer: 'We offer 12, 17 and 26 seater Tempo Travellers. For premium groups of 10–13, a Force Urbania is also available.',
    },
    {
      question: 'Is a Tempo Traveller good for the Char Dham yatra?',
      answer:
        'Yes. It is the most popular vehicle for Char Dham and Do Dham groups. Our drivers know the hill roads and halts, and we plan daytime driving on mountain sections.',
    },
    {
      question: 'Can I hire a Tempo Traveller for a wedding in Delhi?',
      answer: 'Yes. We provide Tempo Travellers for baraat movements, guest transfers and airport pickups, including multiple vehicles on a fixed schedule.',
    },
    {
      question: 'How is the Tempo Traveller rent calculated?',
      answer:
        'It depends on the seating size, number of days, total distance, tolls, state entry taxes, driver night halts and any late-night driving. ' + QUOTE_LINE,
    },
    {
      question: 'Do your Tempo Travellers have an all-India permit?',
      answer: 'Yes, our vehicles carry all-India tourist permits. Some states still collect their own tourist vehicle tax at the border, which we include in the quote.',
    },
    {
      question: 'How early should I book a Tempo Traveller?',
      answer:
        'For weekends and holidays, 2–3 weeks ahead. For wedding season and Char Dham season (May–June), book a month or more in advance.',
    },
  ],
  relatedTours: ['char-dham-yatra-sacred', 'kedarnath-badrinath-do-dham', 'himachal-shimla-manali-delight', 'golden-triangle-classic'],
  relatedRoutes: ['delhi-to-kedarnath', 'delhi-to-manali', 'delhi-to-haridwar', 'delhi-to-agra', 'delhi-to-shimla'],
  relatedBlogs: ['char-dham-yatra-registration-2027', 'do-dham-yatra-kedarnath-badrinath', 'manali-me-ghumne-ki-jagah'],
  heroImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1200&auto=format&fit=crop',
};

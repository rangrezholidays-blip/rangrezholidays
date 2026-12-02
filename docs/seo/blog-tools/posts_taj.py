from blogkit import *

DATE = "2026-12-02"
PKG = "Same Day Taj Mahal & Agra Heritage Tour"
TOURS = [("/tour/same-day-agra-taj-mahal", "Same Day Taj Mahal & Agra Tour from Delhi"),
         ("/taxi/delhi-to-agra", "Delhi to Agra taxi"),
         ("/tour/golden-triangle-classic", "Golden Triangle Tour (Delhi, Agra, Jaipur)"),
         ("/destination/agra", "Agra destination guide")]
CLUSTER_NAV = ("<p><strong>Same-day Taj Mahal guides:</strong> "
               "<a href=\"/blog/same-day-agra-taj-mahal-tour-from-delhi\">plan the day</a> · "
               "<a href=\"/blog/taj-mahal-sunrise-tour-from-delhi\">sunrise tour</a> · "
               "<a href=\"/blog/delhi-to-agra-by-gatimaan-express\">by Gatimaan Express train</a> · "
               "<a href=\"/blog/taj-mahal-tour-from-delhi-airport-layover\">airport layover tour</a> · "
               "<a href=\"/blog/taj-mahal-tickets-timings\">tickets and timings 2027</a></p>")

HUB = dict(
    slug="same-day-agra-taj-mahal-tour-from-delhi",
    title="Same Day Agra Tour from Delhi: Taj Mahal Day Trip Guide 2027",
    description="Plan a same day Agra tour from Delhi in 2027: car vs Gatimaan train, sunrise or daytime, a timed itinerary, what to see, Friday closure and how to book.",
    h1="Same Day Agra Tour from Delhi: How to Plan a Taj Mahal Day Trip (2027 Guide)",
    pill="Agra", read=9, date=DATE, published="2026-10-17",
    keywords="same day agra tour from delhi, agra one day tour from delhi, taj mahal day trip from delhi, same day taj mahal tour, delhi to agra same day tour by car",
    image=IMG["taj"], image_alt="The Taj Mahal seen from the main gate on a clear morning",
    caption="A same day trip gives you the Taj Mahal, Agra Fort and Mehtab Bagh, and you sleep in Delhi.",
    package=PKG,
    wa_text="Hi Rangrez Holidays, I want a same day Agra Taj Mahal tour from Delhi. My date is:",
    cta_lead="Want a same-day Taj Mahal tour?",
    intro=("<p>A <strong>same day Agra tour from Delhi</strong> takes 12–14 hours door to door. You leave Delhi early, "
           "drive about 230 km (3.5–4 hours) on the Yamuna Expressway or take the <strong>Gatimaan Express</strong> train (about 1 hour 40 minutes), "
           "see the <strong>Taj Mahal, Agra Fort and Mehtab Bagh</strong> with a guide, and are back in Delhi by night. "
           "The one rule to remember: <strong>the Taj Mahal is closed every Friday</strong>.</p>"
           "<p>This is the hub of our Agra day-trip guides. It compares your options and links to detailed guides for a "
           "<a href=\"/blog/taj-mahal-sunrise-tour-from-delhi\">sunrise visit</a>, the "
           "<a href=\"/blog/delhi-to-agra-by-gatimaan-express\">train day trip</a> and a "
           "<a href=\"/blog/taj-mahal-tour-from-delhi-airport-layover\">tour during an airport layover</a>.</p>"),
    sections=[
        ("quick-facts", "Quick facts", "Quick facts: Agra in one day from Delhi",
         table(["Question", "Answer"], [
             ["Distance", "About 230 km via the Yamuna Expressway"],
             ["Travel time", "3.5–4 hours by car; about 1 hour 40 minutes by Gatimaan Express"],
             ["Total day", "12–14 hours by car; about 11–12 hours by train"],
             ["Closed", "Taj Mahal closed every Friday; Agra Fort open daily"],
             ["Best months", "October to March (fog possible mid-December to mid-January)"],
             ["What you see", "Taj Mahal, Agra Fort, Mehtab Bagh; optional Baby Taj or Fatehpur Sikri"],
         ])),
        ("options", "4 ways to do it", "Four ways to do a Taj Mahal day trip from Delhi",
         table(["Option", "Leave Delhi", "Back in Delhi", "Best for", "Detailed guide"], [
             ["Private car, daytime", "06:00–07:00", "20:00–21:00", "Families, groups, flexible plans", "This page"],
             ["Private car, sunrise", "03:00–03:30", "16:00–18:00", "Photographers, fewer crowds", "<a href=\"/blog/taj-mahal-sunrise-tour-from-delhi\">Sunrise tour</a>"],
             ["Gatimaan Express train", "08:10", "about 19:30", "Avoiding a long drive", "<a href=\"/blog/delhi-to-agra-by-gatimaan-express\">Train day trip</a>"],
             ["From Delhi airport", "On landing", "Back for your flight", "Long layovers (14 h+)", "<a href=\"/blog/taj-mahal-tour-from-delhi-airport-layover\">Layover tour</a>"],
         ])),
        ("timeline", "Sample itinerary", "Sample same day Agra itinerary by car",
         table(["Time", "Plan"], [
             ["06:00", "Pickup from your hotel in Delhi, Noida or Gurugram"],
             ["09:30", "Arrive in Agra, meet your licensed guide"],
             ["10:00", "Guided visit of the Taj Mahal (about 2–3 hours)"],
             ["13:00", "Lunch"],
             ["14:30", "Agra Fort"],
             ["16:30", "Taj Mahal view across the river from Mehtab Bagh"],
             ["17:30", "Drive back to Delhi"],
             ["21:00", "Drop at your hotel or the airport"],
         ]) + "<p>Times are an example; we adjust them to your hotel, flight and season. In winter, sunset is earlier, so Mehtab Bagh comes before Agra Fort.</p>"),
        ("see", "What you see", "What you see on an Agra day trip",
         ul(["<strong>Taj Mahal:</strong> Shah Jahan's white marble mausoleum, with the main gate, gardens, the mausoleum and the mosque.",
             "<strong>Agra Fort:</strong> the red sandstone Mughal fort, with the Diwan-i-Am, Diwan-i-Khas and the Musamman Burj where Shah Jahan was held.",
             "<strong>Mehtab Bagh:</strong> a garden across the Yamuna with the classic sunset view of the Taj.",
             "<strong>Optional:</strong> Itimad-ud-Daulah (the Baby Taj), or <a href=\"/blog/fatehpur-sikri-guide\">Fatehpur Sikri</a> if you start early (adds about 2.5 hours)."])
         + "<p>Ticket prices, opening hours and the list of banned items are in our <a href=\"/blog/taj-mahal-tickets-timings\">Taj Mahal visiting guide 2027</a>.</p>"),
        ("included", "What our tour includes", "What our same-day tour includes",
         ul(["Private AC car (sedan, SUV or Innova Crysta) with an experienced driver",
             "Tolls, parking and driver allowance",
             "Government-licensed guide in Agra (English, plus other languages on request)",
             "Hotel or airport pickup and drop in Delhi NCR",
             "Optional: Gatimaan Express tickets instead of the drive"])
         + "<p>Monument tickets and meals are paid on the day or added to your quote. We do not publish fixed prices because every trip depends on "
           "group size, car and date: <a href=\"/contact\">send an enquiry</a> and we reply with an itemised quote. "
           "See also our <a href=\"/offers\">current offers</a>.</p>"),
        ("tips", "Tips", "Tips for a smooth Taj Mahal day trip",
         ul(["<strong>Never on a Friday.</strong> The Taj Mahal is closed. 1 January 2027 is a Friday too.",
             "<strong>Carry your passport</strong> (foreign visitors) or a photo ID.",
             "<strong>Travel light:</strong> large bags, tripods, food and many other items are not allowed in. Leave them locked in your car.",
             "<strong>Winter fog:</strong> from mid-December to mid-January, a later start often gives a clearer view.",
             "<strong>Summer heat:</strong> April to June, go at sunrise and avoid midday on the white marble.",
             "<strong>Shoes:</strong> you either remove them or wear shoe covers on the mausoleum platform."])),
        ("same-vs-overnight", "Day trip or overnight?", "Day trip or overnight in Agra?",
         "<p>A day trip is ideal if you are short of time. Stay a night if you want the Taj at sunrise without a 3 am start, or want to add Fatehpur Sikri "
         "and continue to Jaipur. Our <a href=\"/blog/taj-mahal-tour-package\">Taj Mahal from Delhi guide</a> compares same-day, overnight and "
         "<a href=\"/blog/golden-triangle-tour-itinerary\">Golden Triangle</a> options. Hindi speakers can read "
         "<a href=\"/blog/agra-me-ghumne-ki-jagah\">Agra me ghumne ki jagah</a>.</p>" + CLUSTER_NAV),
    ],
    faq=[
        ("Is a same day Agra tour from Delhi worth it?", "Yes, if you have only one free day. You see the Taj Mahal, Agra Fort and Mehtab Bagh comfortably. It is a long day of 12–14 hours, so start early."),
        ("How long is the drive from Delhi to Agra?", "About 230 km, which takes 3.5–4 hours each way on the Yamuna Expressway, depending on where you start in Delhi."),
        ("Which day is the Taj Mahal closed?", "The Taj Mahal is closed every Friday. Agra Fort and the other Agra monuments stay open."),
        ("Is the train or the car better for an Agra day trip?", "The Gatimaan Express is faster (about 1 hour 40 minutes) but has fixed times and does not run on Fridays. A private car is more flexible and picks you up at your door."),
        ("Can I see the Taj Mahal at sunrise on a day trip from Delhi?", "Yes, but you need to leave Delhi around 3:00–3:30 am. See our sunrise tour guide for the timings."),
        ("How much does a same day Agra tour cost?", "It depends on the car, group size, date and whether you add a guide or train tickets. Send us your date and group size and we reply with an itemised quote."),
    ],
    tours=TOURS,
)

SUNRISE = dict(
    slug="taj-mahal-sunrise-tour-from-delhi",
    title="Taj Mahal Sunrise Tour from Delhi: Timings & Plan 2027",
    description="How a Taj Mahal sunrise tour from Delhi works in 2027: what time to leave, sunrise times by month, gate opening, fog season, and a full day plan.",
    h1="Taj Mahal Sunrise Tour from Delhi: Timings, Plan and Tips for 2027",
    pill="Agra", read=7, date=DATE,
    keywords="taj mahal sunrise tour, taj mahal sunrise tour from delhi, taj mahal sunrise time, best time to visit taj mahal, early morning taj mahal tour",
    image=IMG["taj2"], image_alt="The Taj Mahal framed by a carved red sandstone gateway",
    caption="At sunrise the marble turns from grey to pink to white, and the crowds are at their smallest.",
    package=PKG,
    wa_text="Hi Rangrez Holidays, I want a Taj Mahal sunrise tour from Delhi. My date is:",
    cta_lead="Want to see the Taj at sunrise?",
    intro=("<p>On a <strong>Taj Mahal sunrise tour from Delhi</strong> you leave your hotel at about <strong>3:00–3:30 am</strong>, "
           "reach the Taj Mahal gate around 30 minutes before sunrise (when it opens), and are back in Delhi by mid to late afternoon. "
           "Sunrise in Agra is around <strong>7:00 am in winter</strong> and <strong>5:30 am in early summer</strong>, so the pickup time changes with the season.</p>"
           "<p>Sunrise is the quietest and most photogenic time at the Taj. This guide gives the timings month by month and a full day plan. "
           "For other options, see the <a href=\"/blog/same-day-agra-taj-mahal-tour-from-delhi\">same day Agra tour guide</a>.</p>"),
    sections=[
        ("why", "Why sunrise?", "Why see the Taj Mahal at sunrise?",
         ul(["<strong>Fewer people:</strong> the first hour after opening is the calmest of the day.",
             "<strong>Changing colour:</strong> the marble glows pink and gold as the sun rises.",
             "<strong>Cooler:</strong> essential from April to June, when midday heat passes 40°C.",
             "<strong>More time:</strong> you finish Agra by lunch and are back in Delhi before the evening rush."])),
        ("timings", "Timings by month", "Sunrise times and pickup times by month",
         table(["Months", "Sunrise in Agra (approx.)", "Gate opens (approx.)", "Pickup in Delhi"], [
             ["December–January", "07:00–07:10", "06:30–06:40", "about 03:00"],
             ["February", "06:45–07:00", "06:15–06:30", "about 02:45"],
             ["March", "06:15–06:45", "05:45–06:15", "about 02:15"],
             ["April–June", "05:25–06:00", "05:00–05:30", "about 01:30"],
             ["October–November", "06:15–06:45", "05:45–06:15", "about 02:15"],
         ]) + "<p>The Taj Mahal opens about 30 minutes before sunrise. Times are approximate; we confirm them for your date.</p>"),
        ("plan", "Day plan", "Sample sunrise day plan (winter)",
         table(["Time", "Plan"], [
             ["03:00", "Pickup from your Delhi hotel; sleep in the car"],
             ["06:15", "Arrive at the Taj Mahal east or west gate; meet your guide"],
             ["06:40", "Enter as the gates open; see sunrise from the main gate and gardens"],
             ["09:00", "Breakfast at your hotel or a café in Agra"],
             ["10:15", "Agra Fort"],
             ["12:00", "Optional Baby Taj (Itimad-ud-Daulah)"],
             ["13:00", "Lunch, then drive back to Delhi"],
             ["17:00", "Drop at your hotel or the airport"],
         ])),
        ("fog", "Fog season", "Is sunrise worth it in December and January?",
         "<p>From mid-December to mid-January, dense fog sometimes hides the Taj until 9–10 am. On those days the sunrise view is lost, though the visit is still atmospheric. "
         "If clear photos matter, choose <strong>October–November or February–March</strong> for sunrise, or plan a late-morning visit in deep winter. "
         "Our <a href=\"/blog/best-places-to-visit-in-india-in-january\">India in January guide</a> covers winter weather.</p>"),
        ("tips", "Tips", "Sunrise tour tips",
         ul(["Buy your Taj Mahal ticket online the night before to skip the ticket queue. See <a href=\"/blog/taj-mahal-tickets-timings\">tickets and timings</a>.",
             "The Taj is closed on Fridays, so a sunrise tour cannot run on a Friday.",
             "Bring a light jacket in winter; mornings are 6–8°C.",
             "Tripods are not allowed. Phones and small cameras are fine.",
             "Prefer a later wake-up? Stay overnight in Agra and walk to the gate at dawn. Our <a href=\"/blog/taj-mahal-tour-package\">Taj from Delhi guide</a> explains the overnight option."]) + CLUSTER_NAV),
    ],
    faq=[
        ("What time should I leave Delhi for a Taj Mahal sunrise tour?", "Around 3:00 am in winter and 1:30–2:15 am from March to June, so you reach Agra when the gates open, about 30 minutes before sunrise."),
        ("What time does the Taj Mahal open?", "It opens about 30 minutes before sunrise and closes about 30 minutes before sunset, every day except Friday."),
        ("Is sunrise the best time to visit the Taj Mahal?", "For light and small crowds, yes. In December and January fog can block the view, so a late-morning visit can be better then."),
        ("Can I do a sunrise tour by train?", "No. The Gatimaan Express leaves Delhi at 08:10, which is after sunrise. A sunrise visit needs a car or an overnight stay in Agra."),
    ],
    tours=TOURS,
)

GATIMAAN = dict(
    slug="delhi-to-agra-by-gatimaan-express",
    title="Delhi to Agra by Gatimaan Express: Train Day Trip Guide",
    description="Taj Mahal day trip by Gatimaan Express: timings from Hazrat Nizamuddin, no Friday service, classes, how the day works with a car and guide in Agra.",
    h1="Delhi to Agra by Gatimaan Express: How the Taj Mahal Train Day Trip Works",
    pill="Agra", read=7, date=DATE,
    keywords="gatimaan express agra tour, delhi to agra by train, same day taj mahal tour by train, gatimaan express timings, taj mahal tour by train from delhi",
    image=IMG["fort"], image_alt="The Taj Mahal and its long reflecting pool in Agra",
    caption="With the train, you reach Agra by 10 am and have the whole day for the Taj and Agra Fort.",
    package=PKG,
    wa_text="Hi Rangrez Holidays, I want a Taj Mahal day trip by Gatimaan Express. My date is:",
    cta_lead="Want a train day trip arranged?",
    intro=("<p>The <strong>Gatimaan Express</strong> is the fastest way to do a <strong>Taj Mahal day trip from Delhi by train</strong>. "
           "It leaves <strong>Hazrat Nizamuddin at 08:10</strong> and reaches <strong>Agra Cantt at about 09:50</strong>. "
           "The return train leaves Agra in the early evening and reaches Delhi at about <strong>19:30</strong>. "
           "It does <strong>not run on Fridays</strong>, the same day the Taj Mahal is closed.</p>"
           "<p>In Agra you need a car and guide to get between the station, the Taj Mahal, Agra Fort and Mehtab Bagh. "
           "We arrange the whole day, including train tickets if you wish. Compare it with the car option in our "
           "<a href=\"/blog/same-day-agra-taj-mahal-tour-from-delhi\">same day Agra tour guide</a>.</p>"),
    sections=[
        ("timings", "Train timings", "Gatimaan Express timings",
         table(["Train", "From", "Departs", "To", "Arrives"], [
             ["12050 (to Agra)", "Hazrat Nizamuddin, Delhi", "08:10", "Agra Cantt", "about 09:50"],
             ["12049 (to Delhi)", "Agra Cantt", "about 17:30–17:50", "Hazrat Nizamuddin, Delhi", "about 19:30"],
         ]) + "<p>Runs daily <strong>except Friday</strong>. Timetables change from time to time, so check the current times on IRCTC or the National Train Enquiry System "
         "before you book. We confirm them for your date.</p>"),
        ("plan", "Day plan", "How the train day trip works",
         table(["Time", "Plan"], [
             ["07:15", "Car from your Delhi hotel to Hazrat Nizamuddin station"],
             ["08:10", "Gatimaan Express departs (breakfast served on board)"],
             ["09:50", "Arrive Agra Cantt; your driver and guide meet you on the platform or at the exit"],
             ["10:15", "Taj Mahal with your guide"],
             ["13:00", "Lunch"],
             ["14:15", "Agra Fort"],
             ["16:00", "Mehtab Bagh or Baby Taj"],
             ["17:00", "Drop at Agra Cantt for the return train"],
             ["19:30", "Arrive Delhi; car to your hotel"],
         ])),
        ("compare", "Train vs car", "Train or car: which is better?",
         table(["", "Gatimaan Express", "Private car"], [
             ["Travel time each way", "About 1 h 40 min", "3.5–4 h"],
             ["Start time", "Fixed, 08:10", "Your choice (sunrise possible)"],
             ["Fridays", "No service (Taj closed anyway)", "Possible for Agra Fort only"],
             ["Door to door", "No, you need station transfers", "Yes"],
             ["Best for", "Couples and solo travellers who dislike long drives", "Families, groups, flexible plans"],
         ]) + "<p>Groups of four or more usually find a car simpler and better value. For a sunrise visit, see the <a href=\"/blog/taj-mahal-sunrise-tour-from-delhi\">sunrise tour</a>.</p>"),
        ("classes", "Classes and tickets", "Classes and booking tips",
         ul(["Two classes: <strong>Executive Class</strong> (wider seats) and <strong>AC Chair Car</strong>.",
             "Tickets open about 60 days ahead on IRCTC and can sell out in peak season (October to March, holidays).",
             "Foreign visitors can book through IRCTC with a passport, or we can book for you.",
             "Carry the passport or ID you booked with; it is checked on board."]) + CLUSTER_NAV),
    ],
    faq=[
        ("What time does the Gatimaan Express leave Delhi?", "It leaves Hazrat Nizamuddin at 08:10 and reaches Agra Cantt at about 09:50. Check IRCTC for the current timetable before booking."),
        ("Does the Gatimaan Express run on Fridays?", "No. It runs every day except Friday, which is also the day the Taj Mahal is closed."),
        ("How long does the Gatimaan Express take from Delhi to Agra?", "About 1 hour 40 minutes, compared with 3.5–4 hours by road."),
        ("Do I need a car in Agra if I take the train?", "Yes. The Taj Mahal, Agra Fort and Mehtab Bagh are spread out, so a car and driver for the day is the easiest way to get around."),
    ],
    tours=TOURS,
)

LAYOVER = dict(
    slug="taj-mahal-tour-from-delhi-airport-layover",
    title="Taj Mahal Tour from Delhi Airport on a Layover | Rangrez",
    description="Can you see the Taj Mahal on a Delhi layover? How many hours you need, visa rules, luggage, a timed plan from IGI Airport and how pickup works.",
    h1="Taj Mahal Tour from Delhi Airport: Can You Do It on a Layover?",
    pill="Agra", read=6, date=DATE,
    keywords="taj mahal tour from delhi airport, taj mahal layover tour, delhi layover tour, delhi airport to agra, taj mahal in a day from airport",
    image=IMG["taj"], image_alt="The Taj Mahal and its reflecting pool",
    caption="With 14 hours or more between flights, you can see the Taj Mahal from Delhi airport and be back in time.",
    package=PKG,
    wa_text="Hi Rangrez Holidays, I have a layover at Delhi airport and want to see the Taj Mahal. My arrival and departure times are:",
    cta_lead="Have a long layover in Delhi?",
    intro=("<p>Yes, you can see the <strong>Taj Mahal from Delhi airport on a layover</strong> if you have <strong>at least 14 hours</strong> between flights "
           "and a <strong>valid Indian visa</strong> (most travellers use the e-Visa). Agra is about 3.5–4 hours from Delhi's IGI Airport by road. "
           "Your driver meets you at arrivals, you visit the Taj Mahal and Agra Fort with a guide, and you are dropped back at the departure terminal "
           "at least 3 hours before an international flight.</p>"
           "<p>The Taj Mahal is closed on Fridays, so a layover tour cannot include it that day. For other day-trip options, see the "
           "<a href=\"/blog/same-day-agra-taj-mahal-tour-from-delhi\">same day Agra tour guide</a>.</p>"),
    sections=[
        ("hours", "How many hours?", "How many hours do you need?",
         table(["Layover length", "What is possible"], [
             ["Under 10 hours", "Not enough for Agra. Consider a short Delhi city tour instead."],
             ["10–13 hours", "Tight and risky for Agra. A Delhi tour is safer."],
             ["14–16 hours", "Taj Mahal and Agra Fort, back with time to spare"],
             ["16+ hours", "Add Mehtab Bagh or the Baby Taj, and a proper lunch"],
         ]) + "<p>Remember the Taj Mahal opens about 30 minutes before sunrise and closes about 30 minutes before sunset, so arrival time matters as much as layover length.</p>"),
        ("visa", "Visa and luggage", "Visa, immigration and luggage",
         ul(["You must pass through immigration to leave the airport, so you need an Indian visa. Most nationalities, including UK and US citizens, can apply for an e-Visa online in advance.",
             "Allow about 1 hour after landing for immigration and baggage.",
             "Your luggage stays locked in the car with your driver while you visit. Large bags are not allowed inside the Taj Mahal.",
             "We track your flight, so a delay does not mean a missed pickup."])),
        ("plan", "Sample plan", "Sample layover plan (land 05:00, fly out 23:00)",
         table(["Time", "Plan"], [
             ["05:00", "Land at IGI Airport"],
             ["06:00", "Meet your driver at arrivals with a name board"],
             ["09:45", "Reach Agra; meet your guide"],
             ["10:00", "Taj Mahal"],
             ["12:45", "Lunch"],
             ["13:45", "Agra Fort"],
             ["15:30", "Drive back to Delhi"],
             ["19:30", "Drop at the departure terminal (3.5 hours before take-off)"],
         ])),
        ("tips", "Tips", "Layover tour tips",
         ul(["Check your visa before you book: without one you cannot leave the airport.",
             "Keep a safety margin of at least 3 hours before an international departure.",
             "Avoid Fridays (Taj Mahal closed) and be careful in December–January, when fog can delay both roads and flights.",
             "Wear comfortable clothes and carry your passport, which you need at the Taj.",
             "If you can, consider a stopover of one night: our <a href=\"/blog/taj-mahal-sunrise-tour-from-delhi\">sunrise tour</a> or the train via "
             "<a href=\"/blog/delhi-to-agra-by-gatimaan-express\">Gatimaan Express</a> become possible."]) + CLUSTER_NAV),
    ],
    faq=[
        ("Can I visit the Taj Mahal during a layover in Delhi?", "Yes, with at least 14 hours between flights and an Indian visa or e-Visa. Agra is 3.5–4 hours from Delhi airport by road."),
        ("Do I need a visa for a Delhi layover tour?", "Yes. To leave the airport you must clear immigration, which requires a valid Indian visa. Most travellers apply for the e-Visa online before their trip."),
        ("What happens to my luggage?", "It stays locked in the car with your driver. Large bags are not allowed inside the Taj Mahal."),
        ("What if my flight is delayed?", "We track your flight and adjust the pickup time. If the delay is long, we suggest a shorter plan so you do not miss your next flight."),
    ],
    tours=TOURS,
)

for p in (HUB, SUNRISE, GATIMAAN, LAYOVER):
    render(p)
    print("wrote", p["slug"])

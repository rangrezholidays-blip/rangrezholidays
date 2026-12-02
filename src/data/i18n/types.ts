import type { TranslatedTourId } from '../../lib/i18n';

/** All visible text for one foreign-language version of the site. No prices anywhere: enquiry only. */
export interface LocaleContent {
  /** UI strings reused across localized pages. */
  ui: {
    enquireNow: string;          // e.g. "Jetzt anfragen"
    whatsapp: string;            // e.g. "WhatsApp"
    call: string;                // e.g. "Anrufen"
    whatsappMessage: string;     // prefilled WhatsApp text, e.g. "Hallo Rangrez Holidays, ich plane eine Indienreise."
    freeQuote: string;           // e.g. "Kostenloses, unverbindliches Angebot"
    viewTour: string;            // e.g. "Reise ansehen"
    home: string;                // breadcrumb label
    tours: string;               // breadcrumb label
    duration: string;
    destinations: string;
    bestTime: string;
    groupSize: string;
    highlights: string;
    itinerary: string;
    day: string;                 // "Tag" / "Jour" / "Día"
    overnight: string;
    included: string;
    notIncluded: string;
    faqTitle: string;
    otherToursTitle: string;     // heading above the other translated tours
    englishSiteNote: string;     // one sentence: more tours/guides are on the English site
    englishSiteLink: string;     // link text to the English site
    languageLabel: string;       // "Sprache" / "Langue" / "Idioma"
  };
  home: {
    seoTitle: string;            // ≤ 60 chars, contains the primary keyword
    metaDescription: string;     // 140–160 chars
    primaryKeyword: string;
    h1: string;
    heroIntro: string;           // 40–60 words, direct answer of what we offer
    whyTitle: string;
    whyPoints: { title: string; text: string }[];   // exactly 6
    howTitle: string;
    howSteps: { title: string; text: string }[];    // exactly 4 (send dates → custom plan → adjust → travel)
    toursTitle: string;
    regionsTitle: string;
    regions: { name: string; text: string }[];      // exactly 5: Delhi, Agra, Rajasthan, Uttarakhand, Himachal
    bestTimeTitle: string;
    bestTimeText: string;        // 80–120 words
    faqs: { question: string; answer: string }[];   // exactly 8
    ctaTitle: string;
    ctaText: string;
  };
  tours: Record<TranslatedTourId, LocalizedTour>;
}

export interface LocalizedTour {
  seoTitle: string;              // ≤ 60 chars
  metaDescription: string;       // 140–160 chars
  primaryKeyword: string;
  title: string;                 // H1
  tagline: string;
  duration: string;              // e.g. "5 Nächte / 6 Tage"
  destinations: string[];
  overview: string;              // 120–200 words
  highlights: string[];          // 5–8
  bestTimeToVisit: string;
  groupSize: string;
  itinerary: { day: number; title: string; description: string; activities: string[]; overnight: string }[];
  inclusions: string[];
  exclusions: string[];
  faqs: { question: string; answer: string }[];   // exactly 5
}

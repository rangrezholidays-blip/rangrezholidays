// Site-wide SEO defaults, extracted from the original index.html.
export const SITE_NAME = 'Rangrez Holidays';

// Single source of truth for contact details (keep every page consistent).
export const PHONE_DISPLAY = '+91 85272 21039';
export const PHONE_TEL = 'tel:+918527221039';
export const WHATSAPP_NUMBER = '918527221039';
export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
export const DEFAULT_TITLE = "Rangrez Holidays | Private India Tours & Chauffeur Taxi";
export const DEFAULT_DESCRIPTION = "Rangrez Holidays is India's premier bespoke travel agency and luxury chauffeur taxi fleet provider, specializing in private Golden Triangle tours (Delhi, Agra Taj Mahal, Jaipur), Rajasthan heritage journeys, and Uttarakhand Char Dham Kedarnath yatra.";
export const DEFAULT_KEYWORDS = "Golden Triangle tour Delhi Agra Jaipur, Taj Mahal same day tour by car, private chauffeur Delhi to Agra, Rajasthan luxury tour package, Kedarnath yatra package from Delhi, car rental with driver North India, Delhi airport pickup taxi, Rangrez Holidays, bespoke India travel agency, best tour operator India, Udaipur luxury tour, Innova Crysta rental Delhi";
export const OG_IMAGE =
  'https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop';
export const OG_IMAGE_ALT = 'Taj Mahal at sunrise - Rangrez Holidays Luxury Tours';
export const HOME_OG_TITLE = "Rangrez Holidays | Best India Private Tours, Golden Triangle, Chauffeur Taxi & Kedarnath Yatra";
export const TWITTER_TITLE = "Rangrez Holidays | Best India Private Tours & Chauffeur Taxi";
export const TWITTER_DESCRIPTION = "Bespoke Golden Triangle tours, Rajasthan heritage journeys, Kedarnath helicopter yatra, and luxury chauffeur taxi fleet rentals across India.";

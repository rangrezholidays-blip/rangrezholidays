'use client';

import React, { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, MapPin, MessageCircle, Phone, Plus } from 'lucide-react';
import { DESTINATIONS_DATA } from '../data/destinationsData';
import { TAXI_FLEET } from '../data/taxiData';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../lib/site';

const EMAIL = 'contact@rangrezholidays.com';

const FAQS = [
  {
    q: 'How quickly will you reply?',
    a: 'Usually the same day, whether you use the form, WhatsApp, a call or email. WhatsApp is the fastest way to reach us.',
  },
  {
    q: 'Do I need to pay anything to get a plan?',
    a: 'No. The plan and quote are free, and nothing is booked until you say yes.',
  },
  {
    q: 'Why is there no price on the website?',
    a: 'Every trip is private and planned around your dates, hotels, vehicle and group size, so we send a personal quote, usually the same day on WhatsApp.',
  },
  {
    q: 'Can you pick me up at Delhi airport?',
    a: 'Yes. Your driver meets you at arrivals with a name board. The arrival pickup is free with any tour of 2 days or more.',
  },
];

const field =
  'mt-1 block w-full rounded-lg border border-[#DCC8D0] bg-white px-3 py-2.5 text-[15px] text-[#24131E] placeholder:text-[#9A8290] transition-colors focus:border-[#4A0E35] focus:outline-none focus:ring-2 focus:ring-[#4A0E35]/15';
const label = 'block text-[13px] font-medium text-[#5C4452]';

export const ContactPage: React.FC = () => {
  const router = useRouter();
  const id = useId();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: 'Rajasthan',
    travelDate: '',
    guests: '2',
    vehiclePreference: 'Toyota Innova Crysta',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const set = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [key]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          travelDate: formData.travelDate,
          guests: parseInt(formData.guests, 10) || 2,
          vehiclePreference: formData.vehiclePreference,
          specialRequests: formData.message,
          source: 'Contact & Custom Planner Page',
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        router.push(`/thank-you?ref=${encodeURIComponent(data.inquiryId)}${data.guestEmailSent ? '&mail=1' : ''}`);
      } else {
        setErrorMsg(data.error || 'We could not send your inquiry. Please try again or message us on WhatsApp.');
      }
    } catch {
      setErrorMsg('We could not send your inquiry. Please check your connection or message us on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <div className="bg-[#FAF7F5]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Short header: what this page is for */}
      <section className="border-b border-[#EADBDF] bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 md:pb-12 md:pt-16 lg:px-8">
          <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-[1.05] text-[#4A0E35] md:text-5xl lg:text-6xl">
            <span className="rh-line block" style={{ '--i': 0 } as React.CSSProperties}>Contact us to design your</span>{' '}
            <span className="rh-line block" style={{ '--i': 1 } as React.CSSProperties}>private India journey</span>
          </h1>
          <p className="rh-line mt-5 max-w-2xl text-lg leading-relaxed text-[#5C4452]" style={{ '--i': 2 } as React.CSSProperties}>
            A multi-week Rajasthan tour, a same-day Taj Mahal trip or a Char Dham pilgrimage: tell us your dates and pace,
            and we send a custom plan and quote, usually the same day.
          </p>
        </div>
      </section>

      {/* Form on the left, direct contact on the right */}
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:px-8">
        <section aria-labelledby="form-h" className="rh-card min-w-0 rounded-2xl border border-[#EADBDF] bg-white p-5 sm:p-8">
          <h2 id="form-h" className="font-serif text-2xl font-semibold leading-tight text-[#4A0E35] md:text-3xl">
            Custom trip inquiry form
          </h2>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#5C4452]">
            The more you tell us, the closer our first plan will be. Only your name, email and phone are required.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <label className={label}>
              Full name
              <input
                type="text"
                required
                autoComplete="name"
                value={formData.fullName}
                onChange={set('fullName')}
                className={field}
              />
            </label>

            <label className={label}>
              Email address
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={set('email')}
                className={field}
              />
            </label>

            <label className={label}>
              WhatsApp or phone number
              <input
                type="tel"
                required
                autoComplete="tel"
                inputMode="tel"
                placeholder="+44 7700 900123"
                value={formData.phone}
                onChange={set('phone')}
                aria-describedby={errorMsg ? `${id}-err` : undefined}
                className={field}
              />
            </label>

            <label className={label}>
              Main destination
              <select value={formData.destination} onChange={set('destination')} className={field}>
                {DESTINATIONS_DATA.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name} ({d.state})
                  </option>
                ))}
                <option value="Golden Triangle (Delhi-Agra-Jaipur)">Golden Triangle (Delhi-Agra-Jaipur)</option>
                <option value="Char Dham Pilgrimage">Char Dham Pilgrimage</option>
                <option value="Other Custom Multi-City Circuit">Other Custom Multi-City Circuit</option>
              </select>
            </label>

            <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:col-span-2 sm:grid-cols-3">
              <label className={`${label} col-span-2 sm:col-span-1`}>
                Travel date
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.travelDate}
                  onChange={set('travelDate')}
                  className={field}
                />
              </label>

              <label className={label}>
                Travellers
                <select value={formData.guests} onChange={set('guests')} className={field}>
                  <option value="1">1, solo</option>
                  <option value="2">2, couple or pair</option>
                  <option value="3-4">3 to 4, small family</option>
                  <option value="5-7">5 to 7, large family</option>
                  <option value="8+">8 or more, group</option>
                </select>
              </label>

              <label className={label}>
                Vehicle
                <select value={formData.vehiclePreference} onChange={set('vehiclePreference')} className={field}>
                  {TAXI_FLEET.map((cab) => (
                    <option key={cab.id} value={cab.name}>
                      {cab.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className={`${label} sm:col-span-2`}>
              Preferences or questions
              <textarea
                rows={4}
                placeholder="Hotel style (heritage, 5-star, boutique), pace of travel, dietary needs, sights you must see…"
                value={formData.message}
                onChange={set('message')}
                className={field}
              />
            </label>

            {errorMsg && (
              <p id={`${id}-err`} role="alert" className="rounded-lg bg-[#FDECE6] px-3 py-2 text-sm text-[#9A2E0C] sm:col-span-2">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-1 rounded-lg bg-[#F05A28] px-4 py-3.5 text-[15px] font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[#D9481A] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70 sm:col-span-2"
            >
              {loading ? 'Sending your request…' : 'Send my custom trip request'}
            </button>
          </form>
        </section>

        {/* Direct contact: what to expect from each channel */}
        <aside aria-labelledby="direct-h" className="min-w-0">
          <h2 id="direct-h" className="font-serif text-2xl font-semibold leading-tight text-[#4A0E35] md:text-3xl">
            Prefer to talk?
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#5C4452]">
            We reply on every channel, usually the same day.
          </p>

          <ul className="mt-6 divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            <li className="flex items-start gap-4 py-5">
              <MessageCircle className="mt-1 h-5 w-5 shrink-0 text-[#0F7A4D]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-semibold text-[#24131E]">WhatsApp</p>
                <a
                  href={whatsappLink('Namaste Rangrez Holidays, I would like to plan a trip.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-block text-[17px] font-semibold text-[#0F7A4D] hover:underline"
                >
                  Message us on WhatsApp
                </a>
                <p className="mt-1 text-sm text-[#735467]">The fastest way to get a plan. Send your dates and how many are travelling.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 py-5">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#4A0E35]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-semibold text-[#24131E]">Phone</p>
                <a href={PHONE_TEL} className="mt-0.5 inline-block whitespace-nowrap text-[17px] font-semibold text-[#4A0E35] hover:underline">
                  {PHONE_DISPLAY}
                </a>
                <p className="mt-1 text-sm text-[#735467]">Calls and WhatsApp, 24 hours.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 py-5">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-[#4A0E35]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-semibold text-[#24131E]">Email</p>
                <a href={`mailto:${EMAIL}`} className="mt-0.5 inline-block break-all text-[17px] font-semibold text-[#4A0E35] hover:underline">
                  {EMAIL}
                </a>
                <p className="mt-1 text-sm text-[#735467]">Good for long questions and files. Reply usually the same day.</p>
              </div>
            </li>
          </ul>

          <h3 className="mt-10 font-serif text-xl font-semibold text-[#4A0E35]">Offices</h3>
          <address className="mt-3 space-y-4 not-italic">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
              <p className="leading-relaxed text-[#5C4452]">
                <span className="block font-semibold text-[#24131E]">New Delhi (head office)</span>
                Barakhamba Road, Connaught Place, and the Aerocity hospitality district, New Delhi 110001
              </p>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
              <p className="leading-relaxed text-[#5C4452]">
                <span className="block font-semibold text-[#24131E]">Jaipur, Rajasthan (regional office)</span>
                Mirza Ismail (M.I.) Road, near Raj Mandir, Jaipur, Rajasthan 302001
              </p>
            </div>
          </address>
        </aside>
      </div>

      {/* Small FAQ, mirrored in the FAQPage JSON-LD above */}
      <section aria-labelledby="faq-h" className="border-t border-[#EADBDF] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16 lg:px-8">
          <h2 id="faq-h" className="font-serif text-3xl font-semibold leading-tight text-[#4A0E35] md:text-5xl">
            Before you get in touch
          </h2>
          <div className="divide-y divide-[#EADBDF] border-y border-[#EADBDF]">
            {FAQS.map((f, i) => (
              <details key={f.q} className="rh-faq group" open={i === 0}>
                <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 font-serif text-xl font-semibold text-[#4A0E35]">
                  {f.q}
                  <Plus className="rh-plus mt-1 h-5 w-5 shrink-0 text-[#A53A0C]" aria-hidden="true" />
                </summary>
                <p className="max-w-[68ch] pb-6 leading-relaxed text-[#4E3143]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

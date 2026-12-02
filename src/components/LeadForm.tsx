'use client';

import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../lib/site';

/** Trips a visitor can pick. The value is sent to the team as the enquiry subject. */
export const LEAD_TRIPS = [
  'Golden Triangle (Delhi, Agra, Jaipur)',
  'Same-day Taj Mahal trip',
  'Rajasthan tour',
  'Char Dham or Do Dham yatra',
  'Haridwar and Rishikesh',
  'Shimla, Manali or Spiti',
  'Nainital or Mussoorie',
  'Taxi with driver only',
  'Not sure yet, help me plan',
];

type Props = {
  /** Where the form sits, sent with the lead so the team knows which page converts. */
  source: string;
  /** Pre-selects the trip, e.g. on a tour page. Any text is accepted. */
  trip?: string;
  title?: string;
  note?: string;
  /** "card" sits on a photo or dark band; "plain" sits inside an existing panel. */
  tone?: 'card' | 'plain';
  className?: string;
};

export function LeadForm({ source, trip, title = 'Get a free trip plan', note, tone = 'card', className = '' }: Props) {
  const router = useRouter();
  const id = useId();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const trips = trip && !LEAD_TRIPS.includes(trip) ? [trip, ...LEAD_TRIPS] : LEAD_TRIPS;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const phone = String(f.get('phone') || '').trim();
    if (phone.replace(/\D/g, '').length < 8) {
      setError('Enter a phone or WhatsApp number with country code, so we can send your plan.');
      return;
    }
    setError('');
    setSending(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'tour',
          packageName: f.get('trip'),
          startDate: f.get('date') || undefined,
          adults: f.get('people'),
          fullName: String(f.get('name') || '').trim(),
          phone,
          email: String(f.get('email') || '').trim(),
          whatsappSameAsPhone: true,
          source,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        router.push(`/thank-you?ref=${encodeURIComponent(data.inquiryId)}${data.guestEmailSent ? '&mail=1' : ''}`);
        return;
      }
      setError(data.error || 'Your request did not go through. Send it again, or message us on WhatsApp.');
    } catch {
      setError('No connection. Check your internet and send again, or message us on WhatsApp.');
    }
    setSending(false);
  }

  const field =
    'mt-1 block w-full rounded-lg border border-[#DCC8D0] bg-white px-3 py-2.5 text-[15px] text-[#24131E] placeholder:text-[#9A8290] transition-colors focus:border-[#4A0E35] focus:outline-none focus:ring-2 focus:ring-[#4A0E35]/15';
  const label = 'block text-[13px] font-medium text-[#5C4452]';

  return (
    <div
      className={
        (tone === 'card' ? 'rounded-2xl bg-white p-5 sm:p-6 shadow-[0_24px_60px_-24px_rgba(36,6,26,0.55)] ' : '') + className
      }
    >
      <p className="font-serif text-2xl font-semibold leading-tight text-[#4A0E35]">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#5C4452]">
        {note ?? 'Tell us your dates. We send a day-by-day plan and quote on WhatsApp, usually the same day.'}
      </p>

      <form onSubmit={onSubmit} className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3" noValidate>
        <label className={`${label} col-span-2`}>
          Trip
          <select name="trip" defaultValue={trip ?? LEAD_TRIPS[0]} className={field}>
            {trips.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className={label}>
          Start date
          <input type="date" name="date" className={field} />
        </label>
        <label className={label}>
          Travellers
          <select name="people" defaultValue="2" className={field}>
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '15', '20+'].map((n) => (
              <option key={n} value={n.replace('+', '')}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className={`${label} col-span-2`}>
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={`${label} col-span-2`} htmlFor={`${id}-phone`}>
          WhatsApp or phone number
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+44 7700 900123"
            aria-describedby={error ? `${id}-err` : undefined}
            className={field}
          />
        </label>

        {error && (
          <p id={`${id}-err`} role="alert" className="col-span-2 rounded-lg bg-[#FDECE6] px-3 py-2 text-sm text-[#9A2E0C]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={sending}
          className="col-span-2 mt-1 rounded-lg bg-[#F05A28] px-4 py-3.5 text-[15px] font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[#D9481A] active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? 'Sending your request…' : 'Send my trip request'}
        </button>
      </form>

      <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#5C4452]">
        <span>Or talk to us now:</span>
        <a
          href={whatsappLink(`Namaste Rangrez Holidays, I want to plan: ${trip ?? 'a trip'}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#0F7A4D] hover:underline"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
        </a>
        <a href={PHONE_TEL} className="inline-flex items-center gap-1.5 font-semibold text-[#4A0E35] hover:underline">
          <Phone className="h-4 w-4" aria-hidden="true" /> {PHONE_DISPLAY}
        </a>
      </p>
    </div>
  );
}

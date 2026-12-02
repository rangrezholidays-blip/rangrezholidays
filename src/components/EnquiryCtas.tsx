'use client';

import React from 'react';
import { Calendar, MessageSquare, Phone } from 'lucide-react';
import { useApp } from '../lib/app-context';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../lib/site';

/**
 * The three lead actions used on landing pages: open the enquiry form, WhatsApp, call.
 * `topic` pre-fills the enquiry form and the WhatsApp message.
 */
export function EnquiryCtas({
  topic,
  variant = 'dark',
  className = '',
  labels,
}: {
  topic: string;
  variant?: 'dark' | 'light';
  className?: string;
  /** Translated button text for the German/French/Spanish pages. */
  labels?: { enquire: string; whatsapp: string; call: string; whatsappText: string };
}) {
  const { onOpenBooking } = useApp();
  const secondary =
    variant === 'dark'
      ? 'bg-white/15 hover:bg-white/25 border border-white/30 text-white'
      : 'bg-white hover:bg-[#FAF4F8] border border-[#EADBDF] text-[#4A0E35]';

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={() => onOpenBooking(topic)}
        className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-xl bg-gradient-to-r from-[#F05A28] to-[#FFA000] hover:brightness-110 text-[#24061A] text-sm font-bold shadow-lg cursor-pointer"
      >
        <Calendar className="w-4 h-4" />
        <span>{labels?.enquire ?? 'Enquire Now'}</span>
      </button>
      <a
        href={whatsappLink(labels ? `${labels.whatsappText} ${topic}` : `Namaste Rangrez Holidays, I need a quote for: ${topic}. My travel date is: `)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 min-h-[44px] px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-bold"
      >
        <MessageSquare className="w-4 h-4" />
        <span>{labels?.whatsapp ?? 'WhatsApp for a Quote'}</span>
      </a>
      <a
        href={PHONE_TEL}
        className={`inline-flex items-center gap-2 min-h-[44px] px-5 py-3 rounded-xl text-sm font-bold ${secondary}`}
      >
        <Phone className="w-4 h-4" />
        <span>{labels?.call ?? 'Call'} {PHONE_DISPLAY}</span>
      </a>
    </div>
  );
}

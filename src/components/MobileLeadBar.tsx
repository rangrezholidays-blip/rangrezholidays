'use client';

import React from 'react';
import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { PHONE_TEL, whatsappLink } from '../lib/site';

/** Always-visible Call / WhatsApp / Enquire bar on phones (hidden from md up). */
export function MobileLeadBar({ onEnquire }: { onEnquire: () => void }) {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EADBDF] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] grid grid-cols-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <a
        href={PHONE_TEL}
        className="flex flex-col items-center justify-center gap-0.5 min-h-[56px] text-[#4A0E35] text-[11px] font-bold"
      >
        <Phone className="w-5 h-5" aria-hidden />
        <span>Call Us</span>
      </a>
      <a
        href={whatsappLink('Namaste Rangrez Holidays, I would like a quote for my trip. Travel date: ')}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-0.5 min-h-[56px] text-emerald-700 text-[11px] font-bold border-x border-[#EADBDF]"
      >
        <MessageSquare className="w-5 h-5" aria-hidden />
        <span>WhatsApp</span>
      </a>
      <button
        type="button"
        onClick={onEnquire}
        className="flex flex-col items-center justify-center gap-0.5 min-h-[56px] bg-gradient-to-r from-[#F05A28] to-[#FFA000] text-[#24061A] text-[11px] font-bold cursor-pointer"
      >
        <Calendar className="w-5 h-5" aria-hidden />
        <span>Enquire Now</span>
      </button>
    </div>
  );
}

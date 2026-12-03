'use client';

import { MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../../lib/app-context';
import { PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../../lib/site';

/** The hero's three ways to get in touch, now that the form has moved out of the hero. */
export function HeroCtas() {
  const { onOpenBooking } = useApp();
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <button
        type="button"
        data-magnetic
        onClick={() => onOpenBooking()}
        className="rounded-full bg-[#F05A28] px-7 py-3.5 text-[16px] font-semibold text-white shadow-[0_16px_40px_-16px_rgba(240,90,40,0.9)] transition-colors hover:bg-[#D9481A]"
      >
        Get a free trip plan
      </button>
      <a
        data-magnetic
        href={whatsappLink('Hi Rangrez Holidays, I would like a trip plan.')}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-[16px] font-semibold text-[#06361F] transition-colors hover:bg-[#3BE07A]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp us
      </a>
      <a
        data-magnetic
        href={PHONE_TEL}
        className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-[16px] font-semibold text-white transition-colors hover:bg-white hover:text-[#4A0E35]"
      >
        <Phone className="h-5 w-5" aria-hidden="true" /> {PHONE_DISPLAY}
      </a>
    </div>
  );
}

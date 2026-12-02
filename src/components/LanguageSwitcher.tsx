'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, ChevronDown } from 'lucide-react';
import { LOCALES, LOCALE_LABELS, parseLocalePath, switchLocalePath } from '../lib/i18n';

/** EN / DE / FR / ES switcher. Sends visitors to the same page in that language when it exists, else that language's home. */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname() || '/';
  const { locale } = parseLocalePath(pathname);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // The root layout renders <html lang="en">; correct it for translated pages.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [open]);

  if (compact) {
    return (
      <div className="flex items-center gap-2 flex-wrap" aria-label="Language">
        <Globe className="w-4 h-4 text-[#735467]" />
        {LOCALES.map((l) => (
          <Link
            key={l}
            href={switchLocalePath(pathname, l)}
            hrefLang={LOCALE_LABELS[l].hreflang}
            className={`px-3 py-2 rounded-lg text-xs font-bold border ${
              l === locale ? 'bg-[#4A0E35] text-white border-[#4A0E35]' : 'border-[#EADBDF] text-[#4A0E35]'
            }`}
          >
            {LOCALE_LABELS[l].name}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Change language"
        className="flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold text-[#4A0E35] hover:bg-[#FAF4F8] cursor-pointer"
      >
        <Globe className="w-4 h-4" />
        {LOCALE_LABELS[locale].short}
        <ChevronDown className="w-3 h-3" />
      </button>
      {open && (
        <ul className="absolute right-0 top-full mt-1 w-40 bg-white rounded-2xl shadow-xl border border-[#EADBDF] p-1.5 z-50">
          {LOCALES.map((l) => (
            <li key={l}>
              <Link
                href={switchLocalePath(pathname, l)}
                hrefLang={LOCALE_LABELS[l].hreflang}
                onClick={() => setOpen(false)}
                className={`flex justify-between px-3 py-2 rounded-xl text-xs font-bold hover:bg-[#FAF4F8] ${
                  l === locale ? 'text-[#F05A28]' : 'text-[#4A0E35]'
                }`}
              >
                <span>{LOCALE_LABELS[l].name}</span>
                <span className="text-[#735467]">{LOCALE_LABELS[l].short}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

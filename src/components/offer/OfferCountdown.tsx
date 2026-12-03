'use client';

import { useEffect, useState } from 'react';

/** Live countdown to the end of the offer's last booking day (23:59:59 India time). */
export function OfferCountdown({ expires, tone = 'dark' }: { expires: string; tone?: 'dark' | 'light' }) {
  const end = Date.parse(`${expires}T23:59:59+05:30`);
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [end]);

  if (left === 0) return null;
  const s = Math.floor((left ?? 0) / 1000);
  const parts = [
    { v: Math.floor(s / 86400), l: 'days' },
    { v: Math.floor((s % 86400) / 3600), l: 'hours' },
    { v: Math.floor((s % 3600) / 60), l: 'mins' },
    { v: s % 60, l: 'secs' },
  ];
  const box = tone === 'dark' ? 'bg-white/10 text-white ring-1 ring-white/20' : 'bg-[#4A0E35] text-white';
  const sub = tone === 'dark' ? 'text-white/70' : 'text-[#735467]';

  return (
    <div role="timer" aria-live="off" aria-label="Time left to book this offer" className="flex items-center gap-2 sm:gap-3">
      {parts.map((p) => (
        <div key={p.l} className="text-center">
          <span className={`block min-w-[3.6rem] rounded-xl px-2 py-2 font-serif text-3xl font-semibold tabular-nums backdrop-blur sm:min-w-[4.2rem] sm:text-4xl ${box}`}>
            {left === null ? '--' : String(p.v).padStart(2, '0')}
          </span>
          <span className={`mt-1 block text-[13px] font-medium ${sub}`}>{p.l}</span>
        </div>
      ))}
    </div>
  );
}

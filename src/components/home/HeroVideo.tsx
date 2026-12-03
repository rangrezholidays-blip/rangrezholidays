'use client';

import { useEffect, useState } from 'react';

/**
 * Hero background: the poster photo paints first (it is the LCP image); on wide screens with no
 * data-saver and no reduced-motion preference, a muted loop fades in over it once it can play.
 */
export function HeroVideo({ poster, alt, src }: { poster: string; alt: string; src: string }) {
  const [useVideo, setUseVideo] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const ok =
      window.matchMedia('(min-width: 768px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !conn?.saveData;
    setUseVideo(ok);
  }, []);

  return (
    <div data-hero-media className="absolute inset-0 -z-10 h-[115%] -top-[7%]">
      <img
        src={poster}
        alt={alt}
        fetchPriority="high"
        className="rh-photo absolute inset-0 h-full w-full object-cover object-[60%_center]"
      />
      {useVideo && (
        <video
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onCanPlay={() => setReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1.5s] ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}

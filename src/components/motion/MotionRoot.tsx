'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Site-wide motion: Lenis smooth scrolling plus GSAP scroll animations.
 *
 * Pages opt in with data attributes, so server components stay server components:
 *   data-anim="fade"      element rises and fades in when it scrolls into view
 *   data-anim="stagger"   its direct children rise in one after another
 *   data-anim="clip"      a photo frame opens from the centre (child <img> settles from 1.2x)
 *   data-anim="parallax"  the child <img> drifts while the frame scrolls past
 *   data-anim="hero-parallax"  hero photo drifts and dims as you scroll away from it
 *   data-anim="hscroll"   desktop: the section pins and its [data-hscroll-track] slides sideways
 *   data-anim="draw"      a line grows from 0 to full width
 *   data-anim="none"      on an h2, opts out of the automatic heading reveal
 * Every h2 inside <main> section gets a word-by-word reveal automatically.
 * Nothing runs when the visitor prefers reduced motion, and content is visible without JavaScript.
 */
export function MotionRoot() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  // Smooth scrolling, once for the life of the app.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // Let modals, menus and chat panels scroll on their own.
      prevent: (node) => Boolean(node.closest?.('.overflow-y-auto, .overflow-auto, [data-lenis-prevent], [role="dialog"]')),
    });
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // When something locks the page (mobile menu, modal), pause smooth scrolling too.
    const lockObserver = new MutationObserver(() => {
      const locked = document.body.style.overflow === 'hidden' || document.documentElement.style.overflow === 'hidden';
      if (locked) lenis.stop();
      else lenis.start();
    });
    lockObserver.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    lockObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

    // In-page anchor links glide instead of jumping.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href')!.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -90 });
      history.replaceState(null, '', `#${id}`);
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      lockObserver.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Scroll progress bar.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
    });
    return () => st.kill();
  }, []);

  // Page animations, rebuilt on every navigation.
  const firstRun = useRef(true);
  useEffect(() => {
    // Keep Lenis in step with Next's scroll-to-top on navigation (not on first load, which may carry a #hash).
    if (!firstRun.current && !window.location.hash) lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    firstRun.current = false;
    const mm = gsap.matchMedia();
    let splits: SplitText[] = [];

    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)' },
      (ctx) => {
        const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
        if (!motion) return;
        const main = document.querySelector('main');
        if (!main) return;
        const q = <T extends Element = HTMLElement>(sel: string) => Array.from(main.querySelectorAll<T & Element>(sel)) as T[];
        const ease = 'power3.out';

        // Headings: words rise out of a mask.
        q<HTMLElement>('section h2:not([data-anim="none"]), [data-anim="heading"]').forEach((h) => {
          if (h.closest('[data-anim="hscroll"] [data-hscroll-track]')) return;
          const split = SplitText.create(h, { type: 'words', mask: 'words', aria: 'auto' });
          splits.push(split);
          gsap.from(split.words, {
            yPercent: 110,
            duration: 0.9,
            ease,
            stagger: 0.045,
            scrollTrigger: { trigger: h, start: 'top 88%', once: true },
          });
        });

        q<HTMLElement>('[data-anim="fade"]').forEach((el) => {
          gsap.from(el, {
            y: 44,
            autoAlpha: 0,
            duration: 1,
            ease,
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });

        q<HTMLElement>('[data-anim="stagger"]').forEach((el) => {
          const items = Array.from(el.children);
          if (!items.length) return;
          gsap.from(items, {
            y: 56,
            autoAlpha: 0,
            duration: 0.95,
            ease,
            stagger: { each: 0.09, from: 'start' },
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
        });

        q<HTMLElement>('[data-anim="clip"]').forEach((el) => {
          const img = el.querySelector('img');
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
          tl.from(el, { clipPath: 'inset(14% 14% 14% 14% round 28px)', duration: 1.3, ease: 'expo.out' });
          if (img) tl.from(img, { scale: 1.25, duration: 1.6, ease: 'expo.out' }, 0);
        });

        q<HTMLElement>('[data-anim="parallax"]').forEach((el) => {
          const img = el.querySelector('img, video');
          if (!img) return;
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.16 },
            { yPercent: 8, scale: 1.16, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }
          );
        });

        q<HTMLElement>('[data-anim="hero-parallax"]').forEach((el) => {
          const media = el.querySelector('[data-hero-media]');
          const copy = el.querySelector('[data-hero-copy]');
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } });
          if (media) tl.to(media, { yPercent: 18, ease: 'none' }, 0);
          if (copy) tl.to(copy, { yPercent: -12, autoAlpha: 0.2, ease: 'none' }, 0);
        });

        q<HTMLElement>('[data-anim="draw"]').forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 1.4,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });

        // Pinned sideways scroll, desktop only; phones keep the native swipe row.
        if (desktop) {
          q<HTMLElement>('[data-anim="hscroll"]').forEach((section) => {
            const track = section.querySelector<HTMLElement>('[data-hscroll-track]');
            if (!track) return;
            const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
            gsap.to(track.children, {
              x: () => -distance(),
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });
          });

          // Buttons that lean towards the cursor.
          const magnets = q<HTMLElement>('[data-magnetic]');
          const handlers = magnets.map((el) => {
            const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
            const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
            const move = (e: MouseEvent) => {
              const r = el.getBoundingClientRect();
              xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
              yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
            };
            const leave = () => {
              xTo(0);
              yTo(0);
            };
            el.addEventListener('mousemove', move);
            el.addEventListener('mouseleave', leave);
            return () => {
              el.removeEventListener('mousemove', move);
              el.removeEventListener('mouseleave', leave);
            };
          });
          return () => handlers.forEach((off) => off());
        }
      }
    );

    // Photos load after layout; re-measure once they do.
    const refresh = () => ScrollTrigger.refresh();
    const t = window.setTimeout(refresh, 400);
    window.addEventListener('load', refresh);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener('load', refresh);
      splits.forEach((s) => s.revert());
      splits = [];
      mm.revert();
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      ref={barRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left scale-x-0 bg-[#F05A28]"
    />
  );
}

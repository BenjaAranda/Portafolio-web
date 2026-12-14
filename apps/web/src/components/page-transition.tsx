'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import type { Locale } from '@/lib/model';

gsap.registerPlugin(SplitText);

type Kind = 'page' | 'language';
const coverKey = 'portfolio-transition';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Page changes play in two halves on one overlay: panels close over the old
 * page before the link navigates (exit), then open on the new one while its
 * parts rise in (entrance). Changing language uses its own sideways variant
 * that names the language being opened.
 */
export function PageTransition({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLParagraphElement>(null);
  const mounted = useRef(false);

  // Exit: hold an internal link's click, close the panels, then let the click
  // through again so the link's own handlers (scroll memory, routing) run.
  useEffect(() => {
    let releasing: HTMLAnchorElement | null = null;
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.('a');
      if (!anchor || anchor === releasing) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (reduceMotion() || !overlay.current) return;

      event.preventDefault();
      event.stopPropagation();
      const kind: Kind = anchor.hasAttribute('hreflang') ? 'language' : 'page';
      // Kept across a layout remount, so the next page knows what to open.
      sessionStorage.setItem(coverKey, kind);
      playCover(overlay.current, label.current, kind, anchor).then(() => {
        releasing = anchor;
        anchor.click();
        releasing = null;
      });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Entrance: after a client navigation, open the panels and bring the page in.
  useEffect(() => {
    const pending = sessionStorage.getItem(coverKey) as Kind | null;
    const first = !mounted.current;
    mounted.current = true;
    // A fresh page load only animates when a closed cover is waiting for it.
    if (first && !pending) return;
    sessionStorage.removeItem(coverKey);
    const el = overlay.current;
    if (!el) return;
    if (reduceMotion()) {
      gsap.set(el, { autoAlpha: 0 });
      return;
    }
    const ctx = gsap.context(() => playReveal(el, label.current, pending ?? 'page'));
    return () => ctx.revert();
  }, [pathname]);

  return (
    <div ref={overlay} className="page-transition" aria-hidden="true">
      <span className="page-transition-panel page-transition-panel--back" />
      <span className="page-transition-panel page-transition-panel--front" />
      <p ref={label} className="page-transition-label">
        {locale === 'es' ? 'English' : 'Español'}
      </p>
    </div>
  );
}

function panels(el: HTMLElement) {
  return el.querySelectorAll<HTMLElement>('.page-transition-panel');
}

function playCover(
  el: HTMLElement,
  labelEl: HTMLElement | null,
  kind: Kind,
  anchor: HTMLAnchorElement,
): Promise<void> {
  // The label names the language being opened, read from the link itself.
  if (labelEl) labelEl.textContent = kind === 'language' ? languageName(anchor) : '';
  const sideways = kind === 'language';
  return new Promise((resolve) => {
    gsap
      .timeline({ defaults: { ease: 'power4.inOut' }, onComplete: resolve })
      .set(el, { autoAlpha: 1, pointerEvents: 'auto' })
      .fromTo(
        panels(el),
        sideways ? { xPercent: -101, yPercent: 0 } : { yPercent: 101, xPercent: 0 },
        { xPercent: 0, yPercent: 0, duration: 0.55, stagger: 0.09 },
      )
      .fromTo(
        labelEl,
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' },
        '-=0.2',
      );
  });
}

function playReveal(el: HTMLElement, labelEl: HTMLElement | null, kind: Kind) {
  const sideways = kind === 'language';
  const main = document.querySelector('main');
  const parts = main
    ? gsap.utils.toArray<HTMLElement>(
        main.querySelectorAll(
          '.case-page > *, .index-page > *, .prose-page > *, .profile-identity > *, .profile-context',
        ),
      )
    : [];
  const heading = main?.querySelector<HTMLElement>('.case-page h1, .index-page h1');
  const split = heading ? SplitText.create(heading, { type: 'words', mask: 'words' }) : null;
  const rest = parts.filter((part) => part !== heading);

  // If the panels were not closed (e.g. browser back), start from covered.
  gsap.set(el, { autoAlpha: 1, pointerEvents: 'none' });
  gsap.set(panels(el), { xPercent: 0, yPercent: 0 });

  return gsap
    .timeline({
      defaults: { ease: 'power4.inOut' },
      onComplete: () => {
        gsap.set(el, { autoAlpha: 0 });
        split?.revert();
      },
    })
    .to(labelEl, { autoAlpha: 0, y: -16, duration: 0.25, ease: 'power2.in' })
    .to(
      [...panels(el)].reverse(),
      sideways
        ? { xPercent: 101, duration: 0.6, stagger: 0.08 }
        : { yPercent: -101, duration: 0.6, stagger: 0.08 },
      sideways ? '<' : '<0.05',
    )
    .from(
      rest,
      {
        autoAlpha: 0,
        y: sideways ? 0 : 36,
        x: sideways ? 28 : 0,
        duration: 0.7,
        stagger: 0.05,
        ease: 'power3.out',
      },
      '-=0.35',
    )
    .from(
      split?.words ?? [],
      { yPercent: 110, duration: 0.8, stagger: 0.06, ease: 'power4.out' },
      '<0.05',
    );
}

function languageName(anchor: HTMLAnchorElement) {
  return anchor.hreflang === 'en' ? 'English' : 'Español';
}

'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

type Kind = 'page' | 'language';
const coverKey = 'portfolio-transition';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Page changes play in two halves on one overlay: a cover closes over the old
 * page before the link navigates (exit), then opens on the new one while its
 * parts rise in (entrance). Changing language uses a quicker fade that names
 * the language being opened.
 */
export function PageTransition() {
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
      const origin = { x: event.clientX, y: event.clientY };
      playCover(overlay.current, label.current, kind, anchor, origin).then(() => {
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
      <p ref={label} className="page-transition-label" />
    </div>
  );
}

function panel(el: HTMLElement, kind: Kind) {
  return el.querySelector<HTMLElement>(
    kind === 'language' ? '.page-transition-panel--front' : '.page-transition-panel--back',
  );
}

/** Exit. Pages: an accent circle grows from where the link was tapped.
 *  Language: a quick fade to a plain screen naming the language. */
function playCover(
  el: HTMLElement,
  labelEl: HTMLElement | null,
  kind: Kind,
  anchor: HTMLAnchorElement,
  origin: { x: number; y: number },
): Promise<void> {
  if (labelEl) labelEl.textContent = kind === 'language' ? languageName(anchor) : '';
  const cover = panel(el, kind);
  return new Promise((resolve) => {
    const tl = gsap
      .timeline({ onComplete: resolve })
      .set(el, { autoAlpha: 1, pointerEvents: 'auto' })
      .set(el.querySelectorAll('.page-transition-panel'), { autoAlpha: 0 });
    if (kind === 'language') {
      tl.set(cover, { autoAlpha: 0, clipPath: 'none' })
        .to(cover, { autoAlpha: 1, duration: 0.18, ease: 'power1.out' })
        .fromTo(
          labelEl,
          { autoAlpha: 0, scale: 0.94 },
          { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'power2.out' },
          '<0.05',
        );
    } else {
      // A radius that reaches the farthest corner from the tap point.
      const radius = Math.hypot(
        Math.max(origin.x, innerWidth - origin.x),
        Math.max(origin.y, innerHeight - origin.y),
      );
      const at = `at ${origin.x}px ${origin.y}px`;
      tl.set(cover, { autoAlpha: 1 }).fromTo(
        cover,
        { clipPath: `circle(0px ${at})` },
        { clipPath: `circle(${radius}px ${at})`, duration: 0.42, ease: 'power2.in' },
      );
    }
  });
}

/** Entrance. Pages: the cover wipes up and the page rises in quickly.
 *  Language: the plain screen fades away. */
function playReveal(el: HTMLElement, labelEl: HTMLElement | null, kind: Kind) {
  const language = kind === 'language';
  const cover = panel(el, kind);
  const main = document.querySelector('main');
  const parts = main
    ? gsap.utils.toArray<HTMLElement>(
        main.querySelectorAll(
          '.case-page > *, .index-page > *, .prose-page > *, .profile-identity > *, .profile-context',
        ),
      )
    : [];

  // If the cover was not shown (e.g. browser back), start from covered.
  gsap.set(el, { autoAlpha: 1, pointerEvents: 'none' });
  gsap.set(el.querySelectorAll('.page-transition-panel'), { autoAlpha: 0 });
  gsap.set(cover, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)' });
  if (language && labelEl) {
    // The label is set here, not by React, so a re-render can't change it.
    labelEl.textContent = document.documentElement.lang === 'en' ? 'English' : 'Español';
    gsap.set(labelEl, { autoAlpha: 1, scale: 1 });
  }

  const tl = gsap.timeline({ onComplete: () => void gsap.set(el, { autoAlpha: 0 }) });
  if (language) {
    tl.to(labelEl, { autoAlpha: 0, duration: 0.15, ease: 'power1.in' }).to(
      cover,
      { autoAlpha: 0, duration: 0.25, ease: 'power1.out' },
      '<0.05',
    );
  } else {
    tl.to(cover, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.45, ease: 'power3.inOut' });
  }
  return tl.from(
    parts,
    {
      autoAlpha: 0,
      y: language ? 0 : 18,
      duration: 0.45,
      stagger: 0.03,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
    },
    language ? '<' : '-=0.3',
  );
}

function languageName(anchor: HTMLAnchorElement) {
  return anchor.hreflang === 'en' ? 'English' : 'Español';
}

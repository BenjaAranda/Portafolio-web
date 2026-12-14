'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

type Kind = 'page' | 'language';
const pendingKey = 'portfolio-transition';
const labelKey = 'portfolio-transition-label';
const classes: Record<Kind, string> = {
  page: 'is-leaving-page',
  language: 'is-switching-language',
};
// How long the old page takes to fade before the link navigates.
const exitMs: Record<Kind, number> = { page: 180, language: 460 };

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Light page transitions. Leaving: the page content fades up and out (CSS on
 * a class of <html>, which survives the layout re-mounting on ES/EN). For a
 * language change the language's name shows in the middle meanwhile.
 * Arriving: the new page's parts rise in with GSAP.
 */
export function PageTransition() {
  const pathname = usePathname();
  const mounted = useRef(false);

  // Exit: hold an internal link's click, fade the page, then let the click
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
      if (reduceMotion()) return;

      event.preventDefault();
      event.stopPropagation();
      const kind: Kind = anchor.hasAttribute('hreflang') ? 'language' : 'page';
      const root = document.documentElement;
      root.dataset.switchLabel = anchor.hreflang === 'en' ? 'English' : 'Español';
      sessionStorage.setItem(labelKey, root.dataset.switchLabel);
      root.classList.add(classes[kind]);
      sessionStorage.setItem(pendingKey, kind);
      window.setTimeout(() => {
        releasing = anchor;
        anchor.click();
        releasing = null;
      }, exitMs[kind]);
      // Never leave the page hidden if the navigation does not happen.
      window.setTimeout(() => {
        if (sessionStorage.getItem(pendingKey)) finish();
      }, 4000);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Entrance: after a client navigation, bring the new page's parts in.
  useEffect(() => {
    const pending = sessionStorage.getItem(pendingKey) as Kind | null;
    const first = !mounted.current;
    mounted.current = true;
    if (first && !pending) return;
    const main = document.querySelector('main');
    const parts = main
      ? gsap.utils.toArray<HTMLElement>(
          main.querySelectorAll(
            '.case-page > *, .index-page > *, .prose-page > *, .profile-identity > *, .profile-context',
          ),
        )
      : [];
    if (reduceMotion() || !parts.length) {
      finish();
      return;
    }
    const language = pending === 'language';
    const root = document.documentElement;
    // Lets the rest of the page fade back in as slowly as it faded out.
    if (language) {
      root.classList.add('is-language-in');
      // The new layout may drop the attribute: put the name back so it can
      // fade out instead of vanishing at once.
      root.dataset.switchLabel = sessionStorage.getItem(labelKey) ?? '';
    }
    const settle = window.setTimeout(() => root.classList.remove('is-language-in'), 1000);
    const ctx = gsap.context(() => {
      gsap.set(parts, { autoAlpha: 0 });
      finish();
      // Language: a gentle fade that starts while the label fades away.
      gsap.fromTo(
        parts,
        { autoAlpha: 0, y: language ? 8 : 16 },
        {
          autoAlpha: 1,
          y: 0,
          delay: language ? 0.18 : 0,
          duration: language ? 0.7 : 0.35,
          stagger: language ? 0.05 : 0.025,
          ease: language ? 'sine.out' : 'power2.out',
          clearProps: 'all',
        },
      );
    });
    return () => {
      window.clearTimeout(settle);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

function finish() {
  sessionStorage.removeItem(pendingKey);
  document.documentElement.classList.remove(...Object.values(classes));
}

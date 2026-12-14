'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import type { Locale } from '@/lib/model';
import { PortfolioLink } from './portfolio-navigation';

export function MobileCollection({
  kind,
  total,
  locale,
  children,
}: {
  kind: 'projects' | 'credentials';
  total: number;
  locale: Locale;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const [phone, setPhone] = useState(false);
  const id = useId();
  const titleId = useId();
  const grid = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  // On phones "Ver más" opens every certification in a sheet over the page.
  useEffect(() => {
    const query = window.matchMedia('(max-width: 760px)');
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const overlay = kind === 'credentials' && phone && expanded;
  const animating = useRef(false);
  const collapseRef = useRef<() => void>(() => undefined);

  // The extra certifications rise in when shown: as a sheet sliding up on
  // phones, or as cards appearing in place on larger screens.
  useEffect(() => {
    if (kind !== 'credentials' || !expanded || reduceMotion()) return;
    const sheet = root.current;
    const cards = phone
      ? grid.current?.querySelectorAll('.credential-card')
      : grid.current?.querySelectorAll('.credential-card:nth-child(n + 7)');
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      if (phone && sheet) tl.from(sheet, { yPercent: 100, duration: 0.55, ease: 'power4.out' });
      if (cards?.length)
        tl.from(
          [...cards].slice(0, 8),
          { autoAlpha: 0, y: 32, scale: 0.97, duration: 0.5, stagger: 0.05 },
          phone ? '-=0.25' : 0,
        );
    });
    return () => ctx.revert();
  }, [kind, expanded, phone]);

  // Hiding plays the same motion backwards before the cards collapse.
  const collapse = () => {
    if (animating.current) return;
    const sheet = root.current;
    const cards = grid.current?.querySelectorAll('.credential-card:nth-child(n + 7)');
    if (reduceMotion() || (!phone && !cards?.length)) return setExpanded(false);
    animating.current = true;
    const done = () => {
      animating.current = false;
      // Collapse first, then drop the slide-out offset, so nothing flashes.
      flushSync(() => setExpanded(false));
      if (sheet) gsap.set(sheet, { clearProps: 'transform' });
    };
    if (phone && sheet) {
      gsap.to(sheet, { yPercent: 100, duration: 0.4, ease: 'power3.in', onComplete: done });
    } else {
      gsap.to([...cards!].reverse(), {
        autoAlpha: 0,
        y: 24,
        duration: 0.3,
        stagger: 0.03,
        ease: 'power2.in',
        onComplete: () => {
          gsap.set(cards!, { clearProps: 'all' });
          done();
        },
      });
    }
  };
  useEffect(() => {
    if (!overlay) return;
    const button = opener.current;
    closer.current?.focus();
    root.current?.scrollTo({ top: 0 });
    const onKey = (event: KeyboardEvent) => {
      // A certificate dialog open on top handles its own Escape.
      if (event.key === 'Escape' && !document.querySelector('.certificate-dialog[open]')) {
        collapseRef.current();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      button?.focus({ preventScroll: true });
    };
  }, [overlay]);

  useEffect(() => {
    collapseRef.current = collapse;
  });

  // Credential cards share the height of the tallest closed card, so they line
  // up without equal-height rows; opening one card's ID then grows only that card.
  useEffect(() => {
    const el = grid.current;
    if (!el || kind !== 'credentials') return;
    const measure = () => {
      el.style.removeProperty('--credential-min');
      const heights = [...el.querySelectorAll<HTMLElement>('.credential-card')]
        .filter((card) => card.offsetParent && !card.querySelector('details[open]'))
        .map((card) => card.getBoundingClientRect().height);
      if (heights.length)
        el.style.setProperty('--credential-min', `${Math.ceil(Math.max(...heights))}px`);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [kind, expanded]);
  const initial = kind === 'projects' ? 2 : 6;
  const es = locale === 'es';

  return (
    <div
      ref={root}
      className={`mobile-collection mobile-collection-${kind}`}
      data-expanded={expanded}
      role={overlay ? 'dialog' : undefined}
      aria-modal={overlay ? true : undefined}
      aria-labelledby={overlay ? titleId : undefined}
    >
      {kind === 'credentials' ? (
        <header className="credentials-sheet-header">
          <h3 id={titleId}>{es ? 'Todas las certificaciones' : 'All certifications'}</h3>
          <button
            ref={closer}
            type="button"
            className="certificate-dialog-close"
            aria-label={es ? 'Cerrar certificaciones' : 'Close certifications'}
            onClick={collapse}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>
      ) : null}
      <div ref={grid} id={id} className={kind === 'projects' ? 'project-grid' : 'credential-grid'}>
        {children}
      </div>
      {kind === 'projects' ? (
        <PortfolioLink
          className="collection-toggle"
          locale={locale}
          href={es ? '/es/proyectos' : '/en/projects'}
        >
          {es ? 'Mostrar todos los proyectos' : 'Show all projects'}
        </PortfolioLink>
      ) : total > initial ? (
        <button
          ref={opener}
          className="all-projects-button credentials-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          aria-haspopup={phone ? 'dialog' : undefined}
          onClick={() => (expanded ? collapse() : setExpanded(true))}
        >
          {expanded ? (es ? 'Ver menos' : 'See less') : es ? 'Ver más' : 'See more'}
        </button>
      ) : null}
    </div>
  );
}

function reduceMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

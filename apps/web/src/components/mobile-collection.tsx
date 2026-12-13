'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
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
  const id = useId();
  const grid = useRef<HTMLDivElement>(null);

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
  }, [kind]);
  const initial = kind === 'projects' ? 2 : 4;
  const es = locale === 'es';
  const expandLabel = es ? `Ver todas (${total})` : `View all (${total})`;

  return (
    <div className={`mobile-collection mobile-collection-${kind}`} data-expanded={expanded}>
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
          className="collection-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? (es ? 'Mostrar menos' : 'Show less') : expandLabel}
        </button>
      ) : null}
    </div>
  );
}

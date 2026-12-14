'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { copy } from '@/lib/i18n';
import type { Locale } from '@/lib/model';
import { privacyPath, projectPath } from '@/lib/routing';
import { ThemeToggle } from './theme-toggle';
import { DECK_CHANGE, DECK_GOTO } from './horizontal-deck';

const sectionIds = [
  'perfil',
  'proyectos',
  'trayectoria',
  'certificaciones',
  'capacidades',
  'contacto',
];

function initials(name?: string | null) {
  return (name || 'Portfolio')
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function Navigation({
  locale,
  name,
  cv,
}: {
  locale: Locale;
  name?: string | null;
  cv?: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const menuRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const c = copy[locale];
  const other: Locale = locale === 'es' ? 'en' : 'es';
  const segments = pathname.split('/').filter(Boolean);
  const alternate =
    segments[1] === 'proyectos' || segments[1] === 'projects'
      ? projectPath(other, segments[2] ? decodeURIComponent(segments[2]) : undefined)
      : segments[1] === 'privacidad' || segments[1] === 'privacy'
        ? privacyPath(other)
        : `/${other}`;
  const links = [
    { href: `/${locale}#perfil`, label: c.about },
    { href: `/${locale}#proyectos`, label: c.projects },
    {
      href: `/${locale}#trayectoria`,
      label: locale === 'es' ? 'Formación' : 'Education',
    },
    {
      href: `/${locale}#certificaciones`,
      label: locale === 'es' ? 'Certificaciones' : 'Certifications',
    },
    { href: `/${locale}#capacidades`, label: locale === 'es' ? 'Stack' : 'Stack' },
    { href: `/${locale}#contacto`, label: c.contact },
  ];
  const onHome = pathname === `/${locale}`;
  const tabs = useRef<HTMLElement>(null);
  // Home is a row of pages: the deck reports which one is showing.
  useEffect(() => {
    if (!onHome) return;
    const onChange = (event: Event) => setActiveSection((event as CustomEvent<string>).detail);
    window.addEventListener(DECK_CHANGE, onChange);
    return () => window.removeEventListener(DECK_CHANGE, onChange);
  }, [onHome]);
  // Keep the active tab visible in the phone tab row.
  useEffect(() => {
    const active = tabs.current?.querySelector<HTMLElement>('[aria-current="location"]');
    const row = tabs.current;
    if (!active || !row) return;
    row.scrollTo({
      left: active.offsetLeft - (row.clientWidth - active.offsetWidth) / 2,
      behavior: 'smooth',
    });
  }, [activeSection]);
  useEffect(() => {
    if (pathname !== `/${locale}` || document.querySelector('.deck')) return;
    let frame = 0;
    const updateActive = () => {
      const current = sectionIds
        .filter((id) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top <= 150;
        })
        .at(-1);
      setActiveSection(current || 'perfil');
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onScroll);
    };
  }, [pathname, locale]);
  const navigateToSection = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.split('#')[1];
    setActiveSection(id);
    setOpen(false);
    if (onHome && document.querySelector('.deck') && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      window.dispatchEvent(new CustomEvent(DECK_GOTO, { detail: id }));
    }
  };
  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          menuRef.current?.focus();
        }
      }}
    >
      <div className="shell nav-shell">
        <Link
          className="wordmark"
          href={`/${locale}`}
          onClick={() => setOpen(false)}
          aria-label={`${name || 'Portfolio'} — ${c.home}`}
        >
          <span className="brand-symbol" aria-hidden="true">
            {initials(name)}
          </span>
          <span>
            {name || 'portfolio'}
            <span className="wordmark-sub">
              {locale === 'es' ? 'Portafolio profesional' : 'Professional portfolio'}
            </span>
          </span>
        </Link>
        <nav aria-label={locale === 'es' ? 'Principal' : 'Main'} className="desktop-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                activeSection === link.href.split('#')[1] && pathname === `/${locale}`
                  ? 'location'
                  : undefined
              }
              onClick={(event) => navigateToSection(event, link.href)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Link
            className="language"
            href={alternate}
            hrefLang={other}
            lang={other}
            aria-label={other === 'en' ? 'Read in English' : 'Leer en español'}
          >
            <span className={locale === 'es' ? 'active-language' : ''}>ES</span>
            <span className="language-divider">/</span>
            <span className={locale === 'en' ? 'active-language' : ''}>EN</span>
          </Link>
          <ThemeToggle locale={locale} />
          {cv && (
            <a className="cv-link" href={cv} target="_blank" rel="noreferrer">
              {c.cv}
            </a>
          )}
          <button
            ref={menuRef}
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? c.close : c.menu}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      {onHome && (
        <nav
          ref={tabs}
          className="section-tabs"
          aria-label={locale === 'es' ? 'Secciones' : 'Sections'}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={activeSection === link.href.split('#')[1] ? 'location' : undefined}
              onClick={(event) => navigateToSection(event, link.href)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav shell"
          aria-label={locale === 'es' ? 'Móvil' : 'Mobile'}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={
                activeSection === link.href.split('#')[1] && pathname === `/${locale}`
                  ? 'location'
                  : undefined
              }
              onClick={(event) => navigateToSection(event, link.href)}
            >
              {link.label}
            </Link>
          ))}
          {cv && (
            <a className="mobile-cv-link" href={cv} target="_blank" rel="noreferrer">
              {c.cv}
            </a>
          )}
        </nav>
      )}
    </header>
  );
}

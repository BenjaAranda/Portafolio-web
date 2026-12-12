'use client';
import { useId, useRef } from 'react';
import type { Locale, Localized } from '@/lib/model';
import { local } from '@/lib/model';
import { Media } from './media';

/** Shows a certificate image in a medium-size dialog instead of a new page. */
export function CertificateViewer({
  title,
  issuer,
  image,
  locale,
}: {
  title: string;
  issuer: string;
  image: { url: string; alt: Localized };
  locale: Locale;
}) {
  const es = locale === 'es';
  const dialog = useRef<HTMLDialogElement>(null);
  const headingId = useId();
  const close = () => dialog.current?.close();
  return (
    <>
      <button
        type="button"
        className="credential-action"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {es ? 'Ver certificado' : 'View certificate'}
      </button>
      <dialog
        ref={dialog}
        className="certificate-dialog"
        aria-labelledby={headingId}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog itself.
          if (event.target === dialog.current) close();
        }}
      >
        <div className="certificate-dialog-panel">
          <header className="certificate-dialog-header">
            <div>
              <p>{issuer}</p>
              <h3 id={headingId}>{title}</h3>
            </div>
            <button
              type="button"
              className="certificate-dialog-close"
              aria-label={es ? 'Cerrar certificado' : 'Close certificate'}
              onClick={close}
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
          <Media image={image} locale={locale} sizes="(max-width: 760px) 92vw, 720px" />
          <footer className="certificate-dialog-footer">
            <p>{local(image.alt, locale)}</p>
            <a className="credential-action" href={image.url} target="_blank" rel="noreferrer">
              {es ? 'Abrir en tamaño completo' : 'Open full size'}
            </a>
          </footer>
        </div>
      </dialog>
    </>
  );
}

import type { Locale, Portfolio } from '@/lib/model';
import { local, safeUrl } from '@/lib/model';
import { isAllowedMedia } from '@/lib/media-url';
import { formatCredentialDate } from '@/lib/dates';
import { safeDocumentUrl } from '@/lib/document-url';
import { BrandMark } from './brand-mark';
import { CertificateViewer } from './certificate-viewer';
import { MobileCollection } from './mobile-collection';

// Each issuer tints its card corner with its own brand colour.
const issuerTone: Record<string, string> = {
  'Santander Open Academy': 'santander',
  'Duoc UC': 'duoc',
  'IBM Skills Network': 'ibm',
  MasterBase: 'masterbase',
  'MasterBase®': 'masterbase',
  'EF SET': 'efset',
};

export function Credentials({
  items,
  locale,
}: {
  items: Portfolio['certifications'];
  locale: Locale;
}) {
  const es = locale === 'es';
  return (
    <MobileCollection kind="credentials" total={items.length} locale={locale}>
      {items.map((cert) => {
        const verificationUrl = safeUrl(cert.url);
        const certificateUrl = safeDocumentUrl(cert.file);
        const primaryUrl = verificationUrl || certificateUrl;
        return (
          <article className="credential-card" data-issuer={issuerTone[cert.issuer]} key={cert._id}>
            <div className="credential-card-main">
              <div className="credential-issuer">
                <BrandMark name={cert.issuer} />
                <span>{cert.issuer}</span>
              </div>
              <h3>{cert.title}</h3>
              {local(cert.description, locale) ? (
                <p className="credential-description">{local(cert.description, locale)}</p>
              ) : null}
              <dl className="credential-dates">
                {cert.date ? (
                  <div>
                    <dt>{es ? 'Emisión' : 'Issued'}</dt>
                    <dd>{formatCredentialDate(cert.date, locale)}</dd>
                  </div>
                ) : null}
                {cert.expires ? (
                  <div>
                    <dt>{es ? 'Vencimiento' : 'Expires'}</dt>
                    <dd>{formatCredentialDate(cert.expires, locale)}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
            <div className="credential-card-actions">
              {cert.credentialId ? (
                <details className="credential-details">
                  <summary>{es ? 'ID de la credencial' : 'Credential ID'}</summary>
                  <p className="credential-id">{cert.credentialId}</p>
                </details>
              ) : null}
              {primaryUrl ? (
                <a className="credential-action" href={primaryUrl} target="_blank" rel="noreferrer">
                  {!verificationUrl && certificateUrl
                    ? es
                      ? 'Abrir certificado'
                      : 'Open certificate'
                    : cert.issuer === 'Duoc UC'
                      ? es
                        ? 'Validar con el ID'
                        : 'Validate using the ID'
                      : es
                        ? 'Ver credencial'
                        : 'View credential'}
                </a>
              ) : null}
              {verificationUrl && certificateUrl ? (
                <a
                  className="credential-action"
                  href={certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {es ? 'Abrir certificado' : 'Open certificate'}
                </a>
              ) : null}
              {cert.image && isAllowedMedia(cert.image.url) ? (
                <CertificateViewer
                  title={cert.title}
                  issuer={cert.issuer}
                  image={cert.image}
                  locale={locale}
                />
              ) : null}
            </div>
          </article>
        );
      })}
    </MobileCollection>
  );
}

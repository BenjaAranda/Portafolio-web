import Image from 'next/image';
import type { Locale, Localized } from '@/lib/model';
import { local } from '@/lib/model';
import { isAllowedMedia, isLocalMedia } from '@/lib/media-url';
export function Media({
  image,
  locale,
  priority = false,
  className = '',
  fullSize = false,
  sizes,
}: {
  image: { url: string; alt: Localized };
  locale: Locale;
  priority?: boolean;
  className?: string;
  fullSize?: boolean;
  sizes?: string;
}) {
  if (!isAllowedMedia(image.url)) return null;
  const localRatios: Record<string, string> = {
    '/projects/becasfind/inicio.webp': '1440 / 900',
    '/projects/becasfind/catalogo.webp': '1440 / 900',
    '/projects/becasfind/busqueda.webp': '1440 / 900',
    '/projects/becasfind/abiertas.webp': '1440 / 900',
    '/projects/becasfind/detalle.webp': '1440 / 900',
    '/projects/becasfind/movil.webp': '1440 / 900',
    '/projects/becasfind/recomendadas.webp': '1440 / 900',
    '/projects/becasfind/perfil.webp': '1440 / 900',
    '/projects/becasfind/favoritos.webp': '1440 / 900',
    '/projects/becasfind/admin-dashboard.webp': '1440 / 900',
    '/projects/becasfind/admin-catalogo.webp': '1440 / 900',
    '/projects/becasfind/admin-beca.webp': '1440 / 900',
    '/projects/levelup-react/inicio.webp': '1900 / 1073',
    '/projects/levelup-react/catalogo.webp': '1900 / 1048',
    '/projects/levelup-react/administracion.webp': '1694 / 523',
    '/projects/levelup-react/api-openapi.webp': '1692 / 1403',
    '/projects/levelup-mobile/inicio.webp': '594 / 1272',
    '/projects/levelup-mobile/filtros.webp': '576 / 1267',
    '/projects/levelup-mobile/carrito.webp': '1384 / 1022',
    '/projects/casos-prueba/reporte.webp': '1600 / 917',
    '/projects/casos-prueba/altoro-demo.webp': '1900 / 1084',
    '/projects/sivis/portada.webp': '1440 / 900',
    '/projects/sivis/portales.webp': '1440 / 900',
    '/projects/sivis/pre-registro.webp': '1440 / 900',
    '/projects/sivis/automatizacion.webp': '1440 / 900',
    '/projects/sivis/pase-qr.webp': '1440 / 900',
    '/projects/sivis/ingreso.webp': '1440 / 900',
    '/projects/sivis/notificacion.webp': '1440 / 900',
    '/projects/sivis/datos.webp': '1440 / 900',
    '/projects/sivis/diagrama.webp': '1300 / 1401',
    '/projects/departamento-t7/inspeccion.webp': '2073 / 1300',
    '/projects/departamento-t7/exterior.webp': '1440 / 900',
    '/projects/departamento-t7/referencia-plano.webp': '655 / 793',
    '/projects/portafolio-web/inicio-claro.webp': '1440 / 900',
    '/projects/portafolio-web/inicio-oscuro.webp': '1440 / 900',
    '/projects/portafolio-web/proyectos-oscuro.webp': '1440 / 900',
    '/projects/portafolio-web/certificaciones-claro.webp': '1440 / 900',
    '/projects/portafolio-web/capacidades-oscuro.webp': '1440 / 900',
    '/projects/portafolio-web/caso-claro.webp': '1440 / 900',
    '/projects/portafolio-web/movil.webp': '1440 / 900',
    '/projects/portafolio-web/contacto-claro.webp': '1440 / 900',
    '/projects/casos-prueba/business-flow.webp': '16 / 9',
    '/projects/casos-prueba/traceability.webp': '16 / 9',
    '/projects/casos-prueba/quality-metrics.webp': '16 / 9',
  };
  return (
    <div
      className={`media ${className}`}
      style={fullSize ? { aspectRatio: localRatios[image.url] } : undefined}
    >
      <Image
        src={image.url}
        unoptimized={isLocalMedia(image.url)}
        alt={local(image.alt, locale)}
        fill
        sizes={
          sizes || (image.url.startsWith('/profile/') ? '230px' : '(max-width: 760px) 100vw, 65vw')
        }
        loading={priority ? 'eager' : 'lazy'}
      />
    </div>
  );
}

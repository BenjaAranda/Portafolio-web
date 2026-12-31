# Configuración y publicación

## Sanity

1. Crear un proyecto Sanity Free, dataset público `production`, y conservar solo el administrador autorizado. Activar segundo factor en el proveedor de identidad.
2. Copiar `apps/studio/.env.example` a `.env.local` en esa misma carpeta y completar el ID del proyecto.
3. Ejecutar `npm run studio`. Añadir el origen local exacto en CORS cuando Sanity lo solicite. No usar comodines con credenciales.
4. Para una instancia nueva, ejecutar una sola vez `npm run import:seed --workspace @portfolio/studio`. Importa los contenidos revisados y sus imágenes locales. Conserva cualquier documento que ya exista con el mismo ID y nunca reemplaza cambios editoriales. Revisar los documentos publicados en Studio; el correo y el CV en español actuales ya están cargados en el dataset de producción.
5. Desplegar Studio con `npm run deploy --workspace @portfolio/studio`. Ese comando publica el administrador en Sanity; requiere login.

El ID de proyecto es público. Las contraseñas, tokens y secretos no deben guardarse en documentos del CMS ni en Git.

## Next.js local

Copiar `apps/web/.env.example` a `apps/web/.env.local` y establecer `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SITE_URL`. Reiniciar después de modificar variables.

Sin ID se usa la vista inicial. Con ID se exige contenido válido de Sanity; un error de conexión o contrato debe corregirse, no ocultarse.

## Vercel

1. Subir el repositorio a GitHub.
2. Importarlo a Vercel con framework Next.js, Root Directory `apps/web` y Node 22.x. Mantener instalación automática desde el workspace raíz y habilitar acceso a archivos fuera de Root Directory si Vercel lo solicita.
3. Configurar variables del archivo de ejemplo por entorno. No usar un token de escritura.
4. Mantener `SITE_READY=false` durante preparación. Los previews de Vercel permanecen noindex aunque se copie `true`.
5. Vercel usa automáticamente su dominio de producción como origen canónico. Al conectar un dominio propio, establecer `SITE_URL` con ese origen HTTPS y volver a desplegar.
6. Probar build, metadata, CV, contacto, enlaces y publicación CMS antes de activar `SITE_READY=true` en producción y volver a desplegar.

Vercel Hobby queda sujeto a sus condiciones personales/no comerciales y cuotas actuales. El proyecto `portafolio-web` está desplegado con contenido de Sanity y conectado al repositorio `BenjaAranda/Portafolio-web`, con `main` como rama de producción. Production usa `SITE_READY=true`, así que el sitio es indexable; los previews siguen noindex.

La dirección oficial es `https://benjaminaranda.dev` (`www` redirige a ella). En Production, `SITE_URL` debe conservar ese mismo origen, sin `/` final, para metadata, sitemap y enlaces canónicos. La dirección anterior de `vercel.app` sigue funcionando sin redirección: `apps/web/vercel.json` reasigna ese alias automáticamente a cada despliegue.

## Formulario de contacto

El formulario React envía mensajes mediante Formspree (`xvkglanb`) directamente desde el navegador. Incluye nombre, correo, asunto y mensaje, validación y estados de envío. La dirección de correo abre la redacción de Gmail con el destinatario preparado; junto a ella se muestra una indicación y un botón explícito. También se conserva la opción de copiar el correo. El identificador del formulario es público; no requiere clave secreta ni dominio propio.

La política CSP autoriza la conexión a `https://formspree.io`. Verificar en el panel de Formspree que las notificaciones están configuradas para el correo correcto y realizar un envío de prueba desde la página publicada antes de considerar la entrega confirmada.

## Webhook

En Sanity Manage, crear un webhook HTTPS dirigido a `https://TU-DOMINIO/api/revalidate`, dataset `production`, métodos Create/Update/Delete. Excluir drafts (dejar desactivada la opción de disparar por borradores).

Filtro GROQ:

```
_type in ["siteSettings", "profile", "project", "skillGroup", "experience", "education", "certification"] && !(_id in path("drafts.**"))
```

Proyección GROQ:

```
{ "_type": coalesce(after()._type, before()._type) }
```

Configurar un secreto aleatorio fuerte en el webhook y el mismo valor en `SANITY_WEBHOOK_SECRET` de Vercel. No agregarlo a la URL ni al CMS. El endpoint rechaza firmas inválidas, JSON inválido y tipos ajenos al contenido. Usa la cadena original del cuerpo para comprobar la firma.

La proyección con `before()` cubre retiradas y eliminaciones. El webhook `Portafolio web - revalidacion` está creado y una edición de prueba obtuvo respuesta HTTP 200 con `{"revalidated":true}`. Su cabecera de bypass permite alcanzar el despliegue protegido de Vercel sin exponer el secreto de firma. El pequeño portfolio utiliza una etiqueta global: invalidar todo el contenido evita desincronizar el índice, tarjetas, metadata y páginas de casos. Sin webhook, las lecturas se revalidan después de una hora cuando hay tráfico.

## Analytics

Opcional: configurar `CLOUDFLARE_ANALYTICS_TOKEN`. Se carga solo con `SITE_READY=true` fuera de preview. El aviso de privacidad refleja la activación real. No hay eventos personalizados ni cookies publicitarias.

## Pendientes de contenido

Preparar el CV en inglés y revisar la versión inglesa y el contenido editorial. Hay un respaldo de Sanity en `backups/` (excluido de Git). Noindex es una indicación a buscadores y no un control de acceso; usar Deployment Protection de Vercel si se necesita una preview privada.

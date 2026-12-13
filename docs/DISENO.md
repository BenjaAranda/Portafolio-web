# Sistema de diseño

Estética inspirada en la limpieza de Apple: tipografía del sistema, mucho aire, un solo color de acción y superficies que se separan por luminosidad en vez de por bordes gruesos. Todos los valores viven como variables en `apps/web/src/app/globals.css`; los componentes no usan colores sueltos.

## Temas

El modo claro es el predeterminado. El botón sol/luna del encabezado cambia a modo oscuro y lo recuerda en `localStorage` (`portfolio-theme`). Un script en `<head>` aplica el tema antes del primer pintado para evitar parpadeos, y el `<html>` no recibe `data-theme` desde React, así que cambiar entre ES y EN conserva el tema elegido.

| Rol              | Oscuro    | Claro     |
| ---------------- | --------- | --------- |
| Fondo            | `#000000` | `#ffffff` |
| Fondo elevado    | `#0a0a0b` | `#f5f5f7` |
| Superficie       | `#161617` | `#ffffff` |
| Superficie 2     | `#1d1d1f` | `#f5f5f7` |
| Texto            | `#f5f5f7` | `#1d1d1f` |
| Texto secundario | `#a1a1a6` | `#5e5e63` |
| Texto terciario  | `#8e8e93` | `#6e6e73` |
| Acento (enlaces) | `#2997ff` | `#0066cc` |
| Acento (botones) | `#0071e3` | `#0071e3` |
| Éxito            | `#30d158` | `#1a7f37` |

Todas las combinaciones de texto cumplen WCAG AA (4,5:1), comprobado con axe en ambos modos.

## Tipografía, forma y movimiento

- Fuente del sistema (SF Pro en Apple, Segoe UI en Windows). Titulares con tracking negativo y interlineado ajustado; cuerpo cerca de 0.
- Radios: 12 / 18 / 24 px y botones en píldora.
- Encabezado translúcido (`backdrop-filter`) con el contenido desplazándose por debajo.
- Retroalimentación al presionar (`scale(0.97)`), transiciones cortas sin rebote, respeto a `prefers-reduced-motion`, `prefers-reduced-transparency` y `prefers-contrast`.

## Composición elegida

```text
Nombre y navegación
Presentación personal     Sobre mí y formación
Proyectos                Acceso al índice
Capacidades              Tecnologías por área
Certificaciones          Institución y verificación
Formación                Programa y estado
Contacto y CV cuando estén disponibles
```

Se descartó una ficha duplicada junto a un eslogan: repetía el nombre y priorizaba decoración. El nombre pasa a ser el título principal. La versión móvil apila la presentación y el contexto.

## Criterios

No numerar secciones que no son pasos. No usar cifras de experiencia inventadas, barras de nivel ni certificaciones ficticias. Estados vacíos explícitos. Datos reales del CMS cuando exista conexión. Un único acento, sin movimiento automático ni ornamentos abstractos.

# Revisión de diseño y contenido

Dirección: portafolio de un Analista Programador junior titulado, con evidencias de proyectos, formación y trabajo. No una página promocional de servicios.

Paleta: blanco #ffffff, azul profundo #183a4b, tinta #243746, verde petróleo #176d72, menta #b4e8dc y gris claro #f1f5f6. Segoe UI para títulos, cuerpo e interfaz. Se eliminan titulares serif aislados para mantener consistencia.

Composición, alineada a la izquierda:

```text
Identidad, especialidad y contacto | retrato, formación y ubicación
Cuatro proyectos en cuadrícula 2×2 con capturas reales
Categoría, descripción, tecnologías y enlaces alineados en cada tarjeta
Stack organizado en categorías y estado de aprendizaje
Credenciales con logo, fechas, evidencia y enlace disponible
Formación y trayectoria cronológica
Contacto
```

Se incorporó el retrato facilitado por el propietario al panel «Sobre mí», sin retoques de contenido. Se priorizan las capturas reales; los logos pequeños identifican instituciones, tecnologías y enlaces externos, no representan niveles de dominio. Las tarjetas se muestran en dos columnas parejas en escritorio y una en móvil; ningún proyecto queda aislado en una fila final. Sin porcentajes de habilidad, métricas inventadas ni frases motivacionales.

Fuentes: LinkedIn del propietario, documentos previos, repositorios públicos y las dos imágenes entregadas por el propietario. La sesión visible permite leer el perfil; no se copian contactos, sugerencias de personas ni datos de la cuenta que inició sesión. El propietario confirmó conservar julio como final del período de MasterBase.

## Perla, la mascota del pie de página

Perla es la gata romana del propietario, dibujada en píxel. Vive sobre la línea que separa el contacto del pie: camina, duerme en su cama, come, toma agua, sigue el cursor, recibe cariño a los 1,85 segundos y se enoja con un clic. No habla; solo lleva la leyenda "Mi gata Perla".

- `components/mascot.tsx` la conecta con la página y `lib/perla.ts` contiene su comportamiento. Los dibujos están en `public/mascot/`.
- El lienzo nunca captura el puntero, así que los enlaces que quedan detrás siguen funcionando.
- El código y las imágenes se cargan al acercarse al pie, y la animación se detiene fuera de pantalla.
- Con `prefers-reduced-motion` no camina ni salta.
- En pantallas táctiles una zona invisible (`.mascot-touch`) la sigue. Un toque la enoja, frotarla hacia los lados es hacerle cariño, mantener el dedo la levanta y un toque en el piso la llama. Deslizar hacia arriba o abajo sobre ella sigue desplazando la página.
- En celulares pasa por detrás del botón "Abrir en Gmail".

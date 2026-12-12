'use client';
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="es">
      <body
        style={{
          fontFamily: 'system-ui',
          padding: '10vw',
          background: '#000000',
          color: '#f5f5f7',
        }}
      >
        <h1>Contenido temporalmente no disponible</h1>
        <p>Content temporarily unavailable. Please try again shortly.</p>
        <button onClick={reset}>Reintentar / Try again</button>
      </body>
    </html>
  );
}

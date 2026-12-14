// Site symbol: a lowercase "b" with a dot in the theme accent colour
// (blue in light mode, yellow in dark mode). Same drawing as src/app/icon.svg.
export function BrandSymbol() {
  return (
    <span className="brand-symbol" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="28" height="28" focusable="false">
        <path
          className="brand-symbol-letter"
          transform="translate(15.14 47) scale(0.0205 -0.0205)"
          d="M786 -16C1034 -16 1234 179 1234 558C1234 950 1023 1132 788 1132C610 1132 514 1027 472 926H464V1490H115V0H460V181H472C516 80 615 -16 786 -16ZM667 256C534 256 456 375 456 558C456 743 534 859 667 859C802 859 875 740 875 558C875 376 801 256 667 256Z"
        />
        <circle className="brand-symbol-dot" cx="46" cy="43" r="5" />
      </svg>
    </span>
  );
}

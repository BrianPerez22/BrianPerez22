export function renderChispaCatchAnimation(): string {
  const vortexDuration = '12s';

  const petals = [
    ['#F8F3D0', '.8', '.82', '8.4s', 'M 126 116 L 590 284 L 344 328 L 70 180 L 426 72 L 126 116'],
    ['#E8FF43', '.72', '.68', '9.1s', 'M 278 82 L 604 216 L 452 326 L 78 286 L 148 72 L 278 82'],
    ['#FFFDF0', '.68', '.76', '8.8s', 'M 402 316 L 610 270 L 548 72 L 118 92 L 402 316'],
    ['#DDF575', '.8', '.62', '9.7s', 'M 516 102 L 606 304 L 268 328 L 70 144 L 516 102'],
    ['#F7EAA5', '.74', '.7', '8.2s', 'M 198 308 L 72 236 L 188 72 L 594 152 L 198 308'],
    ['#E8FF43', '.65', '.82', '9.4s', 'M 344 74 L 596 282 L 318 328 L 70 210 L 344 74'],
    ['#FFFDF0', '.8', '.58', '8.6s', 'M 586 182 L 482 326 L 74 280 L 136 72 L 586 182'],
    ['#E8FF43', '.6', '.76', '9.9s', 'M 86 274 L 72 116 L 356 72 L 610 222 L 86 274'],
    ['#F8F3D0', '.72', '.64', '8.9s', 'M 246 72 L 604 180 L 420 328 L 70 248 L 246 72'],
    ['#E8FF43', '.7', '.56', '9.3s', 'M 458 326 L 76 274 L 182 72 L 610 154 L 458 326'],
    ['#FFFDF0', '.62', '.72', '8.7s', 'M 610 246 L 294 328 L 70 174 L 454 72 L 610 246'],
    ['#DDF575', '.76', '.66', '9.6s', 'M 156 72 L 574 118 L 606 304 L 250 328 L 156 72']
  ];

  const petalElements = petals.map(([color, opacity, scale, duration, path], index) => `
    <g fill="${color}" opacity="${opacity}">
      <animateMotion dur="${duration}" repeatCount="indefinite" calcMode="linear" path="${path}"/>
      <use href="#petal" transform="rotate(${index * 29}) scale(${scale})"/>
    </g>`).join('');

  return `<svg viewBox="0 0 680 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="scene-title scene-description">
  <title id="scene-title">Chispa Catch — margaritas, pétalos y espinas</title>
  <desc id="scene-description">Una flor amarilla, margaritas, pétalos sueltos, espinas y destellos rebotan dentro de una arena oscura. A intervalos, todos giran brevemente alrededor de un punto invisible. Animación decorativa, no interactiva.</desc>
  <defs>
    <radialGradient id="arena-bg" cx="48%" cy="42%" r="75%">
      <stop offset="0" stop-color="#181A0D"/>
      <stop offset=".72" stop-color="#0D0F09"/>
      <stop offset="1" stop-color="#080907"/>
    </radialGradient>
    <linearGradient id="arena-edge" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F3FF83" stop-opacity=".58"/>
      <stop offset=".48" stop-color="#E8FF43" stop-opacity=".2"/>
      <stop offset="1" stop-color="#F3FF83" stop-opacity=".46"/>
    </linearGradient>
    <filter id="soft-glow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="4.5" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="#E8FF43" stroke-opacity=".035" stroke-width="1"/>
    </pattern>
    <clipPath id="arena-clip">
      <rect x="34" y="34" width="612" height="332" rx="14"/>
    </clipPath>
    <g id="flower">
      <g fill="#FFFDF0" stroke="#D8D8BB" stroke-opacity=".52" stroke-width=".8">
        <ellipse cy="-11" ry="8" rx="4"/>
        <ellipse cy="11" ry="8" rx="4"/>
        <ellipse cx="-11" rx="8" ry="4"/>
        <ellipse cx="11" rx="8" ry="4"/>
        <ellipse cx="-7.8" cy="-7.8" rx="4" ry="8" transform="rotate(-45 -7.8 -7.8)"/>
        <ellipse cx="7.8" cy="7.8" rx="4" ry="8" transform="rotate(-45 7.8 7.8)"/>
        <ellipse cx="7.8" cy="-7.8" rx="4" ry="8" transform="rotate(45 7.8 -7.8)"/>
        <ellipse cx="-7.8" cy="7.8" rx="4" ry="8" transform="rotate(45 -7.8 7.8)"/>
      </g>
      <circle r="6.2" fill="#F2D94E"/>
    </g>
    <path id="petal" d="M0-8C3-5 5-1 0 8-5-1-3-5 0-8Z"/>
    <g id="thorn">
      <path d="M0-15 4-5 14-9 9 0 15 7 5 6 1 16-3 6-14 10-9 1-15-6-5-5Z" fill="#FF796D" stroke="#FFC0A7" stroke-opacity=".72" stroke-width="1.2" stroke-linejoin="round"/>
      <circle r="2" fill="#FFE4D1"/>
    </g>
    <g id="spark">
      <path d="M0-8Q1-1 8 0 1 1 0 8-1 1-8 0-1-1 0-8Z" fill="#F6FF91"/>
    </g>
  </defs>

  <rect x="4" y="4" width="672" height="392" rx="22" fill="url(#arena-bg)" stroke="#343722" stroke-width="1.5"/>
  <rect x="12" y="12" width="656" height="376" rx="18" fill="none" stroke="url(#arena-edge)" stroke-width="1.2" opacity=".8"/>
  <rect x="25" y="25" width="630" height="350" rx="14" fill="url(#grid)" opacity=".72"/>
  <rect x="38" y="38" width="604" height="324" rx="12" fill="none" stroke="#E8FF43" stroke-opacity=".12"/>
  <path d="M48 54h32M48 54v32M632 54h-32M632 54v32M48 346h32M48 346v-32M632 346h-32M632 346v-32"
    fill="none" stroke="#DFFB4B" stroke-opacity=".32" stroke-width="1.4" stroke-linecap="round"/>

  <g clip-path="url(#arena-clip)">
    <g>
      <animateTransform attributeName="transform" type="rotate"
        values="0 340 200;0 340 200;360 340 200;360 340 200"
        keyTimes="0;.3;.43;1" dur="${vortexDuration}" repeatCount="indefinite" calcMode="linear"/>

      <g filter="url(#soft-glow)">
        <animateMotion dur="12s" repeatCount="indefinite" calcMode="linear"
          path="M 86 72 L 596 72 L 608 308 L 216 328 L 70 176 L 434 72 L 86 72"/>
        <use href="#flower" transform="scale(1.7)"/>
      </g>

      <g>
        <animateMotion dur="9.5s" repeatCount="indefinite" calcMode="linear"
          path="M 192 104 L 580 286 L 332 328 L 70 170 L 432 72 L 192 104"/>
        <use href="#flower" transform="scale(.82)"/>
      </g>

      <g>
        <animateMotion dur="11s" repeatCount="indefinite" calcMode="linear"
          path="M 500 112 L 606 188 L 428 326 L 70 286 L 116 72 L 500 112"/>
        <use href="#flower" transform="scale(.58)"/>
      </g>

      <g>
        <animateMotion dur="10.5s" repeatCount="indefinite" calcMode="linear"
          path="M 574 118 L 604 294 L 270 328 L 70 130 L 438 72 L 574 118"/>
        <use href="#thorn"/>
      </g>

      <g>
        <animateMotion dur="8.5s" repeatCount="indefinite" calcMode="linear"
          path="M 174 194 L 604 194 L 604 326 L 280 326 L 70 208 L 460 72 L 174 194"/>
        <use href="#spark"/>
      </g>

      <g>
        <animateMotion dur="10s" repeatCount="indefinite" calcMode="linear"
          path="M 440 250 L 604 122 L 322 72 L 70 174 L 294 328 L 548 274 L 440 250"/>
        <use href="#spark" transform="scale(.62)"/>
      </g>

      <g opacity=".44">
        <animateMotion dur="13s" repeatCount="indefinite" calcMode="linear"
          path="M 122 118 L 540 72 L 606 222 L 238 328 L 70 220 L 122 118"/>
        <circle r="2.6" fill="#E8FF43"/>
      </g>

      <g opacity=".36">
        <animateMotion dur="14s" repeatCount="indefinite" calcMode="linear"
          path="M 548 100 L 604 246 L 386 328 L 70 270 L 262 72 L 548 100"/>
        <circle r="2" fill="#FFFDF0"/>
      </g>
${petalElements}
    </g>
  </g>
</svg>`;
}

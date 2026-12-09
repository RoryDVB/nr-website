// Isometrische Boxing Zone als SVG. Gebruikt door de Concept Builder (in de browser) en de homepage (bij de build).
// Vaste, realistische opstellingen: zakken aan een rail dicht langs de wand, korte kettingen,
// één tablet per zak aan de muur, TV aan de kopse wand. Kleuren: src/styles/scenes.css.
import type { Concept } from './concept.ts';

type Cfg = Pick<Concept, 'n' | 'w' | 'l' | 'mo'> & { logo?: string };
const C = Math.cos(Math.PI / 6), S = 0.5, H = 2.6, D = 3.4, VW = 800, VH = 560;
const r = (n: number) => Math.round(n * 10) / 10;
const LICHT = { teal: 'teal', goud: 'goud', wit: 'wit' } as const;
const MODUS = { pt: 'personal training', groep: 'groepsles', challenge: 'challenge' } as const;

export function zoneSvg(cfg: Cfg): string {
  const nA = cfg.w === 2 ? Math.ceil(cfg.n / 2) : cfg.n, nC = cfg.n - nA;
  const L = Math.max(4.2, nA * 1.15 + 1.2);
  const u = Math.min((VW - 60) / ((L + D) * C), (VH - 50) / ((L + D) * S + H));
  const ox = VW / 2 + ((D - L) * C * u) / 2, oy = 25 + H * u;
  const P = (x: number, y: number, z: number): [number, number] => [r(ox + (x - y) * C * u), r(oy + (x + y) * S * u - z * u)];
  const pts = (...p: [number, number, number][]) => p.map((q) => P(...q).join(',')).join(' ');
  const line = (cls: string, a: [number, number, number], b: [number, number, number]) => {
    const [x1, y1] = P(...a), [x2, y2] = P(...b);
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  };
  const lit = (i: number) => cfg.mo !== 'pt' || i === 0;

  // Eén systeem: rail-ophanging, zak en tablet aan de muur ernaast. wallY = de wand waar hij langs hangt.
  const system = (i: number, x: number, wallY: number) => {
    const y = wallY === 0 ? 0.4 : D - 0.4, [bx, top] = P(x, y, 1.85), [, bot] = P(x, y, 0.55), [, rail] = P(x, y, 2.25);
    const bw = 0.36 * u, active = cfg.mo === 'pt' && i === 0;
    const logo = cfg.logo ? `<image href="${cfg.logo}" x="${r(bx - bw * 0.36)}" y="${r(top + bw * 0.5)}" width="${r(bw * 0.72)}" height="${r(bw * 0.72)}" preserveAspectRatio="xMidYMid meet"/>` : `<rect class="z-bagmark" x="${r(bx - bw * 0.2)}" y="${r(top + bw * 0.55)}" width="${r(bw * 0.4)}" height="${r(bw * 0.14)}" rx="1"/>`;
    return `<g class="z-system${lit(i) ? ' is-lit' : ''}${active ? ' is-active' : ''}">
      <polygon class="z-tablet" points="${pts([x + 0.42, wallY, 1.52], [x + 0.78, wallY, 1.52], [x + 0.78, wallY, 1.24], [x + 0.42, wallY, 1.24])}"/>
      <line class="z-chain" x1="${bx}" y1="${rail}" x2="${r(bx - bw * 0.32)}" y2="${top}"/><line class="z-chain" x1="${bx}" y1="${rail}" x2="${r(bx + bw * 0.32)}" y2="${top}"/>
      <rect class="z-bag" x="${r(bx - bw / 2)}" y="${top}" width="${r(bw)}" height="${r(bot - top)}" rx="${r(bw / 2)}"/>${logo}
    </g>`;
  };
  const row = (count: number, wallY: number, offset: number) => {
    const gap = (L - 1.2) / count;
    return line('z-rail', [0.3, wallY === 0 ? 0.4 : D - 0.4, 2.25], [L - 0.3, wallY === 0 ? 0.4 : D - 0.4, 2.25]) +
      Array.from({ length: count }, (_, k) => system(offset + k, 0.6 + gap * (k + 0.5), wallY)).join('');
  };

  // TV op de kopse wand (x = 0). Binnen deze groep zijn de eenheden meters: (y langs de wand, z omhoog).
  const tvY0 = D / 2 - 0.85, tvZ0 = 1.25, tvW = 1.7, tvH = 0.95;
  const bars = Array.from({ length: 5 }, (_, k) => {
    const h = [0.5, 0.72, 0.4, 0.62, 0.3][k];
    return `<rect class="z-tv-bar" x="${r(tvY0 + 0.16 + k * 0.29)}" y="${tvZ0 + 0.12}" width="0.18" height="${h}"/>`;
  }).join('');
  const rank = Array.from({ length: 4 }, (_, k) => `<rect class="z-tv-bar${k < 2 ? ` z-swap-${k ? 'b' : 'a'}` : ''}" x="${r(tvY0 + 0.14)}" y="${r(tvZ0 + 0.14 + (3 - k) * 0.185)}" width="${[1.4, 1.15, 0.9, 0.6][k]}" height="0.12"/>`).join('');
  const tv = `<g transform="matrix(${r(-C * u)},${r(S * u)},0,${r(-u)},${ox},${oy})">
    <rect class="z-tv${cfg.mo === 'pt' ? ' is-off' : ''}" x="${r(tvY0)}" y="${tvZ0}" width="${tvW}" height="${tvH}" rx="0.05"/>
    ${cfg.mo === 'groep' ? bars : cfg.mo === 'challenge' ? rank : ''}
  </g>`;

  // Eigen logo op de lange wand, in het vlak van de wand.
  const [lx, ly] = P(L / 2 - 0.6, 0, 2.35);
  const wallLogo = cfg.logo ? `<image href="${cfg.logo}" transform="matrix(${r(C * u)},${r(S * u)},0,${r(u)},${lx},${ly})" width="1.2" height="0.6" preserveAspectRatio="xMidYMid meet"/>` : '';

  const label = `Boxing Zone met ${cfg.n} systemen langs ${cfg.w === 2 ? 'twee wanden' : 'één wand'}, lichtkleur ${LICHT[cfg.l]}, modus ${MODUS[cfg.mo]}${cfg.logo ? ', met eigen logo' : ''}`;
  return `<svg class="zone zone--${cfg.l}" viewBox="0 0 ${VW} ${VH}" role="img" aria-label="${label}">
    <polygon class="z-floor" points="${pts([0, 0, 0], [L, 0, 0], [L, D, 0], [0, D, 0])}"/>
    <polygon class="z-wall z-wall--b" points="${pts([0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H])}"/>
    <polygon class="z-wall" points="${pts([0, 0, 0], [L, 0, 0], [L, 0, H], [0, 0, H])}"/>
    <g class="z-glow">${line('z-neon', [0, D, H], [0, 0, H])}${line('z-neon', [0, 0, H], [L, 0, H])}${line('z-neon z-neon--floor', [0, D, 0], [0, 0, 0])}${line('z-neon z-neon--floor', [0, 0, 0], [L, 0, 0])}${line('z-neon', [0, 0, 0], [0, 0, H])}</g>
    ${tv}${wallLogo}
    ${row(nA, 0, 0)}
    ${nC ? `${row(nC, D, nA)}<polygon class="z-wall z-wall--open" points="${pts([0, D, 0], [L, D, 0], [L, D, H], [0, D, H])}"/>` : ''}
  </svg>`;
}

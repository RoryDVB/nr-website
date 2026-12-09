// Hero-scène: een hal in één-punts perspectief, als gelaagde SVG (docs/briefing/01-homepage.md).
// Eén generator, twee camera's (desktop en mobiel). Het eindbeeld staat volledig in de SVG;
// de animatie in Hero.astro bouwt het op. Kleuren en lagen: src/styles/scenes.css.
import mark from '../assets/brand/logo-mark.svg?raw';

export interface SceneOpts {
  /** viewBox */ w: number; h: number;
  /** verdwijnpunt */ vx: number; vy: number;
  /** schaal van de achterwand in px per ruimte-eenheid */ sB: number;
  /** halve breedte van de gang */ hw: number;
  /** diepte (0..1, 1 = achterwand) per bokszak, per zijwand */ zs: number[];
  cls?: string;
}

export const DESKTOP: SceneOpts = { w: 1600, h: 900, vx: 992, vy: 440, sB: 210, hw: 1, zs: [0.5, 0.6, 0.72, 0.88], cls: 'scene--desktop' };
export const MOBILE: SceneOpts = { w: 800, h: 900, vx: 400, vy: 400, sB: 200, hw: 0.8, zs: [0.5, 0.78], cls: 'scene--mobile' };

const FLOOR = 0.62, CEIL = -0.72, RAIL = -0.4, BAG_H = 0.62, BAG_W = (BAG_H * 600) / 2080, Z0 = 0.1;
const PANELS = [0.16, 0.2, 0.26, 0.34, 0.45, 0.6, 0.8];
const r = (n: number) => Math.round(n * 10) / 10;

// Voorbeeldcijfers voor het dashboard (product-UI, geen claim). Overgenomen uit de referentie-still.
const TILES = [[33, 441, 64, 3], [29, 383, 58, 2], [44, 618, 77, 4], [25, 323, 51, 2], [38, 529, 69, 3], [30, 386, 60, 3], [41, 512, 66, 3], [36, 468, 62, 3]];
const ROWS = ['Hits', 'Force', 'Speed', 'Intensity'];

export function heroScene(o: SceneOpts): string {
  const P = (x: number, y: number, z: number) => `${r(o.vx + (x * o.sB) / z)},${r(o.vy + (y * o.sB) / z)}`;
  const poly = (cls: string, pts: [number, number, number][]) => `<polygon class="${cls}" points="${pts.map((p) => P(...p)).join(' ')}"/>`;
  const line = (cls: string, a: [number, number, number], b: [number, number, number], extra = '') => {
    const [x1, y1] = P(...a).split(','), [x2, y2] = P(...b).split(',');
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${extra}/>`;
  };
  const W = o.hw, sides = [-1, 1];

  const room = (cls: string) => `<g class="room ${cls}">
    ${poly('r-ceil', [[-W, CEIL, Z0], [W, CEIL, Z0], [W, CEIL, 1], [-W, CEIL, 1]])}
    ${poly('r-floor', [[-W, FLOOR, Z0], [W, FLOOR, Z0], [W, FLOOR, 1], [-W, FLOOR, 1]])}
    ${sides.map((s) => poly('r-wall', [[s * W, CEIL, Z0], [s * W, CEIL, 1], [s * W, FLOOR, 1], [s * W, FLOOR, Z0]])).join('')}
    ${poly('r-back', [[-W, CEIL, 1], [W, CEIL, 1], [W, FLOOR, 1], [-W, FLOOR, 1]])}
    ${sides.map((s) => poly('r-window', [[s * W, -0.5, Z0], [s * W, -0.5, 1], [s * W, -0.3, 1], [s * W, -0.3, Z0]])).join('')}
    ${poly('r-window', [[-W, -0.5, 1], [W, -0.5, 1], [W, -0.3, 1], [-W, -0.3, 1]])}
    ${sides.map((s) => PANELS.map((z) => line('r-seam', [s * W, CEIL, z], [s * W, FLOOR, z])).join('')).join('')}
    ${line('r-seam', [0, FLOOR, Z0], [0, FLOOR, 1])}${[0.2, 0.34, 0.6].map((z) => line('r-seam', [-W, FLOOR, z], [W, FLOOR, z])).join('')}
    <rect class="r-haze" x="0" y="0" width="${o.w}" height="${o.h}"/>
  </g>`;

  const lights = [0.2, 0.27, 0.37, 0.52, 0.78]
    .map((z) => poly('light', [[-0.32 * W, CEIL, z], [0.32 * W, CEIL, z], [0.32 * W, CEIL, z * 1.14], [-0.32 * W, CEIL, z * 1.14]]))
    .join('');

  const neon = (a: [number, number, number], b: [number, number, number], thin = false) => line(`neon${thin ? ' neon--thin' : ''}`, a, b, ' pathLength="1"');
  const neons = [
    ...sides.map((s) => neon([s * W, FLOOR, Z0], [s * W, FLOOR, 1])),
    neon([-W, FLOOR, 1], [W, FLOOR, 1]),
    ...sides.map((s) => neon([s * W, FLOOR, 1], [s * W, CEIL, 1], true)),
    neon([-W, CEIL, 1], [W, CEIL, 1], true),
    ...sides.map((s) => neon([s * W, CEIL, 1], [s * W, CEIL, Z0], true)),
  ].join('');

  const leds = sides
    .map((s) => PANELS.slice(2).map((z) => line('led', [s * W, -0.56, z], [s * W, FLOOR, z]) + line('led led--mirror', [s * W, FLOOR, z], [s * W, FLOOR + 0.5, z])).join(''))
    .join('');

  const rx = W - 0.2;
  const rails = sides.map((s) => line('rail', [s * rx, RAIL, o.zs[0] * 0.82], [s * rx, RAIL, Math.min(0.96, o.zs[o.zs.length - 1] * 1.08)])).join('');
  // Ver naar dichtbij tekenen, zodat de voorste zakken bovenop liggen.
  const depth = [...o.zs].sort((a, b) => b - a);
  const tablets = sides
    .map((s) => depth.map((z) => {
      const a = z * 0.985, b = z * 0.925;
      return `<g class="tablet">${poly('tablet__body', [[s * W, -0.13, a], [s * W, -0.13, b], [s * W, 0.03, b], [s * W, 0.03, a]])}${poly('tablet__screen', [[s * W, -0.115, a * 0.994], [s * W, -0.115, b * 1.006], [s * W, 0.015, b * 1.006], [s * W, 0.015, a * 0.994]])}</g>`;
    }).join(''))
    .join('');
  const bags = sides
    .map((s) => depth.map((z) => {
      const sc = o.sB / z, w = BAG_W * sc, cx = o.vx + s * rx * sc, top = o.vy + RAIL * sc;
      return `<g class="bag" data-ox="${r(cx)}" data-oy="${r(top)}"><image href="/media/product/nr-bokszak.webp" x="${r(cx - w / 2)}" y="${r(top)}" width="${r(w)}" height="${r(BAG_H * sc)}"/></g>`;
    }).join(''))
    .join('');

  // TV met teamchallenge-dashboard op de achterwand. Ontwerp op 500x200, geschaald naar de wand.
  const n = o.zs.length * 2, cols = n > 4 ? 5 : 3, fs = cols === 5 ? 9.5 : 13;
  const tvHalf = Math.min(0.55, W * 0.52), tvW = 2 * tvHalf * o.sB, tvX = o.vx - tvW / 2, tvY = o.vy - 0.42 * o.sB;
  const tw = (500 - 12 - (cols - 1) * 6) / cols, th = 74;
  const tile = (i: number, label: string[], vals: number[], total = false) => {
    const x = 6 + (i % cols) * (tw + 6), y = 44 + Math.floor(i / cols) * (th + 6);
    return `<g transform="translate(${r(x)},${y})"><rect class="tv-tile${total ? ' tv-tile--total' : ''}" width="${r(tw)}" height="${th}" rx="5"/>${label
      .map((l, k) => `<text class="tv-label${total ? ' tv-on-teal' : ''}" x="7" y="${17 + k * 16}" font-size="${fs}">${l}</text><text class="tv-num${total ? ' tv-on-teal' : ''}" x="${r(tw - 7)}" y="${17 + k * 16}" font-size="${fs}" text-anchor="end" data-to="${vals[k]}">${vals[k]}</text>`)
      .join('')}</g>`;
  };
  const used = TILES.slice(0, n);
  const sum = (k: number) => used.reduce((t, v) => t + v[k], 0);
  const totals = [sum(0), sum(1), Math.round(sum(2) / n), Math.round(sum(3) / n)];
  const tv = `<ellipse class="tv-glow" cx="${r(o.vx)}" cy="${r(tvY + tvW * 0.2)}" rx="${r(tvW * 0.75)}" ry="${r(tvW * 0.32)}"/>
  <g class="tv" transform="translate(${r(tvX)},${r(tvY)}) scale(${r((tvW / 500) * 1000) / 1000})">
    <rect class="tv-frame" x="-4" y="-4" width="508" height="208" rx="8"/>
    <text class="tv-timer" x="250" y="30" font-size="24" text-anchor="middle" data-timer>00:01:43</text>
    ${tile(0, ['Total hits', 'Total force', 'Avg. speed', 'Avg. intensity'].map((l) => (cols === 5 ? l.replace('Total ', 'Tot. ').replace('Avg. ', 'Gem. ') : l)), totals, true)}
    ${used.map((v, i) => tile(i + 1, ROWS, v)).join('')}
    <rect class="tv-off" x="-4" y="-4" width="508" height="208" rx="8"/>
  </g>`;

  const lw = 0.3 * o.sB, lh = (lw * 386.67) / 626;
  const brand = `<g class="brand">${mark.replace('<svg', `<svg x="${r(o.vx - lw / 2)}" y="${r(o.vy - 0.68 * o.sB)}" width="${r(lw)}" height="${r(lh)}"`).replace(/ role="img" aria-label="[^"]*"/, '')}</g>`;

  return `<svg class="scene ${o.cls ?? ''}" viewBox="0 0 ${o.w} ${o.h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"
    data-vx="${o.vx}" data-vy="${o.vy}" data-tvx="${r(o.vx)}" data-tvy="${r(tvY + tvW * 0.2)}">
    <defs><radialGradient id="haze-${o.cls}" cx="${o.vx / o.w}" cy="${o.vy / o.h}" r="0.5"><stop offset="0" style="stop-color:var(--ink-0)" stop-opacity=".5"/><stop offset="1" style="stop-color:var(--ink-0)" stop-opacity="0"/></radialGradient></defs>
    <g class="cam">
      ${room('room--grey').replace('class="r-haze"', `class="r-haze" fill="url(#haze-${o.cls})"`)}
      ${room('room--dark').replace(/<rect class="r-haze"[^>]*>/, '')}
      <g class="lights">${lights}</g>
      <g class="neons">${neons}</g>
      <g class="leds">${leds}</g>
      ${tv}${brand}
      <g class="rails">${rails}</g>
      <g class="tablets">${tablets}</g>
      <g class="bags">${bags}</g>
    </g>
  </svg>`;
}

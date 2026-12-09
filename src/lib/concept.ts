// Staat van de Concept Studio. De hele configuratie past in de URL (?c=...), zodat delen zonder database werkt.
export type Light = 'teal' | 'goud' | 'wit';
export type Mode = 'pt' | 'groep' | 'challenge';
export type ClubType = 'fitnessclub' | 'boutique' | 'pt-studio' | 'fysio';
export type Plan = 'nieuwbouw' | 'verbouwing' | 'uitbreiding';

export interface Concept {
  /** doelen (slugs) */ d: string[];
  /** type club */ t: ClubType;
  /** plan */ p: Plan;
  /** ruimte in m² */ m: number;
  /** aantal systemen */ n: number;
  /** wanden */ w: 1 | 2;
  /** lichtkleur */ l: Light;
  /** modus */ mo: Mode;
}

export const START: Concept = { d: [], t: 'fitnessclub', p: 'uitbreiding', m: 60, n: 4, w: 1, l: 'teal', mo: 'groep' };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(Number(v)) || lo));
const oneOf = <T extends string>(v: unknown, opts: readonly T[], fallback: T): T => (opts.includes(v as T) ? (v as T) : fallback);

/** Maakt van willekeurige invoer (een gedeelde link) altijd een geldig concept. */
export function sanitize(c: Partial<Concept>): Concept {
  return {
    d: Array.isArray(c.d) ? c.d.filter((x) => typeof x === 'string').slice(0, 8) : [],
    t: oneOf(c.t, ['fitnessclub', 'boutique', 'pt-studio', 'fysio'], START.t),
    p: oneOf(c.p, ['nieuwbouw', 'verbouwing', 'uitbreiding'], START.p),
    m: clamp(c.m ?? START.m, 15, 200),
    n: clamp(c.n ?? START.n, 2, 12),
    w: Number(c.w) === 2 ? 2 : 1,
    l: oneOf(c.l, ['teal', 'goud', 'wit'], START.l),
    mo: oneOf(c.mo, ['pt', 'groep', 'challenge'], START.mo),
  };
}

export const encode = (c: Concept) => btoa(JSON.stringify(c)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

export function decode(s: string): Concept | null {
  try { return sanitize(JSON.parse(atob(s.replace(/-/g, '+').replace(/_/g, '/')))); } catch { return null; }
}

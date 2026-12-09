// PLACEHOLDER: vervangen door verkoopregels van NextRound.
// Deze regels zijn NIET aangeleverd door NextRound. Het is eenvoudige, uitlegbare logica op basis van
// ruimte, type club en doelen, zodat de Concept Studio werkt. Geen prijzen, geen omzetbeloftes.
// TODO: echte regels (hoeveel systemen bij welke ruimte en lesvorm) opvragen bij NextRound.
import type { Concept, Mode } from '../lib/concept.ts';

/** PLACEHOLDER: vloeroppervlak per systeem in m², per type club. */
const M2_PER_SYSTEEM = { fitnessclub: 7, boutique: 6, 'pt-studio': 9, fysio: 8 } as const;

export interface Advies {
  n: number; w: 1 | 2; mo: Mode;
  tekst: string; waarom: string[]; kansen: string[]; formats: string[];
  caseNaam: string; caseUrl?: string;
}

export function advies(c: Pick<Concept, 'd' | 't' | 'p' | 'm'>): Advies {
  const has = (s: string) => c.d.includes(s);
  const ptGericht = (has('personal-training') || has('trainers')) && !has('groepslessen');
  let n = Math.min(12, Math.max(2, Math.floor(c.m / M2_PER_SYSTEEM[c.t])));
  if (ptGericht) n = Math.min(n, 4);
  const mo: Mode = has('groepslessen') ? 'groep' : ptGericht ? 'pt' : has('daluren') || has('omzet') ? 'challenge' : 'groep';
  // Bij nieuwbouw is de indeling vrij, dus eerder twee wanden.
  const w = n > (c.p === 'nieuwbouw' ? 4 : 6) ? 2 : 1;

  const tekst = {
    pt: `${n} systemen voor personal training en duo-PT, met persoonlijke data op de tablet naast elke bokszak.`,
    groep: `${n} systemen voor groepslessen, 2 tot 3 deelnemers per bokszak, live scores en teamchallenges.`,
    challenge: `${n} systemen voor challenges en groepen van buiten, met een ranglijst op het grote scherm.`,
  }[mo];
  const waarom = [
    `Gebaseerd op ongeveer ${c.m} m² en het type club dat je koos.`,
    w === 2 ? 'Verdeeld over twee wanden, zodat het midden vrij blijft.' : 'Langs één wand, zodat de rest van de ruimte vrij blijft.',
  ];
  const kansen = [
    !has('daluren') && 'Bedrijfsuitjes in de middag',
    'Schoolclinics',
    !has('personal-training') && 'Duo-PT en races',
    !has('groepslessen') && 'Groepslessen met teamchallenges',
  ].filter(Boolean).slice(0, 3) as string[];
  const formats = [mo === 'pt' ? 'personal training' : 'groepsles', 'teamchallenge', (has('daluren') || has('omzet')) && 'bedrijfsuitje', has('personal-training') && mo !== 'pt' && 'duo-PT'].filter(Boolean) as string[];
  const fysio = c.t === 'fysio';
  return { n, w, mo, tekst, waarom, kansen, formats, caseNaam: fysio ? 'Fysiotherapie Ruitersbos' : "Robby's Coaching", caseUrl: fysio ? '/projecten/fysiotherapie-ruitersbos' : undefined };
}

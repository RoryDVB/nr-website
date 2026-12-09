// Reviews en video-reviews voor de site.
//
// Regels:
// - `status: 'bestaand'` = staat al publiek op de huidige site (nextroundboxing.com). Mag gebruikt worden.
//   Voor livegang nog even bij NextRound checken of de persoon nog klant is en akkoord is met hergebruik.
// - `status: 'voorbeeld'` = TEMPLATETEKST. Niet echt. Wordt alleen getoond als PUBLIC_TOON_VOORBEELDEN=true
//   (lokaal en op Cloudflare-previews), en altijd met een zichtbaar label "Voorbeeldtekst".
//   In productie worden voorbeelden nooit gerenderd. Vervang ze door een echte, goedgekeurde quote.

export type ReviewStatus = 'bestaand' | 'voorbeeld';

export interface Review {
  id: string;
  quote: string;
  /** Korte versie voor de slider (max ±160 tekens). Alleen inkorten met "..." en zonder de betekenis te veranderen. */
  short?: string;
  name: string;
  role?: string;
  club: string;
  place?: string;
  status: ReviewStatus;
  /** Link naar een case op deze site, als die er is. */
  caseUrl?: string;
}

export interface VideoReview {
  id: string;
  title: string;
  /** Wie er te zien is, in één regel. */
  who: string;
  club: string;
  src540: string;
  src720: string;
  poster: string;
  posterJpg: string;
  durationSec: number;
  caseUrl?: string;
}

export const reviews: Review[] = [
  {
    id: 'ruitersbos-voorbeeld',
    quote:
      'Sinds we de bokszaklessen geven, lopen er mensen binnen die we als fysiopraktijk nooit hadden bereikt. Het is onze drukste groepsles en na afloop blijft iedereen nog even hangen voor een kop koffie.',
    short: 'Het is onze drukste groepsles en na afloop blijft iedereen nog even hangen voor een kop koffie.',
    name: '[Naam]',
    role: '[Functie]',
    club: 'Fysiotherapie Ruitersbos',
    place: 'Oosterhout',
    status: 'voorbeeld',
    caseUrl: '/projecten/fysiotherapie-ruitersbos',
  },
  {
    id: 'fight-team-amersfoort',
    quote:
      'Meten is (z)weten! Wij hebben NextRound al meer dan 1 jaar bij Fight Team Amersfoort en zijn zeer tevreden. Voor mij als trainer is het fijn om mee te werken, en ook merk ik dat de data van NextRound mijn wedstrijdvechters motiveert om het maximale uit zichzelf te halen. Naast de wedstrijdvoorbereidingen wordt het ook gebruikt om de recreatieve sporters extra te motiveren en te monitoren. Iedereen blijft streven naar hoge resultaten, elke keer weer!',
    short:
      'Meten is (z)weten! Ik merk dat de data van NextRound mijn wedstrijdvechters motiveert om het maximale uit zichzelf te halen.',
    name: 'Thijs van den Brand',
    role: 'Trainer',
    club: 'Fight Team Amersfoort',
    place: 'Amersfoort',
    status: 'bestaand',
  },
  {
    id: 'nakama-gym',
    quote:
      'Toen NextRound op de markt kwam, was ik als ervaren wedstrijdsporter en trainer (door negatieve ervaringen met andere digitale producten) sceptisch over de werking, maar ik besloot het een kans te geven. Vandaag de dag hebben we vier NextRound-systemen in onze sportschool, en we merken dat zowel de wedstrijdsporters als recreatieve sporters als de trainers het systeem omarmen. We zijn van plan om meer NextRound bokszakken aan te schaffen. Dat zegt al genoeg over mijn positieve ervaring met dit product!',
    short:
      'Vandaag de dag hebben we vier NextRound-systemen in onze sportschool, en we zijn van plan om meer NextRound bokszakken aan te schaffen.',
    name: 'John Kuipers',
    club: 'Nakama Gym',
    status: 'bestaand',
  },
  {
    id: 'powerment-studio',
    quote:
      'In mijn Studio is (kick)boksen niet de primaire sport, maar ook wij horen en zien de stijgende vraag naar het beoefenen van vechtsport. Het is een effectieve en leuke manier om cardio te doen, en goed voor lichaam en geest. Ik gebruik nu al langere tijd de bokszakken van NextRound in onze Personal Training studio en ik ben super tevreden!! Absolute aanrader om training meetbaar te maken en de kwaliteit van de bokszakken is ook erg goed!',
    short:
      'Absolute aanrader om training meetbaar te maken en de kwaliteit van de bokszakken is ook erg goed!',
    name: 'Pim Klement',
    club: 'Powerment Studio',
    place: 'Amersfoort',
    status: 'bestaand',
  },
];

export const videoReviews: VideoReview[] = [
  {
    id: 'ruitersbos-trainer',
    title: 'De trainer over de lessen',
    who: 'Trainer van Fysiotherapie Ruitersbos',
    club: 'Fysiotherapie Ruitersbos',
    src540: '/media/cases/ruitersbos/ruitersbos-trainer-540.mp4',
    src720: '/media/cases/ruitersbos/ruitersbos-trainer-720.mp4',
    poster: '/media/cases/ruitersbos/ruitersbos-trainer-poster.webp',
    posterJpg: '/media/cases/ruitersbos/ruitersbos-trainer-poster.jpg',
    durationSec: 41,
    caseUrl: '/projecten/fysiotherapie-ruitersbos',
  },
  {
    id: 'ruitersbos-sporters',
    title: 'Sporters over de training',
    who: 'Leden van Fysiotherapie Ruitersbos',
    club: 'Fysiotherapie Ruitersbos',
    src540: '/media/cases/ruitersbos/ruitersbos-sporters-540.mp4',
    src720: '/media/cases/ruitersbos/ruitersbos-sporters-720.mp4',
    poster: '/media/cases/ruitersbos/ruitersbos-sporters-poster.webp',
    posterJpg: '/media/cases/ruitersbos/ruitersbos-sporters-poster.jpg',
    durationSec: 41,
    caseUrl: '/projecten/fysiotherapie-ruitersbos',
  },
];

/** Voorbeelden alleen tonen buiten productie. Zet PUBLIC_TOON_VOORBEELDEN=true in .env en in de Cloudflare preview-omgeving. */
export const toonVoorbeelden = import.meta.env.PUBLIC_TOON_VOORBEELDEN === 'true';

export const zichtbareReviews = (lijst: Review[] = reviews) =>
  lijst.filter((r) => r.status !== 'voorbeeld' || toonVoorbeelden);

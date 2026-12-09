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
  /** Grote foto boven de kaart (pad zonder extensie, webp + jpg). */
  photo?: string;
  photoAlt?: string;
  /** CSS object-position voor de uitsnede, standaard '50% 22%'. */
  photoPos?: string;
  /** Klein portret naast de naam (pad zonder extensie). */
  avatar?: string;
  /** Waar de review vandaan komt. 'Google' = de Google-reviews van NextRound. */
  source?: 'Google';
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
    id: 'robbys-coaching',
    quote:
      'Sinds kort hebben we bij Robby’s Coaching in Zwolle de NextRound bokszakken hangen en het is een groot succes! Leden zijn enthousiast en raken nog gemotiveerder doordat ze op de tablet kunnen bijhouden wat de resultaten zijn. Er staan workouts op de tablet, maar je kan ook heel makkelijk eigen trainingen maken. Het contact met Tim en Nilas verloopt probleemloos, makkelijk en snel contact. In te zetten voor zowel beginners als gevorderden!',
    short:
      'Sinds kort hebben we bij Robby’s Coaching in Zwolle de NextRound bokszakken hangen en het is een groot succes! Leden zijn enthousiast en raken nog gemotiveerder doordat ze op de tablet kunnen bijhouden wat de resultaten zijn. ... In te zetten voor zowel beginners als gevorderden!',
    name: 'Barbara de Vries',
    club: 'Robby’s Coaching',
    place: 'Zwolle',
    status: 'bestaand',
    source: 'Google',
    photo: '/media/reviews/robbys-coaching',
    photoAlt: 'Trainer met stootkussen tijdens een training bij Robby’s Coaching',
  },
  {
    id: 'franklin-lopes',
    quote:
      'Simpelweg een fantastische uitvinding. Als personal trainer, gebruik ik het zelf ook. Plus dat al mijn klanten zeer tevreden erover zijn. It’s you against you! Elke keer dat ik op dit bokszak traint. Wil je nog meer hits en harder stoten. Echt een aanrader voor elke boksvereniging en fitnessclub.',
    name: 'Franklin Lopes',
    role: 'Personal trainer',
    club: '',
    status: 'bestaand',
    source: 'Google',
    photo: '/media/reviews/franklin-lopes',
    photoAlt: 'Portret van personal trainer Franklin Lopes',
    photoPos: '50% 42%',
  },
  {
    id: 'fight-team-amersfoort',
    quote:
      'Meten is (z)weten! Wij hebben NextRound al meer dan 1 jaar bij Fight Team Amersfoort en zijn zeer tevreden. Voor mij als trainer is het fijn om mee te werken, en ook merk ik dat de data van NextRound mijn wedstrijdvechters motiveert om het maximale uit zichzelf te halen. Naast de wedstrijdvoorbereidingen wordt het ook gebruikt om de recreatieve sporters extra te motiveren en te monitoren. Iedereen blijft streven naar hoge resultaten, elke keer weer!',
    short:
      'Meten is (z)weten! Ik merk dat de data van NextRound mijn wedstrijdvechters motiveert om het maximale uit zichzelf te halen.',
    name: 'Thijs van den Brand',
    avatar: '/media/reviews/thijs-van-den-brand',
    role: 'Trainer',
    club: 'Fight Team Amersfoort',
    place: 'Amersfoort',
    status: 'bestaand',
  },
  {
    id: 'nakama-gym',
    quote:
      'Als wedstrijdsporter en trainer heb ik in mijn carrière veel digitale producten gezien en getest. Vaak zijn ze alleen gericht op de top of zijn ze simpelweg te duur voor reguliere of kleine organisaties. Soms zijn ze leuk, maar de functionaliteit dekt niet wat je zoekt als je digitaal wilt werken met vechtsporten. Toen NextRound op de markt kwam, was ik dan ook sceptisch. Maar na wat aanmoediging van mijn jongere trainer en mijn vriendin, die er vertrouwen in hadden, besloot ik het een kans te geven. Nu hebben we vier NextRound-systemen in onze sportschool en we zijn van plan om er meer aan te schaffen. Dat zegt al genoeg over mijn positieve ervaring met dit product! Het moment dat me echt verraste, was tijdens het plaatsen van de tablets en bokszakken. Ze werden met uiterste precisie gekalibreerd, zodat de kracht en impact gelijkmatig waren. Dit maakt alles duidelijker en voorkomt misverstanden over wie harder of intensiever heeft gewerkt. Enkele maanden later merken we dat zowel wedstrijdsporters als recreatieve sporters het systeem omarmen. Ze kunnen hun trainingsprogressie bijhouden via hun eigen profiel in de app, wat eenvoudig te analyseren is.',
    short:
      'Toen NextRound op de markt kwam, was ik dan ook sceptisch. ... Nu hebben we vier NextRound-systemen in onze sportschool en we zijn van plan om er meer aan te schaffen. Dat zegt al genoeg over mijn positieve ervaring met dit product!',
    name: 'John Kuipers',
    club: 'Nakama Gym',
    status: 'bestaand',
    source: 'Google',
    photo: '/media/reviews/nakama-gym',
    photoAlt: 'Sporter naast een NextRound-bokszak bij Nakama Gym',
  },
  {
    id: 'powerment-studio',
    quote:
      'In mijn Studio is (kick)boksen niet de primaire sport, maar ook wij horen en zien de stijgende vraag naar het beoefenen van vechtsport. Het is een effectieve en leuke manier om cardio te doen, en goed voor lichaam en geest. Ik gebruik nu al langere tijd de bokszakken van NextRound in onze Personal Training studio en ik ben super tevreden!! Absolute aanrader om training meetbaar te maken en de kwaliteit van de bokszakken is ook erg goed!',
    short:
      'Absolute aanrader om training meetbaar te maken en de kwaliteit van de bokszakken is ook erg goed!',
    name: 'Pim Klement',
    avatar: '/media/reviews/pim-klement',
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

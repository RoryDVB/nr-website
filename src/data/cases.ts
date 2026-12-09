// Klantcases. Eén databestand, één template (src/components/case/CasePage.astro).
// Teksten Ruitersbos: docs/content/case-ruitersbos.md. Eerste versie, nog ter goedkeuring bij Ruitersbos.
import type { IconName } from '../components/Icon.astro';

export interface Case {
  slug: string;
  club: string;
  titel: string;
  intro: string;
  meta: string[];
  heroVideo: string;
  voordelen: { icon: IconName; titel: string; tekst: string }[];
  /** Het verhaal in twee delen, elk met één beeld. Tussen de delen komt het reviewblok. */
  verhaal: { beeld: string; alt: string; hoofdstukken: { titel: string; tekst: string }[] }[];
  review?: { id: string; beeld: string; alt: string };
  videos: string[];
  cta: { titel: string; tekst: string; doel: string };
  kaart: { beeld: string; alt: string };
  seo: { title: string; description: string };
}

const R = '/media/cases/ruitersbos/';

export const cases: Case[] = [
  {
    slug: 'fysiotherapie-ruitersbos',
    club: 'Fysiotherapie Ruitersbos',
    titel: 'Van fysiopraktijk naar sportieve community',
    intro: 'Een nieuwe doelgroep, meer verbinding en verrassend veel manieren om dezelfde Boxing Zone in te zetten.',
    meta: ['Oosterhout', '6 NextRound-systemen', 'Actief sinds januari 2026'],
    heroVideo: 'ruitersbos-sporters',
    voordelen: [
      { icon: 'user-plus', titel: 'Nieuwe doelgroep', tekst: 'Aantrekkelijk voor een breder en jonger publiek.' },
      { icon: 'message-circle', titel: 'Community', tekst: 'Samen sporten, uitdagen en napraten.' },
      { icon: 'layout-grid', titel: 'Meer toepassingen', tekst: 'Ook voor bedrijven, scholen en verenigingen.' },
    ],
    verhaal: [
      {
        beeld: `${R}ruitersbos-tablet-live-data`, alt: 'Tablet aan de wand met live groepsdata tijdens een bokszakles',
        hoofdstukken: [
          { titel: 'Een frisse start in Oosterhout', tekst: 'Toen Marvin en Jordi in januari 2026 een bestaande fysiopraktijk overnamen, wilden ze nieuwe energie brengen. Naast fysiotherapie ontstond een fitnessaanbod voor een bredere, jongere doelgroep. Met hun jonge team kozen ze onder meer voor HYROX en zes interactieve NextRound-bokszakken.' },
          { titel: 'Een groepsles die echt aanslaat', tekst: 'Nick en Dylan begeleiden de bokszaklessen. Dankzij live prestatiegegevens coachen zij gerichter, terwijl de challenges zorgen voor plezier en competitie. Volgens Marvin en Jordi is NextRound inmiddels hun best draaiende groepsles.' },
        ],
      },
      {
        beeld: `${R}ruitersbos-sporters-poster`, alt: 'Sporter van Fysiotherapie Ruitersbos vertelt over de bokszaklessen',
        hoofdstukken: [
          { titel: 'Een plek waar mensen blijven hangen', tekst: 'Deelnemers moedigen elkaar aan, drinken na afloop samen koffie en nemen vrienden of familie mee om ook eens een les te proberen. Juist die sociale verbinding past bij de community die Ruitersbos wilde opbouwen.' },
          { titel: 'Ook buiten de reguliere lessen actief', tekst: 'Ruitersbos zet NextRound in 2026 ook in voor sportverenigingen, scholen en bedrijfsuitjes. Teamchallenges maken de bokszakken aantrekkelijk voor groepen en geven extra mogelijkheden om de trainingsruimte tijdens rustige uren te gebruiken.' },
        ],
      },
    ],
    review: { id: 'ruitersbos-voorbeeld', beeld: `${R}ruitersbos-les-actie`, alt: 'Twee sporters trainen aan een NextRound-bokszak bij Fysiotherapie Ruitersbos' },
    videos: ['ruitersbos-trainer', 'ruitersbos-sporters'],
    cta: { titel: 'Ontdek wat een Boxing Zone voor jouw club kan betekenen', tekst: 'Kies je doelen, zie wat past en stel je eigen concept samen. Zonder account, in een paar minuten.', doel: 'nieuwe-leden' },
    kaart: { beeld: `${R}ruitersbos-les-actie`, alt: 'Twee sporters trainen aan een NextRound-bokszak bij Fysiotherapie Ruitersbos' },
    seo: {
      title: 'Fysiotherapie Ruitersbos: van fysiopraktijk naar sportieve community | NextRound',
      description: 'Hoe Fysiotherapie Ruitersbos met zes interactieve bokszakken een nieuwe, jongere doelgroep aantrekt en een community bouwt rond groepslessen met live scores.',
    },
  },
];

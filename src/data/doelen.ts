// Doelen: één lijst voor de doeltegels op de homepage en stap 1 van de Concept Studio.
import type { IconName } from '../components/Icon.astro';

export interface Doel { slug: string; label: string; /** Naam in de Concept Studio, als die afwijkt. */ studio?: string; tekst: string; icon: IconName }

export const doelen: Doel[] = [
  { slug: 'nieuwe-leden', label: 'Nieuwe leden', tekst: 'Een aanbod dat opvalt in jouw regio', icon: 'user-plus' },
  { slug: 'ledenbinding', label: 'Ledenbinding', tekst: 'Progressie zichtbaar, leden blijven komen', icon: 'heart' },
  { slug: 'groepslessen', label: 'Groepslessen', tekst: 'Lessen met live scores en teamchallenges', icon: 'users' },
  { slug: 'daluren', label: 'Daluren benutten', tekst: 'Bedrijven, scholen en virtuele workouts', icon: 'clock' },
  { slug: 'personal-training', label: 'Personal training', tekst: 'Meetbare sessies, duo-PT en races', icon: 'user' },
  { slug: 'omzet', label: 'Omzetmogelijkheden', studio: 'Meer omzet', tekst: 'Nieuwe formats naast je abonnement', icon: 'trending-up' },
  { slug: 'trainers', label: 'Trainers', studio: 'Trainers ontlasten', tekst: 'Meer structuur, coaching en tijd', icon: 'timer' },
  { slug: 'nieuwe-ruimte', label: 'Nieuwe ruimte', tekst: 'Een lege hoek wordt een Boxing Zone', icon: 'layout-grid' },
];

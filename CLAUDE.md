# NextRound website

Nieuwe website voor NextRound (interactieve bokszakken voor fitnessclubs, B2B). Gebouwd door Find Your Beta (Rory van Beek). De huidige site staat in Webflow op nextroundboxing.com; deze repo vervangt die stap voor stap.

Lees bij de start van een taak altijd eerst de briefing die erbij hoort in `docs/briefing/`.

## Stack

- Astro (statisch gerenderd), deploy via GitHub naar Cloudflare. Build: `npm run build`, output: `dist/`.
- Geen zwaar CMS. Content als bestanden in de repo.
- Interactiviteit alleen waar nodig (Astro islands of losse scripts). Animaties met GSAP + ScrollTrigger.
- Commando's: `npm run dev`, `npm run build`, `npm run preview`.

## Wat we bouwen (in deze volgorde)

1. Homepage met scroll-hero (een lege ruimte wordt een complete Boxing Zone): `docs/briefing/01-homepage.md`
2. Concept Studio (digitale adviseur in zes stappen): `docs/briefing/02-concept-studio.md`
3. Case Fysiotherapie Ruitersbos, volledig uitgewerkt: `docs/briefing/03-case-ruitersbos.md`

Reviews, review-slider en video-reviews (gebruikt op home en case): `docs/briefing/04-reviews.md`. Eindcontrole: `docs/briefing/99-checklist.md`. Startinstructie: `docs/START.md`.

Overzicht, ontwerprichting en gedeelde componenten: `docs/briefing/00-overzicht.md`.

## Harde regels

- **Design system niet aanpassen.** De tokens in `src/styles/tokens/` zijn een kopie van het NextRound Design System (bron in `design-system/`). Niet wijzigen. Aanvullingen voor deze site horen in `src/styles/site.css`.
- **Geen eyebrow-koppen.** Geen kleine (hoofdletter)labels boven koppen, geen "overlines", geen `--text-eyebrow`. Een kop staat op zichzelf.
- **Geen pijltjes in knoppen.** Geen →, ›, chevrons of pijl-iconen in knoppen of tekstlinks. Alleen tekst. Enige uitzondering: ronde pijlknoppen voor slider-navigatie (vorige/volgende).
- **Knoppen zoals de huidige site:** pil-vorm. Primair: goud (`.btn .btn--primary`). Secundair: 2px verlooprand goud naar cyaan (`.btn .btn--outline`, op licht vlak met `.on-light`). Staan klaar in `src/styles/site.css`.
- **Merkkleuren:** ink `#050607`, teal `#20B6B3`, goud `#FFBD2B`, wit. Het goud-naar-cyaan verloop (`--brand-gradient`) alleen voor knoprandjes en mediakaders. Rood nooit als merkkleur, alleen in scores.
- **Lettertype:** alleen Canaro (woff2 in `public/fonts/`). Koppen ExtraBold/Black met strakke tracking, tekst Book.
- **Logo:** gebruik `src/components/Logo.astro` (inline SVG, letters volgen `color`, middenbalk blijft teal). Geen PNG-logo's in de layout.
- **Feiten:** NextRound draait bij meer dan 450 clubs in 12 landen, met meer dan 5000 gebruikers. Gebruik nooit de oude cijfers (250 of 400).
- **Reviews:** alleen echte reviews uit `src/data/reviews.ts`. Reviews met `status: 'voorbeeld'` zijn templatetekst: alleen tonen via `zichtbareReviews()`, met label "Voorbeeldtekst", nooit in productie.
- **Copy:** Nederlands, je-vorm, direct en menselijk. Geen em-dashes. Geen buzzwords. Geen verzonnen cijfers, reviews of quotes: alleen echte namen en verhalen. Onbevestigde cijfers als `[placeholder]` laten staan en melden.
- **Product realistisch tonen:** bokszakken hangen aan een rail dicht langs de zijwand, aan korte kettingen. Naast/achter elke bokszak hangt een tablet aan de muur (iPad-achtig, ronde hoeken), nooit op een standaard. Eén tablet per bokszak, altijd. Een TV kan een teamchallenge-dashboard tonen met live data per zak (hits, force, speed, intensity) plus totalen.
- **Performance:** mobiel eerst. Video's met `preload="none"` en poster. Afbeeldingen als webp met jpg-fallback. Animeer alleen `transform` en `opacity`. Respecteer `prefers-reduced-motion`.
- **Toegankelijkheid:** semantische HTML, focus zichtbaar (`--ring-focus`), contrast AA, alles bedienbaar met toetsenbord.

## Waar staat wat

- `src/styles/` tokens (design system) + `site.css` (site-aanvullingen: knoppen, mediakader, container)
- `src/components/Logo.astro` logo-component
- `src/components/CircuitBackground.astro` geanimeerd circuitpatroon van de bokszak, alleen voor de Concept Studio-sectie op de homepage
- `src/data/reviews.ts` reviews en video-reviews (met voorbeeld-vlag)
- `public/fonts/` Canaro woff2
- `public/brand/` logo's (SVG en PNG) en app-icoon
- `public/media/cases/ruitersbos/` gecomprimeerde video's, posters en stills
- `public/media/product/nr-bokszak.webp` vrijstaande productfoto van de bokszak (transparant)
- `docs/briefing/` de opdrachten
- `docs/content/` teksten per pagina
- `docs/reference/ux-plan-canvas/` het goedgekeurde UX-plan (PNG per scherm + HTML-bron)
- `docs/reference/hero-animatie/` stills en referentievideo van de gymtransformatie-animatie
- `docs/reference/klantverhalen/` het voorstel van de klant voor de drie klantcases (PDF)
- `docs/reference/huidige-site/` knopstijl en kleuren van de huidige Webflow-site
- `docs/media.md` overzicht van alle media en hoe je ze inzet
- `design-system/` bron van het design system (alleen ter referentie)

## Werkwijze

- Versie 1 bouwen we op één branch `site-v1`, met een commit per fase (zie `docs/START.md`). Daarna: per onderdeel een eigen branch en PR. Cloudflare maakt per branch een preview-link.
- Maak voor je bouwt een plan en laat het goedkeuren. Controleer na elke fase met screenshots (Playwright) en `docs/briefing/99-checklist.md`.
- Bouw herbruikbare secties als Astro-componenten (`src/components/sections/`), zodat landingspagina's later snel samen te stellen zijn.
- Check elke pagina op 390px, 768px en 1440px breed voordat je hem af noemt.

# Briefing 00: overzicht

## Context

NextRound maakt slimme bokszakken met een tablet per zak en software voor groepslessen (live scores op een TV, teamchallenges). De klant is de gymeigenaar, niet de sporter. De nieuwe site is een businesspartner-site: starten bij het doel van de ondernemer, eerst inspireren, pas daarna gegevens vragen.

Op 8 december 2026 is met de klant een UX-plan besproken en goedgekeurd. Dat plan staat als PNG per scherm in `docs/reference/ux-plan-canvas/`:

- `Main.png` advies in één oogopslag (wat we overnemen, wat we anders doen, techniek)
- `Sitemap.png` navigatie en routes naar een lead
- `Home.png` wireframe van de homepage
- `ConceptStudio.png` de zes schermen van de Concept Studio
- `Ideeencheck.png` per idee uit de klantbriefing: bouwen, anders aanpakken of niet doen
- `Ervaar.png` Speed Challenge en softwaredemo (latere fase)
- `Landingspagina.png` template voor SEO- en campagnepagina's (latere fase)

De wireframes zijn structuur, geen eindontwerp. Het uiteindelijke ontwerp moet veel indrukwekkender worden. Let op: de wireframes gebruiken eyebrow-labels en die nemen we bewust niet over.

## Opdracht in deze fase

1. Homepage, met als blikvanger een scroll-hero waarin een lege ruimte stap voor stap verandert in een complete Boxing Zone.
2. Concept Studio als werkende flow (zonder echte Odoo-koppeling, die volgt later).
3. Eén volledig uitgewerkte klantcase: Fysiotherapie Ruitersbos.

Overige pagina's uit de sitemap (Mogelijkheden, Ervaar NextRound, Over ons, SEO-pagina's) vallen buiten deze fase. Links ernaartoe mogen al in de navigatie staan en naar `#` of een eenvoudige placeholderpagina wijzen.

## Ontwerprichting

Ambitieus, filmisch en zelfverzekerd. Denk aan een premium tech-merk, niet aan een sportschoolwebsite.

- **Donker als basis voor de spektakelmomenten.** Hero, Concept Studio en mediasecties op ink `#050607` met teal als licht. Rustige, leesbare secties op wit. Die afwisseling geeft ritme.
- **Grote typografie.** Canaro Black voor de grote koppen (op desktop gerust 72 tot 120px, met `--ls-tight`). Korte zinnen. Veel lucht.
- **Licht als accent.** Teal werkt als neonlicht: dunne lijnen, gloed (`--shadow-teal`), ledstrips. Nooit grote teal vlakken.
- **Goud alleen voor de belangrijkste actie** per scherm.
- **Goud-naar-cyaan verloop** (`--brand-gradient`) alleen als 2px rand rond knoppen en media. Dat is de herkenbare lijn van de huidige site.
- **Beweging met een reden.** Secties komen rustig binnen (opacity en een kleine verschuiving), cijfers tellen op, de hero bouwt op. Geen bounces, geen willekeurige parallax.
- **Echte content.** Echte video's, echte namen, de echte productfoto. Waar iets nog ontbreekt: een nette placeholder met `[tekst tussen haken]`, geen verzonnen cijfers.

## Gedeelde componenten (bouw deze eerst)

- `Header`: logo links. Menu: Mogelijkheden, Ervaar NextRound, Projecten, Over ons. Rechts twee vaste acties: "Ontwerp jouw Boxing Zone" (primair, naar `/concept-studio`) en "Plan een demo" (outline). Transparant over de donkere hero, vast bovenaan met lichte blur zodra je scrolt. Mobiel: compact menu, de primaire actie blijft zichtbaar.
- `Footer`: logo, Kennis, FAQ, Technologie, Privacy, taalwissel (NL, EN en DE later).
- `Button`: wrapper rond `.btn--primary` en `.btn--outline` uit `site.css`. Geen iconen of pijlen.
- `VideoFrame`: verticale of liggende video in een `.media-frame` (gradientrand), poster vooraf, afspelen met geluid na een tik. Zie `docs/media.md`.
- `Section`: container, verticale ritmes (`--space-24` tot `--space-32` op desktop), donkere of lichte variant.
- `CtaBand`: "Ontwerp jouw Boxing Zone" blok dat de Concept Studio start, optioneel met doel vooraf aangevinkt (`/concept-studio?doel=daluren`).
- `VideoReviews`, `ReviewSlider`, `ReviewBlock`: zie `04-reviews.md`. Data in `src/data/reviews.ts`.
- `DemoForm`: naam, naam van je gym, e-mail, knop "Plan een demo". Voor nu een stub (zie Concept Studio, stap 6).

## Techniek

- Astro, statische output. Cloudflare bouwt `npm run build` en serveert `dist/`.
- GSAP + ScrollTrigger voor de hero en sectie-animaties (`npm i gsap`). Lazy laden waar het kan.
- Geen jQuery, geen zware UI-bibliotheken. Een klein island-framework (bijv. Preact) mag voor de Concept Studio, vanilla TypeScript mag ook.
- Iconen: Lucide (lijn-iconen, 1.75 tot 2px stroke), alleen inline SVG van de iconen die je gebruikt.
- SEO: per pagina title, description, canonical, Open Graph. Sitemap staat al aan (`@astrojs/sitemap`).
- Analytics: nog niet koppelen. Wel per belangrijke actie een `window.dataLayer?.push({ event: '...' })` zodat GTM later kan meeluisteren.

## Bevestigde feiten

- NextRound draait bij meer dan 450 clubs in 12 landen (bevestigd 9 december 2026). Schrijf het zo: "Meer dan 450 clubs in 12 landen". De oude cijfers van de huidige site (250 en 400) niet meer gebruiken.
- De site is in het Nederlands. Engels en Duits komen later, de structuur houdt daar rekening mee.

## Open punten bij de klant (niet zelf invullen)

- Logo's van klanten voor de logobalk.
- Verkoopregels voor de aanbeveling in de Concept Studio (hoeveel systemen bij welke ruimte en lesvorm).
- Akkoord op quotes en teksten van Ruitersbos.
- Odoo-toegang, velden en pipeline-fase voor leads.
- Of vechtscholen een doelgroep blijven.

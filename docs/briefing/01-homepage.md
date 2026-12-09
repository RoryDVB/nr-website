# Briefing 01: homepage

Route: `/`. Wireframe: `docs/reference/ux-plan-canvas/Home.png`. Dit is de pagina die indruk moet maken. Het doel: een gymeigenaar ziet binnen tien seconden hoe zijn eigen ruimte eruit kan zien, en wil daarna zijn eigen Boxing Zone ontwerpen.

## 1. Scroll-hero: van lege ruimte naar Boxing Zone

De klant wil dat de gym tijdens het scrollen wordt "verbouwd": van een lege ruimte naar een complete, mooie setup. Daarna scrol je gewoon door naar de volgende secties.

### Referentie

We hebben eerder een animatie gemaakt die precies dit verhaal vertelt. Gebruik die als art direction:

- Referentievideo: `docs/reference/hero-animatie/gym-transformatie-v10-referentie-720.mp4` (15 sec, vierkant). Versie v11 is inhoudelijk gelijk aan v10, dit is de referentie.
- Stills per fase: `docs/reference/hero-animatie/01-...jpg` t/m `10-...jpg`

Wat je ziet: een hal in één-punts perspectief (gang naar achteren). Grijs en leeg, tl-balken aan het plafond. Daarna tekenen teal neonlijnen zich over de vloer en wanden, verschijnen bokszakken aan rails langs beide zijwanden, verschijnt een TV met live scores op de achterwand, gaan verticale ledstrips aan en eindigt het in een donkere, strakke Boxing Zone met het NR-logo op de achterwand.

De video zelf gebruiken we niet als hero: er staat tekst en een "Boek een demo"-knop in gebrand en hij is vierkant. We bouwen de scène na in code, zodat elk element los kan binnenkomen, scherp blijft op elk scherm en licht laadt.

### Opbouw van de scène (in code)

Bouw de scène als gelaagde SVG en HTML in één-punts perspectief, schermvullend (100svh), en laat hem met GSAP ScrollTrigger opbouwen terwijl de sectie vastgepind staat.

Lagen, van achter naar voren:

1. **Ruimte**: achterwand, plafond, vloer, twee zijwanden met verticale wandpanelen. Start in koel grijs (leeg, wat stoffig, tl-licht), eindigt in ink met diepte.
2. **Plafondlicht**: tl-balken die in perspectief naar achteren lopen. Starten flauw, eindigen helder wit met lichte gloed.
3. **Neonlijnen**: teal lijnen langs de randen van vloer, wanden en plafond. Tekenen zichzelf (stroke-dashoffset). Voor het gevoel van "stroom die erin komt" mag je de pulstaal van de circuitachtergrond lenen (een kort lichtsegment dat over een lijn loopt), maar het circuitpatroon zelf komt niet in de hero.
4. **Rails en bokszakken**: per zijwand een rail dicht langs de muur, bokszakken aan korte kettingen. Gebruik de vrijstaande productfoto `public/media/product/nr-bokszak.webp` (transparant), geschaald op diepte. Desktop 4 per kant, mobiel 2 per kant. Zakken zakken kort in en schommelen licht uit.
5. **Tablets**: naast elke bokszak een tablet aan de wand (afgeronde hoeken), die oplicht met een mini-dashboard in teal. Eén tablet per zak.
6. **TV op de achterwand**: gaat aan met een teamchallenge-dashboard in HTML (zie stills 06 en 07): timer, tegels per zak met Hits, Force, Speed, Intensity, en een gemarkeerde totaal-tegel. Cijfers tellen live op.
7. **Verlichting**: verticale teal ledstrips op de wandpanelen, zachte reflectie op de vloer.
8. **Branding**: NR-logo verschijnt boven de TV, met een subtiele gloed. Optioneel een lege "jouw logo"-plek die kort oplicht.

### Scrollverloop

Pin de hero ongeveer 400 tot 500vh op desktop en 250vh op mobiel, met `scrub` zodat de opbouw het scrollen volgt. Zes stappen, elk met een korte regel tekst:

| Stap | Wat er gebeurt | Tekst (voorstel) |
|---|---|---|
| 0 | Lege grijze hal | Maak van jouw ruimte een interactieve boxing experience. |
| 1 | Neonlijnen tekenen, ruimte wordt donker | Begin met de ruimte die je al hebt. |
| 2 | Bokszakken hangen in | Slimme bokszakken die elke stoot meten. |
| 3 | Tablets lichten op | Persoonlijke feedback voor ieder lid. |
| 4 | TV aan, scores lopen op | Challenges die de hele groep laten meedoen. |
| 5 | Licht en logo, eindbeeld | Zo kan jouw gym eruitzien. |

Bij stap 0 staat de grote H1 plus een korte intro ("Vernieuw je trainingsaanbod, daag je leden uit en ontdek nieuwe mogelijkheden voor jouw fitnessclub.") en de twee knoppen: "Ontwerp jouw Boxing Zone" en "Ontdek de mogelijkheden". In het eindbeeld komen de knoppen terug. Daarna ontpint de sectie en scrol je normaal door.

### Leesbaarheid van H1, tekst en knoppen

De scène is decor. De H1, de introtekst eronder en de knoppen moeten op elk moment goed leesbaar zijn, vooral op mobiel. Regels:

- **Desktop (vanaf 1024px):** tekstkolom links (max. ±560px breed), het verdwijnpunt van de gang ligt rechts van het midden (±62% van de breedte), zodat de drukke kern van de scène niet achter de tekst valt. Links een zachte scrim: verloop van ink op ±85% dekking naar transparant over ongeveer de helft van de breedte.
- **Mobiel:** de scène vult het bovenste deel van het scherm (±55svh), de tekst staat onderin. Daar een scrim van transparant naar ink op ±92% dekking. H1 rond `clamp(2.25rem, 9vw, 3rem)`, intro maximaal drie regels, knoppen onder elkaar op volle breedte en minimaal 52px hoog. Gebruik `svh`, niet `vh`, zodat de adresbalk niets laat verspringen. Houd rekening met de safe area onderin.
- **Contrast:** body-tekst minimaal 4.5:1 en de H1 minimaal 3:1 tegen de scrim, gemeten op het lichtste moment van de scène. Een tekstschaduw is geen vervanging voor de scrim. Geen felle elementen (tl-licht, TV, ledstrips) direct achter de tekst.
- **Tekst tijdens het scrollen:** bij stap 0 staan H1, intro en knoppen. Zodra de opbouw begint, schuift dat blok rustig weg en verschijnt per stap één korte regel op dezelfde plek. In het eindbeeld komen een kop en de twee knoppen terug. Er staat nooit tekst over tekst.
- **Checklist:** het paneel mag de tekst nooit raken. Desktop rechtsonder of rechtsboven, mobiel als smalle stippenbalk boven de knoppen.

### Checklist-laag

Over de scène een compact paneel "Jouw Boxing Zone" met vijf vinkjes: Bokszakken, Tablets, TV met live scores, Verlichting, Eigen branding. Vinkjes gaan aan terwijl je scrolt. Elk item is klikbaar en scrolt naar die stap. Op mobiel wordt het een smalle balk onderaan met vijf stippen.

### Eisen

- Alleen `transform` en `opacity` animeren. Geen layout-thrash. Doel: soepel 60fps op een gemiddelde telefoon.
- `prefers-reduced-motion`: geen pin, direct het eindbeeld met alle vinkjes aan.
- Geen JavaScript of traag netwerk: het eindbeeld staat in de HTML (alle lagen zichtbaar), de animatie is een verbetering daarbovenop.
- LCP: de H1 en de ruimte (SVG) zijn het LCP-element. De bokszak-afbeelding mag lazy na de eerste paint.
- Schaal: scène vult de viewport, ook op ultrawide. Op mobiel staat de camera iets dichterbij (smallere gang) zodat de zakken niet te klein worden.

## 2. Bewijsbalk

Witte balk direct na de hero: "Meer dan 450 clubs in 12 landen werken met NextRound" plus namen of logo's (Fysiotherapie Ruitersbos, Robby's Coaching, verder `[clublogo]` tot de klant logo's aanlevert). Het getal mag optellen bij binnenkomst in beeld (eenmalig, kort).

## 3. Doeltegels: "Wat wil jij bereiken?"

Kop zonder eyebrow: "Begin bij je doel, niet bij de techniek". Acht tegels (Nieuwe leden, Ledenbinding, Groepslessen, Daluren benutten, Personal training, Omzetmogelijkheden, Trainers, Nieuwe ruimte) met een korte regel per tegel, zie de wireframe. Elke tegel linkt voorlopig naar de Concept Studio met dat doel aangevinkt: `/concept-studio?doel=<slug>`. Later krijgt elke tegel een eigen SEO-pagina.

Maak de tegels levendig: lijn-icoon, hover met lichte lift en een teal randje, op mobiel een horizontale swipe-rij of een 2-koloms grid.

## 4. Dagplanner: "Van de ochtend tot de vrije uren"

Tabs Ochtend, Middag, Avond, Vrije uren. Per moment een korte tekst en een beeld. Voor nu geen eigen beelden per moment: gebruik dezelfde hero-scène in klein formaat met een andere stemming (lichtkleur en modus), of stills uit `public/media/cases/ruitersbos/`. Geen beloftes over bezetting of omzet.

Teksten (voorstel, gebaseerd op het UX-plan):
- Ochtend: personal training en begeleide doelgroeplessen.
- Middag: bedrijfsuitjes, scholen en verenigingen.
- Avond: groepslessen met live scores en teamchallenges.
- Vrije uren: leden trainen zelfstandig met de app en virtuele workouts.

## 5. Ervaar NextRound (teaser)

Donkere sectie, kop "Voel de competitie, zie de software". Twee kaarten: Speed Challenge (korte uitleg, knop "Speel de challenge", voor nu naar `#`) en Training App en Group App (beeld van een echt dashboard: `public/media/cases/ruitersbos/ruitersbos-tablet-live-data.webp`, knop "Bekijk de demo"). De game en demo zelf bouwen we in een latere fase.

## 6. Video-reviews: "Clubs die het al doen"

Donkere sectie met het component `VideoReviews` uit `docs/briefing/04-reviews.md`. Voor nu de twee Ruitersbos-video's. Mobiel één video per scherm met pijlen en swipen, gedempt automatisch afspelen in beeld, geluidsknop op elke video. Onder de rij een korte introtekst en de knop "Lees het verhaal van Ruitersbos" naar `/projecten/fysiotherapie-ruitersbos`.

## 6b. Review-slider: "Wat clubs ervan zeggen"

Lichte sectie direct daarna, met het component `ReviewSlider` (zie `04-reviews.md`). Drie bestaande reviews van de huidige site plus, alleen op previews, de voorbeeldreview van Ruitersbos.

## 7. Jouw gym, jouw stijl

Drie opstellingen als visuele kaarten: 4 systemen langs één wand, 9 systemen op twee wanden (zoals Robby's Coaching), eigen logo en lichtkleur. Gebruik varianten van de hero-scène of de isometrische tekening uit de Concept Studio, zodat de stijl één geheel blijft.

## 8. Concept Studio-blok (met circuitachtergrond)

Dit is de enige sectie met de geanimeerde circuitachtergrond: het patroon van de NextRound-bokszak, met teal pulsen die over de lijnen lopen. Component: `src/components/CircuitBackground.astro`, sectieklasse `.has-circuit` (ink-achtergrond). Het midden is uitgespaard met een radiaal masker, dus zet kop, tekst en knop gecentreerd in het midden. Bron en demo: `docs/reference/circuit-achtergrond/`. Gebruik het patroon nergens anders, zodat het bijzonder blijft.

Groot `CtaBand`: "Ontwerp jouw Boxing Zone". Tekst: "Kies je doelen, zie wat past en stel je eigen concept samen. Zonder account, in een paar minuten." Knop "Start de Concept Studio".

## 9. Liever direct praten?

`DemoForm` met naam, naam van je gym, e-mail, knop "Plan een demo". Korte tekst: "Plan een online demo of een gesprek. Je krijgt daarna een persoonlijk voorstel."

## 10. Footer

Zie `00-overzicht.md`.

## Klaar als

- De hero bouwt op bij scrollen, ontpint netjes en werkt op 390px, 768px en 1440px.
- Reduced motion toont het eindbeeld zonder pin.
- Lighthouse mobiel: performance 90+, accessibility 95+.
- Geen eyebrows, geen pijltjes in knoppen, geen verzonnen cijfers.

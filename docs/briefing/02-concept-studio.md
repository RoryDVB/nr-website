# Briefing 02: Concept Studio

Route: `/concept-studio`. Referentie: `docs/reference/ux-plan-canvas/ConceptStudio.png` (zes schermen) en de toelichting in `Main.png` en `Ideeencheck.png`.

De Concept Studio is de kern van de site: een digitale eerste adviseur. De bezoeker kiest zijn doelen, vertelt iets over zijn club, ziet wat past, stelt visueel zijn eigen Boxing Zone samen en bewaart of deelt het resultaat. Stap 1 tot en met 5 zijn anoniem. Pas bij bewaren, delen of aanvragen vragen we gegevens.

Elke vraag moet de aanbeveling zichtbaar veranderen. Anders stellen we hem niet. Maximaal vijf vragen in stap 1 en 2 samen.

## Vorm

- Schermvullende ervaring op ink (`#050607`), zoals in de referentie. Header blijft, maar compacter.
- Bovenin een voortgangsbalk (teal, zes stappen) en een "Terug"-knop als tekstknop (zonder pijl).
- Grote, klikbare keuzes (minimaal 48px hoog), geselecteerd = teal rand + lichte teal vulling.
- Overgangen tussen stappen: korte fade en verschuiving (`--dur-slow`, `--ease-out`).
- Desktop: links de vraag, rechts een live voorbeeld van de ruimte dat met elke keuze verandert. Mobiel: voorbeeld boven, vraag eronder.
- Volledig met toetsenbord te bedienen. Keuzes zijn echte `button`- of `input`-elementen met labels.

## De zes stappen

### 1. Doelen: "Wat wil je bereiken?"
Meerdere keuzes: Nieuwe leden, Ledenbinding, Groepslessen, Meer omzet, Personal training, Daluren benutten, Trainers ontlasten, Nieuwe ruimte. Komt iemand binnen via `?doel=<slug>`, dan staat dat doel al aan.

### 2. Situatie: "Vertel iets over je club"
- Type club: Fitnessclub, Boutique studio, PT-studio, Fysio. (Vechtschool pas toevoegen als de klant dat bevestigt.)
- Plan: Nieuwbouw, Verbouwing, Uitbreiding.
- Beschikbare ruimte in m², als schuifregelaar (bijv. 15 tot 200 m²) met grote waarde-weergave.

### 3. Jouw mogelijkheden: "Dit past bij jouw club"
Aanbeveling met korte uitleg waarom, bijvoorbeeld "[x] systemen voor groepslessen, 2 tot 3 deelnemers per bokszak, live scores en teamchallenges." Daaronder "Ook interessant voor jou": twee of drie kansen waar de bezoeker nog niet aan dacht (bedrijfsuitjes in de middag, schoolclinics, duo-PT en races).

De regels komen uit `src/data/concept-rules.ts`. **Deze regels zijn nog niet aangeleverd door NextRound.** Maak een duidelijk gemarkeerde placeholder-versie (bovenaan het bestand een commentaar "PLACEHOLDER: vervangen door verkoopregels van NextRound"), met eenvoudige, uitlegbare logica op basis van ruimte en doelen. Geen prijzen, geen omzetbeloftes.

### 4. Concept Builder
Isometrische ruimte in NextRound-stijl (donker, teal lijnen), zoals de schets in de referentie. Geen vrij 3D-speelveld, alleen vaste en realistische opstellingen.

Bediening:
- Systemen: min/plus (2 tot 12), startwaarde uit de aanbeveling.
- Opstelling: 1 wand of 2 wanden.
- Lichtkleur: teal, goud, wit.
- Modus: PT, Groep, Challenge. De modus verandert wat er gebeurt in beeld (PT: één zak actief met tablet-data; Groep: TV met teamscores; Challenge: ranglijst op de TV die verspringt).
- Logo uploaden: alleen lokaal tonen (FileReader) op de wand en op de zakken. Niet uploaden naar een server in deze fase.

Regels voor de tekening: zakken aan een rail dicht langs de wand, korte kettingen, één tablet per zak aan de muur naast de zak, aantal tablets is altijd gelijk aan het aantal zakken. TV aan de kopse wand.

Bouw de tekening als SVG-component die je ook op de homepage kunt hergebruiken (sectie "Jouw gym, jouw stijl").

### 5. Resultaat: "Jouw Boxing Zone"
Beeld van de gekozen opstelling plus samenvatting: doelen, opstelling (aantal systemen, wanden), formats, passende case (voor nu Ruitersbos of Robby's Coaching, afhankelijk van type club), support (training en ClubJoy). Twee knoppen: "Aanpassen" (outline) en "Bewaar of deel" (primair).

De hele configuratie staat in de URL (bijv. `?c=<gecodeerde staat>`), zodat een gedeelde link precies dit resultaat opent. Zo werkt delen zonder database. Een eigen `/concept/[id]` met opslag volgt later.

### 6. Bewaren en aanvragen: "Bewaar je concept"
Velden: naam, gym, e-mail. Daaronder "Wil je ook:" met drie vinkjes: een persoonlijk voorstel, een visualisatie van mijn eigen ruimte (foto uploaden), een online demo. Bij de visualisatie-optie verschijnt een foto-upload (alleen client-side validatie en preview in deze fase).

Verzenden gaat naar `POST /api/concept`. **Dat endpoint bestaat nog niet.** Bouw het formulier zo dat de payload compleet is (contact, doelen, situatie, opstelling, conceptlink, gekozen opties, UTM-bron uit de URL, type aanvraag) en zet de daadwerkelijke verzending achter één functie `submitConcept()` met een duidelijke TODO. De Odoo-koppeling (server-side, via een Cloudflare Function) is een aparte stap.

Na verzenden: bevestiging op de pagina met de deelbare link en een knop om de link te kopiëren. Honeypot-veld tegen spam.

## Tracking
`window.dataLayer?.push` bij: start, elke afgeronde stap (`concept_step`, met stapnummer), resultaat bekeken, bewaren verzonden. Geen persoonsgegevens in events.

## Klaar als
- Alle zes stappen werken, ook met `?doel=` en met een gedeelde `?c=`-link.
- Het voorbeeld verandert zichtbaar bij elke keuze.
- Werkt op 390px en 1440px, met toetsenbord, en met reduced motion.
- Placeholder-regels en stub-endpoint zijn duidelijk gemarkeerd.

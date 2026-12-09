# Briefing 03: case Fysiotherapie Ruitersbos

Route: `/projecten/fysiotherapie-ruitersbos`. Bron: het voorstel van de klant, `docs/reference/klantverhalen/NextRound-Klantverhalen-Voorstel.pdf` (pagina 2 voor de opbouw, pagina 3 voor deze case). Teksten: `docs/content/case-ruitersbos.md`.

De case is twee dingen tegelijk: een inspirerend klantverhaal én een landingspagina voor zoekverkeer en advertenties. De advertentiehaak "Van fysiopraktijk naar sportieve community" moet bovenaan de pagina terugkomen, zodat iemand die op een advertentie klikt direct herkenning vindt.

## Opbouw (zoals de klant voorstelt)

1. **Hero.** H1 met de ondernemersvraag, korte intro, meta-regel (Oosterhout · 6 NextRound-systemen · actief sinds januari 2026) en direct een echte video. Donker. Op desktop tekst links, verticale video rechts in een `VideoFrame`. Op mobiel video onder de tekst.
2. **Drie voordelen** met lijn-iconen: Nieuwe doelgroep, Community, Meer toepassingen. Elk met één zin.
3. **Het verhaal** in vier hoofdstukken (ambitie, hoe NextRound wordt ingezet, wat men ervaart, extra toepassingen). Elk hoofdstuk een eigen blok met een beeld: gebruik `ruitersbos-les-actie` en `ruitersbos-tablet-live-data`. Op desktop een rustige twee-koloms opbouw met wisselende kanten, of een sticky beeld links met tekst die rechts doorloopt. Geen eyebrows: de hoofdstuktitels zijn gewone koppen.
4. **De klant aan het woord.** Het component `VideoReviews` (zie `04-reviews.md`) met beide video's: desktop naast elkaar, licht verschoven in hoogte voor dynamiek; mobiel één per scherm met pijlen, swipen en een geluidsknop. Bij elke video een korte titel ("De trainer over de lessen", "Sporters over de training") en wie er te zien is.

Tussen hoofdstuk 2 en 3 van het verhaal komt een `ReviewBlock` met de voorbeeldreview van Ruitersbos (alleen op previews zichtbaar, met label "Voorbeeldtekst"). Zie `04-reviews.md`.
5. **Vervolgstap.** `CtaBand`: "Ontdek wat een Boxing Zone voor jouw club kan betekenen", knop "Ontwerp jouw Boxing Zone" naar `/concept-studio?doel=nieuwe-leden`.
6. **Meer ontdekken.** Twee kaarten voor de andere cases: Robby's Coaching en Remy Bonjasky × Squad, met de status "Binnenkort". Geen links naar niet-bestaande pagina's.

## Video's

Zie `docs/media.md` voor bestanden en het afspeelpatroon. Kort:
- Beide video's zijn 9:16, met ondertitels al ingebrand. Het reclame-einde ("vul hieronder je gegevens in") is eraf geknipt.
- Poster vooraf, `preload="none"`, afspelen met geluid na een tik, eigen speelknop over de poster (een play-icoon mag, geen pijl in tekstknoppen).
- Mobiel de 540-versie, vanaf 768px de 720-versie.
- Rond elke video de gradientrand (`.media-frame`) met de radius van het design system (`--radius-xl`). Een zachte teal/goud gloed eromheen mag.

## SEO
- Title: "Fysiotherapie Ruitersbos: van fysiopraktijk naar sportieve community | NextRound"
- Description: één zin over nieuwe doelgroep, groepslessen met live scores en community.
- Structured data: `VideoObject` voor beide video's (naam, beschrijving, thumbnail, duur 41 sec, contentUrl) en een `Article` voor het verhaal.
- Zoekintentie volgens de klant: nieuwe fitnessdoelgroep, moderne groepslessen en community.

## Let op
- De teksten zijn een eerste versie op basis van het voorstel. Ze moeten nog door Ruitersbos worden goedgekeurd. Laat geen quotes verzinnen.
- Bouw de pagina als template (`src/components/case/...`) met de inhoud in een databestand, zodat Robby's Coaching en Remy × Squad later dezelfde opbouw kunnen gebruiken.

## Klaar als
- Pagina leest prettig op mobiel, video's laden pas bij afspelen.
- Template is herbruikbaar voor de volgende twee cases.
- Geen eyebrows, geen pijltjes in knoppen.

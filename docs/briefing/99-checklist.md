# Eindcontrole

Loop dit na voordat je een fase of de hele bouw af noemt. Maak screenshots met Playwright op 390px, 768px en 1440px breed en bekijk ze echt. Vergelijk met de referenties in `docs/reference/`.

## Overal
- [ ] `npm run build` slaagt zonder fouten of waarschuwingen over ontbrekende bestanden.
- [ ] Geen eyebrow-labels boven koppen (zoek in de code op `uppercase` en `letter-spacing` bij kleine tekst boven een kop).
- [ ] Geen pijlen in actieknoppen of tekstlinks. Pijlen alleen in slider-navigatie.
- [ ] Geen em-dashes in teksten (zoek op `—`).
- [ ] Alleen tokens uit het design system plus `site.css`. Geen nieuwe losse kleuren.
- [ ] Aantal clubs overal "meer dan 450 clubs in 12 landen".
- [ ] Voorbeeldreviews alleen zichtbaar met `PUBLIC_TOON_VOORBEELDEN=true`, met label. Build zonder die variabele: geen voorbeeldtekst in `dist/` (zoek op `[Naam]`).
- [ ] Alle knoppen en sliders werken met toetsenbord, focus is zichtbaar.
- [ ] `prefers-reduced-motion`: geen pin, geen autoplay, geen lopende animaties.
- [ ] Geen horizontale scrollbalk op 390px.

## Homepage
- [ ] Hero bouwt op in zes stappen tijdens scrollen en ontpint netjes.
- [ ] H1, intro en knoppen goed leesbaar op 390px, ook op het lichtste moment van de scène.
- [ ] Checklist-paneel overlapt nooit tekst.
- [ ] Video-reviews: mobiel één video per scherm, swipen werkt, pijlen werken, alleen de zichtbare video speelt, geluidsknop werkt en er speelt nooit meer dan één video met geluid.
- [ ] Review-slider: pijlen, stippen, swipen en pijltjestoetsen werken.
- [ ] Circuitachtergrond alleen in de Concept Studio-sectie, tekst in het midden goed leesbaar.
- [ ] Lighthouse mobiel: performance 90+, accessibility 95+.

## Concept Studio
- [ ] Zes stappen werken, terug-knop werkt, voortgangsbalk klopt.
- [ ] `?doel=daluren-benutten` zet het doel aan bij stap 1.
- [ ] Het voorbeeld verandert zichtbaar bij elke keuze. Aantal tablets is altijd gelijk aan aantal zakken.
- [ ] Een gedeelde `?c=`-link opent precies hetzelfde resultaat.
- [ ] Placeholder-regels en stub-endpoint zijn duidelijk gemarkeerd met TODO.

## Case Ruitersbos
- [ ] Alle teksten uit `docs/content/case-ruitersbos.md`, niets verzonnen.
- [ ] Video's laden pas bij in beeld komen, mobiel de 540-versie.
- [ ] ReviewBlock alleen zichtbaar op preview, met label.
- [ ] Title, description en structured data (VideoObject, Article) staan erin.

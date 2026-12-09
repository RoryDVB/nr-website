# Briefing 04: reviews en video-reviews

Drie herbruikbare componenten, met alle data in `src/data/reviews.ts`. Bouw ze vóór de homepage en de case, want beide pagina's gebruiken ze.

## Data en de regel voor voorbeeldtekst

- `reviews` bevat drie bestaande reviews die al publiek op de huidige site staan (Fight Team Amersfoort, Nakama Gym, Powerment Studio) en één **voorbeeldreview** voor Ruitersbos (`status: 'voorbeeld'`). Die laatste is templatetekst: we weten nog niet of er een echte review komt.
- Voorbeelden worden alleen gerenderd als `PUBLIC_TOON_VOORBEELDEN=true` (staat in `.env.example`, zet het lokaal en in de Cloudflare preview-omgeving). In productie nooit.
- Een voorbeeldreview krijgt altijd een zichtbaar klein label "Voorbeeldtekst" en een gestippelde rand, zodat niemand hem voor echt aanziet op een preview.
- Gebruik altijd `zichtbareReviews()`. Componenten moeten netjes blijven werken als een lijst leeg is (dan rendert de sectie niet).
- Teksten niet herschrijven. `short` mag in de slider, `quote` op plekken met ruimte.

## 1. `ReviewSlider` (homepage)

Een grote, rustige quote-slider op een lichte sectie, direct na de video-reviews.

- Kop: "Wat clubs ervan zeggen". Geen eyebrow.
- Eén review tegelijk in beeld: grote quote in Canaro Bold (desktop ±32 tot 40px, mobiel ±22px), daaronder naam, rol en club. Een groot, subtiel aanhalingsteken in teal als decor.
- Bediening: pijlknoppen vorige/volgende, stippen eronder, swipen op touch, pijltjestoetsen als de slider focus heeft.
- Niet automatisch doorlopen. Wil je toch beweging: alleen een zachte fade bij wisselen (`--dur-slow`).
- Bij een review met `caseUrl`: tekstlink "Lees het verhaal" (zonder pijl).
- Toegankelijk: `role="region"` met `aria-roledescription="carousel"` en een label, slides met `aria-label="2 van 4"`, live region die de nieuwe slide aankondigt.

## 2. `VideoReviews` (homepage én case)

Video-reviews als swipebare rij. Voor nu alleen de twee Ruitersbos-video's (`videoReviews`).

**Mobiel (tot 767px)**
- Eén video per scherm, ±85% breed zodat de volgende net zichtbaar is. CSS scroll-snap (`scroll-snap-type: x mandatory`), swipen werkt native.
- Pijlknoppen vorige/volgende onder de video, met de stippen ertussen.
- Alleen de video die in beeld is speelt. Swipe je verder, dan pauzeert de vorige.

**Desktop**
- Alle video's naast elkaar zolang ze passen (bij twee video's dus geen pijlen nodig, verberg ze dan). Bij meer video's: zelfde rij met pijlen.

**Afspelen en geluid**
- Video's starten **gedempt** zodra ze minstens 60% in beeld zijn (`muted`, `playsinline`, `loop`) en pauzeren buiten beeld. Laad de bron pas bij die eerste keer in beeld (tot dan alleen de poster, `preload="none"`).
- Op elke video een duidelijke **geluidsknop** (luidspreker-icoon, rond, rechtsonder): `aria-label="Geluid aan"` of `"Geluid uit"`, `aria-pressed`. Bij geluid aan: video begint opnieuw vanaf het begin, met geluid, zonder loop.
- Er speelt nooit meer dan één video met geluid. Zet je geluid aan bij video 2, dan gaat video 1 op stil en pauze.
- Tik op de video zelf = pauze of verder spelen.
- Dunne voortgangsbalk onderin de video (teal).
- `prefers-reduced-motion`: niets automatisch, alleen poster met een speelknop.
- Datagebruik: mobiel de 540-bron, vanaf 768px de 720-bron (zie `docs/media.md`).

**Vorm**
- Elke video in een `.media-frame` (goud-cyaan rand), verhouding 9:16, ronde hoeken.
- Onder de video: titel ("De trainer over de lessen") en wie er te zien is. Op de homepage ook een tekstlink naar de case.

## 3. `ReviewBlock` (case Ruitersbos)

Eén grote uitgelichte quote binnen het verhaal van de case, tussen hoofdstuk 2 en 3.

- Donker vlak, quote groot (desktop ±40px, Canaro Bold), naam, rol, club en plaats eronder.
- Links of rechts een still (`ruitersbos-les-actie`) in een `.media-frame`.
- Voor nu gevuld met de voorbeeldreview van Ruitersbos, dus met het label "Voorbeeldtekst" en alleen zichtbaar op previews. In productie valt het blok weg tot er een echte quote is.

## Over pijlen

De regel "geen pijltjes in knoppen" geldt voor actieknoppen en tekstlinks. Voor slider-navigatie zijn pijl-iconen juist gewenst: ronde icoonknoppen (48px, outline-stijl met de verlooprand of een donkere vulling), met een `aria-label` "Vorige" en "Volgende". Nergens anders pijlen.

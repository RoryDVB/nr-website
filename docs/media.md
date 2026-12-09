# Media

Alle media staan klaar in `public/`. Originelen staan niet in de repo.

## Ruitersbos-video's (`public/media/cases/ruitersbos/`)

| Bestand | Formaat | Duur | Grootte |
|---|---|---|---|
| `ruitersbos-trainer-720.mp4` | 720×1280, H.264 + AAC | 41,0 s | 3,9 MB |
| `ruitersbos-trainer-540.mp4` | 540×960, H.264 + AAC | 41,0 s | 2,2 MB |
| `ruitersbos-sporters-720.mp4` | 720×1280, H.264 + AAC | 41,3 s | 6,7 MB |
| `ruitersbos-sporters-540.mp4` | 540×960, H.264 + AAC | 41,3 s | 3,5 MB |
| `ruitersbos-trainer-poster.webp/.jpg` | 720×1280 | | |
| `ruitersbos-sporters-poster.webp/.jpg` | 720×1280 | | |

Bron: de Meta-advertenties "NextRoundAD7-v2" (trainer) en "Video 8 sporter reviews v2" (beide ±120 MB). Het laatste stuk met de NextRound-presentator en "vul hieronder je gegevens in" is eraf geknipt, met een korte fade aan het eind. Ondertitels zijn ingebrand. Alle bestanden hebben `faststart`, dus ze starten direct bij afspelen.

### Afspeelpatroon

```html
<div class="media-frame">
  <video
    playsinline
    preload="none"
    poster="/media/cases/ruitersbos/ruitersbos-trainer-poster.webp"
    width="720" height="1280">
    <source src="/media/cases/ruitersbos/ruitersbos-trainer-540.mp4" type="video/mp4" media="(max-width: 767px)">
    <source src="/media/cases/ruitersbos/ruitersbos-trainer-720.mp4" type="video/mp4">
  </video>
</div>
```

- Geen autoplay met geluid. Eigen speelknop over de poster, na een tik `video.play()` met geluid en native controls aan.
- Optioneel: een stille, korte loop als achtergrond mag alleen als hij buiten beeld pauzeert (IntersectionObserver).
- `.media-frame` geeft de 2px goud-cyaan rand van de knoppen. Staat in `src/styles/site.css`.

## Stills (`public/media/cases/ruitersbos/`)

- `ruitersbos-les-actie.webp/.jpg` (1080 breed): twee sporters aan de bokszak.
- `ruitersbos-tablet-live-data.webp/.jpg` (1080 breed): tablet aan de wand met live groepsdata. Ook bruikbaar op de homepage bij "Ervaar NextRound".

## Product (`public/media/product/`)

- `nr-bokszak.webp` (600 breed, transparant): vrijstaande NextRound-bokszak met kettingen. Voor de hero-scène en de Concept Builder.
- `nr-bokszak-hires.png` (981×3400, transparant): hoge resolutie, alleen als bron.

## Merk (`public/brand/` en `src/assets/brand/`)

- `logo-lijn.svg`, `logo-mark.svg`, `logo-gestapeld.svg`: overgetrokken uit de officiële logo's. Letters in `currentColor`, middenbalk teal. Gebruik via `src/components/Logo.astro`.
- PNG-varianten (zwart, wit, wit met teal, large) als back-up.
- `app-icon.png` als favicon.

## Hero-referentie (`docs/reference/hero-animatie/`)

- `gym-transformatie-v10-referentie-720.mp4`: de eerdere gymtransformatie-animatie (Meta-advertentie, 15 s).
- `01` t/m `10` stills per fase: lege hal, lijnen en zakken, zak in close-up, tablet-feedback, TV-dashboard, eindbeeld.
- Alleen ter referentie voor de art direction. Niet als hero-video gebruiken: tekst en knop zijn ingebrand.

## Fonts (`public/fonts/`)

Canaro in negen gewichten als woff2 (omgezet uit de OTF's van het design system, ±30 KB per gewicht). Preload alleen Book en Black.

## Circuitachtergrond (`src/assets/brand/circuit-pattern.svg`)

Het printpatroon van de bokszak als geanimeerde SVG (grijze lijnen, teal pulsen, pure CSS-animatie, ±85 KB inline). Gebruik via `src/components/CircuitBackground.astro`. Pauzeert buiten beeld en staat stil bij `prefers-reduced-motion`. Origineel en demo: `docs/reference/circuit-achtergrond/nextround-circuit-achtergrond-demo.html`. Alleen in één sectie gebruiken.

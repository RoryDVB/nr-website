# Huidige site: knoppen en kleuren

Uitgelezen uit de Webflow-CSS van nextroundboxing.com op 9 december 2026.

## Kleuren

| Variabele | Waarde |
|---|---|
| `--yellow` | `#ffbd2c` (gelijk aan goud in het design system) |
| `--bright-blue` | `#0af0ff` (cyaan, eindkleur van het verloop) |
| `--black` | `#011313` |
| `--dark` | `#282e2e` |
| `--dark-green` | `#006663` |

## Knoppen

- **Primair:** gouden vulling `#ffbd2c`, zwarte tekst, `border-radius: 50px`, padding `20px 24px 16px`.
- **Secundair:** buitenste laag `background-image: linear-gradient(90deg, #ffbd2c, #0af0ff)`, `border-radius: 50px`, `padding: 2px`. Binnenin een zwarte (of witte) pil met de tekst. Dat geeft de goud-naar-cyaan rand.
- Geen iconen of pijlen in de knoppen.

In deze repo nagebouwd als `.btn--primary` en `.btn--outline` in `src/styles/site.css`, met `--brand-gradient` als verloop. Het mediakader (`.media-frame`) gebruikt hetzelfde verloop.

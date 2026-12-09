# NextRound Design System (bron, alleen ter referentie)

Kopie van de tokens en de Button-component uit het NextRound Design System (Claude Design, artifact "NextRound Design System").
Niet aanpassen. De site gebruikt de kopie in `src/styles/tokens/` (alleen het fontpad is daar aangepast naar woff2 in `/public/fonts`).

Kernpunten:
- Kleuren: teal `#20B6B3` (accent), goud `#FFBD2B` (belangrijkste actie), ink `#050607`, wit. Teal en goud krijgen inkt-zwarte tekst.
- Type: alleen Canaro. Display/koppen ExtraBold tot Black met `--ls-tight`, tekst Book met 1.5 tot 1.65 regelhoogte.
- Radii: kaarten 16px, invoer 12px, pillen 999px. Schaduwen koel en zacht, `--shadow-teal` voor uitgelichte CTA's.
- Motion: 120/200/320ms, easing `cubic-bezier(.2,.8,.2,1)`, geen bounces.
- Iconen: Lucide, lijnstijl.

Let op: de oorspronkelijke README van het design system bevat een UI-kit en voorbeeldteksten rond "investeren". Die zijn destijds als aanname gemaakt en kloppen niet met het product. Negeren.

Bewuste afwijkingen voor deze website (op verzoek van Rory, december 2026):
- Knoppen zijn pillen zoals op de huidige site, met de goud-naar-cyaan verlooprand voor de secundaire knop.
- Geen eyebrow-labels, ook al heeft het design system een `--text-eyebrow` token.

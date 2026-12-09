---
description: Bouw versie 1 van de NextRound-site (home, Concept Studio, case Ruitersbos) in fases
---

Lees CLAUDE.md en daarna alle bestanden in docs/briefing/ (00 tot en met 04 en 99), docs/media.md en docs/content/case-ruitersbos.md. Bekijk de PNG's in docs/reference/ux-plan-canvas/ en de stills in docs/reference/hero-animatie/.

Maak eerst een plan en laat dat aan mij zien voordat je code schrijft: welke componenten, welke bestanden, welke volgorde, en welke keuzes je maakt voor de hero-scène. Stel vragen als iets in de briefing tegenstrijdig of onduidelijk is.

Na mijn akkoord bouw je op één branch `site-v1`, in deze fases, met een commit per fase:
1. Basis: Header, Footer, Section, Button, CtaBand, DemoForm.
2. Reviews: VideoReviews, ReviewSlider, ReviewBlock (04-reviews.md).
3. Homepage inclusief scroll-hero (01-homepage.md).
4. Concept Studio (02-concept-studio.md).
5. Case Ruitersbos (03-case-ruitersbos.md).

Na elke fase: npm run build, screenshots met Playwright op 390, 768 en 1440 px, zelf bekijken, verbeteren tot het klopt met de briefing en docs/briefing/99-checklist.md. Laat me per fase kort zien wat er staat en wat nog open is. Open aan het eind één PR naar main met een samenvatting en een lijst van alle placeholders en TODO's.

---
version: 1
slug: "src-app-tsx"
primary_target: "src/app.tsx"
related_targets: []
---

# Portfolio home

Scope: the whole single-page site. Mode: experience. Audience: recruiters and hiring managers, often on a phone from a LinkedIn or resume link, then again on a laptop.
Job: see who Daniel is, what he has built, and that he is good with both the technical work and the people, without the page saying so as a slogan.
Proof: two real projects with real screenshots (Jeopardy!, Job Agent), four real roles, degrees, past AWS certifications.
Constraints: mobile-first and good on desktop; white and blue; dark mode toggle stays; matter-of-fact copy; no invented claims; photo kept for now.
Open decisions: final wording of the hero clue; photo prominence; whether to link project repositories.

## Direction contract

THESIS: The name is a two-word crossword and the clue is the introduction. Refuses the headline-plus-buttons developer hero and the wall-of-cells puzzle page.
OWN-WORLD: White page and ultramarine fields. On white, cells are ink-outlined squares sharing edges; on blue, cells are solid white with blue showing between them. One blue cell marks the active square, pale blue marks an active word. Familjen Grotesk throughout. No shadows, no rounded corners. Dark mode is navy paper with pale ink and the same blue.
STORY: Read the name and clue, see two real projects, read four roles each split into the work and the people, play a six-word puzzle about Daniel, then email him.
FIRST VIEWPORT: Phone: sticky links and toggle, KILCULLEN spans the full content width in nine cells, DANIEL drops through its I, the clue sits in the space above and the actions in the space below, photo under it. Desktop: same crossing at left, photo at right, the blue projects field starting inside the first screen. Primary action: Get in touch, in the space under KILCULLEN.
FORM: Crossword, position 1 on the grounded list, chosen by the user over the roll and reduced to two names at their request. seed:a4cdc9c451a300ea. Code-led.
FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: the name fills in square by square on load behind a blue cursor; the About puzzle is playable by keyboard and touch.

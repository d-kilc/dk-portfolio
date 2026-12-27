---
name: Daniel Kilcullen portfolio
description: A white and blue portfolio built from crossword squares.
colors:
  paper: "#ffffff"
  ink: "#11143a"
  muted: "#4a4f7a"
  hairline: "#c9cee9"
  crossword-blue: "#2b3fd6"
  active-word: "#d3daff"
  pale-blue: "#e9ecff"
  night-paper: "#0b0e2a"
  night-ink: "#eceeff"
  night-muted: "#a9afdc"
  night-line: "#7683ee"
  night-blue: "#3f54ea"
  night-link: "#a9b5ff"
  night-word: "#2a348a"
  night-tint: "#141943"
  night-field: "#2436bd"
typography:
  section-title:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.8vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  item-title:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  project-title:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.7rem + 1.2vw, 2.75rem)"
    fontWeight: 700
  contact-link:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 1rem + 1.7vw, 2.25rem)"
    fontWeight: 700
  about-text:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
  nav:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "clamp(0.9375rem, 0.88rem + 0.3vw, 1.125rem)"
    fontWeight: 600
  nav-smallest-phones:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  button:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  button-wide:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
rounded:
  none: "0px"
spacing:
  gutter-phone: "20px"
  gutter-wide: "40px"
components:
  button-primary:
    backgroundColor: "{colors.crossword-blue}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-quiet:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  button-quiet-hover:
    backgroundColor: "{colors.active-word}"
  square:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  square-active:
    backgroundColor: "{colors.crossword-blue}"
    textColor: "{colors.paper}"
---

# Design System: Daniel Kilcullen portfolio

## Overview

**Creative North Star: "Two Words Crossing"**

Daniel's first and last names share a letter, so the page opens with them as a two-word crossword and introduces him with its clue. Everything after that is plain: clear headings, short factual copy, and content held in squares that touch.

The puzzle appears at full strength in three places only: the name, the playable crossword in About, and HELLO in Contact. Between them the squares are just boxes for content.

**Key Characteristics:**
- White pages alternating with full-width blue sections
- Square corners and shared lines, no shadows
- One typeface in four weights
- Phone layout first, with KILCULLEN's nine squares spanning the screen

## Colors

White and one strong blue, with a dark mode in navy.

### Primary
- **Crossword Blue** (#2b3fd6; #3f54ea at night): the active square, the main button, the current role and links on white. Links at night use #a9b5ff.
- **Blue field** (#2b3fd6; #2436bd at night): the full-width Projects and Contact sections.

### Secondary
- **Active Word** (#d3daff; #2a348a at night): the selected word and its clue, and quiet button hover.
- **Pale Blue** (#e9ecff; #141943 at night): the About section.

### Neutral
- **Paper and Ink** (#ffffff on #11143a; #0b0e2a with #eceeff at night): page, text and square outlines. Outlines at night use #7683ee.
- **Muted** (#4a4f7a; #a9afdc at night): notes and places.

### Named Rules
**The Active Square Rule.** Solid blue on a white section means "this one": the crossing letter, the focused square, the current job, the main action. Nothing else on white is filled blue.

## Typography

**Font:** Familjen Grotesk, self-hosted from `src/assets/fonts`, falling back to the system sans.

### Hierarchy
- **Square letters** (700, 0.54 to 0.62 of the square): capitals centred by cap height.
- **Section title** (700, 2.25 to 3.5rem, 1.08, -0.02em)
- **Item title** (700, 1.75rem; project names reach 2.75rem)
- **Lead** (600, 1.25rem, 1.35): project summaries
- **Body** (400, 1.0625rem, 1.55): lines stay under 42rem

## Layout

Content is 1184px wide at most, with 20px gutters on phones, 16px below 360px and 40px from 700px. Sections use 56 to 104px of vertical space. The name and photo sit side by side from 700px. Projects, roles and the puzzle become columns from 900px.

Squares are sized from their container (`100cqi / 9` for the name, `100cqi / 7` for the puzzle), so they always fill the width exactly.

## Elevation & Depth

Flat. There are no shadows. Depth comes from alternating white and blue sections.

## Shapes

Square corners everywhere. On white, squares have a 2px outline centred on the edge so neighbours share one line. On blue, squares are filled and separated by 3px of the blue behind them.

## Components

### Buttons
Rectangles at least 44px tall, 52px from 900px. The main button is solid blue and turns ink on hover. The quiet button is outlined and fills with Active Word on hover.

### Navigation
Four text links and a square theme toggle in a sticky bar. All four links fit on a 320px phone, so there is no menu button.

### Name crossword
DANIEL down, KILCULLEN across, crossing at the I. The clue sits above the crossing and the actions below it. On load the letters fill in one at a time behind a blue cursor; with reduced motion they are simply there.

### Playable crossword
Seven by seven, six words. Typing moves along the word, arrow keys move between squares, and pressing a selected square again or Space changes direction. Solved words turn blue.

### Content squares
Projects pair a screenshot with its text, alternating sides on wide screens. Roles are three touching boxes: the job, the work and the people.

## Do's and Don'ts

### Do:
- **Do** start from the phone layout and check it at 320px.
- **Do** write matter-of-fact copy in short sentences, using only facts Daniel has confirmed.
- **Do** check both themes, and keep text contrast at 4.5:1 or better.

### Don't:
- **Don't** add more crossword words to the hero; Daniel found the fuller grid too busy.
- **Don't** use slogans or three-part lists of accomplishments in the introduction.
- **Don't** add rounded corners, shadows or a second accent colour.

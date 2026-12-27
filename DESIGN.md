---
name: Daniel Kilcullen portfolio
description: A black and white portfolio split down the middle, with Daniel's name crossing the seam.
colors:
  white: "#ffffff"
  black: "#141416"
  soft-on-white: "#56565b"
  rule-on-white: "#d8d8db"
  soft-on-black: "#b6b6ba"
  rule-on-black: "#3b3b40"
typography:
  name:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "min(13.25cqi, 254px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  name-phone:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "min(22.4cqi, 40svh)"
    fontWeight: 800
  section-title:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "min(7.6cqi, 146px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
  section-title-phone:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(3rem, 15.2cqi, 7.5rem)"
    fontWeight: 800
  email:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "min(8.28cqi, 159px)"
    fontWeight: 800
  email-phone:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "min(15.4cqi, 8.5rem)"
    fontWeight: 800
  project-title:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4cqi, 4.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  credential-group:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.4cqi, 2.375rem)"
    fontWeight: 800
  hero-heading:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 2.36cqi, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  hero-heading-phone:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 6.6cqi, 2.5rem)"
    fontWeight: 700
  badge:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
  about:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.6cqi, 1.5rem)"
    fontWeight: 400
  lead:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
  lead-wide:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
  hero-text:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.2cqi, 1.25rem)"
    fontWeight: 400
  body:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: "Mona Sans, system-ui, sans-serif"
    fontSize: "clamp(0.8125rem, 3.85cqi, 1.0625rem)"
    fontWeight: 600
rounded:
  none: "0px"
spacing:
  gutter-phone: "clamp(16px, 5.13cqi, 40px)"
  gutter-wide: "clamp(30px, 3.333cqi, 64px)"
components:
  button-on-white:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-on-white-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
  button-on-black:
    backgroundColor: "{colors.white}"
    textColor: "{colors.black}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-on-black-hover:
    backgroundColor: "{colors.black}"
    textColor: "{colors.white}"
  badge-on-black:
    backgroundColor: "{colors.rule-on-black}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "5px 11px"
---

# Design System: Daniel Kilcullen portfolio

## Overview

**Creative North Star: "The Seam"**

The page is half white and half black, and Daniel's name runs across both, changing colour where they meet. In the introduction the white side lists technical skills and the black side lists client delivery skills. Below that, the white side shows what something is and the black side explains it.

**Key Characteristics:**
- One seam: down the middle on wide screens, across the page on phones
- Big type that crosses the seam; everything else stays on its own side
- Black and white throughout, photo included, so the project screenshots bring all the colour
- Square corners, thin rules, no shadows
- One typeface

## Colors

Black, white and a softer grey for each.

### Neutral
- **White side** (#ffffff, text #141416): secondary text #56565b, rules #d8d8db.
- **Black side** (#141416, text #ffffff): secondary text #b6b6ba, rules #3b3b40.
- There is one theme. The page is already half dark, so it looks the same whatever the visitor's system setting.

### Named Rules
**The Real Colour Rule.** Colour comes only from the project screenshots. The photo is black and white and the interface never adds any.

## Typography

**Font:** Mona Sans, self-hosted from `src/assets/fonts`, falling back to the system sans.

### Hierarchy
- **Name** (800): as wide as the page. The email address in Contact is set the same way, so the page ends as it began.
- **Section title** (800, 7.6% of the page width; 15.2% on phones)
- **Project and company names** (800, 2.25 to 4.25rem)
- **School and Past certifications** (800, 1.75 to 2.375rem)
- **Hero headings** (700, 1.375 to 2.5rem)
- **Badges** (600, 0.9375rem)
- **Body** (400, 1.0625rem, 1.5): lines stay under 36rem.

## Layout

Phones come first: the two halves are stacked, white then black, and each section title sits on the line between the previous section and the next. From 900px the halves sit side by side. Sizes follow the width of the page and stop growing at 1920px.

## Elevation & Depth

Flat. The only overlap is the photo, which stands on the seam.

## Shapes

Square corners everywhere, badges included. Rows in Experience are separated by a 1px rule.

## Components

### Seam text (`Cut`)
Text drawn once in each colour and clipped to its own half. The second copy is hidden from screen readers. Used for the name, the section titles and the email address, and nothing else.

### Sides (`.on-page`, `.on-field`)
Every block of content belongs to one side and takes its colours from it.

### Buttons
Solid rectangles in the text colour of their side, 48px tall. On hover they invert.

### Navigation
Four text links in a sticky bar that is split like the page. About, Projects and Experience sit at the left and Contact at the far right, on the black side. All four fit on a 320px phone, so there is no menu button.

### Badges
Technologies in Projects and Experience, one flat grey rectangle each. They have no outline or solid fill, so they don't look like buttons.

### Experience rows
Company, title and dates on the white side; everything about the role, client work included, on the black side, ending in badges.

### Motion
On load the black side sweeps in and recolours the name as it passes (1.1s). With reduced motion it is already in place.

## Do's and Don'ts

### Do:
- **Do** start from the phone layout and check it at 320px.
- **Do** list skills in the introduction and leave specific work to Projects and Experience.
- **Do** write matter-of-fact copy in short sentences, using only facts Daniel has confirmed.
- **Do** keep text contrast at 4.5:1 or better.

### Don't:
- **Don't** let body text cross the seam.
- **Don't** add an accent colour. Daniel compared six palettes, had already turned down blue, and chose black and white.
- **Don't** bring back the crossword theme; Daniel found it random.
- **Don't** use slogans or three-part lists of accomplishments in the introduction.
- **Don't** add rounded corners or shadows.
- **Don't** give work with people its own label or column in Experience. Daniel found "With people" awkward.
- **Don't** bring back the dark mode toggle. It only swapped the two halves.

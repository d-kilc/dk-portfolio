# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers evaluating Daniel Kilcullen for a software developer role. They arrive from a resume, application or LinkedIn link and want to judge fit quickly.

## Product Purpose

A personal portfolio site for Daniel Kilcullen, a full-stack software developer. It exists so a visitor comes away understanding Daniel's background: work experience, education and certifications. Success means a recruiter or hiring manager leaves with a clear, accurate picture of that background.

## Operating Context

Visitors typically review the site alongside a resume or LinkedIn profile while screening candidates. Contact happens by email or LinkedIn, both linked from the Contact section.

## Capabilities and Constraints

- Single-page site built with Preact, TypeScript and Vite, with a self-hosted typeface, CSS animation and no outside requests.
- Current sections, in order: the name and introduction, About, Projects, Experience (with school and past certifications), Contact, plus navigation.
- Black and white split-page design (owner's choice over a crossword theme and five other palettes). One theme only; the owner had the dark mode toggle removed because it just swapped the halves.
- Designed mobile-first, and must also look good on desktop (owner's requirement).
- Links to other sites open in a new tab (owner's requirement). They use `src/components/OutLink.tsx`.
- All copy and facts live in `src/content.ts`, except the About text in `src/components/About.tsx`.
- Nothing about the current site is fixed: content wording and the single-page structure are open to change (confirmed by the owner).
- Projects shown: Wikipin, Lanewise, Stadium Explorer and Jeopardy! (chosen by the owner). Each links to its GitHub repository. Wikipin, Lanewise and Stadium Explorer also link to their live sites.
- Wikipin's link, wikipin.app, was added before that address was live (owner's choice, 2026-12-30). Its text must keep the credit for Wikipedia's categories and say it isn't affiliated with the Wikimedia Foundation. Its pictures may only show the public practice puzzles, because the daily ones contain answers.
- Stadium Explorer has only been tested in Chromium, so don't claim wider browser support for it. Its arena photo is CC BY 4.0 and must keep its credit.
- Lanewise's text keeps its limits: quiet roads are estimated from road types, the loops haven't been test-ridden, and stops or road types can be missing when the map server is busy.

## Brand Commitments

- Name: Daniel Kilcullen.
- The introduction lists skills only, technical and client-facing. Specific work belongs in Projects and Experience (owner's requirement).
- The introduction and About describe skills in general, not one industry (owner's requirement).
- Existing voice in the About text is first-person, friendly and plain-spoken. It may be revised.

## Evidence on Hand

- Work history: Deloitte (Software Engineer, Consultant then Senior Consultant, June 2022 to present), Tyler Technologies (2020 to 2021), Hitachi Vantara (2019 to 2020), with role bullets and technology badges in `src/content.ts`.
- Education: Flatiron School full-stack bootcamp (2022); Indiana University Kelley School of Business, M.S. Information Systems (2019) and B.S. Business (2018), in `src/content.ts`.
- Certifications: AWS Certified Developer Associate and AWS Certified Cloud Practitioner, both expired and shown as past (owner's decision), in `src/content.ts`.
- Portrait photo at `src/assets/avi.jpg`.
- Projects: facts from the Wikipin, Lanewise, Stadium Explorer and Jeopardy! READMEs. Wikipin's screenshots show its practice puzzle and were captured from its test site on 2026-12-30. Lanewise's screenshots come from its repository. Stadium Explorer's come from its live site. Jeopardy!'s were captured from a local run on 2026-12-27.
- Not on hand, do not fabricate: project usage numbers, screenshots of client work, testimonials, metrics beyond those already written in the work history.

## Product Principles

1. Background first: a visitor should grasp the career story (business and consulting into full-stack development) within a short visit.
2. Accuracy over embellishment: only real roles, dates, results and credentials appear.
3. Respect the screener's time: the most decision-relevant facts are the easiest to find.
4. Contact is always within reach, but understanding the background is the primary goal.

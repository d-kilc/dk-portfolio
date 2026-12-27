# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers evaluating Daniel Kilcullen for a software developer role. They arrive from a resume, application or LinkedIn link and want to judge fit quickly.

## Product Purpose

A personal portfolio site for Daniel Kilcullen, a full-stack software developer. It exists so a visitor comes away understanding his background: work experience, education and certifications. Success means a recruiter or hiring manager leaves with a clear, accurate picture of that background.

## Operating Context

Visitors typically review the site alongside a resume or LinkedIn profile while screening candidates. Contact happens by email or LinkedIn, both linked from the Contact section.

## Capabilities and Constraints

- Single-page site built with Preact, TypeScript and Vite, with framer-motion for animation and Font Awesome icons loaded from a CDN.
- Current sections, in order: About Me, Education, Experience, Certifications, Contact, plus a navigation bar, mobile menu and light/dark theme toggle.
- Content lives in the components under `src/components/content/`.
- Nothing about the current site is fixed: content wording, the single-page structure and the theme toggle are all open to change (confirmed by the owner).
- Undecided: whether the site should also showcase individual projects. No project section exists today.

## Brand Commitments

- Name: Daniel Kilcullen.
- Existing voice in the About text is first-person, friendly and plain-spoken. It may be revised.

## Evidence on Hand

- Work history: Deloitte (Software Engineer, Consultant then Senior Consultant, June 2022 to present), Tyler Technologies (2020 to 2021), Hitachi Vantara (2019 to 2020), with role bullets and technology badges in `src/components/content/WorkExperience.tsx`.
- Education: Flatiron School full-stack bootcamp (2022); Indiana University Kelley School of Business, M.S. Information Systems (2019) and B.S. Business (2018), in `src/components/content/Education.tsx`.
- Certifications: AWS Certified Developer Associate and AWS Certified Cloud Practitioner, with issue and expiry dates, in `src/components/content/Certifications.tsx`.
- Portrait photo at `src/assets/avi.jpg`.
- Not on hand, do not fabricate: project case studies, screenshots of client work, testimonials, metrics beyond those already written in the work history.

## Product Principles

1. Background first: a visitor should grasp the career story (business and consulting into full-stack development) within a short visit.
2. Accuracy over embellishment: only real roles, dates, results and credentials appear.
3. Respect the screener's time: the most decision-relevant facts are the easiest to find.
4. Contact is always within reach, but understanding the background is the primary goal.

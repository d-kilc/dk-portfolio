/** All of the site's copy and facts. Edit here; components only lay it out. */

import jeopardy900 from './assets/jeopardy-900.webp'
import jeopardy1600 from './assets/jeopardy-1600.webp'
import jeopardyPhone from './assets/jeopardy-phone-800.webp'
import jobAgent900 from './assets/job-agent-900.webp'
import jobAgent1600 from './assets/job-agent-1600.webp'
import jobAgentPhone from './assets/job-agent-phone-800.webp'

export const email = 'daniel.kilcullen@gmail.com'

export const links = {
  linkedin: 'https://www.linkedin.com/in/danielkilcullen/',
  github: 'https://github.com/d-kilc',
  goodreads: 'https://www.goodreads.com/user/show/179130373-daniel-kilcullen',
  letterboxd: 'https://letterboxd.com/dkilc/',
}

/** The hero. Wide screens show the two sides; phones show the short version. */
export const intro = {
  engineer: {
    title: 'Full-stack software engineer',
    text: 'I build with React, TypeScript, Python and AWS. Right now that’s a due-diligence platform for a government client.',
  },
  consultant: {
    title: 'Consultant at Deloitte',
    text: 'I demo our products to prospective clients and coordinate sprint planning. Before this I led training for county officials.',
  },
  short: {
    title: 'Full-stack software engineer and consultant at Deloitte',
    text: 'Right now I’m leading a due-diligence platform for a government client.',
  },
}

export type Project = {
  name: string
  summary: string
  detail: string
  tools: string
  note: string
  image: {
    /** The app's own phone layout, shown on narrow screens. */
    phone: { src: string; width: number; height: number }
    small: string
    large: string
    width: number
    height: number
    alt: string
  }
}

export const projects: Project[] = [
  {
    name: 'Jeopardy!',
    summary:
      'A full single-player game. Pick a random board or any of 9,354 real episodes, type your answers, and it judges them.',
    detail:
      'The judging allows for spelling mistakes and different ways of writing a number. Clues come from a public dataset of about 544,000, covering seasons 1 to 42.',
    tools: 'React, TypeScript, Python, FastAPI, Postgres, AWS',
    note: 'It’s invite-only, so there’s no public demo.',
    image: {
      phone: { src: jeopardyPhone, width: 800, height: 1050 },
      small: jeopardy900,
      large: jeopardy1600,
      width: 1600,
      height: 853,
      alt: 'A Jeopardy! board with six categories, including Cal Tech and Fonda the Movies, and clues from $200 to $1,000.',
    },
  },
  {
    name: 'Job Agent',
    summary:
      'Finds job postings, scores how well they fit, and drafts a resume and cover letter for each one.',
    detail:
      'Every line it writes has to trace back to my real profile, and nothing is sent until I approve it. It has exactly one user.',
    tools: 'TypeScript, React, Claude, AWS Lambda, DynamoDB',
    note: 'The screenshot uses made-up companies and applications.',
    image: {
      phone: { src: jobAgentPhone, width: 800, height: 1185 },
      small: jobAgent900,
      large: jobAgent1600,
      width: 1600,
      height: 1147,
      alt: 'The Job Agent review screen for a sample posting, showing one question that still needs an answer before it can be approved.',
    },
  },
]

export type Role = {
  company: string
  title: string
  dates: string
  work: string[]
  people: string
  tools: string
  current?: boolean
}

export const roles: Role[] = [
  {
    company: 'Deloitte',
    title: 'Software Engineer, Senior Consultant',
    dates: 'June 2024 to now',
    current: true,
    work: [
      'I lead design and development of a due-diligence platform for a government client. It combines twelve datasets, automates more than 30 manual workflows and has cut analyst effort by 60 to 70 percent.',
      'I’ve also built React interfaces and Python data pipelines for Splunk Enterprise.',
    ],
    people:
      'I coordinate sprint planning and delivery, and demo our products to prospective clients and people inside the firm.',
    tools: 'React, TypeScript, Python, Node.js, AWS, Splunk',
  },
  {
    company: 'Deloitte',
    title: 'Software Engineer, Consultant',
    dates: 'June 2022 to May 2024',
    work: [
      'I designed and built a map of predicted Arctic ice melt, with a geospatial data pipeline based on current climate research.',
      'I was also lead front-end developer on an intelligence-gathering tool for a government client.',
    ],
    people:
      'I represented the ice map at a major industry conference, attended by more than 4,000 geospatial professionals.',
    tools: 'React, Next.js, Vue, Node.js, AWS',
  },
  {
    company: 'Tyler Technologies',
    title: 'Implementation Consultant',
    dates: 'June 2020 to November 2021',
    work: [
      'I helped eight counties move to Tyler’s property tax and appraisal system, including converting their sensitive legacy data.',
      'I managed three major customizations from requirements through testing.',
    ],
    people: 'I led training sessions for county officials on the technical side of administering property tax.',
    tools: 'SQL Server, Power BI',
  },
  {
    company: 'Hitachi Vantara',
    title: 'Consultant, Product Engineering Services',
    dates: 'August 2019 to May 2020',
    work: [
      'I helped document the technical specifications for the pilot of a three-year, $150 million digital transformation.',
      'I also built a graph database proof of concept that looks for possible fraud in Medicare claims.',
    ],
    people:
      'I led a program for new hires across the Americas and hosted fireside chats to get feedback from the Chicago office.',
    tools: 'Neo4j, Tableau',
  },
]

export type Credential = { when: string; what: string; where: string }

export const school: Credential[] = [
  { when: '2022', what: 'Full-stack development bootcamp', where: 'Flatiron School' },
  {
    when: '2019',
    what: 'M.S. in Information Systems, Business Insights and Analytics',
    where: 'Indiana University, Kelley School of Business',
  },
  {
    when: '2018',
    what: 'B.S. in Business: Information Systems, Operations Management, International Business',
    where: 'Indiana University, Kelley School of Business',
  },
]

export const pastCertifications: Credential[] = [
  { when: '2023', what: 'AWS Certified Developer, Associate', where: 'April 2023 to April 2026' },
  { when: '2019', what: 'AWS Certified Cloud Practitioner', where: 'October 2019 to October 2022' },
]

export type Word = { answer: string; clue: string; x: number; y: number; across: boolean }

/** The About puzzle. Positions are zero-based squares on a 7 by 7 grid. */
export const puzzle: Word[] = [
  { answer: 'ICE', x: 2, y: 0, across: true, clue: 'What my Arctic map predicted would melt' },
  { answer: 'INDIANA', x: 0, y: 2, across: true, clue: 'State where I earned two degrees' },
  { answer: 'BOOKS', x: 2, y: 6, across: true, clue: 'What my Goodreads account keeps track of' },
  { answer: 'CHICAGO', x: 3, y: 0, across: false, clue: 'City of the office where I hosted fireside chats' },
  { answer: 'REACT', x: 6, y: 0, across: false, clue: 'JavaScript library I use at Deloitte' },
  { answer: 'FILMS', x: 0, y: 1, across: false, clue: 'What I log on Letterboxd' },
]

/** All of the site's copy and facts. Edit here; components only lay it out. */

import jeopardy900 from './assets/jeopardy-900.webp'
import jeopardy1600 from './assets/jeopardy-1600.webp'
import jeopardyPhone from './assets/jeopardy-phone-800.webp'
import jobAgent900 from './assets/job-agent-900.webp'
import jobAgent1600 from './assets/job-agent-1600.webp'
import jobAgentPhone from './assets/job-agent-phone-800.webp'
import stadiums900 from './assets/stadium-explorer-900.webp'
import stadiums1600 from './assets/stadium-explorer-1600.webp'
import stadiumsPhone from './assets/stadium-explorer-phone-800.webp'

export const email = 'dkilcullen25@gmail.com'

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
    text: 'I build web front ends, APIs and data pipelines with React, TypeScript, Python, Node.js, SQL and AWS.',
  },
  delivery: {
    title: 'Experienced in client delivery',
    text: 'I work directly with clients on requirements gathering, solution design, sprint planning, product demonstrations and training.',
  },
  short: {
    title: 'Full-stack software engineer with client delivery experience',
    text: 'I build web front ends, APIs and data pipelines with React, TypeScript, Python and AWS. I also work directly with clients on requirements, solution design and product demonstrations.',
  },
}

/** Plain text, or text with links in it. */
export type Copy = string | (string | { text: string; href: string })[]

export type Project = {
  name: string
  summary: string
  detail: Copy
  tools: string[]
  note: Copy
  /** Only for projects anyone can open. */
  site?: string
  repo: string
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
    name: 'Stadium Explorer',
    summary:
      'A map of where teams in seven pro leagues play now, where they used to play, and the routes they took between cities.',
    detail:
      'Inspired by my love of sports and geography. A script builds the dataset from Wikidata, Wikipedia and my own records, and the map draws each team’s route from one city to the next. It covers 393 stadiums and 47 teams that changed cities.',
    tools: ['React', 'TypeScript', 'Vite', 'MapLibre GL'],
    note: [
      'The arena photo is by ',
      { text: 'Quintin Soloviev', href: 'https://commons.wikimedia.org/wiki/File:Golden_1_Center_aerial_view.jpg' },
      ', ',
      { text: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0' },
      '. Map data is from OpenStreetMap.',
    ],
    site: 'https://d-kilc.github.io/stadium-explorer/',
    repo: 'https://github.com/d-kilc/stadium-explorer',
    image: {
      phone: { src: stadiumsPhone, width: 800, height: 1360 },
      small: stadiums900,
      large: stadiums1600,
      width: 1600,
      height: 900,
      alt: 'A map of the United States with the Sacramento Kings’ route drawn from Rochester to Cincinnati, Kansas City and Sacramento.',
    },
  },
  {
    name: 'Jeopardy!',
    summary:
      'A full single-player game. Pick a random board or any of 9,354 real episodes, type your answers, and it judges them.',
    detail:
      'I love trivia and Jeopardy, and I wanted a free-response version to play, so I built it myself. A Python API sets up the boards and checks typed answers, allowing for spelling mistakes and different ways of writing a number. It uses a public dataset of about 544,000 clues from seasons 1 to 42.',
    tools: ['React', 'TypeScript', 'Python', 'FastAPI', 'Postgres', 'AWS'],
    note: 'It’s invite-only, so there’s no public demo.',
    repo: 'https://github.com/d-kilc/jeopardy',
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
      'Reads job postings, scores how well each one fits me and explains why, then drafts a resume and cover letter for me to review.',
    detail:
      'I wanted to learn to build with AI on a real problem, so I used my own job search. Claude does the scoring and writing, and every line is checked against my real profile. Nothing is sent until I approve it.',
    tools: ['TypeScript', 'React', 'Claude', 'AWS Lambda', 'DynamoDB'],
    note: 'The screenshot uses made-up companies and applications.',
    repo: 'https://github.com/d-kilc/job-agent-public',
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
  tools: string[]
}

export const roles: Role[] = [
  {
    company: 'Deloitte',
    title: 'Software Engineer, Senior Consultant',
    dates: 'June 2024 to now',
    work: [
      'I lead design and development of a due-diligence platform for a government client. It combines twelve datasets, automates more than 30 manual workflows and has cut analyst effort by 60 to 70 percent.',
      'I also coordinate sprint planning and delivery, and demo our products to prospective clients and people inside the firm.',
      'Other work includes React interfaces and Python data pipelines for Splunk Enterprise.',
    ],
    tools: ['React', 'TypeScript', 'Python', 'Node.js', 'AWS', 'Splunk'],
  },
  {
    company: 'Deloitte',
    title: 'Software Engineer, Consultant',
    dates: 'June 2022 to May 2024',
    work: [
      'I designed and built a map of predicted Arctic ice melt, with a geospatial data pipeline based on current climate research. I also represented it at a major industry conference attended by more than 4,000 geospatial professionals.',
      'I was lead front-end developer on an intelligence-gathering tool for a government client.',
    ],
    tools: ['React', 'Next.js', 'Vue', 'Node.js', 'AWS'],
  },
  {
    company: 'Tyler Technologies',
    title: 'Implementation Consultant',
    dates: 'June 2020 to November 2021',
    work: [
      'I helped eight counties move to Tyler’s property tax and appraisal system, including converting their sensitive legacy data.',
      'I managed three major customizations from requirements through testing, and led training sessions for county officials on the technical side of administering property tax.',
    ],
    tools: ['SQL Server', 'Power BI'],
  },
  {
    company: 'Hitachi Vantara',
    title: 'Consultant, Product Engineering Services',
    dates: 'August 2019 to May 2020',
    work: [
      'I helped document the technical specifications for the pilot of a three-year, $150 million digital transformation.',
      'I built a graph database proof of concept that looks for possible fraud in Medicare claims.',
      'I also led a program for new hires across the Americas and hosted fireside chats to get feedback from the Chicago office.',
    ],
    tools: ['Neo4j', 'Tableau'],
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

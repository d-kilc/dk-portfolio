/** All of the site's copy and facts. Edit here; components only lay it out. */

import jeopardy900 from './assets/jeopardy-900.webp'
import jeopardy1600 from './assets/jeopardy-1600.webp'
import jeopardyPhone from './assets/jeopardy-phone-800.webp'
import lanewise900 from './assets/lanewise-900.webp'
import lanewise1440 from './assets/lanewise-1440.webp'
import lanewisePhone from './assets/lanewise-phone-780.webp'
import stadiums900 from './assets/stadium-explorer-900.webp'
import stadiums1600 from './assets/stadium-explorer-1600.webp'
import stadiumsPhone from './assets/stadium-explorer-phone-800.webp'
import wikipin900 from './assets/wikipin-900.webp'
import wikipin1600 from './assets/wikipin-1600.webp'
import wikipinPhone from './assets/wikipin-phone-780.webp'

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
    name: 'Wikipin',
    summary:
      'A daily map game inspired by Catfishing and MapTap. Given a few Wikipedia categories, like “Penguin colonies”, “Nature reserves” and “Prison islands”, pin the location on a world map.',
    detail:
      'A program collects well-known places from Wikidata and Wikipedia, sorts their categories by how much they give away, and picks five places for each daily game. Results can be shared with friends.',
    tools: ['React', 'TypeScript', 'Vite', 'MapLibre GL', 'AWS'],
    note: [
      'The clues are category names from Wikipedia, ',
      { text: 'CC BY-SA 4.0', href: 'https://creativecommons.org/licenses/by-sa/4.0/' },
      '. Wikipin isn’t affiliated with the Wikimedia Foundation. Map data is from OpenStreetMap.',
    ],
    site: 'https://wikipin.app',
    repo: 'https://github.com/d-kilc/wikipin',
    image: {
      phone: { src: wikipinPhone, width: 780, height: 1440 },
      small: wikipin900,
      large: wikipin1600,
      width: 1600,
      height: 1000,
      alt: 'A round of Wikipin on a dark map, with a pin in Namibia and the clues Penguin colonies, Nature reserves and Prison islands.',
    },
  },
  {
    name: 'Lanewise',
    summary:
      'An AI bike route planner. Describe a ride, like “2 hours, mostly flat, coffee halfway”, and get up to three loops on a map. Then change them by chatting.',
    detail:
      'I love biking, but I usually end up riding the same routes over and over, so I built this to add some variety. Claude turns the plain-English request into a plan and explains the results, but it never supplies a geographic fact. Routes, distances and places come from a routing engine, map data and my own loop generator, and code checks Claude’s text against that data.',
    tools: ['Next.js', 'React', 'TypeScript', 'Claude', 'Redis', 'MapLibre GL'],
    note: '“Quiet” roads are estimated from road types, and none of the loops have been test-ridden. Stops or road types can be missing when the free map server is busy. Map data is from OpenStreetMap.',
    site: 'https://lanewise-eta.vercel.app',
    repo: 'https://github.com/d-kilc/lanewise',
    image: {
      phone: { src: lanewisePhone, width: 780, height: 1400 },
      small: lanewise900,
      large: lanewise1440,
      width: 1440,
      height: 900,
      alt: 'Three bike loops from Utrecht on a map, with figures for distance, climbing and quiet roads.',
    },
  },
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

import { FunctionComponent } from 'preact'
import Timeline, { type TimelineEvent } from '../ui/Timeline'

const experiences: TimelineEvent[] = [
  {
    subtitle: "Deloitte",
    title: "Software Engineer | Senior Consultant - Cyber & Strategic Risk",
    smallText: "June 2024 - Current",
    bullets: [
      "Leading design and development of an automated due-diligence platform for a government client, integrating twelve unique datasets, automating 30+ manual workflows and cutting analyst effort by 60-70%, while coordinating sprint planning and delivery.",
      "Designed and built production-grade applications for Splunk Enterprise, developing React-based UIs and Python-driven data pipelines to ingest, transform and serve data from disparate sources, improving data accessibility and accelerating project delivery timelines.",
      "Delivered high-impact product demonstrations to prospective clients and internal stakeholders, contributing to business development activities and successful client engagements.",
    ],
    badges: ["React", "TypeScript", "Python", "Node.js", "AWS", "Splunk"]
  },
  {
    subtitle: "Deloitte",
    title: "Software Engineer | Consultant - Cyber & Strategic Risk",
    smallText: "June 2022 - May 2024",
    bullets: [
      "Served as lead front-end developer for the implementation of an intelligence-gathering tool for a government client, designing and implementing data-dense, user-friendly interfaces that unified information from multiple sources, enabling analysts to efficiently explore, interpret, and act on complex datasets.",
      "Designed and built a map-based application visualizing predicted Arctic ice melt, backed by a geospatial data pipeline grounded in leading-edge climate research, and represented the product at a major industry conference attended by 4000+ geospatial professionals across government, industry, and academia.",
      "Earned AWS Developer Associate certification in Spring 2023."
    ],
    badges: ["React", "Next.js", "Vue", "Node.js", "AWS"]
  },
  {
    subtitle: "Tyler Technologies",
    title: "Implementation Consultant - iasWorld",
    smallText: "June 2020 - November 2021",
    bullets: [
      "Served eight counties in their migration to Tyler’s property tax and appraisal management solution, implemented the system according to client specifications and state property tax law, and facilitated the conversion of sensitive legacy data into the platform.",
      "Led training sessions with county officials on technical topics pertaining to the administration of property tax.",
      "Managed the requirements-gathering, design, development and testing of three major system customizations."
    ],
    badges: ["End-user training", "SQL Server", "Power BI"]
  },
  {
    subtitle: "Hitachi Vantara",
    title: "Consultant - Product Engineering Services",
    smallText: "August 2019 - May 2020",
    bullets: [
      "Supported the technical lead on an engagement with a global engineering firm in documenting technical system specifications, design patterns, and development guidelines for the pilot implementation of a three-year, $150 million digital transformation effort under an accelerated timeline.",
      "Developed a graph database POC on Neo4j using a Medicare claims dataset to detect possible fraud based on the types of submitted claims and Jaccard similarity between physicians.",
      "Led the Hitachi Core Pulse program for the Americas, serving as a liaison between new hires and the firm at-large, and hosted “Fireside Chat” events to elicit feedback from members of the Chicago office."
    ],
    badges: ["Neo4j", "Tableau", "Requirements gathering", "Technical documentation"]
  },
]

const WorkExperience: FunctionComponent = () => <Timeline events={experiences}/>

export default WorkExperience
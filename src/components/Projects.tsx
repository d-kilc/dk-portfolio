import { projects, type Copy } from '../content'
import Badges from './Badges'
import Cut from './Cut'
import OutLink from './OutLink'

const withLinks = (copy: Copy) =>
  typeof copy === 'string' ? copy : copy.map(c => (typeof c === 'string' ? c : <OutLink key={c.href} href={c.href}>{c.text}</OutLink>))

const Projects = () => (
  <section id="projects" aria-labelledby="projects-title">
    <h2 id="projects-title" class="title cut"><Cut>Projects</Cut></h2>
    {projects.map(p => (
      <article key={p.name} class="row project">
        <div class="on-page project-shot">
          <picture>
            <source media="(max-width: 599px)" srcset={p.image.phone.src} width={p.image.phone.width} height={p.image.phone.height} />
            <img
              src={p.image.large}
              srcset={`${p.image.small} 900w, ${p.image.large} ${p.image.width}w`}
              sizes="(min-width: 900px) 45vw, 95vw"
              width={p.image.width}
              height={p.image.height}
              alt={p.image.alt}
              loading="lazy"
            />
          </picture>
        </div>
        <div class="on-field project-text">
          <h3 class="big">{p.name}</h3>
          <p class="lead">{p.summary}</p>
          <p>{withLinks(p.detail)}</p>
          <p class="soft">{withLinks(p.note)}</p>
          <Badges items={p.tools} />
          <p class="project-links">
            {p.site && <OutLink href={p.site} aria-label={`${p.name} live site`}>Live site</OutLink>}
            <OutLink href={p.repo} aria-label={`${p.name} code on GitHub`}>Code on GitHub</OutLink>
          </p>
        </div>
      </article>
    ))}
  </section>
)

export default Projects

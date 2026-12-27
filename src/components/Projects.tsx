import { projects } from '../content'
import Badges from './Badges'
import Cut from './Cut'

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
              srcset={`${p.image.small} 900w, ${p.image.large} 1600w`}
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
          <p>{p.detail}</p>
          <p class="soft">{p.note}</p>
          <Badges items={p.tools} />
          <p><a class="code-link" href={p.repo} aria-label={`${p.name} code on GitHub`}>Code on GitHub</a></p>
        </div>
      </article>
    ))}
  </section>
)

export default Projects

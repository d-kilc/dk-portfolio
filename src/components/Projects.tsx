import { projects } from '../content'

const Projects = () => (
  <section id="projects" class="field" aria-labelledby="projects-title">
    <div class="wrap">
      <h2 id="projects-title">Projects</h2>
      <div class="projects">
        {projects.map(p => (
          <article key={p.name} class="project">
            <div class="project-shot">
              <picture>
                <source media="(max-width: 599px)" srcset={p.image.phone.src} width={p.image.phone.width} height={p.image.phone.height} />
                <img
                  src={p.image.large}
                  srcset={`${p.image.small} 900w, ${p.image.large} 1600w`}
                  sizes="(min-width: 900px) 660px, 100vw"
                  width={p.image.width}
                  height={p.image.height}
                  alt={p.image.alt}
                  loading="lazy"
                />
              </picture>
            </div>
            <div class="project-text">
              <h3>{p.name}</h3>
              <p class="lead">{p.summary}</p>
              <p>{p.detail}</p>
              <p class="tools">{p.tools}</p>
              <p class="note">{p.note}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Projects

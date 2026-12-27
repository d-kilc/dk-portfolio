import { pastCertifications, roles, school, type Credential } from '../content'
import Cut from './Cut'

const CredentialList = ({ title, items, side }: { title: string; items: Credential[]; side: 'on-page' | 'on-field' }) => (
  <div class={side}>
    <h3>{title}</h3>
    <ul class="credentials">
      {items.map(c => (
        <li key={c.what}>
          <span class="when">{c.when}</span>
          <div>
            <p class="what">{c.what}</p>
            <p class="soft">{c.where}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
)

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title" class="title cut"><Cut>Experience</Cut></h2>
    <ol>
      {roles.map(r => (
        <li key={r.dates} class="row ruled">
          <div class="on-page role-work">
            <h3>{r.company}</h3>
            <p class="role-title">{r.title}</p>
            <p class="soft">{r.dates}</p>
            {r.work.map(w => <p key={w} class="role-text">{w}</p>)}
            <p class="tools role-text">{r.tools}</p>
          </div>
          <div class="on-field role-people">
            <h4>With people</h4>
            <p>{r.people}</p>
          </div>
        </li>
      ))}
    </ol>
    <div class="row ruled">
      <CredentialList title="School" items={school} side="on-page" />
      <CredentialList title="Past certifications" items={pastCertifications} side="on-field" />
    </div>
  </section>
)

export default Experience

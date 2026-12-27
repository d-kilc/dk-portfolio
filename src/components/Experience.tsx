import { pastCertifications, roles, school, type Credential } from '../content'

const CredentialList = ({ title, items }: { title: string; items: Credential[] }) => (
  <div>
    <h3>{title}</h3>
    <ul class="credentials">
      {items.map(c => (
        <li key={c.what}>
          <span class="when">{c.when}</span>
          <div>
            <p class="what">{c.what}</p>
            <p class="where">{c.where}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
)

const Experience = () => (
  <section id="experience" class="plain" aria-labelledby="experience-title">
    <div class="wrap">
      <h2 id="experience-title">Experience</h2>
      <ol class="roles">
        {roles.map(r => (
          <li key={r.dates} class={r.current ? 'role current' : 'role'}>
            <div class="role-head">
              <h3>{r.company}</h3>
              <p>{r.title}</p>
              <p>{r.dates}</p>
            </div>
            <div class="role-work">
              <h4>The work</h4>
              {r.work.map(w => <p key={w}>{w}</p>)}
              <p class="tools">{r.tools}</p>
            </div>
            <div class="role-people">
              <h4>The people</h4>
              <p>{r.people}</p>
            </div>
          </li>
        ))}
      </ol>
      <div class="credential-columns">
        <CredentialList title="School" items={school} />
        <CredentialList title="Past certifications" items={pastCertifications} />
      </div>
    </div>
  </section>
)

export default Experience

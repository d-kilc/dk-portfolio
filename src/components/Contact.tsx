import { email, links } from '../content'
import Cut from './Cut'
import OutLink from './OutLink'

const [user, domain] = email.split('@')

const Contact = () => (
  <section id="contact" aria-labelledby="contact-title">
    <h2 id="contact-title" class="title email">
      <span class="visually-hidden">Contact: </span>
      <a class="cut" href={`mailto:${email}`}><Cut><span>{user}</span><span>@{domain}</span></Cut></a>
    </h2>
    <div class="row contact">
      <div class="on-page">
        <p class="lead">I’m always interested in hearing about new projects and opportunities.</p>
        <p class="soft">Built with Preact and Vite.</p>
      </div>
      <ul class="on-field">
        <li><OutLink href={links.linkedin}>LinkedIn</OutLink></li>
        <li><OutLink href={links.github}>GitHub</OutLink></li>
        <li><OutLink href={links.letterboxd}>Letterboxd</OutLink></li>
        <li><OutLink href={links.goodreads}>Goodreads</OutLink></li>
      </ul>
    </div>
  </section>
)

export default Contact

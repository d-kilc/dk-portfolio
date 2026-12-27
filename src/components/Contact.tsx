import { email, links } from '../content'
import Cut from './Cut'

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
        <li><a href={links.linkedin}>LinkedIn</a></li>
        <li><a href={links.github}>GitHub</a></li>
        <li><a href={links.letterboxd}>Letterboxd</a></li>
        <li><a href={links.goodreads}>Goodreads</a></li>
      </ul>
    </div>
  </section>
)

export default Contact

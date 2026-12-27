import { email, links } from '../content'

const Contact = () => (
  <section id="contact" class="field contact" aria-labelledby="contact-title">
    <div class="wrap">
      <h2 id="contact-title" class="hello">
        <span class="visually-hidden">Say hello</span>
        {[...'HELLO'].map((letter, i) => (
          <span key={i} class="square" aria-hidden="true"><span class="letter">{letter}</span></span>
        ))}
      </h2>
      <p class="contact-lead">I’m always interested in hearing about new projects and opportunities.</p>
      <p class="contact-links">
        <a href={`mailto:${email}`}>{email}</a>
        <a href={links.linkedin}>LinkedIn</a>
      </p>
      <footer class="footer">
        <p>Built with Preact and Vite.</p>
        <ul>
          <li><a href={links.github}>GitHub</a></li>
          <li><a href={links.letterboxd}>Letterboxd</a></li>
          <li><a href={links.goodreads}>Goodreads</a></li>
        </ul>
      </footer>
    </div>
  </section>
)

export default Contact

import { links } from '../content'
import Cut from './Cut'

const About = () => (
  <section id="about" aria-labelledby="about-title">
    <h2 id="about-title" class="title cut"><Cut>About me</Cut></h2>
    <div class="row about">
      <div class="on-page">
        <p>
          I’ve always been interested in how things work. I started writing software for fun in
          business school, kept at it while I was consulting, and made it my career in 2021. Since
          then I’ve worked as a full-stack developer, mostly for government clients. I like
          automating the boring parts of people’s jobs.
        </p>
      </div>
      <div class="on-field">
        <p>
          Outside work it’s sports, <a href={links.letterboxd}>films</a>,{' '}
          <a href={links.goodreads}>books</a>, crosswords, and time with friends and family.
        </p>
      </div>
    </div>
  </section>
)

export default About

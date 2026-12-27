import { links } from '../content'
import Puzzle from './Puzzle'

const About = () => (
  <section id="about" class="tint" aria-labelledby="about-title">
    <div class="wrap">
      <div class="about-intro">
        <h2 id="about-title">About me</h2>
        <div class="about-text">
          <p>
            I’ve always been interested in how things work. I started writing software for fun in
            business school, kept at it while I was consulting, and made it my career in 2021. Since
            then I’ve worked as a full-stack developer, mostly for government clients. I like
            automating the boring parts of people’s jobs.
          </p>
          <p>
            Outside work it’s sports, <a href={links.letterboxd}>films</a>,{' '}
            <a href={links.goodreads}>books</a>, crosswords, and time with friends and family.
          </p>
        </div>
      </div>
      <h3 class="puzzle-title">A short crossword about me</h3>
      <Puzzle />
    </div>
  </section>
)

export default About

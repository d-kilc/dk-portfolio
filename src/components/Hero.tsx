import { intro } from '../content'
import Cut from './Cut'
import small from '../assets/daniel-480.webp'
import large from '../assets/daniel-900.webp'

const Hero = () => (
  <section class="hero" aria-labelledby="name">
    <h1 id="name" class="name cut">
      <Cut><span>Daniel</span> <span>Kilcullen</span></Cut>
    </h1>
    <div class="hero-foot">
      <div class="hero-side on-page">
        <h2>{intro.engineer.title}</h2>
        <p>{intro.engineer.text}</p>
        <a class="button" href="#projects">See projects</a>
      </div>
      <img
        class="photo"
        src={large}
        srcset={`${small} 480w, ${large} 900w`}
        sizes="(min-width: 900px) 35vw, 50vw"
        width="900"
        height="900"
        alt="Daniel Kilcullen, smiling, in a blue checked shirt"
      />
      <div class="hero-side on-field">
        <h2>{intro.consultant.title}</h2>
        <p>{intro.consultant.text}</p>
        <a class="button" href="#contact">Get in touch</a>
      </div>
      {/* Phones show one shorter introduction in place of the two sides. */}
      <div class="hero-intro on-field">
        <h2>{intro.short.title}</h2>
        <p>{intro.short.text}</p>
        <a class="button" href="#contact">Get in touch</a>
      </div>
    </div>
  </section>
)

export default Hero

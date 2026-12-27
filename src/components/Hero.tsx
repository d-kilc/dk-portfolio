import { nameClue } from '../content'
import small from '../assets/daniel-480.webp'
import large from '../assets/daniel-900.webp'

const FIRST = 'DANIEL'
const LAST = 'KILCULLEN'
/** The names share one letter: the I, fourth in DANIEL and second in KILCULLEN. */
const CROSS = { row: 3, col: 1 }

type Square = { letter: string; row: number; col: number; step: number; word: 'down' | 'across' | 'both'; number?: number }

const squares: Square[] = [
  ...[...FIRST].map((letter, row): Square => ({
    letter, row, col: CROSS.col, step: row,
    word: row === CROSS.row ? 'both' : 'down',
    number: row === 0 ? 1 : undefined,
  })),
  ...[...LAST].map((letter, col): Square => ({
    letter, row: CROSS.row, col, step: FIRST.length + col,
    word: 'across',
    number: col === 0 ? 2 : undefined,
  })).filter(s => s.col !== CROSS.col),
]

const Hero = () => (
  <section class="hero wrap" aria-labelledby="name">
    <div class="crossing-box">
      <div class="crossing">
        <h1 id="name" class="name">
          <span class="visually-hidden">Daniel Kilcullen</span>
          {squares.map(s => (
            <span
              key={`${s.row}-${s.col}`}
              aria-hidden="true"
              class={`square ${s.word}`}
              style={{ gridRow: s.row + 1, gridColumn: s.col + 1, '--step': s.step }}
            >
              {s.number ? <small>{s.number}</small> : null}
              <span class="letter">{s.letter}</span>
            </span>
          ))}
        </h1>
        <p class="clue">
          <span class="clue-number" aria-hidden="true">1 Down, 2 Across</span>
          {nameClue} <span aria-hidden="true">(6, 9)</span>
        </p>
        <div class="actions">
          <a class="button" href="#contact">Get in touch</a>
          <a class="button quiet" href="#projects">Projects</a>
        </div>
      </div>
    </div>
    <img
      class="portrait"
      src={large}
      srcset={`${small} 480w, ${large} 900w`}
      sizes="(min-width: 900px) 364px, 100vw"
      width="900"
      height="900"
      alt="Daniel Kilcullen, smiling, in a blue checked shirt"
    />
  </section>
)

export default Hero

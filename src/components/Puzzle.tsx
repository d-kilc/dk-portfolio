import { useMemo, useRef, useState } from 'preact/hooks'
import type { JSX } from 'preact'
import { puzzle, type Word } from '../content'

const key = (x: number, y: number) => `${x},${y}`
const squareAt = (w: Word, i: number) => (w.across ? key(w.x + i, w.y) : key(w.x, w.y + i))
const squaresOf = (w: Word) => [...w.answer].map((_, i) => squareAt(w, i))
const direction = (w: Word) => (w.across ? 'Across' : 'Down')

/** Clue numbers run left to right, top to bottom, as in any crossword. */
const starts = [...new Set(puzzle.map(w => key(w.x, w.y)))].sort((a, b) => {
  const [ax, ay] = a.split(',').map(Number)
  const [bx, by] = b.split(',').map(Number)
  return ay - by || ax - bx
})
const numberOf = (w: Word) => starts.indexOf(key(w.x, w.y)) + 1

const solution = new Map<string, string>()
puzzle.forEach(w => squaresOf(w).forEach((k, i) => solution.set(k, w.answer[i])))

const Puzzle = () => {
  const [letters, setLetters] = useState<Record<string, string>>({})
  const [word, setWord] = useState<Word>(puzzle[0])
  const [square, setSquare] = useState(squareAt(puzzle[0], 0))
  const inputs = useRef(new Map<string, HTMLInputElement>())

  const solved = useMemo(
    () => puzzle.filter(w => squaresOf(w).every(k => letters[k] === solution.get(k))),
    [letters],
  )
  const done = solved.length === puzzle.length

  const go = (k: string, w: Word = word) => {
    setWord(w)
    setSquare(k)
    inputs.current.get(k)?.focus()
  }

  const step = (by: 1 | -1) => {
    const next = squaresOf(word)[squaresOf(word).indexOf(square) + by]
    if (next) go(next)
  }

  const chooseWord = (w: Word) => go(squaresOf(w).find(k => !letters[k]) ?? squareAt(w, 0), w)

  /** Keep the current word if it passes through the square, otherwise switch. */
  const onFocus = (k: string) => {
    setSquare(k)
    if (!squaresOf(word).includes(k)) setWord(puzzle.find(w => squaresOf(w).includes(k))!)
  }

  const turn = (k: string) => {
    const other = puzzle.find(w => w !== word && squaresOf(w).includes(k))
    if (other) setWord(other)
  }

  const type = (k: string, el: HTMLInputElement) => {
    const letter = el.value.replace(/[^a-z]/gi, '').slice(-1).toUpperCase()
    el.value = letter
    setLetters(l => ({ ...l, [k]: letter }))
    if (letter) step(1)
  }

  const onKeyDown = (e: JSX.TargetedKeyboardEvent<HTMLInputElement>, k: string) => {
    const [x, y] = k.split(',').map(Number)
    const arrow: Record<string, [number, number, boolean]> = {
      ArrowLeft: [-1, 0, true],
      ArrowRight: [1, 0, true],
      ArrowUp: [0, -1, false],
      ArrowDown: [0, 1, false],
    }
    const move = arrow[e.key]
    if (move) {
      e.preventDefault()
      const next = key(x + move[0], y + move[1])
      if (!solution.has(next)) return
      go(next, puzzle.find(w => w.across === move[2] && squaresOf(w).includes(next)) ?? word)
    } else if (e.key === 'Backspace' && !letters[k]) {
      e.preventDefault()
      const previous = squaresOf(word)[squaresOf(word).indexOf(k) - 1]
      if (!previous) return
      setLetters(l => ({ ...l, [previous]: '' }))
      go(previous)
    } else if (e.key === ' ') {
      e.preventDefault()
      turn(k)
    }
  }

  const list = (across: boolean) => (
    <div>
      <h4>{across ? 'Across' : 'Down'}</h4>
      <ol>
        {puzzle.filter(w => w.across === across).sort((a, b) => numberOf(a) - numberOf(b)).map(w => (
          <li key={w.answer}>
            <button
              type="button"
              class={`clue-button${w === word ? ' active' : ''}${solved.includes(w) ? ' solved' : ''}`}
              aria-current={w === word}
              onClick={() => chooseWord(w)}
            >
              <span class="clue-index">{numberOf(w)}</span>
              <span>
                {w.clue} ({w.answer.length})
                {solved.includes(w) ? <span class="visually-hidden">, solved</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )

  return (
    <div class="puzzle">
      <div class="puzzle-box">
        <div class="puzzle-grid" role="group" aria-label="Crossword squares">
          {[...solution.keys()].map(k => {
            const [x, y] = k.split(',').map(Number)
            const start = starts.indexOf(k) + 1
            const through = squaresOf(word).includes(k) ? word : puzzle.find(w => squaresOf(w).includes(k))!
            const state = [
              'square',
              squaresOf(word).includes(k) && 'in-word',
              solved.some(w => squaresOf(w).includes(k)) && 'solved',
              k === square && 'here',
            ].filter(Boolean).join(' ')
            return (
              <div key={k} class={state} style={{ gridColumn: x + 1, gridRow: y + 1 }}>
                {start ? <small aria-hidden="true">{start}</small> : null}
                <input
                  ref={el => { if (el) inputs.current.set(k, el) }}
                  value={letters[k] ?? ''}
                  tabIndex={k === square ? 0 : -1}
                  aria-label={`${numberOf(through)} ${direction(through)}, letter ${squaresOf(through).indexOf(k) + 1} of ${through.answer.length}`}
                  autocomplete="off"
                  autocapitalize="characters"
                  spellcheck={false}
                  onFocus={() => onFocus(k)}
                  onMouseDown={() => { if (document.activeElement === inputs.current.get(k)) turn(k) }}
                  onInput={e => type(k, e.currentTarget)}
                  onKeyDown={e => onKeyDown(e, k)}
                />
              </div>
            )
          })}
        </div>
      </div>
      <div class="puzzle-side">
        <div class="clues">
          {list(true)}
          {list(false)}
        </div>
        <div class="puzzle-foot">
          <p role="status">{done ? 'That’s all six. Thanks for playing.' : `${solved.length} of ${puzzle.length} solved`}</p>
          <button type="button" class="text-button" onClick={() => setLetters(done ? {} : Object.fromEntries(solution))}>
            {done ? 'Clear the puzzle' : 'Show the answers'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Puzzle

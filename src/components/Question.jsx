import { useState } from 'react'
import { LETTER_MISSES_ALLOWED, normalize, shuffle } from '../game.js'

const ALPHABET = 'ABCDEFGHIJKLMNOPRSŠZŽTUVÕÄÖÜ'.split('')
const LETTERS = ['A', 'B', 'C', 'D']

export default function Question({ q, locked, onAnswer }) {
  return (
    <>
      <p className="question-text">{q.text}</p>
      {q.type === 'choice' && <Choice q={q} locked={locked} onAnswer={onAnswer} />}
      {q.type === 'typed' && <Typed q={q} locked={locked} onAnswer={onAnswer} />}
      {q.type === 'letters' && <Letters q={q} locked={locked} onAnswer={onAnswer} />}
    </>
  )
}

function Choice({ q, locked, onAnswer }) {
  const [picked, setPicked] = useState(null)
  // original option indexes in random order, fixed for this question
  const [order] = useState(() => shuffle(q.options.map((_, i) => i)))
  return (
    <>
      <p className="hint">Vali üks õige vastus.</p>
      <ol className="options">
        {order.map((i, pos) => {
          let cls = 'option'
          if (locked && i === q.answer) cls += ' right'
          else if (locked && i === picked) cls += ' wrong'
          return (
            <li key={i}>
              <button
                className={cls}
                disabled={locked}
                onClick={() => {
                  setPicked(i)
                  onAnswer(i === q.answer)
                }}
              >
                <span className="letter">{LETTERS[pos]}.</span> {q.options[i]}
              </button>
            </li>
          )
        })}
      </ol>
    </>
  )
}

function Typed({ q, locked, onAnswer }) {
  const [value, setValue] = useState('')
  return (
    <form
      className="typed"
      onSubmit={(e) => {
        e.preventDefault()
        if (!value.trim() || locked) return
        onAnswer(q.answer.some((a) => normalize(a) === normalize(value)))
      }}
    >
      <input
        className="ink-input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Kirjuta vastus…"
        disabled={locked}
        autoFocus
        autoComplete="off"
        spellCheck={false}
      />
      <button className="btn primary" disabled={locked || !value.trim()}>
        Vasta
      </button>
    </form>
  )
}

function Letters({ q, locked, onAnswer }) {
  const [guessed, setGuessed] = useState([])
  const word = q.answer.toLocaleUpperCase('et')
  const isLetter = (ch) => ALPHABET.includes(ch)
  const misses = guessed.filter((g) => !word.includes(g)).length
  const solved = [...word].every((ch) => !isLetter(ch) || guessed.includes(ch))

  function guess(letter) {
    const next = [...guessed, letter]
    setGuessed(next)
    const nextMisses = next.filter((g) => !word.includes(g)).length
    const nextSolved = [...word].every((ch) => !isLetter(ch) || next.includes(ch))
    if (nextSolved) onAnswer(true)
    else if (nextMisses >= LETTER_MISSES_ALLOWED) onAnswer(false)
  }

  return (
    <>
      <p className="hint">
        Arva sõna tähthaaval. Valesid tähti: {misses} / {LETTER_MISSES_ALLOWED}
      </p>
      <div className="word" aria-label="Arvatav sõna">
        {[...word].map((ch, i) => (
          <span key={i} className={isLetter(ch) ? 'slot' : 'slot gap'}>
            {!isLetter(ch) || guessed.includes(ch) || (locked && !solved) ? ch : ''}
          </span>
        ))}
      </div>
      <div className="keyboard">
        {ALPHABET.map((l) => {
          const used = guessed.includes(l)
          const cls = used ? (word.includes(l) ? 'key hit' : 'key miss') : 'key'
          return (
            <button key={l} className={cls} disabled={used || locked} onClick={() => guess(l)}>
              {l}
            </button>
          )
        })}
      </div>
    </>
  )
}

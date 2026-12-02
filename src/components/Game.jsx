import { useEffect, useRef, useState } from 'react'
import Hangman from './Hangman.jsx'
import Question from './Question.jsx'
import { QUESTIONS } from '../questions.js'
import { MAX_PARTS, STREAK_TO_ERASE, applyAnswer, correctAnswerText, shuffle } from '../game.js'

export default function Game({ onRestart, onFinish }) {
  const [order] = useState(() => shuffle(QUESTIONS))
  const [startedAt] = useState(() => Date.now())
  const [index, setIndex] = useState(0)
  const [parts, setParts] = useState(0)
  const [streak, setStreak] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [feedback, setFeedback] = useState(null) // { correct, erased } after answering
  const feedbackRef = useRef(null)

  // on small screens the feedback appears below the fold — bring it into view
  useEffect(() => {
    feedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [feedback])

  const q = order[index]
  const lost = parts >= MAX_PARTS
  const isLast = index === order.length - 1

  function answer(correct) {
    const next = applyAnswer({ parts, streak }, correct)
    setParts(next.parts)
    setStreak(next.streak)
    if (correct) setCorrectCount((c) => c + 1)
    setFeedback({ correct, erased: next.erased })
  }

  function result(survived) {
    return {
      correct: correctCount,
      answered: index + 1,
      total: order.length,
      survived,
      timeSec: Math.round((Date.now() - startedAt) / 1000),
    }
  }

  function next() {
    if (isLast) return onFinish(result(true))
    setIndex((i) => i + 1)
    setFeedback(null)
    window.scrollTo(0, 0)
  }

  return (
    <div className="game">
      <aside className="side">
        {/* on phones .sheet is a separate notebook page lying on top (see index.css) */}
        <div className="sheet">
          <Hangman parts={parts} />
          <div className="status">
            <span>
              Küsimus {index + 1} / {order.length}
            </span>
            <span className="streak" title="Õiged vastused järjest">
              {Array.from({ length: STREAK_TO_ERASE }, (_, i) => (
                <span key={i} className={i < streak ? 'dot on' : 'dot'} />
              ))}
            </span>
          </div>
        </div>
      </aside>

      <section className="card question-card">
        {/* key resets the question's own input state for every new question */}
        <Question key={index} q={q} locked={!!feedback} onAnswer={answer} />

        {feedback && (
          <div ref={feedbackRef} className={feedback.correct ? 'feedback good' : 'feedback bad'}>
            <p className="verdict">{feedback.correct ? 'Õige!' : 'Vale!'}</p>
            {!feedback.correct && (
              <p>
                Õige vastus: <strong>{correctAnswerText(q)}</strong>
              </p>
            )}
            {feedback.erased && <p className="erased">{STREAK_TO_ERASE} õiget järjest — üks kehaosa kustutatud!</p>}
            {q.explanation && (
              <p className="explanation">
                <strong>Põhjendus:</strong> {q.explanation}
              </p>
            )}

            {lost ? (
              <div className="lost">
                <p className="verdict">Mehike on poodud!</p>
                <p>
                  Õigeid vastuseid: {correctCount} / {index + 1}
                </p>
                <div className="actions">
                  <button className="btn primary" onClick={onRestart}>
                    Alusta uuesti
                  </button>
                  <button className="btn" onClick={() => onFinish(result(false))}>
                    Loobu ja vaata tulemusi
                  </button>
                </div>
                <p className="hint">Uuesti alustades tulemust ei salvestata ja küsimused segatakse uuesti.</p>
              </div>
            ) : (
              <button className="btn primary" onClick={next} autoFocus>
                {isLast ? 'Vaata tulemusi' : 'Edasi'}
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

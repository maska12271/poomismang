import { useState } from 'react'
import Game from './components/Game.jsx'
import Results from './components/Results.jsx'
import { QUIZ_TITLE, QUESTIONS } from './questions.js'
import { MAX_PARTS, STREAK_TO_ERASE } from './game.js'
import { rankOf, saveResult } from './leaderboard.js'
import { loadPlayer, savePlayer } from './player.js'

export default function App() {
  const [screen, setScreen] = useState('start') // start | game | results
  const [player, setPlayer] = useState(loadPlayer) // null = first game on this device (in the last hour)
  const [name, setName] = useState('')
  const [gameKey, setGameKey] = useState(0) // changing it remounts Game = fresh shuffled run
  const [result, setResult] = useState(null)

  function startGame() {
    setGameKey((k) => k + 1)
    setScreen('game')
  }

  // Only the player's best result is kept: a better one replaces the old entry, a worse one is not saved.
  async function finish(attempt) {
    const playerName = player?.name ?? name.trim()
    const best = player?.best ?? null
    const better = !best || rankOf(attempt.correct, attempt.timeSec) > rankOf(best.correct, best.timeSec)
    let status = !better ? 'worse' : best ? 'improved' : 'new'
    let newBest = best

    if (better) {
      const entry = { ...attempt, id: best?.id ?? crypto.randomUUID(), name: playerName }
      try {
        await saveResult(entry)
        newBest = { id: entry.id, name: playerName, correct: attempt.correct, total: attempt.total, timeSec: attempt.timeSec }
      } catch (err) {
        console.error('Saving result failed', err)
        status = 'failed'
      }
    }

    const updated = { name: playerName, best: newBest }
    savePlayer(updated)
    setPlayer(updated)
    setResult({
      attempt,
      status,
      previousBest: best,
      // the result shown in the ranking: the best saved one (or this attempt if nothing is saved)
      ranked: newBest ?? { name: playerName, ...attempt },
    })
    setScreen('results')
  }

  return (
    <main className="page">
      {screen === 'start' && player && (
        <section className="card start">
          <h1>Poomismäng</h1>
          <p className="subtitle">{QUIZ_TITLE}</p>
          <p>
            Tere tagasi, <strong>{player.name}</strong>!
          </p>
          {player.best && (
            <p>
              Sinu parim tulemus: {player.best.correct} / {player.best.total} õiget vastust.
            </p>
          )}
          <button className="btn primary" onClick={startGame}>
            Proovi uuesti
          </button>
        </section>
      )}

      {screen === 'start' && !player && (
        <section className="card start">
          <h1>Poomismäng</h1>
          <p className="subtitle">{QUIZ_TITLE}</p>
          <ul className="rules">
            <li>{QUESTIONS.length} küsimust, igal mängijal erinevas järjekorras.</li>
            <li>Vale vastus joonistab mehikesele uue kehaosa.</li>
            <li>{STREAK_TO_ERASE} õiget vastust järjest kustutab ühe kehaosa.</li>
            <li>Kui kõik {MAX_PARTS} kehaosa on joonistatud, on mehike poodud.</li>
          </ul>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (name.trim()) startGame()
            }}
          >
            <label htmlFor="name">Sinu nimi</label>
            <input
              id="name"
              className="ink-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ees- ja perekonnanimi"
              autoComplete="name"
              maxLength={60}
            />
            <button className="btn primary" disabled={!name.trim()}>
              Alusta mängu
            </button>
          </form>
        </section>
      )}

      {screen === 'game' && <Game key={gameKey} onRestart={startGame} onFinish={finish} />}

      {screen === 'results' && <Results result={result} onPlayAgain={startGame} />}
    </main>
  )
}

import { useEffect, useState } from 'react'
import { getLeaderboard } from '../leaderboard.js'

function formatTime(sec) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`
}

function Row({ place, r, me }) {
  return (
    <tr className={me ? 'me' : ''}>
      <td>{place}.</td>
      <td>{r.name}</td>
      <td>
        {r.correct} / {r.total}
      </td>
      <td>{formatTime(r.timeSec)}</td>
    </tr>
  )
}

// result = { attempt, status: 'new' | 'improved' | 'worse' | 'failed', previousBest, ranked }
export default function Results({ result, onPlayAgain }) {
  const { attempt, status, previousBest, ranked } = result
  const [board, setBoard] = useState(null)
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    getLeaderboard(ranked)
      .then(setBoard)
      .catch((err) => {
        console.error('Loading leaderboard failed', err)
        setLoadFailed(true)
      })
  }, [ranked])

  // own row under the top 10 (only for a saved result that is not already in the top 10)
  const showOwnRow = board && ranked.id && !board.top.some((r) => r.id === ranked.id)

  return (
    <section className="card results">
      <h1>Tulemused</h1>
      <p className="subtitle">{attempt.survived ? 'Mehike jäi ellu!' : 'Mehike jäi poodu.'}</p>

      <div className="stats">
        <div>
          <span className="big">
            {attempt.correct} / {attempt.total}
          </span>
          <span>õiget vastust</span>
        </div>
        {board && (
          <div>
            <span className="big">{board.place}.</span>
            <span>koht {board.players}-st</span>
          </div>
        )}
        <div>
          <span className="big">{formatTime(attempt.timeSec)}</span>
          <span>aeg</span>
        </div>
      </div>

      {status === 'improved' && (
        <p className="good-note">
          Uus isiklik rekord! Sinu eelmine tulemus ({previousBest.correct} / {previousBest.total}) asendati edetabelis.
        </p>
      )}
      {status === 'worse' && (
        <p className="error">
          Seda tulemust ei salvestatud, sest sul on juba parem või sama hea tulemus: {previousBest.correct} /{' '}
          {previousBest.total} ({formatTime(previousBest.timeSec)}). Koht ja edetabel näitavad sinu parimat tulemust.
        </p>
      )}
      {status === 'failed' && <p className="error">Tulemust ei õnnestunud salvestada (internetiühenduse viga?).</p>}
      {loadFailed && <p className="error">Edetabelit ei õnnestunud laadida.</p>}
      {!board && !loadFailed && <p className="hint">Laen edetabelit…</p>}

      {board && (
        <>
          <p className="hint">Keskmine tulemus: {board.average.toFixed(1)} õiget vastust</p>
          <h2>Edetabel</h2>
          <table className="board">
            <thead>
              <tr>
                <th>#</th>
                <th>Nimi</th>
                <th>Õigeid</th>
                <th>Aeg</th>
              </tr>
            </thead>
            <tbody>
              {board.top.map((r, i) => (
                <Row key={r.id} place={i + 1} r={r} me={r.id === ranked.id} />
              ))}
              {showOwnRow && (
                <>
                  <tr className="gap-row">
                    <td colSpan={4}>…</td>
                  </tr>
                  <Row place={board.place} r={ranked} me />
                </>
              )}
            </tbody>
          </table>
        </>
      )}

      <button className="btn primary" onClick={onPlayAgain}>
        Proovi uuesti
      </button>
    </section>
  )
}

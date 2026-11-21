// Stores game results in Firestore (collection "results") so all students share one leaderboard.
import {
  average,
  collection,
  count,
  doc,
  getAggregate,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore/lite'
import { db } from './firebase.js'

const results = collection(db, 'results')

// One number for sorting, higher = better: more correct answers first, then faster time.
// Must match the formula in firestore.rules.
export function rankOf(correct, timeSec) {
  return correct * 1000000 + (999999 - timeSec)
}

export async function saveResult(r) {
  await setDoc(doc(results, r.id), {
    name: r.name,
    correct: r.correct,
    answered: r.answered,
    total: r.total,
    survived: r.survived,
    timeSec: r.timeSec,
    rank: rankOf(r.correct, r.timeSec),
    createdAt: serverTimestamp(),
  })
}

// Top 10 + the player's place among everyone + overall stats.
// Uses ~12 document reads no matter how many students have played.
export async function getLeaderboard(r) {
  const myRank = rankOf(r.correct, r.timeSec)
  const [top, better, stats] = await Promise.all([
    getDocs(query(results, orderBy('rank', 'desc'), limit(10))),
    getAggregate(query(results, where('rank', '>', myRank)), { n: count() }),
    getAggregate(results, { n: count(), avg: average('correct') }),
  ])
  return {
    top: top.docs.map((d) => ({ id: d.id, ...d.data() })),
    place: better.data().n + 1,
    players: stats.data().n,
    average: stats.data().avg ?? 0,
  }
}

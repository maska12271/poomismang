// Game rules — tweak the numbers here.
export const MAX_PARTS = 7 // body parts until the man is hanged (rope, head, body, 2 arms, 2 legs)
export const STREAK_TO_ERASE = 3 // correct answers in a row that erase one part
export const LETTER_MISSES_ALLOWED = 3 // wrong letters in a "letters" question before it counts as wrong

export function shuffle(items) {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Capitals, spaces and punctuation are ignored: "Hanke pass", "hankepass." and "HANKEPASS" are the same
// answer. Letters like õ, ä, ö, ü, š, ž still matter.
export function normalize(s) {
  return s.toLocaleLowerCase('et').replace(/[^\p{L}\p{N}]/gu, '')
}

export function correctAnswerText(q) {
  if (q.type === 'choice') return q.options[q.answer]
  if (q.type === 'typed') return q.answer[0]
  return q.answer
}

// Returns the new lives state after one answered question.
export function applyAnswer({ parts, streak }, correct) {
  if (!correct) return { parts: Math.min(parts + 1, MAX_PARTS), streak: 0, erased: false }
  const s = streak + 1
  if (s >= STREAK_TO_ERASE && parts > 0) return { parts: parts - 1, streak: 0, erased: true }
  return { parts, streak: s, erased: false }
}

// Remembers the player on this device for 1 hour (cookie): their name and their best saved result.
// Shape: { name, best: { id, name, correct, total, timeSec } | null }

const COOKIE = 'poomismang_player'
const MAX_AGE_SEC = 60 * 60

export function loadPlayer() {
  const raw = document.cookie
    .split('; ')
    .find((c) => c.startsWith(COOKIE + '='))
    ?.slice(COOKIE.length + 1)
  if (!raw) return null
  try {
    return JSON.parse(decodeURIComponent(raw))
  } catch {
    return null
  }
}

export function savePlayer(player) {
  const value = encodeURIComponent(JSON.stringify(player))
  document.cookie = `${COOKIE}=${value}; max-age=${MAX_AGE_SEC}; SameSite=Lax`
}

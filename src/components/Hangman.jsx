import { useEffect, useState } from 'react'
import { MAX_PARTS } from '../game.js'

const ERASE_MS = 1800

// Slightly wobbly paths so it looks drawn by hand.
const GALLOWS = [
  'M15 228 Q 80 224 160 229',
  'M50 227 Q 46 120 52 18',
  'M48 20 Q 100 16 142 22',
  'M50 62 Q 66 44 86 21',
]

const PARTS = [
  'M139 22 Q 141 36 138 48', // rope
  'M138 48 C 160 47 160 86 138 86 C 116 86 116 48 139 49', // head
  'M138 86 Q 136 120 139 150', // body
  'M138 100 Q 122 112 112 130', // left arm
  'M138 100 Q 154 110 165 129', // right arm
  'M139 150 Q 128 172 118 197', // left leg
  'M139 150 Q 150 170 162 196', // right leg
]

// Where the eraser rubs for each part.
const CENTERS = [
  [139, 35],
  [138, 67],
  [138, 118],
  [125, 115],
  [151, 115],
  [128, 174],
  [150, 173],
]

// Eraser crumbs: [horizontal drift, delay in s]
const CRUMBS = [
  [-12, 0.4],
  [8, 0.55],
  [-4, 0.7],
  [14, 0.85],
  [-9, 1.0],
]

export default function Hangman({ parts }) {
  const [prevParts, setPrevParts] = useState(parts)
  const [erasing, setErasing] = useState(null) // index of the part being erased

  // A part was removed → mark it for the eraser animation. Done during render (not in an
  // effect) so the part never shows a frame of the normal "undraw" transition first.
  if (parts !== prevParts) {
    setPrevParts(parts)
    setErasing(parts < prevParts ? parts : null)
  }

  useEffect(() => {
    if (erasing === null) return
    const t = setTimeout(() => setErasing(null), ERASE_MS)
    return () => clearTimeout(t)
  }, [erasing])

  const dead = parts >= MAX_PARTS
  return (
    <svg className="hangman" viewBox="0 0 180 240" role="img" aria-label={`Kehaosi joonistatud: ${parts} / ${MAX_PARTS}`}>
      <defs>
        <filter id="smudge-blur">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <clipPath id="eraser-shape">
          <rect x="-20" y="-10" width="40" height="20" rx="4" />
        </clipPath>
      </defs>

      {GALLOWS.map((d, i) => (
        <path key={i} d={d} pathLength="1" className="gallows" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      {PARTS.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength="1"
          className={i === erasing ? 'part erasing' : i < parts ? 'part on' : 'part'}
        />
      ))}
      {dead && (
        <g className="eyes">
          <path d="M128 60 l6 6 M134 60 l-6 6 M142 60 l6 6 M148 60 l-6 6" />
        </g>
      )}

      {erasing !== null && (
        <g key={erasing}>
          <path d={PARTS[erasing]} className="smudge" filter="url(#smudge-blur)" />
          <g transform={`translate(${CENTERS[erasing][0]} ${CENTERS[erasing][1]})`}>
            {CRUMBS.map(([dx, delay], i) => (
              <circle key={i} className="crumb" r="2.4" style={{ '--dx': `${dx}px`, animationDelay: `${delay}s` }} />
            ))}
            <g transform="rotate(-30)">
              {/* classic two-colour school eraser */}
              <g className="eraser">
                <g clipPath="url(#eraser-shape)">
                  <rect x="-20" y="-10" width="40" height="20" fill="#ec8a95" />
                  <rect x="3" y="-10" width="17" height="20" fill="#3f6fc4" />
                </g>
                <rect x="-20" y="-10" width="40" height="20" rx="4" className="eraser-outline" />
              </g>
            </g>
          </g>
        </g>
      )}
    </svg>
  )
}

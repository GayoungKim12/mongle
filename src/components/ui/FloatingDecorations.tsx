'use client'

import { IconSparkle, IconSparkleRound } from './Icons'

const BLOBS = [
  {
    w: 240, h: 200,
    style: { top: '6%', left: '-10%' },
    gradient: 'radial-gradient(circle at 40% 35%, #ECAEBB, #CDBFE3)',
    opacity: 0.28,
    animation: 'floatBlob 10s ease-in-out infinite',
    delay: '0s',
    blur: '2px',
    borderRadius: '62% 38% 55% 45% / 48% 54% 46% 52%',
  },
  {
    w: 180, h: 155,
    style: { top: '52%', right: '-6%' },
    gradient: 'radial-gradient(circle at 45% 40%, #B5CBE8, #CDBFE3)',
    opacity: 0.22,
    animation: 'floatBlobSlow 13s ease-in-out infinite',
    delay: '-5s',
    blur: '3px',
    borderRadius: '45% 55% 38% 62% / 55% 42% 58% 45%',
  },
  {
    w: 140, h: 120,
    style: { top: '28%', right: '-4%' },
    gradient: 'radial-gradient(circle at 50% 45%, #ECAEBB, #B5CBE8)',
    opacity: 0.18,
    animation: 'floatBlob 12s ease-in-out infinite',
    delay: '-8s',
    blur: '2px',
    borderRadius: '55% 45% 62% 38% / 42% 58% 42% 58%',
  },
  {
    w: 110, h: 95,
    style: { top: '72%', left: '2%' },
    gradient: 'radial-gradient(circle at 40% 50%, #CDBFE3, #ECAEBB)',
    opacity: 0.20,
    animation: 'floatBlobSlow 11s ease-in-out infinite',
    delay: '-3s',
    blur: '2px',
    borderRadius: '50% 50% 45% 55% / 58% 42% 58% 42%',
  },
]

const SPARKLES = [
  { top: '10%', left: '88%', color: '#ECAEBB', delay: '0s',   dur: '3.2s', kind: 'star',  sz: 13 },
  { top: '22%', left: '4%',  color: '#CDBFE3', delay: '0.8s', dur: '2.8s', kind: 'round', sz: 10 },
  { top: '42%', left: '93%', color: '#B5CBE8', delay: '1.5s', dur: '3.5s', kind: 'star',  sz: 15 },
  { top: '60%', left: '3%',  color: '#CDBFE3', delay: '0.3s', dur: '2.6s', kind: 'round', sz: 9  },
  { top: '78%', left: '89%', color: '#ECAEBB', delay: '1.1s', dur: '3.0s', kind: 'star',  sz: 12 },
  { top: '16%', left: '48%', color: '#B5CBE8', delay: '2.0s', dur: '3.8s', kind: 'round', sz: 9  },
  { top: '88%', left: '30%', color: '#ECAEBB', delay: '0.6s', dur: '2.9s', kind: 'star',  sz: 11 },
]

export default function FloatingDecorations() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ zIndex: 0 }}
      aria-hidden
    >
      {BLOBS.map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: b.w,
            height: b.h,
            ...b.style,
            background: b.gradient,
            opacity: b.opacity,
            borderRadius: b.borderRadius,
            filter: `blur(${b.blur})`,
            animation: b.animation,
            animationDelay: b.delay,
          }}
        />
      ))}

      {SPARKLES.map((s, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            top: s.top,
            left: s.left,
            color: s.color,
            animation: `twinkle ${s.dur} ease-in-out infinite`,
            animationDelay: s.delay,
            display: 'flex',
          }}
        >
          {s.kind === 'star'
            ? <IconSparkle size={s.sz} />
            : <IconSparkleRound size={s.sz} />
          }
        </span>
      ))}
    </div>
  )
}

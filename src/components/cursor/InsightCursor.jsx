// src/components/cursor/InsightCursor.jsx
import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useMode } from '../../hooks/useMode'

const RIPPLE_POOL = 5
const TOP_Z = 2147483647

export default function InsightCursor() {
  const { isCreative } = useMode()
  const shouldReduce = useReducedMotion()

  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const glowRef = useRef(null)
  const ripplesRef = useRef([])

  useEffect(() => {
    if (!isCreative || shouldReduce) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    const glow = glowRef.current

    if (!dot || !ring || !glow) return

    const previousHtmlCursor = document.documentElement.style.cursor
    const previousBodyCursor = document.body.style.cursor

    document.documentElement.style.cursor = 'none'
    document.body.style.cursor = 'none'

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my

    let visible = false
    let interactive = false
    let raf = null

    const tick = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12

      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    const onMove = e => {
      mx = e.clientX
      my = e.clientY

      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`

      if (!visible) {
        visible = true
        dot.style.opacity = '1'
        ring.style.opacity = '1'
      }
    }

    const setInteractiveState = isHovering => {
      if (isHovering === interactive) return
      interactive = isHovering

      ring.style.width = interactive ? '50px' : '36px'
      ring.style.height = interactive ? '50px' : '36px'
      ring.style.borderColor = interactive
        ? 'rgba(196,181,253,0.9)'
        : 'rgba(124,58,237,0.58)'
      ring.style.background = interactive
        ? 'rgba(124,58,237,0.09)'
        : 'transparent'

      dot.style.background = interactive ? '#f5f3ff' : '#c4b5fd'
    }

    const onPointerOver = e => {
      const target = e.target?.closest?.(
        'a, button, [role="button"], input, textarea, label, article'
      )
      setInteractiveState(Boolean(target))
    }

    let clickTimer = null
    let rippleIndex = 0

    const spawnRipple = (x, y) => {
      const el = ripplesRef.current[rippleIndex % RIPPLE_POOL]
      rippleIndex++

      if (!el) return

      el.style.transition = 'none'
      el.style.opacity = '0.55'
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(0)`

      requestAnimationFrame(() => {
        el.style.transition =
          'transform 0.45s cubic-bezier(0.15,0.85,0.35,1), opacity 0.45s ease-out'
        el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(1)`
        el.style.opacity = '0'
      })
    }

    const onClick = e => {
      dot.style.transition = 'transform 0.08s ease'
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%) scale(0.45)`

      clearTimeout(clickTimer)
      clickTimer = setTimeout(() => {
        dot.style.transition =
          'transform 0.24s cubic-bezier(0.34,1.56,0.64,1)'
        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%) scale(1)`
      }, 80)

      glow.style.transition = 'none'
      glow.style.opacity = '0.7'
      glow.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(0)`

      requestAnimationFrame(() => {
        glow.style.transition =
          'transform 0.38s cubic-bezier(0.15,0.85,0.35,1), opacity 0.38s ease-out'
        glow.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%) scale(1)`
        glow.style.opacity = '0'
      })

      spawnRipple(e.clientX, e.clientY)
    }

    const onLeave = () => {
      dot.style.opacity = '0'
      ring.style.opacity = '0'
    }

    const onEnter = () => {
      if (!visible) return
      dot.style.opacity = '1'
      ring.style.opacity = '1'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onPointerOver, { passive: true })
    window.addEventListener('click', onClick)
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('pointerenter', onEnter)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(clickTimer)

      document.documentElement.style.cursor = previousHtmlCursor
      document.body.style.cursor = previousBodyCursor

      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onPointerOver)
      window.removeEventListener('click', onClick)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('pointerenter', onEnter)
    }
  }, [isCreative, shouldReduce])

  if (!isCreative || shouldReduce) return null

  const cx = typeof window !== 'undefined' ? window.innerWidth / 2 : -300
  const cy = typeof window !== 'undefined' ? window.innerHeight / 2 : -300

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '10px',
          height: '10px',
          borderRadius: '50%',
          background: '#c4b5fd',
          pointerEvents: 'none',
          zIndex: TOP_Z,
          opacity: 0,
          willChange: 'transform',
          transition: 'opacity 0.2s ease',
          transform: `translate(${cx}px, ${cy}px) translate(-50%, -50%)`,
          boxShadow: '0 0 10px 2px rgba(196,181,253,0.55)',
        }}
      />

      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: '1.5px solid rgba(124,58,237,0.58)',
          background: 'transparent',
          pointerEvents: 'none',
          zIndex: TOP_Z - 1,
          opacity: 0,
          willChange: 'transform',
          transition:
            'width 0.2s ease, height 0.2s ease, border-color 0.2s ease, background 0.2s ease, opacity 0.2s ease',
          transform: `translate(${cx}px, ${cy}px) translate(-50%, -50%)`,
        }}
      />

      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '82px',
          height: '82px',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(196,181,253,0.34) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: TOP_Z - 3,
          opacity: 0,
          transform: 'translate3d(-300px, -300px, 0) translate(-50%, -50%) scale(0)',
        }}
      />

      {Array.from({ length: RIPPLE_POOL }).map((_, i) => (
        <div
          key={i}
          ref={el => {
            ripplesRef.current[i] = el
          }}
          aria-hidden="true"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            border: '1px solid rgba(196,181,253,0.42)',
            pointerEvents: 'none',
            zIndex: TOP_Z - 2,
            opacity: 0,
            transform:
              'translate3d(-300px, -300px, 0) translate(-50%, -50%) scale(0)',
          }}
        />
      ))}
    </>
  )
}
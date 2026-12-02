'use client'

import { useEffect, useRef } from 'react'

/**
 * Code-style cursor that sits beside the normal pointer (which stays visible):
 * a blinking terminal caret, which turns into a small code tag over links (`</>`)
 * or over elements with data-cursor="…" (e.g. `site.open()`).
 *
 * Kept cheap on purpose: no React state while moving — one element positioned with
 * translate3d inside requestAnimationFrame, and the loop stops as soon as it catches up.
 */
export default function CodeCursor() {
  const ref = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    const labelEl = labelRef.current
    if (!el || !labelEl) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let x = -100
    let y = -100
    let tx = -100
    let ty = -100
    let frame = 0
    let label = ''

    const render = () => {
      x += (tx - x) * 0.35
      y += (ty - y) * 0.35
      if (Math.abs(tx - x) < 0.3 && Math.abs(ty - y) < 0.3) {
        x = tx
        y = ty
        frame = 0
      } else {
        frame = requestAnimationFrame(render)
      }
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX + 14
      ty = e.clientY + 18
      if (reduced) {
        x = tx
        y = ty
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      } else if (!frame) {
        frame = requestAnimationFrame(render)
      }
      el.style.opacity = '1'
    }

    // Label only changes when the hovered element changes, not on every move
    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      const tagged = target.closest<HTMLElement>('[data-cursor]')
      const next = tagged?.dataset.cursor ?? (target.closest('a, button') ? '</>' : '')
      if (next === label) return
      label = next
      labelEl.textContent = next
      el.dataset.mode = next ? 'tag' : 'caret'
    }
    const onLeave = () => {
      el.style.opacity = '0'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      data-mode="caret"
      className="code-cursor pointer-events-none fixed top-0 left-0 z-[90] opacity-0 transition-opacity duration-200"
      aria-hidden="true"
    >
      <span className="code-cursor__caret" />
      <span ref={labelRef} className="code-cursor__tag" />
    </div>
  )
}

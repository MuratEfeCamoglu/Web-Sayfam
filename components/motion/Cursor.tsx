'use client'

import { useEffect, useRef } from 'react'

/**
 * Round follower cursor in the accent blue: a small dot that sits on the pointer and a ring
 * that trails it. Over links/buttons the ring grows; over elements with data-cursor="…"
 * it fills and shows that label. While it is active the system pointer is hidden
 * (html.has-custom-cursor in globals.css), so only the ball is visible.
 *
 * Kept cheap: no React state while moving — two elements moved with translate3d inside
 * requestAnimationFrame, and the loop stops as soon as the ring catches up.
 */
export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const ring = ringRef.current
    const dot = dotRef.current
    const labelEl = labelRef.current
    if (!ring || !dot || !labelEl) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    root.classList.add('has-custom-cursor')

    let x = -100
    let y = -100
    let tx = -100
    let ty = -100
    let frame = 0
    let mode = ''

    const place = () => {
      ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
    }
    const render = () => {
      x += (tx - x) * 0.22
      y += (ty - y) * 0.22
      if (Math.abs(tx - x) < 0.2 && Math.abs(ty - y) < 0.2) {
        x = tx
        y = ty
        frame = 0
      } else {
        frame = requestAnimationFrame(render)
      }
      place()
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`
      if (reduced) {
        x = tx
        y = ty
        place()
      } else if (!frame) {
        frame = requestAnimationFrame(render)
      }
      ring.style.opacity = '1'
      dot.style.opacity = '1'
    }

    // Mode only changes when the hovered element changes, not on every move
    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      const tagged = target.closest<HTMLElement>('[data-cursor]')
      const label = tagged?.dataset.cursor ?? ''
      const next = label ? `label:${label}` : target.closest('a, button') ? 'link' : ''
      if (next === mode) return
      mode = next
      labelEl.textContent = label
      ring.dataset.mode = label ? 'label' : next
    }
    const onLeave = () => {
      ring.style.opacity = '0'
      dot.style.opacity = '0'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      root.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className="cursor-layer pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" data-mode="">
        <span ref={labelRef} className="cursor-ring__label" />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  )
}

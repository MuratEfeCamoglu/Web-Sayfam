'use client'

import { useEffect } from 'react'

// Background of each tone (mirrors globals.css) — used for the mobile browser bar color
const toneBg: Record<string, string> = {
  paper: '#f2f0eb',
  ink: '#0e0e10',
  blue: '#3b54ff',
  lilac: '#e4defc',
  coral: '#ff6a3d',
}

/**
 * Watches every element with a data-tone attribute and copies the tone of the one under the
 * middle of the viewport onto <html>. globals.css transitions the registered color variables,
 * so the whole page cross-fades between tones as you scroll.
 */
export default function ToneShift() {
  useEffect(() => {
    const root = document.documentElement
    let frame = 0

    const update = () => {
      frame = 0
      const mid = window.innerHeight * 0.5
      const sections = document.querySelectorAll<HTMLElement>('[data-tone]:not(html)')
      for (const el of sections) {
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom > mid) {
          const tone = el.dataset.tone!
          if (root.dataset.tone !== tone) {
            root.dataset.tone = tone
            const meta = document.querySelector('meta[name="theme-color"]')
            if (toneBg[tone]) meta?.setAttribute('content', toneBg[tone])
          }
          return
        }
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return null
}

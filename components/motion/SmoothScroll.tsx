'use client'

import type { ReactNode } from 'react'
import { MotionConfig } from 'framer-motion'

/** Native scrolling (CSS smooth anchors) + reduced-motion aware animation config. */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

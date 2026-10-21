'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { INTRO_DELAY } from '@/components/motion/Preloader'

// Navigation links with section IDs
const navLinks = [
  { label: 'Projeler', href: '#projeler' },
  { label: 'Hakkımda', href: '#hakkimda' },
  { label: 'Deneyim', href: '#yol' },
  { label: 'Yetenekler', href: '#yetenekler' },
  { label: 'İletişim', href: '#iletisim' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [active, setActive] = useState('')
  const { scrollY } = useScroll()

  // Hide while scrolling down, show again when scrolling up
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 300 && !isOpen)

    let current = ''
    for (const { href } of navLinks) {
      const el = document.getElementById(href.slice(1))
      if (el && y >= el.offsetTop - 200) current = href.slice(1)
    }
    setActive(current)
  })

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }, [isOpen])

  return (
    <>
      <motion.header
        className="fixed top-4 inset-x-0 z-[80] flex justify-center px-4"
        initial={false}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.nav
          className="w-full max-w-5xl flex items-center justify-between gap-4 h-14 pl-5 pr-2 rounded-full border border-white/10 bg-night/60 backdrop-blur-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
          aria-label="Ana navigasyon"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: INTRO_DELAY }}
        >
          <a href="#hero" className="font-display font-extrabold text-lg tracking-tight" aria-label="Sayfanın başına dön">
            mec<span className="text-sky">.</span>dev
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href} className="relative">
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <a
                    href={link.href}
                    className={`relative block px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive ? 'text-snow' : 'text-mist hover:text-snow'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="/cv.pdf"
              download
              className="hidden sm:inline-flex items-center h-10 px-5 rounded-full bg-sky text-night text-sm font-bold hover:bg-snow transition-colors"
            >
              CV indir
            </a>
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="md:hidden relative w-10 h-10 rounded-full bg-white/10 flex flex-col items-center justify-center gap-1.5"
              aria-label={isOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={isOpen}
            >
              <motion.span className="block w-4 h-[2px] bg-snow rounded" animate={isOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
              <motion.span className="block w-4 h-[2px] bg-snow rounded" animate={isOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
            </button>
          </div>
        </motion.nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-[75] bg-night/95 backdrop-blur-xl flex flex-col justify-center px-8"
            initial={{ clipPath: 'circle(0% at 90% 5%)' }}
            animate={{ clipPath: 'circle(150% at 90% 5%)' }}
            exit={{ clipPath: 'circle(0% at 90% 5%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-display font-extrabold text-5xl hover:text-sky transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="/cv.pdf"
              download
              className="mt-12 self-start inline-flex items-center h-12 px-6 rounded-full bg-sky text-night font-bold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              CV indir
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

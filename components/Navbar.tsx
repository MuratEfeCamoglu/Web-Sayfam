'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { INTRO_DELAY } from '@/components/motion/Preloader'

const navLinks = [
  { label: 'Projeler', href: '#projeler' },
  { label: 'Hakkımda', href: '#hakkimda' },
  { label: 'Deneyim', href: '#yol' },
  { label: 'Yetenekler', href: '#yetenekler' },
  { label: 'İletişim', href: '#iletisim' },
]

const ease = [0.22, 1, 0.36, 1] as const

/** Text link whose label rolls up to a copy of itself on hover. */
function RollLink({ label }: { label: string }) {
  return (
    <span className="relative block overflow-hidden h-[1.25em] leading-[1.25em]">
      <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">{label}</span>
      <span className="absolute inset-x-0 top-full block transition-transform duration-500 ease-expo group-hover:-translate-y-full font-serif italic text-[1.08em]">
        {label}
      </span>
    </span>
  )
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const { scrollY } = useScroll()

  // Hide while scrolling down, show again when scrolling up
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 300 && !isOpen)
    setScrolled(y > 40)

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
        className={`fixed top-0 inset-x-0 z-[80] transition-[background-color,border-color] duration-500 border-b ${
          scrolled && !isOpen ? 'bg-bg/75 backdrop-blur-xl border-line' : 'border-transparent'
        }`}
        initial={false}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease }}
      >
        <motion.nav
          className="max-w-[1400px] mx-auto flex items-center justify-between gap-6 h-16 sm:h-20 px-5 sm:px-10"
          aria-label="Ana navigasyon"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease, delay: INTRO_DELAY }}
        >
          <a href="#hero" className="group flex items-center gap-2.5 font-display font-semibold tracking-tight" aria-label="Sayfanın başına dön">
            <span className="relative w-7 h-7 rounded-full bg-fg text-bg grid place-items-center text-xs font-semibold transition-transform duration-500 ease-expo group-hover:rotate-[360deg]">
              m
            </span>
            <span className="hidden sm:inline">Murat Efe Çamoğlu</span>
          </a>

          <ul className="hidden md:flex items-center gap-8 text-sm">
            {navLinks.map((link, i) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a href={link.href} className={`group flex items-start gap-1.5 transition-colors ${isActive ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                    <span className="font-mono text-[10px] pt-0.5 opacity-60">0{i + 1}</span>
                    <RollLink label={link.label} />
                    {isActive && (
                      <motion.span layoutId="nav-dot" className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="/cv.pdf"
              download
              className="group hidden sm:inline-flex items-center gap-2 h-10 pl-5 pr-4 rounded-full bg-fg text-bg text-sm font-medium overflow-hidden relative"
            >
              <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo" />
              <span className="relative group-hover:text-onaccent transition-colors">CV indir</span>
              <ArrowDownRight size={15} className="relative group-hover:text-onaccent group-hover:rotate-45 transition-all duration-500" />
            </a>
            <button
              onClick={() => setIsOpen((v) => !v)}
              className="md:hidden relative w-11 h-11 rounded-full bg-fg text-bg flex flex-col items-center justify-center gap-1.5"
              aria-label={isOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={isOpen}
            >
              <motion.span className="block w-4 h-px bg-current" animate={isOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} />
              <motion.span className="block w-4 h-px bg-current" animate={isOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} />
            </button>
          </div>
        </motion.nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-[75] bg-accent text-onaccent flex flex-col justify-end px-6 pb-12 pt-28"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-1">
              {navLinks.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-baseline gap-3 font-display font-medium tracking-tight text-[13vw] leading-[1.05]"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease }}
                  >
                    <span className="font-mono text-xs opacity-60">0{i + 1}</span>
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.a
              href="/cv.pdf"
              download
              className="mt-10 self-start inline-flex items-center gap-2 h-12 px-6 rounded-full border border-current font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              CV indir <ArrowDownRight size={16} />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

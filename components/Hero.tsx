'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import SplitText from '@/components/motion/SplitText'
import Magnetic from '@/components/motion/Magnetic'
import Counter from '@/components/motion/Counter'
import { INTRO_DELAY } from '@/components/motion/Preloader'
import { featuredProjects, completedCount } from '@/lib/projects'

const D = INTRO_DELAY
const ease = [0.22, 1, 0.36, 1] as const

// Cycles under the name: what I build, and with what
const roles = ['Flutter ile mobil uygulamalar', '.NET ile sağlam backend’ler', 'Python ile veri & yapay zekâ']

const stats = [
  { to: completedCount, suffix: '+', label: 'tamamlanmış proje' },
  { to: 238, suffix: '', label: 'test · OnePhoto' },
  { to: 2, suffix: '', label: 'staj deneyimi' },
]

const badgeText = 'AŞAĞI KAYDIR · PROJELER · AŞAĞI KAYDIR · PROJELER · '

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [role, setRole] = useState(0)

  // Content drifts up and fades as the hero scrolls away
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  // Soft accent glow that trails the pointer
  const mx = useMotionValue(0.7)
  const my = useMotionValue(0.35)
  const gx = useSpring(useTransform(mx, (v) => `${v * 100}%`), { stiffness: 40, damping: 20 })
  const gy = useSpring(useTransform(my, (v) => `${v * 100}%`), { stiffness: 40, damping: 20 })

  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % roles.length), 2800)
    return () => clearInterval(id)
  }, [])

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }

  return (
    <section
      id="hero"
      ref={ref}
      data-tone="paper"
      onMouseMove={onMove}
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden pt-28 pb-10 sm:pb-14"
    >
      {/* Pointer glow */}
      <motion.div
        className="pointer-events-none absolute -z-0 w-[60vw] h-[60vw] max-w-[820px] max-h-[820px] rounded-full bg-accent/25 blur-[120px]"
        style={{ left: gx, top: gy, translateX: '-50%', translateY: '-50%' }}
        aria-hidden="true"
      />

      <motion.div style={{ opacity: fade }} className="relative w-full max-w-[1400px] mx-auto px-5 sm:px-10">
        {/* Top meta row */}
        <motion.div
          className="flex flex-wrap items-center justify-between gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: D, duration: 0.7, ease }}
        >
          <p className="eyebrow">Mobil &amp; Backend Geliştirici — Aydın, TR</p>
          <a
            href={`#${featuredProjects[0].slug}`}
            className="group inline-flex items-center gap-3 h-9 pl-1.5 pr-4 rounded-full border border-line text-sm hover:border-fg transition-colors"
          >
            <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full bg-accent text-onaccent text-[11px] font-semibold uppercase tracking-wider">
              <span className="relative flex w-1.5 h-1.5">
                <span className="absolute inset-0 rounded-full bg-current animate-ping" />
                <span className="relative w-1.5 h-1.5 rounded-full bg-current" />
              </span>
              Yeni
            </span>
            <span className="text-muted">
              <span className="text-fg">{featuredProjects[0].title}</span> tamamlandı
            </span>
            <ArrowUpRight size={14} className="text-muted group-hover:text-fg group-hover:rotate-45 transition-all duration-500" />
          </a>
        </motion.div>

        {/* Name — huge, with the portrait set inline like a word */}
        <motion.h1
          style={{ y: titleY }}
          className="mt-10 sm:mt-14 font-display font-medium tracking-[-0.055em] leading-[0.86] text-[clamp(3.6rem,15.5vw,14.5rem)]"
        >
          <span className="flex items-center gap-[0.12em]">
            <SplitText text="Murat Efe" delay={D + 0.05} />
            <motion.span
              className="relative inline-block h-[0.72em] w-[1.35em] rounded-full overflow-hidden bg-surface shrink-0"
              initial={{ clipPath: 'inset(0 100% 0 0 round 999px)' }}
              animate={{ clipPath: 'inset(0 0% 0 0 round 999px)' }}
              transition={{ delay: D + 0.45, duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            >
              <motion.span
                className="absolute inset-0"
                initial={{ scale: 1.5 }}
                animate={{ scale: 1 }}
                transition={{ delay: D + 0.45, duration: 1.4, ease }}
              >
                <Image src="/profile.jpg" alt="Murat Efe Çamoğlu" fill sizes="(min-width: 1024px) 300px, 30vw" className="object-cover object-[50%_30%]" priority />
              </motion.span>
            </motion.span>
          </span>
          <span className="flex items-end justify-between gap-6">
            <SplitText text="Çamoğlu" delay={D + 0.3} className="font-serif italic font-normal tracking-[-0.02em] text-accent pr-[0.06em]" />

            {/* Spinning scroll badge */}
            <motion.a
              href="#projeler"
              className="relative hidden sm:grid place-items-center shrink-0 w-[clamp(7rem,10vw,9.5rem)] h-[clamp(7rem,10vw,9.5rem)] mb-[0.12em] group"
              initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: D + 0.9, duration: 1, ease }}
              aria-label="Projelere kaydır"
            >
              <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full animate-spin-slow" aria-hidden="true">
                <defs>
                  <path id="badge-ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text className="fill-current font-mono" fontSize="13" letterSpacing="4.4">
                  <textPath href="#badge-ring">{badgeText}</textPath>
                </text>
              </svg>
              <span className="w-12 h-12 rounded-full bg-fg text-bg grid place-items-center transition-transform duration-500 ease-expo group-hover:scale-125">
                <ArrowDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
              </span>
            </motion.a>
          </span>
        </motion.h1>

        {/* Bottom row */}
        <motion.div
          className="mt-12 sm:mt-16 pt-6 border-t border-line grid gap-10 lg:grid-cols-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: D + 0.9, duration: 0.8 }}
        >
          <div className="lg:col-span-5">
            {/* Rotating role */}
            <div className="relative h-[1.4em] overflow-hidden text-xl sm:text-2xl font-display font-medium tracking-tight">
              <AnimatePresence mode="wait">
                <motion.span
                  key={role}
                  className="absolute left-0 whitespace-nowrap"
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.5, ease }}
                >
                  {roles[role]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="mt-3 max-w-md text-muted leading-relaxed">
              Balıkesir Üniversitesi&apos;nde son sınıf Bilgisayar Mühendisliği öğrencisiyim. Başladığım projeyi testleri ve
              belgeleriyle bitiriyorum. İş yerinde, hibrit ya da uzaktan çalışmaya açığım.
            </p>
          </div>

          <dl className="lg:col-span-4 grid grid-cols-3 gap-4">
            {stats.map(({ to, suffix, label }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-muted">{label}</dt>
                <dd className="font-display font-medium tracking-tight text-4xl sm:text-5xl">
                  <Counter to={to} suffix={suffix} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end gap-3">
            <Magnetic>
              <a
                href="#projeler"
                className="group relative inline-flex items-center gap-2 h-12 px-6 rounded-full bg-fg text-bg font-medium overflow-hidden"
              >
                <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo" />
                <span className="relative group-hover:text-onaccent transition-colors">Projeleri keşfet</span>
                <ArrowDown size={16} className="relative group-hover:text-onaccent transition-colors" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="mailto:camoglumuratefe@gmail.com"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-full border border-line font-medium hover:border-fg transition-colors"
              >
                <span className="link-draw">E-posta gönder</span>
                <ArrowUpRight size={16} />
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

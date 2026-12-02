'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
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


export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [role, setRole] = useState(0)

  // Content drifts up and fades as the hero scrolls away
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % roles.length), 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      ref={ref}
     
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden pt-24 pb-10 sm:pb-14"
    >
      {/* Static blue glow — painted once, no blur filter or animation */}
      <div
        className="pointer-events-none absolute inset-0 -z-0"
        style={{
          background:
            'radial-gradient(55% 60% at 12% 18%, rgba(5, 83, 177, 0.45), transparent 70%), radial-gradient(40% 50% at 88% 35%, rgba(19, 185, 253, 0.16), transparent 70%)',
        }}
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
            <span className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full bg-accent text-onaccent text-xs font-semibold uppercase tracking-wider">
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

        {/* Name beside a full, uncropped portrait */}
        <div className="mt-10 sm:mt-14 grid lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <motion.div
            className="relative lg:col-span-4 lg:order-2 w-40 sm:w-56 lg:w-full lg:max-w-[300px] lg:ml-auto"
            initial={{ clipPath: 'inset(100% 0 0 0 round 24px)' }}
            animate={{ clipPath: 'inset(0% 0 0 0 round 24px)' }}
            transition={{ delay: D + 0.2, duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-surface">
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.25 }}
                animate={{ scale: 1 }}
                transition={{ delay: D + 0.2, duration: 1.4, ease }}
              >
                <Image src="/murat-efe-camoglu.jpg" alt="Murat Efe Çamoğlu" fill sizes="(min-width: 1024px) 300px, 224px" className="object-cover object-top" priority />
              </motion.div>
            </div>
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-bg text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Aydın, TR
            </span>
          </motion.div>

          <motion.h1
            style={{ y: titleY }}
            className="lg:col-span-8 lg:order-1 font-display font-medium tracking-[-0.05em] leading-[0.9] text-[clamp(3.2rem,11vw,10.5rem)]"
          >
            <SplitText text="Murat Efe" delay={D + 0.05} className="block" />
            <SplitText text="Çamoğlu" delay={D + 0.3} className="block font-serif italic font-normal tracking-[-0.02em]" letterClassName="text-fluid pr-[0.04em]" />
          </motion.h1>
        </div>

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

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

const ringText = 'FLUTTER · DART · .NET · PYTHON · FASTAPI · REACT · '

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [role, setRole] = useState(0)

  // Content drifts up and fades as the hero scrolls away
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])

  useEffect(() => {
    const id = setInterval(() => setRole((r) => (r + 1) % roles.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="hero" ref={ref} className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-16">
      {/* Animated gradient mesh */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <motion.div
          className="absolute w-[55vw] h-[55vw] max-w-[760px] max-h-[760px] rounded-full bg-flutter/50 blur-[120px] -top-[15%] -left-[10%]"
          animate={{ x: [0, 80, -30, 0], y: [0, 60, 20, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[45vw] h-[45vw] max-w-[620px] max-h-[620px] rounded-full bg-sky/30 blur-[120px] top-[20%] right-[-10%]"
          animate={{ x: [0, -90, 40, 0], y: [0, -40, 70, 0], scale: [1, 0.9, 1.1, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[30vw] h-[30vw] max-w-[420px] max-h-[420px] rounded-full bg-coral/20 blur-[110px] bottom-[-10%] left-[35%]"
          animate={{ x: [0, 60, -60, 0], y: [0, -50, 0, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Dot grid fading out toward the edges */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(238,243,250,0.5) 1px, transparent 0)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 45%, black 30%, transparent 75%)',
          }}
        />
      </div>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative w-full max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            {/* Latest project pill */}
            <motion.a
              href={`#${featuredProjects[0].slug}`}
              className="group inline-flex items-center gap-3 pl-2 pr-4 py-2 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur text-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: D, duration: 0.7, ease }}
            >
              <span className="relative flex h-6 items-center gap-1.5 rounded-full bg-sky/15 px-2.5 text-xs font-bold text-sky">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-sky animate-ping" />
                  <span className="relative w-2 h-2 rounded-full bg-sky" />
                </span>
                Yeni
              </span>
              <span className="text-mist">
                Son tamamlanan: <span className="text-snow font-semibold">{featuredProjects[0].title}</span>
              </span>
              <ArrowUpRight size={15} className="text-mist group-hover:text-sky group-hover:rotate-45 transition-all" />
            </motion.a>

            {/* Name */}
            <h1 className="mt-8 font-display font-extrabold leading-[0.92] tracking-tight text-[clamp(2.6rem,12.5vw,7.8rem)] lg:text-[clamp(3rem,7.6vw,7.8rem)]">
              <SplitText text="Murat Efe" delay={D + 0.1} className="block" />
              <SplitText text="Çamoğlu" delay={D + 0.35} className="block" letterClassName="text-fluid" />
            </h1>

            {/* Rotating role */}
            <motion.div
              className="mt-6 flex items-center gap-3 text-lg sm:text-2xl font-semibold text-mist"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: D + 0.8, duration: 0.6 }}
            >
              <span className="w-10 h-[2px] bg-coral shrink-0" aria-hidden="true" />
              <span className="relative h-[1.4em] overflow-hidden flex-1">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={role}
                    className="absolute left-0 whitespace-nowrap text-snow"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                  >
                    {roles[role]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.p
              className="mt-6 max-w-xl text-mist leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: D + 0.95, duration: 0.7, ease }}
            >
              Balıkesir Üniversitesi&apos;nde son sınıf Bilgisayar Mühendisliği öğrencisiyim. Başladığım
              projeyi testleri ve belgeleriyle bitiriyorum. İş yerinde, hibrit ya da uzaktan çalışmaya açığım.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="mt-9 flex flex-wrap items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: D + 1.1, duration: 0.7, ease }}
            >
              <Magnetic>
                <a
                  href="#projeler"
                  className="group relative inline-flex items-center gap-2 h-14 px-8 rounded-full bg-sky text-night font-bold overflow-hidden"
                >
                  <span className="absolute inset-0 bg-snow translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                  <span className="relative">Projeleri keşfet</span>
                  <ArrowDown size={17} className="relative group-hover:translate-y-0.5 transition-transform" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="mailto:camoglumuratefe@gmail.com"
                  className="inline-flex items-center gap-2 h-14 px-8 rounded-full border border-white/15 font-bold hover:border-sky hover:text-sky transition-colors"
                >
                  E-posta gönder
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* Portrait with rotating tech ring */}
          <motion.div
            style={{ y: portraitY }}
            className="lg:col-span-4 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: D + 0.3, duration: 1.1, ease }}
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              <motion.svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              >
                <defs>
                  <path id="ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
                </defs>
                <text className="fill-mist font-mono" fontSize="9.2" letterSpacing="3.2">
                  <textPath href="#ring">{ringText}</textPath>
                </text>
              </motion.svg>
              <div className="absolute inset-[16%] rounded-full p-[3px] bg-gradient-to-br from-sky via-flutter to-coral">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-deep">
                  <Image
                    src="/profile.jpg"
                    alt="Murat Efe Çamoğlu"
                    fill
                    sizes="(min-width: 640px) 220px, 180px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              <motion.span
                className="absolute bottom-[8%] -left-2 sm:-left-6 px-3 py-1.5 rounded-full bg-deep/90 border border-white/10 text-xs font-semibold backdrop-blur"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                📍 Aydın, TR
              </motion.span>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.dl
          className="mt-16 grid grid-cols-3 max-w-2xl border-t border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: D + 1.3, duration: 0.8 }}
        >
          {stats.map(({ to, suffix, label }) => (
            <div key={label} className="pt-5 pr-4 flex flex-col-reverse">
              <dt className="mt-1 text-xs sm:text-sm text-mist">{label}</dt>
              <dd className="font-display font-extrabold text-3xl sm:text-5xl">
                <Counter to={to} suffix={suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#projeler"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-mist"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: D + 1.6 }}
        aria-label="Projelere kaydır"
      >
        Kaydır
        <span className="w-[22px] h-9 rounded-full border border-white/25 flex justify-center pt-1.5">
          <motion.span
            className="w-1 h-2 rounded-full bg-sky"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  )
}

'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight, Github, Globe, Check } from 'lucide-react'
import SplitText from '@/components/motion/SplitText'
import Reveal from '@/components/Reveal'
import {
  featuredProjects,
  otherProjects,
  wipProjects,
  completedCount,
  categoryLabels,
  type FeaturedProject,
} from '@/lib/projects'

const ease = [0.22, 1, 0.36, 1] as const

// SSR-safe media query (falls back to the stacked mobile layout until mounted)
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return isDesktop
}

/** Screenshot shown in a browser window, a phone body, as a banner, or an emoji poster. */
function ProjectMedia({ project, parallax }: { project: FeaturedProject; parallax?: MotionValue<string> }) {
  if (!project.image) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-coral/30 via-deep to-flutter/40">
        <motion.span
          className="text-[7rem]"
          animate={{ y: [0, -14, 0], rotate: [0, -6, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          {project.emoji}
        </motion.span>
      </div>
    )
  }

  if (project.frame === 'phone') {
    return (
      <div className="h-full w-full flex items-end justify-center pt-8 bg-gradient-to-b from-flutter/40 to-deep overflow-hidden">
        <motion.div
          style={{ y: parallax }}
          className="relative h-[120%] aspect-[780/1688] rounded-t-[2rem] border-[7px] border-b-0 border-[#1d2333] overflow-hidden shadow-2xl shadow-black/60"
        >
          <Image src={project.image} alt={`${project.title} ekran görüntüsü`} fill sizes="260px" className="object-cover object-top" />
        </motion.div>
      </div>
    )
  }

  if (project.frame === 'browser') {
    return (
      <div className="h-full w-full px-6 pt-7 bg-gradient-to-b from-flutter/40 to-deep overflow-hidden">
        <motion.div
          style={{ y: parallax }}
          className="relative h-[115%] rounded-t-xl overflow-hidden border border-white/10 bg-[#0f1526] shadow-2xl shadow-black/60"
        >
          <div className="absolute top-0 inset-x-0 h-7 bg-[#151c30] flex items-center gap-1.5 px-3 z-10">
            <span className="w-2.5 h-2.5 rounded-full bg-coral/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <div className="absolute inset-0 top-7">
            <Image src={project.image} alt={`${project.title} ekran görüntüsü`} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover object-top" />
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <motion.div style={{ y: parallax }} className="relative h-[115%] w-full">
      <Image src={project.image} alt={`${project.title} tanıtım görseli`} fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover object-top" />
    </motion.div>
  )
}

/** Project card that tilts toward the pointer in 3D. */
function ProjectCard({ project, index, total }: { project: FeaturedProject; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null)
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const glowX = useMotionValue(50)
  const glowY = useMotionValue(50)
  const glow = useTransform([glowX, glowY], ([x, y]) => `radial-gradient(500px circle at ${x}% ${y}%, rgba(19,185,253,0.16), transparent 45%)`)

  // Screenshot drifts inside its frame as the card passes through the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const parallax = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 8)
    rx.set((0.5 - py) * 8)
    glowX.set(px * 100)
    glowY.set(py * 100)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.article
      ref={ref}
      id={project.slug}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className="group relative flex flex-col h-full rounded-[28px] bg-deep border border-white/10 overflow-hidden scroll-mt-24"
    >
      <motion.div className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: glow }} />

      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="İncele"
        className="relative block h-56 sm:h-72 lg:h-[40%] shrink-0 overflow-hidden"
        aria-label={`${project.title} GitHub deposu`}
      >
        <ProjectMedia project={project} parallax={parallax} />
        <span className="absolute top-4 left-4 z-10 font-mono text-xs text-snow/80 bg-night/60 backdrop-blur px-2.5 py-1 rounded-full">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </a>

      <div className="relative z-10 flex flex-col flex-1 min-h-0 p-6 sm:p-8 lg:p-7">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky/15 text-sky">
            <Check size={12} strokeWidth={3} />
            Tamamlandı · {project.completed}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/5 text-mist">{categoryLabels[project.category]}</span>
          {project.award && <span className="px-2.5 py-1 rounded-full bg-coral/15 text-coral">🏆 {project.award}</span>}
        </div>

        <h3 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none tracking-tight">{project.title}</h3>
        <p className="mt-2 text-snow/80 font-semibold">{project.tagline}</p>
        <p className="mt-3 text-sm text-mist leading-relaxed line-clamp-3 lg:line-clamp-2 shrink-0 [@media(max-height:799px)]:lg:hidden">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.proof.map((fact) => (
            <li key={fact} className="font-mono text-[11px] px-2.5 py-1.5 rounded-lg border border-sky/25 text-sky/90">
              {fact}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5 flex items-center justify-between gap-4">
          <p className="min-w-0 font-mono text-[11px] text-mist truncate">{project.tags.join(' · ')}</p>
          <div className="flex gap-2 shrink-0">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center rounded-full border border-white/15 hover:border-sky hover:text-sky transition-colors"
                aria-label={`${project.title} canlı site`}
              >
                <Globe size={17} />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-snow text-night text-sm font-bold hover:bg-sky transition-colors"
              aria-label={`${project.title} kaynak kodu GitHub'da`}
            >
              <Github size={16} />
              Kod
              <ArrowUpRight size={15} className="group-hover/btn:rotate-45 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

/** Desktop: the page scrolls vertically while the project track slides horizontally. */
function HorizontalGallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      if (trackRef.current) setDistance(trackRef.current.scrollWidth - window.innerWidth)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const smoothX = useSpring(x, { stiffness: 90, damping: 24, mass: 0.4 })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <div ref={sectionRef} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <motion.div ref={trackRef} style={{ x: smoothX }} className="flex items-stretch gap-8 pl-[6vw] pr-[6vw] h-[min(80vh,760px)] mt-6">
          {/* Intro panel */}
          <div className="w-[36vw] shrink-0 flex flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-sky">Portföy</p>
            <h2 className="mt-4 font-display font-extrabold leading-[0.9] tracking-tight text-[clamp(3rem,4.4vw,5.2rem)]">
              <SplitText text="Bitirdiğim" inView />
              <br />
              <SplitText text="projeler" inView delay={0.25} letterClassName="text-fluid" />
            </h2>
            <p className="mt-6 text-mist text-lg max-w-sm">
              {completedCount} tamamlanmış projenin en güçlüleri. Kartlardaki sayılar her projenin kendi README&apos;sindeki ölçümler.
            </p>
            <p className="mt-10 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-mist">
              Kaydırmaya devam et
              <motion.span animate={{ x: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }} aria-hidden="true">
                →
              </motion.span>
            </p>
          </div>

          {featuredProjects.map((project, i) => (
            <div key={project.slug} className="w-[min(46vw,620px)] shrink-0">
              <ProjectCard project={project} index={i} total={featuredProjects.length} />
            </div>
          ))}
        </motion.div>

        {/* Track progress */}
        <div className="absolute bottom-8 left-[6vw] right-[6vw] h-[2px] bg-white/10 rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-sky to-coral origin-left" style={{ scaleX: progress }} />
        </div>
      </div>
    </div>
  )
}

/** Mobile & tablet: stacked cards that slide in as they enter. */
function StackedGallery() {
  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8">
      <div className="mb-10">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-sky">Portföy</p>
        <h2 className="mt-3 font-display font-extrabold leading-[0.9] tracking-tight text-[clamp(3rem,13vw,5.5rem)]">
          <SplitText text="Bitirdiğim" inView />
          <br />
          <SplitText text="projeler" inView delay={0.25} letterClassName="text-fluid" />
        </h2>
        <p className="mt-5 text-mist">
          {completedCount} tamamlanmış projenin en güçlüleri, README&apos;lerindeki ölçümlerle.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        {featuredProjects.map((project, i) => (
          <motion.div
            key={project.slug}
            className="min-w-0"
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease, delay: (i % 2) * 0.1 }}
          >
            <ProjectCard project={project} index={i} total={featuredProjects.length} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  const isDesktop = useIsDesktop()

  return (
    <section id="projeler" className="relative py-20 lg:py-0">
      {isDesktop ? <HorizontalGallery /> : <StackedGallery />}

      {/* Other finished projects */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-20 lg:mt-28">
        <Reveal className="flex items-end justify-between gap-4 mb-8">
          <h3 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight">Diğer tamamlananlar</h3>
          <span className="font-mono text-sm text-mist">{otherProjects.length} proje</span>
        </Reveal>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherProjects.map((project, i) => (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease, delay: (i % 4) * 0.08 }}
            >
              <a
                href={project.live ?? project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col h-full p-5 rounded-2xl bg-deep border border-white/10 overflow-hidden hover:-translate-y-1.5 hover:border-sky/40 transition-all duration-300"
              >
                <span className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-sky/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex items-start justify-between">
                  <span className="text-3xl group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-300" aria-hidden="true">
                    {project.emoji}
                  </span>
                  <ArrowUpRight size={18} className="text-mist group-hover:text-sky group-hover:rotate-45 transition-all" />
                </div>
                <p className="relative mt-4 font-bold">{project.title}</p>
                <p className="relative mt-1 text-sm text-mist leading-relaxed">{project.description}</p>
                <p className="relative mt-auto pt-4 font-mono text-[11px] text-mist/80">{project.tech}</p>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* Work in progress */}
        <Reveal className="mt-10 p-6 sm:p-8 rounded-3xl border border-dashed border-coral/30 bg-coral/[0.04]">
          <div className="flex flex-col md:flex-row md:items-center gap-5">
            <div className="md:w-60 shrink-0">
              <p className="flex items-center gap-2 font-bold">
                <span className="relative flex w-2.5 h-2.5">
                  <span className="absolute inset-0 rounded-full bg-coral animate-ping" />
                  <span className="relative w-2.5 h-2.5 rounded-full bg-coral" />
                </span>
                Geliştirme aşamasında
              </p>
              <p className="mt-1 text-sm text-mist">Üzerinde çalışmaya devam ettiklerim.</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {wipProjects.map((project) => (
                <li key={project.title}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${project.description} · ${project.tech}`}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-deep border border-white/10 text-sm hover:border-coral/60 hover:text-coral transition-colors"
                  >
                    <span aria-hidden="true">{project.emoji}</span>
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

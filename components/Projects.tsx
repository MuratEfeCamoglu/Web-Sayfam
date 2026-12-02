'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, useInView, useScroll, useSpring, useTransform, useMotionValueEvent, type MotionValue } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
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
const pad = (n: number) => String(n).padStart(2, '0')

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

/** Screenshot shown flat, in a phone body, as a banner, or as an emoji poster. */
function ProjectMedia({ project, parallax }: { project: FeaturedProject; parallax?: MotionValue<string> }) {
  if (!project.image) {
    return (
      <div className="h-full w-full grid place-items-center bg-accent">
        <motion.span
          className="text-[6rem] sm:text-[8rem]"
          animate={{ y: [0, -12, 0], rotate: [0, -6, 0] }}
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
      <div className="h-full w-full flex items-end justify-center pt-8 bg-surface overflow-hidden">
        <motion.div
          style={{ y: parallax }}
          className="relative h-[118%] aspect-[780/1688] rounded-t-[1.8rem] border-[6px] border-b-0 border-fg/90 overflow-hidden"
        >
          <Image src={project.image} alt={`${project.title} ekran görüntüsü`} fill sizes="260px" className="object-cover object-top" />
        </motion.div>
      </div>
    )
  }

  if (project.frame === 'browser') {
    return (
      <div className="h-full w-full px-[7%] pt-[6%] bg-surface overflow-hidden">
        <motion.div style={{ y: parallax }} className="relative h-[115%] rounded-t-lg overflow-hidden bg-bg shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]">
          <div className="absolute top-0 inset-x-0 h-6 bg-surface flex items-center gap-1.5 px-3 z-10">
            <span className="w-2 h-2 rounded-full bg-fg/25" />
            <span className="w-2 h-2 rounded-full bg-fg/25" />
            <span className="w-2 h-2 rounded-full bg-fg/25" />
          </div>
          <div className="absolute inset-0 top-6">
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

/** Borderless project card: media panel on top, a quiet typographic block below. */
function ProjectCard({ project, index, total }: { project: FeaturedProject; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null)
  // Screenshot drifts inside its frame as the card passes through the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const parallax = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])
  // Curtain reveal — keyed to the (unclipped) card, so it also fires inside the horizontal track
  const inView = useInView(ref, { once: true, amount: 0.25 })

  return (
    <article ref={ref} id={project.slug} className="group flex flex-col h-full scroll-mt-24">
      <motion.a
        href={project.live ?? project.github}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor={project.live ? 'Canlı' : 'Kod'}
        className="relative block h-60 sm:h-80 lg:h-auto lg:flex-1 lg:min-h-0 rounded-2xl overflow-hidden"
        aria-label={`${project.title} — ${project.live ? 'canlı site' : 'GitHub deposu'}`}
        initial={{ clipPath: 'inset(100% 0% 0% 0% round 16px)' }}
        animate={{ clipPath: inView ? 'inset(0% 0% 0% 0% round 16px)' : 'inset(100% 0% 0% 0% round 16px)' }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.04]">
          <ProjectMedia project={project} parallax={parallax} />
        </div>
        {project.award && (
          <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-accent text-onaccent text-xs font-semibold">
            🏆 {project.award}
          </span>
        )}
      </motion.a>

      <div className="pt-5 sm:pt-6">
        <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <span>
            {pad(index + 1)} / {pad(total)} — {categoryLabels[project.category]}
          </span>
          <span>{project.completed}</span>
        </div>

        <div className="mt-3 flex items-end justify-between gap-6">
          <div className="min-w-0">
            <h3 className="font-display font-medium tracking-[-0.04em] leading-none text-[clamp(2rem,3vw,3rem)]">{project.title}</h3>
            <p className="mt-2 text-muted leading-snug">{project.tagline}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 inline-flex items-center gap-1.5 rounded-full border border-line text-sm font-medium hover:bg-fg hover:text-bg hover:border-fg transition-colors duration-300"
                aria-label={`${project.title} canlı site`}
              >
                Canlı
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 grid place-items-center rounded-full bg-accent text-onaccent transition-transform duration-500 ease-expo hover:rotate-45"
              aria-label={`${project.title} kaynak kodu GitHub'da`}
            >
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {project.proof.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-accent" aria-hidden="true" />
              {fact}
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-[11px] text-muted truncate">{project.tags.join(' / ')}</p>
      </div>
    </article>
  )
}

function SectionTitle({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <p className="eyebrow">Portföy — {completedCount} proje</p>
      <h2 className="mt-5 font-display font-medium tracking-[-0.05em] leading-[0.88] text-[clamp(3.4rem,6vw,6.5rem)]">
        <SplitText text="Bitirdiğim" inView />
        <br />
        <SplitText text="projeler" inView delay={0.2} className="font-serif italic font-normal tracking-[-0.02em] text-accent" />
      </h2>
      <p className="mt-6 text-muted max-w-sm leading-relaxed">
        Tamamlanmış projelerin en güçlüleri. Kartlardaki sayılar her projenin kendi README&apos;sindeki ölçümler.
      </p>
    </div>
  )
}

/** Desktop: the page scrolls vertically while the project track slides horizontally. */
function HorizontalGallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [current, setCurrent] = useState(0)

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
  useMotionValueEvent(scrollYProgress, 'change', (v) =>
    setCurrent(Math.min(featuredProjects.length, Math.max(1, Math.ceil(v * featuredProjects.length)))),
  )

  return (
    <div ref={sectionRef} style={{ height: `calc(100vh + ${distance}px)` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <motion.div ref={trackRef} style={{ x: smoothX }} className="flex items-stretch gap-10 pl-[5vw] pr-[5vw] h-[min(76vh,740px)] mt-8">
          <div className="w-[34vw] shrink-0 flex flex-col justify-center">
            <SectionTitle />
            <p className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              Kaydırmaya devam et
              <motion.span animate={{ x: [0, 10, 0] }} transition={{ duration: 1.6, repeat: Infinity }} aria-hidden="true">
                <ArrowRight size={14} />
              </motion.span>
            </p>
          </div>

          {featuredProjects.map((project, i) => (
            <div key={project.slug} className="w-[min(44vw,640px)] shrink-0">
              <ProjectCard project={project} index={i} total={featuredProjects.length} />
            </div>
          ))}
        </motion.div>

        {/* Track progress */}
        <div className="absolute bottom-8 left-[5vw] right-[5vw] flex items-center gap-6">
          <span className="font-mono text-[11px] tabular-nums text-muted">
            {pad(current)} / {pad(featuredProjects.length)}
          </span>
          <div className="flex-1 h-px bg-line overflow-hidden">
            <motion.div className="h-full bg-accent origin-left" style={{ scaleX: progress }} />
          </div>
        </div>
      </div>
    </div>
  )
}

/** Mobile & tablet: stacked cards that slide in as they enter. */
function StackedGallery() {
  return (
    <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
      <SectionTitle className="mb-14" />
      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-14">
        {featuredProjects.map((project, i) => (
          <motion.div
            key={project.slug}
            className="min-w-0"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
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
    <section id="projeler" data-tone="ink" className="relative py-24 lg:py-0">
      {isDesktop ? <HorizontalGallery /> : <StackedGallery />}

      {/* Other finished projects — a list whose rows flood with the accent on hover */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 mt-28 lg:mt-36 pb-10">
        <Reveal className="flex items-end justify-between gap-4 mb-6">
          <h3 className="font-display font-medium tracking-[-0.04em] text-4xl sm:text-6xl">
            Diğer <span className="font-serif italic font-normal tracking-normal">tamamlananlar</span>
          </h3>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{pad(otherProjects.length)} proje</span>
        </Reveal>

        <ul className="border-t border-line">
          {otherProjects.map((project, i) => (
            <motion.li
              key={project.title}
              className="border-b border-line"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease, delay: (i % 4) * 0.05 }}
            >
              <a
                href={project.live ?? project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid grid-cols-[auto_1fr_auto] md:grid-cols-[3rem_1.1fr_1.6fr_1fr_auto] items-center gap-x-4 sm:gap-x-6 gap-y-1 py-5 sm:py-6 px-1 overflow-hidden"
              >
                <span className="absolute inset-0 bg-accent origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-expo" aria-hidden="true" />
                <span className="relative font-mono text-[11px] text-muted group-hover:text-onaccent transition-colors">{pad(i + 1)}</span>
                <span className="relative font-display font-medium tracking-tight text-xl sm:text-2xl group-hover:text-onaccent group-hover:translate-x-2 transition-all duration-500 ease-expo">
                  <span className="mr-2" aria-hidden="true">{project.emoji}</span>
                  {project.title}
                </span>
                <span className="relative hidden md:block text-sm text-muted group-hover:text-onaccent transition-colors">{project.description}</span>
                <span className="relative hidden md:block font-mono text-[11px] text-muted group-hover:text-onaccent transition-colors">{project.tech}</span>
                <span className="relative flex items-center gap-3 group-hover:text-onaccent transition-colors">
                  {project.live && <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.18em]">Canlı</span>}
                  <ArrowUpRight size={20} className="transition-transform duration-500 ease-expo group-hover:rotate-45" />
                </span>
                <span className="relative col-span-3 md:hidden text-sm text-muted group-hover:text-onaccent transition-colors">{project.description}</span>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* Work in progress */}
        <Reveal className="mt-16 flex flex-col md:flex-row md:items-center gap-6">
          <div className="md:w-64 shrink-0">
            <p className="flex items-center gap-2.5 font-medium">
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-accent animate-ping" />
                <span className="relative w-2 h-2 rounded-full bg-accent" />
              </span>
              Geliştirme aşamasında
            </p>
            <p className="mt-1 text-sm text-muted">Üzerinde çalışmaya devam ettiklerim.</p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {wipProjects.map((project) => (
              <li key={project.title}>
                <a
                  href={project.live ?? project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${project.description} · ${project.tech}`}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-dashed border-line text-sm hover:border-solid hover:border-accent hover:text-accent transition-colors"
                >
                  <span aria-hidden="true">{project.emoji}</span>
                  {project.title}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

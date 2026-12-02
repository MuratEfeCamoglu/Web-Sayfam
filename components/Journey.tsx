'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import SplitText from '@/components/motion/SplitText'

// Experience and education in one reverse-chronological list
const entries: {
  period: string
  kind: 'Staj' | 'Eğitim'
  place: string
  role: string
  location: string
  description: string
  current?: boolean
}[] = [
  {
    period: 'Tem – Ağu 2026',
    kind: 'Staj',
    place: 'Barok Savunma',
    role: 'Bilgisayar Mühendisi Stajyeri',
    location: 'İzmir',
    description:
      'Savunma sanayii alanında faaliyet gösteren Barok Savunma bünyesinde projelere katkı sunarak profesyonel iş ortamında deneyim kazandım.',
  },
  {
    period: 'Tem – Ağu 2025',
    kind: 'Staj',
    place: 'Qua Granite',
    role: 'Bilgi Teknolojileri Stajyeri',
    location: 'Söke, Aydın',
    description:
      'Bilgi işlem departmanında kurumsal yazılım süreçleri ve iç sistemlerin işleyişi üzerine çalıştım; teknik destek ve sistem yönetimi süreçlerinde görev aldım.',
  },
  {
    period: '2023 – 2027',
    kind: 'Eğitim',
    place: 'Balıkesir Üniversitesi',
    role: 'Bilgisayar Mühendisliği',
    location: 'Balıkesir',
    description: 'Yazılım geliştirme, nesne yönelimli programlama, veritabanı yönetimi ve sistem tasarımı. Şu an son sınıftayım.',
    current: true,
  },
  {
    period: '2018 – 2022',
    kind: 'Eğitim',
    place: 'İzmir Çiğli Fen Lisesi',
    role: 'Fen Bilimleri',
    location: 'İzmir',
    description: 'Matematik, fizik ve temel bilgisayar bilimlerinde güçlü bir altyapı.',
  },
]

export default function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  // A hairline draws down the left edge as you scroll through the list
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="yol" className="relative py-28 sm:py-40 bg-surface/60 border-y border-line">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow">Özgeçmiş</p>
            <h2 className="mt-5 font-display font-medium tracking-[-0.05em] leading-[0.9] text-[clamp(3rem,6vw,5.5rem)]">
              <SplitText text="Deneyim" inView />
              <br />
              <SplitText text="& eğitim" inView delay={0.15} className="font-serif italic font-normal tracking-[-0.02em] text-accent" />
            </h2>
          </div>
        </div>

        <ol ref={ref} className="relative lg:col-span-8 pl-6 sm:pl-10">
          <span className="absolute left-0 top-0 bottom-0 w-px bg-line" aria-hidden="true" />
          <motion.span className="absolute left-0 top-0 bottom-0 w-px bg-accent origin-top" style={{ scaleY }} aria-hidden="true" />

          {entries.map((item, i) => (
            <motion.li
              key={item.place}
              className="group relative py-8 first:pt-0 border-b border-line last:border-b-0"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
            >
              <span
                className="absolute -left-6 sm:-left-10 top-[calc(2rem+0.45em)] group-first:top-[0.45em] -translate-x-1/2 w-2.5 h-2.5 rounded-full border border-fg bg-bg group-hover:bg-accent group-hover:border-accent group-hover:scale-150 transition-all duration-500"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                <span>{item.period}</span>
                <span>{item.kind}</span>
                {item.current && <span className="px-2 py-0.5 rounded-full bg-accent text-onaccent normal-case tracking-normal">devam ediyor</span>}
              </div>
              <h3 className="mt-3 font-display font-medium tracking-[-0.04em] text-3xl sm:text-5xl transition-transform duration-500 ease-expo group-hover:translate-x-2">
                {item.place}
              </h3>
              <p className="mt-2 font-medium">
                {item.role} <span className="text-muted">· {item.location}</span>
              </p>
              <p className="mt-3 text-muted leading-relaxed max-w-2xl">{item.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

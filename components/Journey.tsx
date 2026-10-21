'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import SplitText from '@/components/motion/SplitText'

// Experience and education in one reverse-chronological timeline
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
    description:
      'Yazılım geliştirme, nesne yönelimli programlama, veritabanı yönetimi ve sistem tasarımı. Şu an son sınıftayım.',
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
  // The timeline line draws itself as you scroll through it
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <section id="yol" className="relative py-24 sm:py-32 bg-deep/50 border-y border-white/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-sky">Özgeçmiş</p>
        <h2 className="mt-3 font-display font-extrabold tracking-tight leading-none text-[clamp(2.6rem,7vw,5.5rem)]">
          <SplitText text="Deneyim & eğitim" inView />
        </h2>

        <ol ref={ref} className="relative mt-16 pl-10 sm:pl-14">
          <span className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-[2px] bg-white/10" aria-hidden="true" />
          <motion.span
            className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-sky via-flutter to-coral origin-top"
            style={{ scaleY }}
            aria-hidden="true"
          />

          {entries.map((item, i) => {
            const Icon = item.kind === 'Staj' ? Briefcase : GraduationCap
            return (
              <motion.li
                key={item.place}
                className="relative pb-14 last:pb-0"
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
              >
                <motion.span
                  className="absolute -left-10 sm:-left-14 top-0 w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-night border border-sky/50 flex items-center justify-center text-sky"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
                >
                  <Icon size={16} />
                </motion.span>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm text-sky">{item.period}</span>
                  {item.current && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/15 text-emerald-300 text-xs font-semibold">devam ediyor</span>
                  )}
                </div>
                <h3 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl tracking-tight">{item.place}</h3>
                <p className="mt-1 text-snow/80 font-semibold">
                  {item.role} · {item.location}
                </p>
                <p className="mt-3 text-mist leading-relaxed max-w-2xl">{item.description}</p>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

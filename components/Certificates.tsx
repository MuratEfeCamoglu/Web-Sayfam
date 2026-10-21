'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Trophy } from 'lucide-react'
import SplitText from '@/components/motion/SplitText'

const certificates: {
  title: string
  issuer: string
  date?: string
  link?: string
  award?: boolean
}[] = [
  {
    title: 'BanüJam 2 – AppJam Hackathon · 2.lik Ödülü',
    issuer: 'GDG on Campus BANÜ',
    date: 'Aralık 2025',
    award: true,
  },
  {
    title: 'Git ve GitHub ile Versiyon Kontrol Sistemleri',
    issuer: 'HSD MAKÜ (Huawei Student Developers)',
    date: 'Aralık 2025',
  },
  {
    title: 'Unity C# | 2D Oyun Geliştirme Eğitimi',
    issuer: 'Udemy',
    date: 'Ekim 2025',
    link: '/UC-a332609f-05a3-47dd-a295-4214ebe663f8.pdf',
  },
  {
    title: 'Dart and Flutter: The Ultimate Mobile App Development Course',
    issuer: 'Udemy',
    link: '/UC-e5351813-d508-42b4-ab3a-5ae75cc5d143.pdf',
  },
  {
    title: 'Flutter for Beginners: Learn to Build Mobile Apps with Ease',
    issuer: 'Udemy',
    link: '/UC-633fe862-f6a1-41df-a9c1-4ad211298af4.pdf',
  },
]

export default function Certificates() {
  return (
    <section id="sertifikalar" className="py-24 sm:py-32 bg-deep/50 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-sky">Sertifikalar</p>
        <h2 className="mt-3 font-display font-extrabold tracking-tight leading-none text-[clamp(2.6rem,7vw,5.5rem)]">
          <SplitText text="Belgeler & ödüller" inView />
        </h2>

        <ul className="mt-14 border-t border-white/10">
          {certificates.map((cert, i) => {
            const Tag = cert.link ? 'a' : 'div'
            return (
              <motion.li
                key={cert.title}
                className="border-b border-white/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
              >
                <Tag
                  {...(cert.link ? { href: cert.link, target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group relative flex items-center justify-between gap-6 py-6 px-2 overflow-hidden"
                >
                  {/* Fill that sweeps in from the left on hover */}
                  <span className="absolute inset-0 bg-gradient-to-r from-sky/15 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" aria-hidden="true" />
                  <div className="relative min-w-0 group-hover:translate-x-3 transition-transform duration-500">
                    <p className="font-display font-bold text-lg sm:text-2xl leading-snug">{cert.title}</p>
                    <p className="mt-1 font-mono text-xs text-mist">
                      {cert.issuer}
                      {cert.date && ` · ${cert.date}`}
                    </p>
                  </div>
                  {cert.award ? (
                    <span className="relative shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-coral/15 text-coral text-sm font-bold">
                      <Trophy size={15} />
                      2.
                    </span>
                  ) : cert.link ? (
                    <span className="relative shrink-0 w-11 h-11 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-sky group-hover:text-night group-hover:border-sky transition-colors">
                      <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
                    </span>
                  ) : null}
                </Tag>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

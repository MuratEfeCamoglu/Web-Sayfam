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
    <section id="sertifikalar" data-tone="lilac" className="py-28 sm:py-40">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <p className="eyebrow">Sertifikalar</p>
        <h2 className="mt-5 font-display font-medium tracking-[-0.05em] leading-[0.9] text-[clamp(3rem,6vw,5.5rem)]">
          <SplitText text="Belgeler" inView /> <SplitText text="& ödüller" inView delay={0.12} className="font-serif italic font-normal tracking-[-0.02em] text-accent" />
        </h2>

        <ul className="mt-16 border-t border-fg">
          {certificates.map((cert, i) => {
            const Tag = cert.link ? 'a' : 'div'
            return (
              <motion.li
                key={cert.title}
                className="border-b border-line"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
              >
                <Tag
                  {...(cert.link ? { href: cert.link, target: '_blank', rel: 'noopener noreferrer', 'data-cursor': 'PDF' } : {})}
                  className="group relative grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[3rem_1fr_14rem_auto] items-center gap-4 py-6 sm:py-7 px-1 overflow-hidden"
                >
                  {/* Fill that rises on hover */}
                  <span className="absolute inset-0 bg-fg origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-expo" aria-hidden="true" />
                  <span className="relative font-mono text-[11px] text-muted group-hover:text-bg transition-colors">0{i + 1}</span>
                  <p className="relative min-w-0 font-display font-medium tracking-[-0.02em] text-lg sm:text-2xl leading-snug group-hover:text-bg group-hover:translate-x-2 transition-all duration-500 ease-expo">
                    {cert.title}
                  </p>
                  <p className="relative hidden sm:block font-mono text-[11px] text-muted group-hover:text-bg transition-colors">
                    {cert.issuer}
                    {cert.date && <><br />{cert.date}</>}
                  </p>
                  {cert.award ? (
                    <span className="relative inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-accent text-onaccent text-sm font-semibold">
                      <Trophy size={14} />
                      2.
                    </span>
                  ) : cert.link ? (
                    <span className="relative w-10 h-10 rounded-full border border-line grid place-items-center group-hover:bg-accent group-hover:text-onaccent group-hover:border-accent transition-colors">
                      <ArrowUpRight size={17} className="group-hover:rotate-45 transition-transform duration-500" />
                    </span>
                  ) : (
                    <span className="w-10" />
                  )}
                  <p className="relative col-start-2 col-span-2 sm:hidden -mt-2 font-mono text-[11px] text-muted group-hover:text-bg transition-colors">
                    {cert.issuer}
                    {cert.date && ` · ${cert.date}`}
                  </p>
                </Tag>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

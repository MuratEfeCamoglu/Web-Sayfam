'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Globe } from 'lucide-react'
import SplitText from '@/components/motion/SplitText'
import Magnetic from '@/components/motion/Magnetic'

const links = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/MuratEfeCamoglu' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/murat-efe-%C3%A7amo%C4%9Flu' },
  { icon: Globe, label: 'Web', href: 'https://muratefecamoglu.vercel.app/' },
]

/** Contact section and footer, closing the page. */
export default function Contact() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  // Giant footer word slides in from the right as the section arrives
  const bgX = useTransform(scrollYProgress, [0, 1], ['25%', '0%'])
  const circleRotate = useTransform(scrollYProgress, [0, 1], [-60, 0])
  const year = new Date().getFullYear()

  return (
    <footer id="iletisim" ref={ref} className="relative overflow-hidden pt-32 sm:pt-44">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-accentdeep/40 via-accentdeep/10 to-transparent" aria-hidden="true" />
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <p className="eyebrow">İletişim</p>
        <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-12">
          <h2 className="font-display font-medium tracking-[-0.055em] leading-[0.88] text-[clamp(3.4rem,10vw,10rem)]">
            <SplitText text="Birlikte" inView />
            <br />
            <SplitText text="çalışalım." inView delay={0.2} className="font-serif italic font-normal tracking-[-0.02em]" />
          </h2>

          <motion.div style={{ rotate: circleRotate }} className="self-start lg:self-auto">
            <Magnetic strength={0.25}>
              <a
                href="mailto:camoglumuratefe@gmail.com"
                className="group relative grid place-items-center w-40 h-40 sm:w-52 sm:h-52 rounded-full bg-accent text-onaccent font-display font-medium text-lg text-center overflow-hidden"
              >
                <span className="absolute inset-0 rounded-full bg-fg scale-0 group-hover:scale-100 transition-transform duration-500 ease-expo" />
                <span className="relative leading-tight transition-colors">
                  E-posta
                  <br />
                  gönder ↗
                </span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <div className="mt-20 pt-8 border-t border-line grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            <p className="text-lg max-w-md">Staj, yeni mezun pozisyonları ve proje iş birlikleri için yazabilirsiniz.</p>
            <a href="mailto:camoglumuratefe@gmail.com" className="group inline-flex items-center gap-2 font-display font-medium tracking-tight text-xl sm:text-3xl break-all">
              <span className="link-draw">camoglumuratefe@gmail.com</span>
              <ArrowUpRight className="shrink-0 group-hover:rotate-45 transition-transform duration-500" />
            </a>
          </div>
          <ul className="flex flex-wrap md:justify-end items-start gap-3">
            {links.map(({ icon: Icon, label, href }) => (
              <li key={label}>
                <Magnetic strength={0.4}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-line font-medium hover:border-accent hover:text-accent transition-colors duration-300"
                  >
                    <Icon size={17} />
                    {label}
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between font-mono text-xs uppercase tracking-[0.14em]">
          <p>© {year} Murat Efe Çamoğlu · Aydın, Türkiye</p>
          <a href="/cv.pdf" download className="link-draw self-start">
            CV indir (PDF) ↓
          </a>
        </div>
      </div>

      {/* Oversized sign-off word */}
      <motion.p
        style={{ x: bgX }}
        className="mt-10 whitespace-nowrap font-display font-medium tracking-[-0.06em] text-[24vw] leading-[0.78] select-none -mb-[0.08em]"
        aria-hidden="true"
      >
        merhaba<span className="font-serif italic font-normal">.</span>
      </motion.p>
    </footer>
  )
}

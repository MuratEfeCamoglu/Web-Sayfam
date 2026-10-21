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
  // Giant background word slides in from the right as the section arrives
  const bgX = useTransform(scrollYProgress, [0, 1], ['30%', '-5%'])
  const year = new Date().getFullYear()

  return (
    <footer id="iletisim" ref={ref} className="relative overflow-hidden pt-28 sm:pt-40 pb-10">
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-flutter/40 via-flutter/10 to-transparent -z-10" aria-hidden="true" />
      <motion.p
        style={{ x: bgX }}
        className="absolute bottom-24 left-0 whitespace-nowrap font-display font-extrabold text-[22vw] leading-none text-outline opacity-40 -z-10 select-none"
        aria-hidden="true"
      >
        merhaba
      </motion.p>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-sky">İletişim</p>
        <h2 className="mt-4 font-display font-extrabold tracking-tight leading-[0.95] text-[clamp(2.8rem,9vw,8rem)]">
          <SplitText text="Birlikte" inView />
          <br />
          <SplitText text="çalışalım." inView delay={0.2} letterClassName="text-fluid" />
        </h2>

        <div className="mt-14 flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-20">
          <Magnetic strength={0.25}>
            <a
              href="mailto:camoglumuratefe@gmail.com"
              className="group relative flex items-center justify-center w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-sky text-night font-display font-extrabold text-xl text-center overflow-hidden"
            >
              <span className="absolute inset-0 rounded-full bg-coral scale-0 group-hover:scale-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
              <span className="relative leading-tight">
                E-posta
                <br />
                gönder
              </span>
            </a>
          </Magnetic>

          <div className="space-y-6">
            <p className="text-lg text-mist max-w-md">
              Staj, yeni mezun pozisyonları ve proje iş birlikleri için yazabilirsiniz.
            </p>
            <a
              href="mailto:camoglumuratefe@gmail.com"
              className="group inline-flex items-center gap-2 font-display font-bold text-xl sm:text-3xl break-all"
            >
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:0%_2px] bg-left-bottom group-hover:bg-[length:100%_2px] transition-[background-size] duration-500">
                camoglumuratefe@gmail.com
              </span>
              <ArrowUpRight className="shrink-0 text-sky group-hover:rotate-45 transition-transform" />
            </a>
            <ul className="flex flex-wrap gap-3">
              {links.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <Magnetic strength={0.4}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 h-12 px-5 rounded-full border border-white/15 bg-night/40 backdrop-blur font-semibold hover:border-sky hover:text-sky transition-colors"
                    >
                      <Icon size={17} />
                      {label}
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-32 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm text-mist">
          <p>© {year} Murat Efe Çamoğlu · Aydın, Türkiye</p>
          <a href="/cv.pdf" download className="hover:text-snow transition-colors">
            CV indir (PDF) ↓
          </a>
        </div>
      </div>
    </footer>
  )
}

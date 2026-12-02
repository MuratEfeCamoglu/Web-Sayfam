import SmoothScroll from '@/components/motion/SmoothScroll'
import Preloader from '@/components/motion/Preloader'
import ScrollProgress from '@/components/motion/ScrollProgress'
import ToneShift from '@/components/motion/ToneShift'
import CodeCursor from '@/components/motion/CodeCursor'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Journey from '@/components/Journey'
import Skills from '@/components/Skills'
import Certificates from '@/components/Certificates'
import Contact from '@/components/Contact'
import BackToTop from '@/components/BackToTop'

/**
 * Main page — composes all portfolio sections in order.
 * Each section has an `id` for smooth-scroll navigation.
 */
export default function Home() {
  return (
    <SmoothScroll>
      <Preloader />
      <ScrollProgress />
      <ToneShift />
      <CodeCursor />
      <Navbar />

      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Teknoloji şeridi */}
        <Marquee />

        {/* 3. Tamamlanan projeler — yatay galeri */}
        <Projects />

        {/* 4. Hakkımda */}
        <About />

        {/* 5. Deneyim & eğitim */}
        <Journey />

        {/* 6. Yetenekler */}
        <Skills />

        {/* 7. Sertifikalar */}
        <Certificates />
      </main>

      {/* 8. İletişim + footer */}
      <Contact />

      <BackToTop />
    </SmoothScroll>
  )
}

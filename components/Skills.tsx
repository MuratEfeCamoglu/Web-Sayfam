'use client'

import { motion } from 'framer-motion'
import SplitText from '@/components/motion/SplitText'

const skillGroups = [
  { category: 'Mobil', skills: ['Flutter', 'Dart', 'Android', 'Riverpod', 'Provider', 'BLoC / Cubit', 'go_router', 'Offline-first mimari'] },
  { category: 'Backend', skills: ['C# / .NET 10', 'ASP.NET Core', 'EF Core', 'FastAPI', 'Dart shelf', 'REST API', 'RabbitMQ', 'Docker'] },
  { category: 'Veri & veritabanı', skills: ['PostgreSQL', 'SQLite', 'Redis', 'Firebase', 'Supabase', 'SQLAlchemy', 'pandas', 'scikit-learn'] },
  { category: 'Web arayüzü', skills: ['TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'TanStack Query'] },
  { category: 'Yapay zekâ & entegrasyon', skills: ['Google Gemini', 'Groq (LLM)', 'Google ML Kit', 'Bluetooth & BLE', 'OpenFoodFacts', 'TMDB'] },
  { category: 'Test & araçlar', skills: ['xUnit', 'pytest', 'Vitest', 'Playwright', 'k6', 'GitHub Actions', 'OpenTelemetry', 'Git'] },
]

export default function Skills() {
  return (
    <section id="yetenekler" data-tone="ink" className="py-28 sm:py-40">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Yetenekler</p>
            <h2 className="mt-5 font-display font-medium tracking-[-0.05em] leading-[0.9] text-[clamp(3rem,6vw,5.5rem)]">
              <SplitText text="Araç" inView /> <SplitText text="kutum" inView delay={0.12} className="font-serif italic font-normal tracking-[-0.02em] text-accent" />
            </h2>
          </div>
          <p className="text-muted max-w-xs">Hepsi yukarıdaki projelerden en az birinde kullanıldı.</p>
        </div>

        {/* One row per area; hovering a row lifts it out of the muted list */}
        <ul className="mt-16 border-t border-line">
          {skillGroups.map((group, i) => (
            <motion.li
              key={group.category}
              className="group grid md:grid-cols-12 gap-4 py-7 border-b border-line"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.06 }}
            >
              <div className="md:col-span-4 flex items-baseline gap-4">
                <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                <h3 className="font-display font-medium tracking-[-0.03em] text-2xl sm:text-3xl transition-colors duration-300 group-hover:text-accent">
                  {group.category}
                </h3>
              </div>
              <ul className="md:col-span-8 flex flex-wrap gap-2">
                {group.skills.map((skill, j) => (
                  <motion.li
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full border border-line text-sm text-muted transition-all duration-300 group-hover:text-fg hover:!bg-accent hover:!text-onaccent hover:!border-accent hover:-translate-y-0.5"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.15 + j * 0.035 }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

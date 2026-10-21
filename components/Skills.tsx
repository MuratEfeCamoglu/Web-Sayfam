'use client'

import { motion } from 'framer-motion'
import SplitText from '@/components/motion/SplitText'

// Skills grouped by area; the first group is the primary focus and gets the wide tile,
// the last one spans the closing row
const skillGroups = [
  {
    category: 'Mobil',
    emoji: '📱',
    skills: ['Flutter', 'Dart', 'Android', 'Riverpod', 'Provider', 'BLoC / Cubit', 'go_router', 'Offline-first mimari'],
  },
  {
    category: 'Backend',
    emoji: '⚙️',
    skills: ['C# / .NET 10', 'ASP.NET Core', 'EF Core', 'FastAPI', 'Dart shelf', 'REST API', 'RabbitMQ', 'Docker'],
  },
  {
    category: 'Veri & veritabanı',
    emoji: '🗄️',
    skills: ['PostgreSQL', 'SQLite', 'Redis', 'Firebase', 'Supabase', 'SQLAlchemy', 'pandas', 'scikit-learn'],
  },
  {
    category: 'Web arayüzü',
    emoji: '🌐',
    skills: ['TypeScript', 'React', 'Next.js', 'Vite', 'Tailwind CSS', 'TanStack Query'],
  },
  {
    category: 'Yapay zekâ & entegrasyon',
    emoji: '🧠',
    skills: ['Google Gemini', 'Groq (LLM)', 'Google ML Kit', 'Bluetooth & BLE', 'OpenFoodFacts', 'TMDB'],
  },
  {
    category: 'Test & araçlar',
    emoji: '🧪',
    skills: ['xUnit', 'pytest', 'Vitest', 'Playwright', 'k6', 'GitHub Actions', 'OpenTelemetry', 'Git'],
  },
]

// Pointer-following highlight via CSS variables (no re-render)
const trackPointer = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function Skills() {
  return (
    <section id="yetenekler" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.12em] text-sky">Yetenekler</p>
        <h2 className="mt-3 font-display font-extrabold tracking-tight leading-none text-[clamp(2.6rem,7vw,5.5rem)]">
          <SplitText text="Araç kutum" inView />
        </h2>
        <p className="mt-5 text-mist max-w-md">Hepsi yukarıdaki projelerden en az birinde kullanıldı.</p>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              onMouseMove={trackPointer}
              className={`group relative p-7 rounded-3xl bg-deep border border-white/10 overflow-hidden ${i === 0 ? 'lg:col-span-2' : ''} ${i === skillGroups.length - 1 ? 'lg:col-span-3' : ''}`}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.1 }}
              style={{ transformPerspective: 1000 }}
            >
              <span
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'radial-gradient(380px circle at var(--mx) var(--my), rgba(19,185,253,0.14), transparent 50%)' }}
                aria-hidden="true"
              />
              <div className="relative flex items-center gap-3">
                <span className="text-2xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" aria-hidden="true">
                  {group.emoji}
                </span>
                <h3 className="font-display font-bold text-xl">{group.category}</h3>
              </div>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill, j) => (
                  <motion.li
                    key={skill}
                    className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-sm text-snow/90 hover:border-sky hover:text-sky hover:-translate-y-0.5 transition-all"
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.2 + j * 0.04 }}
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

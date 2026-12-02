'use client'

import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import { Layers, Boxes, Route, WifiOff, Database, Webhook, Cpu, ScanText, Apple, FlaskConical, MonitorPlay } from 'lucide-react'
import {
  siFlutter,
  siDart,
  siAndroid,
  siDotnet,
  siSharp,
  siFastapi,
  siRabbitmq,
  siDocker,
  siPostgresql,
  siSqlite,
  siRedis,
  siFirebase,
  siSupabase,
  siSqlalchemy,
  siPandas,
  siScikitlearn,
  siTypescript,
  siReact,
  siNextdotjs,
  siVite,
  siTailwindcss,
  siReactquery,
  siGooglegemini,
  siBluetooth,
  siThemoviedatabase,
  siPytest,
  siVitest,
  siK6,
  siGithubactions,
  siOpentelemetry,
  siGit,
  type SimpleIcon,
} from 'simple-icons'
import SplitText from '@/components/motion/SplitText'

// A skill shows a brand mark (simple-icons) when one exists, otherwise a generic line icon
type Skill = { name: string; brand?: SimpleIcon; icon?: LucideIcon }

const skillGroups: { category: string; skills: Skill[] }[] = [
  {
    category: 'Mobil',
    skills: [
      { name: 'Flutter', brand: siFlutter },
      { name: 'Dart', brand: siDart },
      { name: 'Android', brand: siAndroid },
      { name: 'Riverpod', icon: Layers },
      { name: 'Provider', icon: Boxes },
      { name: 'BLoC / Cubit', icon: Boxes },
      { name: 'go_router', icon: Route },
      { name: 'Offline-first mimari', icon: WifiOff },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'C# / .NET 10', brand: siDotnet },
      { name: 'ASP.NET Core', brand: siSharp },
      { name: 'EF Core', icon: Database },
      { name: 'FastAPI', brand: siFastapi },
      { name: 'Dart shelf', brand: siDart },
      { name: 'REST API', icon: Webhook },
      { name: 'RabbitMQ', brand: siRabbitmq },
      { name: 'Docker', brand: siDocker },
    ],
  },
  {
    category: 'Veri & veritabanı',
    skills: [
      { name: 'PostgreSQL', brand: siPostgresql },
      { name: 'SQLite', brand: siSqlite },
      { name: 'Redis', brand: siRedis },
      { name: 'Firebase', brand: siFirebase },
      { name: 'Supabase', brand: siSupabase },
      { name: 'SQLAlchemy', brand: siSqlalchemy },
      { name: 'pandas', brand: siPandas },
      { name: 'scikit-learn', brand: siScikitlearn },
    ],
  },
  {
    category: 'Web arayüzü',
    skills: [
      { name: 'TypeScript', brand: siTypescript },
      { name: 'React', brand: siReact },
      { name: 'Next.js', brand: siNextdotjs },
      { name: 'Vite', brand: siVite },
      { name: 'Tailwind CSS', brand: siTailwindcss },
      { name: 'TanStack Query', brand: siReactquery },
    ],
  },
  {
    category: 'Yapay zekâ & entegrasyon',
    skills: [
      { name: 'Google Gemini', brand: siGooglegemini },
      { name: 'Groq (LLM)', icon: Cpu },
      { name: 'Google ML Kit', icon: ScanText },
      { name: 'Bluetooth & BLE', brand: siBluetooth },
      { name: 'OpenFoodFacts', icon: Apple },
      { name: 'TMDB', brand: siThemoviedatabase },
    ],
  },
  {
    category: 'Test & araçlar',
    skills: [
      { name: 'xUnit', icon: FlaskConical },
      { name: 'pytest', brand: siPytest },
      { name: 'Vitest', brand: siVitest },
      { name: 'Playwright', icon: MonitorPlay },
      { name: 'k6', brand: siK6 },
      { name: 'GitHub Actions', brand: siGithubactions },
      { name: 'OpenTelemetry', brand: siOpentelemetry },
      { name: 'Git', brand: siGit },
    ],
  },
]

// Brand color for the hover state; marks that are too dark to see on navy fall back to the accent blue
function hoverColor(hex: string) {
  const n = parseInt(hex, 16)
  const lum = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255
  return lum < 0.35 ? '#13b9fd' : `#${hex}`
}

function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.brand) {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 fill-current" aria-hidden="true">
        <path d={skill.brand.path} />
      </svg>
    )
  }
  const Icon = skill.icon ?? Layers
  return <Icon size={16} strokeWidth={1.8} className="shrink-0" aria-hidden="true" />
}

export default function Skills() {
  return (
    <section id="yetenekler" className="py-28 sm:py-40">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Yetenekler</p>
            <h2 className="mt-5 font-display font-medium tracking-[-0.05em] leading-[0.9] text-[clamp(3rem,6vw,5.5rem)]">
              <SplitText text="Araç" inView />{' '}
              <SplitText text="kutum" inView delay={0.12} className="font-serif italic font-normal tracking-[-0.02em] text-accent" />
            </h2>
          </div>
          <p className="text-muted max-w-xs">Hepsi yukarıdaki projelerden en az birinde kullanıldı.</p>
        </div>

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
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                <h3 className="font-display font-medium tracking-[-0.03em] text-2xl sm:text-3xl transition-colors duration-300 group-hover:text-accent">
                  {group.category}
                </h3>
              </div>
              <ul className="md:col-span-8 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    style={{ '--brand': skill.brand ? hoverColor(skill.brand.hex) : '#13b9fd' } as React.CSSProperties}
                    className="inline-flex items-center gap-2 pl-3 pr-3.5 py-1.5 rounded-full border border-line bg-surface text-sm text-fg/85 transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--brand)] [&>svg]:text-muted [&>svg]:transition-colors [&>svg]:duration-300 hover:[&>svg]:text-[var(--brand)]"
                  >
                    <SkillIcon skill={skill} />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

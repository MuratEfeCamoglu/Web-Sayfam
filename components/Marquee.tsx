// Two tech strips sliding in opposite directions between the hero and the projects

const rowA = ['Flutter', 'Dart', 'Riverpod', '.NET 10', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker']
const rowB = ['Python', 'FastAPI', 'pandas', 'scikit-learn', 'Gemini', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase']

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Content is duplicated so the -50% loop is seamless
  const loop = [...items, ...items]
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <ul
        className="flex shrink-0 gap-10 pr-10 animate-marquee"
        style={reverse ? { animationDirection: 'reverse' } : undefined}
      >
        {loop.map((item, i) => (
          <li key={i} className="flex items-center gap-10 font-display font-bold text-3xl sm:text-5xl whitespace-nowrap">
            <span className={i % 2 ? 'text-mist' : 'text-snow'}>{item}</span>
            <span className="text-sky text-2xl" aria-hidden="true">✦</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Marquee() {
  return (
    <section aria-label="Kullandığım teknolojiler" className="py-10 sm:py-14 border-y border-white/10 space-y-4 -rotate-1 bg-deep/60">
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </section>
  )
}

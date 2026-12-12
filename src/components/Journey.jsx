import Section from './Section'
import { journey } from '../data'
export default function Journey() {
  return (
    <Section id="trajetoria" eyebrow="trajetória" title="Minha jornada na tecnologia">
      <ol className="relative ml-3 border-l border-line">
        {journey.map((j, i) => (
          <li key={j.title} className="relative mb-6 ml-6 last:mb-0 sm:ml-8">
            <span className="absolute -left-[31px] top-6 h-3.5 w-3.5 sm:-left-[39px] rounded-full border-2 border-accent bg-ink" aria-hidden="true" />
            <div className="card p-5">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-1 font-semibold text-white">{j.title}</h3>
              <p className="mt-1 text-zinc-400">{j.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

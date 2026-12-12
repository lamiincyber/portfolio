import Section from './Section'
import { education } from '../data'

export default function Education() {
  return (
    <Section
      id="formacao"
      index="04"
      eyebrow="formação"
      title="Formação e aprendizado"
      intro="Uma base técnica sólida, o próximo passo na graduação e estudo contínuo por fora."
    >
      <ol className="reveal-stagger relative space-y-5 before:absolute before:bottom-4 before:left-[7px] before:top-4 before:w-px before:bg-gradient-to-b before:from-accent/60 before:via-line before:to-transparent md:before:left-[11.5rem]">
        {education.map((e) => (
          <li key={e.title} className="relative grid grid-cols-1 gap-3 pl-8 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12 md:pl-0">
            <span
              className={`absolute left-0 top-6 h-[15px] w-[15px] rounded-full border-2 md:left-[calc(11.5rem-7px)] ${
                e.highlight ? 'border-accent bg-accent/30' : 'border-zinc-600 bg-ink'
              }`}
              aria-hidden="true"
            />
            <p className={`font-mono text-xs md:pt-6 md:text-right ${e.highlight ? 'text-accent' : 'text-zinc-500'}`}>{e.period}</p>
            <div className={`card card-hover p-6 md:ml-6 ${e.highlight ? 'border-accent/30' : ''}`}>
              <h3 className="text-lg font-semibold text-white">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{e.text}</p>
              {e.tags?.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

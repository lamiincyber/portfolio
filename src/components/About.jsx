import { FileText, GraduationCap, Server, MapPin } from 'lucide-react'
import Section from './Section'
import Window from './Window'
import { profile, interests } from '../data'

const facts = [
  { Icon: GraduationCap, label: 'Formação', value: 'Técnico em Informática' },
  { Icon: Server, label: 'Foco', value: 'Backend e dados' },
  { Icon: MapPin, label: 'Base', value: profile.location },
]

export default function About() {
  return (
    <Section id="sobre" index="01" eyebrow="sobre mim" title="Curiosa por natureza, movida a resolver problemas">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
        <figure className="mx-auto w-full max-w-xs lg:max-w-none">
          <div className="card overflow-hidden p-2">
            <img
              src={profile.photo}
              alt="Foto de Emily Lamin"
              width="640"
              height="640"
              loading="lazy"
              className="aspect-square w-full rounded-xl object-cover"
            />
          </div>
          <figcaption className="mt-3 text-center font-mono text-xs text-zinc-600">emily_lamin.jpg</figcaption>
        </figure>

        <div>
          <div className="space-y-5 text-[17px] leading-relaxed text-zinc-400">
            <p>
              Comecei a programar no curso técnico em Informática e logo percebi que a parte que mais me prende é a
              que ninguém vê: <span className="text-zinc-200">as regras de negócio, os dados e a forma como as partes de um sistema conversam entre si.</span>
            </p>
            <p>
              Aprendo melhor construindo. Por isso transformo o que estudo em projetos — de um controle de estoque em
              Flask a uma API em Spring Boot — e uso o GitHub para registrar essa evolução.
            </p>
            <p>
              Em 2027 começo Sistemas de Informação. Enquanto isso, procuro uma oportunidade de estágio para aprender
              com um time de verdade, contribuir com o que já sei e crescer como desenvolvedora.
            </p>
          </div>

          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {facts.map(({ Icon, label, value }) => (
              <div key={label} className="rounded-xl border border-line bg-panel/60 px-4 py-3">
                <dt className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  <Icon size={13} aria-hidden="true" /> {label}
                </dt>
                <dd className="mt-1 text-sm text-zinc-200">{value}</dd>
              </div>
            ))}
          </dl>

          <Window title="interesses.md" icon={FileText} className="mt-6">
            <ul className="grid gap-x-6 gap-y-2.5 p-5 font-mono text-[13px] sm:grid-cols-2">
              {interests.map((i) => (
                <li key={i} className="text-zinc-300">
                  <span className="text-accent" aria-hidden="true">- </span>{i}
                </li>
              ))}
            </ul>
          </Window>
        </div>
      </div>
    </Section>
  )
}
